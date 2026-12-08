#!/usr/bin/env python3
"""
sync_lyrics.py - Calibrate, audit, repace, and force-align lyrics in song_manifest.json.

Solves common audio-lyric desync causes:
  1. Global drift or 30s preview offset -> `--offset <sec>` or `--anchor-line <idx> --anchor-time <sec>`
  2. Typing dragging across instrumental pauses -> `--repace` (clamps speak_end to vocal syllable pace)
  3. Missing/inaccurate LRC -> `--whisper-align --audio <file>` (uses faster-whisper / whisper if installed)
  4. Quick timing inspection -> `--audit`
"""

from __future__ import annotations

import argparse
import difflib
import hashlib
import importlib
import json
import math
import os
import platform
import re
import shutil
import struct
import subprocess
import sys
import tempfile
import types
import urllib.request
import zipfile
from pathlib import Path
from typing import Any


VOWEL_RE = re.compile(r"[aeiouyAEIOUY]+")
NON_SPEECH_RE = re.compile(r"^\s*(?:\[[A-Z0-9 _-]{2,}\]|\([^)]{2,}\)|♪+|\*[^*]+\*)\s*$", re.I)


def _mirror_raw_url() -> str:
    return os.environ.get(
        "LYTUNE_WHISPER_MIRROR_URL",
        "https://raw.githubusercontent.com/josskixg/lytune/whisper-weights",
    ).rstrip("/")


def _mirror_git_url() -> str:
    return os.environ.get(
        "LYTUNE_WHISPER_GIT_URL",
        "https://github.com/josskixg/lytune.git",
    )


def _cache_dir() -> Path:
    return Path(os.environ.get("LYTUNE_CACHE_DIR", str(Path.home() / ".cache" / "lytune")))


def estimate_syllables(word: str) -> int:
    cleaned = re.sub(r"[^a-zA-Z]", "", word)
    if not cleaned:
        return 1
    return max(1, len(VOWEL_RE.findall(cleaned)))


def shift_manifest(manifest: dict[str, Any], delta: float) -> int:
    """Shift all lyric line and word timestamps by `delta` seconds."""
    duration = float(manifest.get("track", {}).get("duration_sec", 9999.0))
    kept: list[dict[str, Any]] = []
    for line in manifest.get("lyrics", []):
        new_start = round(float(line["start"]) + delta, 3)
        new_end = round(float(line["end"]) + delta, 3)
        if new_end <= 0.05 or new_start >= duration - 0.05:
            continue
        line["start"] = max(0.0, new_start)
        line["end"] = min(duration, max(line["start"] + 0.25, new_end))
        if "speak_end" in line:
            line["speak_end"] = round(
                min(line["end"], max(line["start"] + 0.25, float(line["speak_end"]) + delta)), 3
            )
        new_words = []
        for w in line.get("words", []):
            ws = max(line["start"], round(float(w["start"]) + delta, 3))
            we = min(line["end"], max(ws + 0.06, round(float(w["end"]) + delta, 3)))
            w["start"] = ws
            w["end"] = we
            new_words.append(w)
        line["words"] = new_words
        line["index"] = len(kept)
        kept.append(line)
    manifest["lyrics"] = kept
    return len(kept)


def repace_vocals(manifest: dict[str, Any], sec_per_syllable: float = 0.34, skip_indices: set[int] | None = None) -> None:
    """Clamp unaligned line speak_end and word slots to natural singing pace."""
    skipped = skip_indices or set()
    for pos, line in enumerate(manifest.get("lyrics", [])):
        if line.get("is_instrumental") or pos in skipped or line.get("index") in skipped:
            continue
        start = float(line["start"])
        end = float(line["end"])
        words = line.get("words", [])
        if not words:
            tokens = (line.get("text") or "").split()
            words = [{"text": tok, "start": start, "end": end, "emphasis": False} for tok in tokens]
        syllables = [estimate_syllables(w["text"]) for w in words]
        weights = [s + 0.25 * len(w["text"]) for s, w in zip(syllables, words)]
        total_w = sum(weights) or 1.0
        natural = max(1.05, sum(syllables) * sec_per_syllable + 0.35)
        span = min(max(0.35, (end - start) * 0.92), natural)

        cursor = start
        for w, wt in zip(words, weights):
            dur = span * (wt / total_w)
            w["start"] = round(cursor, 3)
            w["end"] = round(min(end, max(cursor + 0.07, cursor + dur)), 3)
            cursor = w["end"]
        line["words"] = words
        line["speak_end"] = round(words[-1]["end"], 3) if words else round(min(end, start + span), 3)


def detect_whisper_device(requested: str = "auto") -> tuple[str, str]:
    """Select GPU (cuda/float16) automatically on Colab/CUDA machines, else cpu/int8."""
    if requested == "cpu":
        return "cpu", "int8"
    if requested == "cuda":
        return "cuda", "float16"
    try:
        import ctranslate2  # type: ignore

        if ctranslate2.get_cuda_device_count() > 0:
            return "cuda", "float16"
    except Exception:
        pass
    try:
        import torch  # type: ignore

        if torch.cuda.is_available():
            return "cuda", "float16"
    except Exception:
        pass
    return "cpu", "int8"


def _decode_audio_16k(audio_path: Path, slice_start: float = 0.0, slice_dur: float | None = None):
    """Decode audio (or clip window) via FFmpeg to 16kHz mono float32 array."""
    if not shutil.which("ffmpeg"):
        return str(audio_path)
    import numpy as np  # type: ignore

    cmd = ["ffmpeg", "-v", "error", "-nostdin", "-threads", "0", "-err_detect", "ignore_err"]
    if slice_start > 0.0:
        cmd.extend(["-ss", f"{slice_start:.3f}"])
    if slice_dur is not None and slice_dur > 0.0:
        cmd.extend(["-t", f"{slice_dur:.3f}"])
    cmd.extend([
        "-i", str(audio_path),
        "-vn", "-sn", "-dn", "-f", "f32le", "-ac", "1", "-acodec", "pcm_f32le", "-ar", "16000", "-",
    ])
    res = subprocess.run(cmd, capture_output=True)
    raw_len = len(res.stdout) - (len(res.stdout) % 4)
    raw = res.stdout[:raw_len] if raw_len > 0 else b""
    if not raw or (res.returncode != 0 and raw_len < 16000 * 2):
        err = (res.stderr or b"").decode("utf-8", errors="ignore").strip()
        raise RuntimeError(f"FFmpeg 16kHz decode failed: {err[-300:]}")
    y = np.frombuffer(raw, dtype=np.float32).copy()
    return np.nan_to_num(y, nan=0.0, posinf=1.0, neginf=-1.0)


def _write_wav_slice_16k(audio_path: Path, dest_wav: Path, slice_start: float = 0.0, slice_dur: float | None = None) -> None:
    """Decode audio slice via FFmpeg to a 16kHz mono PCM s16le WAV file for whisper.cpp."""
    ffmpeg = shutil.which("ffmpeg")
    if not ffmpeg:
        raise RuntimeError("FFmpeg not found; cannot decode audio to 16kHz WAV for whisper.cpp.")
    cmd = [ffmpeg, "-y", "-v", "error", "-nostdin", "-err_detect", "ignore_err"]
    if slice_start > 0.0:
        cmd.extend(["-ss", f"{slice_start:.3f}"])
    if slice_dur is not None and slice_dur > 0.0:
        cmd.extend(["-t", f"{slice_dur:.3f}"])
    cmd.extend(["-i", str(audio_path), "-vn", "-sn", "-dn", "-ac", "1", "-ar", "16000", "-c:a", "pcm_s16le", str(dest_wav)])
    subprocess.run(cmd, check=True, capture_output=True)


def _resolve_whisper_slice(manifest: dict[str, Any], full_track: bool = False) -> tuple[float, float | None]:
    """Scope CPU Whisper transcription to [clip_start - 1.5s, clip_end + 1.5s] on long tracks."""
    if full_track:
        return 0.0, None
    track = manifest.get("track", {})
    duration = float(track.get("duration_sec", 0.0) or 0.0)
    clip_start = float(track.get("clip_start", 0.0) or 0.0)
    clip_end = float(track.get("clip_end", duration) or duration)
    if duration <= 38.0 or clip_end <= clip_start or (clip_end - clip_start) >= duration - 2.0:
        return 0.0, None

    # Only slice when lyrics are empty/placeholder or already inside the clip window
    lyrics_src = manifest.get("art_direction", {}).get("lyrics_source", "")
    lines = manifest.get("lyrics", [])
    if lines and lyrics_src != "auto_phrases":
        in_win = all(float(ln.get("end", 0.0)) >= clip_start - 2.0 and float(ln.get("start", 0.0)) <= clip_end + 2.0 for ln in lines)
        if not in_win:
            return 0.0, None

    s0 = max(0.0, round(clip_start - 1.5, 3))
    sdur = min(duration - s0, round((clip_end - clip_start) + 3.0, 3))
    return s0, max(1.0, sdur)


def _sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as fh:
        while True:
            blk = fh.read(1024 * 1024)
            if not blk:
                break
            h.update(blk)
    return h.hexdigest()


def _ensure_git_mirror_clone() -> Path | None:
    """Fallback clone of `whisper-weights` branch if raw.githubusercontent.com HTTP fetch fails."""
    clone_dir = _cache_dir() / "whisper-weights-git"
    if (clone_dir / "mirror_index.json").exists():
        return clone_dir
    if not shutil.which("git"):
        return None
    try:
        clone_dir.parent.mkdir(parents=True, exist_ok=True)
        if clone_dir.exists():
            shutil.rmtree(clone_dir)
        subprocess.run(
            ["git", "clone", "--depth", "1", "--branch", "whisper-weights", "--single-branch", _mirror_git_url(), str(clone_dir)],
            check=True,
            capture_output=True,
            timeout=120,
        )
        if (clone_dir / "mirror_index.json").exists():
            return clone_dir
    except Exception:
        pass
    return None


def _fetch_mirror_bytes(rel_path: str) -> bytes:
    """Fetch a path from raw GitHub mirror (or git clone fallback)."""
    raw_url = f"{_mirror_raw_url()}/{rel_path.lstrip('/')}"
    try:
        req = urllib.request.Request(raw_url, headers={"User-Agent": "Lytune/1.0"})
        with urllib.request.urlopen(req, timeout=60) as resp:
            return resp.read()
    except Exception as raw_exc:
        clone_dir = _ensure_git_mirror_clone()
        if clone_dir is not None and (clone_dir / rel_path).exists():
            return (clone_dir / rel_path).read_bytes()
        raise RuntimeError(f"Failed fetching {rel_path} from mirror: {raw_exc}")


def _load_mirror_index() -> dict[str, Any]:
    cache_idx = _cache_dir() / "mirror_index.json"
    try:
        raw = _fetch_mirror_bytes("mirror_index.json")
        data = json.loads(raw.decode("utf-8"))
        cache_idx.parent.mkdir(parents=True, exist_ok=True)
        cache_idx.write_text(json.dumps(data, indent=2), encoding="utf-8")
        return data
    except Exception:
        if cache_idx.exists():
            return json.loads(cache_idx.read_text(encoding="utf-8"))
        raise


def _ensure_mirrored_model(model_key: str) -> Path:
    """Download, assemble, and SHA256-verify a chunked Whisper model from GitHub mirror."""
    index = _load_mirror_index()
    models = index.get("models", {})
    if model_key not in models:
        raise KeyError(f"Model '{model_key}' missing from mirror_index.json")
    spec = models[model_key]
    model_dir = _cache_dir() / "models" / model_key
    model_dir.mkdir(parents=True, exist_ok=True)

    primary_file: Path | None = None
    for fentry in spec.get("files", []):
        target = model_dir / fentry["filename"]
        exp_sha = fentry.get("sha256", "")
        exp_size = int(fentry.get("size", 0))
        if target.exists() and target.stat().st_size == exp_size and (not exp_sha or _sha256_file(target) == exp_sha):
            if primary_file is None:
                primary_file = target
            continue

        print(f"[whisper-mirror] Downloading {model_key}/{fentry['filename']} ({exp_size / 1048576:.1f} MB)...", flush=True)
        tmp = target.with_suffix(target.suffix + ".tmp")
        with tmp.open("wb") as out:
            for part_rel in fentry.get("parts", []):
                out.write(_fetch_mirror_bytes(part_rel))
        if exp_sha and _sha256_file(tmp) != exp_sha:
            tmp.unlink(missing_ok=True)
            raise RuntimeError(f"SHA256 mismatch for mirrored weight {model_key}/{fentry['filename']}")
        tmp.replace(target)
        if primary_file is None:
            primary_file = target

    return primary_file if spec.get("backend") == "pywhispercpp" and primary_file is not None else model_dir


def _huggingface_reachable() -> bool:
    try:
        req = urllib.request.Request("https://huggingface.co/api/models/Systran/faster-whisper-base", headers={"User-Agent": "Lytune/1.0"})
        with urllib.request.urlopen(req, timeout=2.5) as resp:
            return 200 <= getattr(resp, "status", 200) < 400
    except Exception:
        return False


def _match_pywhispercpp_wheel(wheels: list[dict[str, Any]]) -> dict[str, Any] | None:
    pytag = f"cp{sys.version_info.major}{sys.version_info.minor}"
    plat = sys.platform.lower()
    mach = platform.machine().lower()
    if mach in ("amd64", "x86_64"):
        arch_tokens = ("x86_64", "amd64", "win_amd64")
    elif mach in ("arm64", "aarch64"):
        arch_tokens = ("arm64", "aarch64")
    else:
        arch_tokens = (mach,)

    if plat.startswith("linux"):
        plat_token = "manylinux"
    elif plat == "win32":
        plat_token = "win_amd64"
    elif plat == "darwin":
        plat_token = "macosx"
    else:
        return None

    for w in wheels:
        fn = str(w.get("filename", ""))
        if w.get("package") == "pywhispercpp" and pytag in fn and plat_token in fn and any(a in fn for a in arch_tokens):
            return w
    return None


def _bootstrap_pywhispercpp() -> Any:
    """Import pywhispercpp, auto-bootstrapping its wheel + deps from GitHub mirror when absent."""
    try:
        from pywhispercpp.model import Model  # type: ignore
        return Model
    except ImportError:
        pass

    index = _load_mirror_index()
    wheels = index.get("wheels", [])
    py_tag = f"cp{sys.version_info.major}{sys.version_info.minor}_{sys.platform}"
    pylib_dir = _cache_dir() / "pylibs" / py_tag
    pylib_dir.mkdir(parents=True, exist_ok=True)
    if str(pylib_dir) not in sys.path:
        sys.path.insert(0, str(pylib_dir))

    # Retry import in case wheel was already unpacked in cache from an earlier run
    if hasattr(os, "add_dll_directory"):
        try:
            os.add_dll_directory(str(pylib_dir))
        except Exception:
            pass
    try:
        from pywhispercpp.model import Model  # type: ignore
        return Model
    except ImportError:
        pass

    target_whl = _match_pywhispercpp_wheel(wheels)
    if target_whl is None:
        raise RuntimeError(f"No prebuilt pywhispercpp wheel for {sys.platform} / {platform.machine()} / Python {sys.version_info.major}.{sys.version_info.minor}")

    to_unpack = [target_whl]
    for dep_pkg in ("platformdirs", "tqdm"):
        try:
            importlib.import_module(dep_pkg)
        except ImportError:
            dep_w = next((w for w in wheels if w.get("package") == dep_pkg), None)
            if dep_w:
                to_unpack.append(dep_w)

    whl_cache = _cache_dir() / "wheels"
    whl_cache.mkdir(parents=True, exist_ok=True)
    for winfo in to_unpack:
        wpath = whl_cache / winfo["filename"]
        if not (wpath.exists() and _sha256_file(wpath) == winfo.get("sha256")):
            print(f"[whisper-mirror] Bootstrapping {winfo['filename']}...", flush=True)
            data = _fetch_mirror_bytes(winfo["path"])
            tmp = wpath.with_suffix(".tmp")
            tmp.write_bytes(data)
            if winfo.get("sha256") and _sha256_file(tmp) != winfo["sha256"]:
                tmp.unlink(missing_ok=True)
                raise RuntimeError(f"Wheel SHA256 mismatch: {winfo['filename']}")
            tmp.replace(wpath)
        with zipfile.ZipFile(wpath, "r") as zf:
            for member in zf.infolist():
                if member.is_dir():
                    continue
                parts = Path(member.filename).parts
                if len(parts) >= 3 and parts[0].endswith(".data") and parts[1] in ("platlib", "purelib"):
                    rel = Path(*parts[2:])
                else:
                    rel = Path(member.filename)
                out_fp = pylib_dir / rel
                out_fp.parent.mkdir(parents=True, exist_ok=True)
                with zf.open(member, "r") as src_f, out_fp.open("wb") as dst_f:
                    shutil.copyfileobj(src_f, dst_f)

    if hasattr(os, "add_dll_directory"):
        try:
            os.add_dll_directory(str(pylib_dir))
        except Exception:
            pass

    # Local model paths don't invoke pywhispercpp's downloader, so stub `requests` if PyPI is blocked
    try:
        importlib.import_module("requests")
    except ImportError:
        stub = types.ModuleType("requests")
        stub.get = lambda *a, **kw: (_ for _ in ()).throw(RuntimeError("offline stub"))  # type: ignore
        sys.modules["requests"] = stub

    importlib.invalidate_caches()
    from pywhispercpp.model import Model  # type: ignore
    return Model


_TRAILING_JOINERS = {
    "a", "an", "and", "at", "but", "by", "for", "from", "in", "into",
    "my", "of", "on", "or", "our", "the", "to", "with", "your",
}
_CLAUSE_STARTERS = {"and", "but", "so", "when", "while", "until", "cause", "'cause", "because"}


def _split_words_into_phrases(
    seg_words: list[dict[str, Any]],
    max_words: int = 6,
    max_chars: int = 38,
) -> list[dict[str, Any]]:
    """Split a long Whisper word list into natural 4-7 word vocal phrases."""
    if not seg_words:
        return []
    phrases: list[dict[str, Any]] = []
    chunk: list[dict[str, Any]] = []
    char_len = 0

    for idx, w in enumerate(seg_words):
        txt = str(w.get("text", "")).strip()
        if not txt:
            continue
        chunk.append(w)
        char_len += (1 if len(chunk) > 1 else 0) + len(txt)

        if idx + 1 >= len(seg_words):
            break
        nxt = seg_words[idx + 1]
        nxt_txt = str(nxt.get("text", "")).strip()
        gap = float(nxt["start"]) - float(w["end"])
        cur_clean = re.sub(r"[^\w']", "", txt).lower()
        nxt_clean = re.sub(r"[^\w']", "", nxt_txt)
        nxt_low = nxt_clean.lower()

        punct_break = len(chunk) >= 3 and bool(re.search(r"[.!?,;:]$", txt))
        pause_break = len(chunk) >= 2 and gap >= 0.28
        cap_break = (
            len(chunk) >= 4
            and bool(nxt_clean)
            and nxt_clean[0].isupper()
            and nxt_clean not in ("I", "I'm", "I'll", "I've", "I'd")
            and cur_clean not in _TRAILING_JOINERS
        )
        conj_break = len(chunk) >= 5 and nxt_low in _CLAUSE_STARTERS
        cap_len_break = len(chunk) >= max_words or (len(chunk) >= 3 and (char_len + 1 + len(nxt_txt)) > max_chars)

        if punct_break or pause_break or cap_break or conj_break or cap_len_break:
            st = round(float(chunk[0]["start"]), 3)
            sp_end = round(max(st + 0.35, float(chunk[-1]["end"])), 3)
            phrases.append({
                "start": st,
                "end": sp_end,
                "speak_end": sp_end,
                "text": " ".join(str(x["text"]).strip() for x in chunk),
                "words": chunk,
            })
            chunk = []
            char_len = 0

    if chunk:
        st = round(float(chunk[0]["start"]), 3)
        sp_end = round(max(st + 0.35, float(chunk[-1]["end"])), 3)
        phrases.append({
            "start": st,
            "end": sp_end,
            "speak_end": sp_end,
            "text": " ".join(str(x["text"]).strip() for x in chunk),
            "words": chunk,
        })
    return phrases


def _transcribe_with_faster_whisper(
    audio_path: Path,
    model_size: str,
    dev: str,
    ctype: str,
    slice_start: float = 0.0,
    slice_dur: float | None = None,
) -> tuple[list[dict[str, Any]], list[dict[str, Any]]]:
    from faster_whisper import WhisperModel  # type: ignore

    model_arg = model_size
    if not Path(model_size).exists() and not _huggingface_reachable():
        model_arg = str(_ensure_mirrored_model("faster-whisper-base"))
        print(f"[whisper] HuggingFace unreachable -> using mirrored faster-whisper-base on {dev} ({ctype})...", flush=True)
    else:
        print(f"[whisper] Using faster-whisper ({model_size}) on {dev} ({ctype})...", flush=True)

    audio_input = _decode_audio_16k(audio_path, slice_start=slice_start, slice_dur=slice_dur)
    model = WhisperModel(model_arg, device=dev, compute_type=ctype)
    segments, _ = model.transcribe(audio_input, word_timestamps=True)
    spoken_words: list[dict[str, Any]] = []
    seg_lines: list[dict[str, Any]] = []
    for seg in segments:
        seg_words = []
        for w in getattr(seg, "words", []) or []:
            wt = w.word.strip()
            if not wt or NON_SPEECH_RE.match(wt):
                continue
            ws = max(0.0, round(float(w.start) + slice_start, 3))
            we = max(ws + 0.02, round(float(w.end) + slice_start, 3))
            item = {"word": wt.lower(), "text": wt, "start": ws, "end": we}
            spoken_words.append(item)
            seg_words.append({"text": wt, "start": ws, "end": we, "emphasis": len(wt) >= 6})
        txt = getattr(seg, "text", "").strip()
        if txt and not seg_words and not NON_SPEECH_RE.match(txt):
            toks = txt.split()
            st = max(0.0, round(float(getattr(seg, "start", 0.0)) + slice_start, 3))
            en = max(st + 0.35, round(float(getattr(seg, "end", st + 0.5)) + slice_start, 3))
            step = (en - st) / max(1, len(toks))
            for i, tok in enumerate(toks):
                ws = round(st + i * step, 3)
                we = round(max(ws + 0.05, st + (i + 1) * step), 3)
                spoken_words.append({"word": tok.lower(), "text": tok, "start": ws, "end": we})
                seg_words.append({"text": tok, "start": ws, "end": we, "emphasis": len(tok) >= 6})
        if txt and seg_words:
            seg_lines.extend(_split_words_into_phrases(seg_words))
    return spoken_words, seg_lines


def _transcribe_with_pywhispercpp(
    audio_path: Path,
    model_size: str,
    slice_start: float = 0.0,
    slice_dur: float | None = None,
) -> tuple[list[dict[str, Any]], list[dict[str, Any]]]:
    """Transcribe word-level segments via GitHub-mirrored pywhispercpp + GGML quantized weights."""
    ModelCls = _bootstrap_pywhispercpp()
    model_key = "ggml-tiny-q8_0" if model_size == "tiny" else "ggml-base-q8_0"
    ggml_path = _ensure_mirrored_model(model_key)

    threads = min(4, max(1, os.cpu_count() or 2))
    print(f"[whisper] Using pywhispercpp ({model_key}, {threads} CPU threads)...", flush=True)
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tf:
        tmp_wav = Path(tf.name)
    try:
        _write_wav_slice_16k(audio_path, tmp_wav, slice_start=slice_start, slice_dur=slice_dur)
        model = ModelCls(str(ggml_path), print_realtime=False, print_progress=False, n_threads=threads)
        raw_segs = model.transcribe(
            str(tmp_wav),
            token_timestamps=True,
            split_on_word=True,
            max_len=1,
            suppress_blank=True,
            suppress_non_speech_tokens=True,
        )
    finally:
        if tmp_wav.exists():
            tmp_wav.unlink()

    spoken_words: list[dict[str, Any]] = []
    phrase_words: list[dict[str, Any]] = []
    for seg in raw_segs:
        raw_txt = str(getattr(seg, "text", ""))
        clean_txt = re.sub(r"[♪♫]+", "", raw_txt).strip()
        if not clean_txt or NON_SPEECH_RE.match(clean_txt):
            continue
        ws = max(0.0, round((float(getattr(seg, "t0", 0)) * 0.01) + slice_start, 3))
        we = max(ws + 0.06, round((float(getattr(seg, "t1", 0)) * 0.01) + slice_start, 3))
        is_contraction_or_punct = bool(
            re.match(r"^(?:[.,!?;:\")\]…]+|['’](?:s|t|re|ve|ll|d|m))$", clean_txt, re.I)
        )
        if phrase_words and is_contraction_or_punct:
            merged = phrase_words[-1]["text"] + clean_txt
            phrase_words[-1]["text"] = merged
            phrase_words[-1]["end"] = max(phrase_words[-1]["end"], we)
            phrase_words[-1]["emphasis"] = len(merged) >= 6
            spoken_words[-1]["text"] = merged
            spoken_words[-1]["word"] = merged.lower()
            spoken_words[-1]["end"] = phrase_words[-1]["end"]
        else:
            spoken_words.append({"word": clean_txt.lower(), "text": clean_txt, "start": ws, "end": we})
            phrase_words.append({"text": clean_txt, "start": ws, "end": we, "emphasis": len(clean_txt) >= 6})

    seg_lines = _split_words_into_phrases(phrase_words) if phrase_words else []
    return spoken_words, seg_lines


def _author_code_line_for_phrase(text: str, idx: int, total: int, title: str, bpm: float) -> tuple[str, dict[str, str] | None]:
    """Generate clean idiomatic TypeScript code_line and occasional diagnostic for transcribed lines."""
    safe_txt = text.replace('"', "'").strip()
    slug = re.sub(r"[^a-zA-Z0-9]+", "_", title.lower()).strip("_")[:16] or "lyricStage"
    templates = [
        f'await {slug}.emit("{safe_txt}");',
        f'const line_{idx + 1} = await voice.sing("{safe_txt}");',
        f'if (playing) stage.highlight("{safe_txt}");',
        f'return beat.sync("{safe_txt}", {int(round(bpm))});',
    ]
    code_line = templates[idx % len(templates)]
    diag = None
    if idx == total - 1 and total >= 2:
        diag = {"type": "ok", "message": f"✓ Whisper synced ({total} phrases @ {int(round(bpm))} BPM)"}
    return code_line, diag


def _cuda_env() -> dict[str, str]:
    """Build subprocess env with pip-bundled nvidia/*/lib paths in LD_LIBRARY_PATH on Linux."""
    env = os.environ.copy()
    if sys.platform.startswith("linux"):
        extra: list[str] = []
        for sp in sys.path:
            if not sp:
                continue
            nv_root = Path(sp) / "nvidia"
            if nv_root.is_dir():
                for lib_dir in nv_root.glob("*/lib"):
                    if lib_dir.is_dir():
                        extra.append(str(lib_dir))
        if extra:
            prev = env.get("LD_LIBRARY_PATH", "")
            env["LD_LIBRARY_PATH"] = ":".join(extra + ([prev] if prev else []))
    return env


def _transcribe_cuda_isolated(audio_path: Path, model_size: str) -> tuple[list[dict[str, Any]], list[dict[str, Any]]]:
    """Run CUDA faster-whisper in a child process so C++ cuDNN SIGABRT never crashes sync_lyrics.py."""
    with tempfile.NamedTemporaryFile(suffix=".json", delete=False) as tf:
        out_json = Path(tf.name)
    try:
        res = subprocess.run(
            [
                sys.executable, str(Path(__file__).resolve()),
                "__worker_noop__",
                "--cuda-worker-audio", str(audio_path),
                "--model", model_size,
                "--cuda-worker-out", str(out_json),
            ],
            capture_output=True,
            text=True,
            env=_cuda_env(),
        )
        if res.returncode != 0 or not out_json.exists():
            err = (res.stderr or res.stdout or f"exit code {res.returncode}").strip()
            raise RuntimeError(f"CUDA worker failed ({res.returncode}): {err[-400:]}")
        if res.stdout and res.stdout.strip():
            print(res.stdout.strip(), flush=True)
        payload = json.loads(out_json.read_text(encoding="utf-8"))
        return payload["spoken_words"], payload["seg_lines"]
    finally:
        if out_json.exists():
            out_json.unlink()


def _ensure_manifest_duration(manifest: dict[str, Any], lines: list[dict[str, Any]]) -> float:
    """Keep track/analysis duration >= latest spoken line end and guarantee clip_end > clip_start."""
    track = manifest.setdefault("track", {})
    cur_dur = float(track.get("duration_sec", 30.0) or 30.0)
    max_spoken = max(
        (float(line.get("speak_end", line.get("end", 0.0))) for line in lines),
        default=0.0,
    )
    duration = round(max(cur_dur, max_spoken + 0.25 if max_spoken > 0 else 0.0, 0.5), 3)
    track["duration_sec"] = duration
    analysis = manifest.get("audio_analysis")
    if isinstance(analysis, dict) and float(analysis.get("duration_sec", 0.0) or 0.0) < duration:
        analysis["duration_sec"] = duration
    c_start = max(0.0, float(track.get("clip_start", 0.0) or 0.0))
    c_end = float(track.get("clip_end", duration) or duration)
    if c_start >= duration - 0.5:
        c_start = max(0.0, round(duration - 30.0, 3))
    c_end = min(duration, max(round(c_start + min(0.5, duration - c_start), 3), round(c_end, 3)))
    if c_end <= c_start:
        c_start, c_end = 0.0, duration
    track["clip_start"] = round(c_start, 3)
    track["clip_end"] = round(c_end, 3)
    return duration


def whisper_align(
    manifest: dict[str, Any],
    audio_path: Path,
    model_size: str = "base",
    device_pref: str = "auto",
    full_track: bool = False,
) -> bool:
    """Align manifest lyrics (or transcribe vocals) using faster-whisper, mirrored pywhispercpp, or whisper."""
    spoken_words: list[dict[str, Any]] = []
    seg_lines: list[dict[str, Any]] = []
    slice_start, slice_dur = _resolve_whisper_slice(manifest, full_track=full_track)
    if slice_dur is not None:
        print(f"[whisper] Scoping CPU transcription to clip window {slice_start:.1f}s -> {slice_start + slice_dur:.1f}s", flush=True)

    fw_failed = False
    try:
        dev, ctype = detect_whisper_device(device_pref)
        try:
            if dev == "cuda" and slice_start == 0.0 and slice_dur is None:
                import faster_whisper  # type: ignore  # noqa: F401
                spoken_words, seg_lines = _transcribe_cuda_isolated(audio_path, model_size)
            else:
                spoken_words, seg_lines = _transcribe_with_faster_whisper(
                    audio_path, model_size, dev, ctype, slice_start=slice_start, slice_dur=slice_dur
                )
        except ImportError:
            fw_failed = True
        except Exception as exc:
            if dev == "cuda":
                print(f"[warn] Whisper CUDA failed ({exc}); retrying on CPU (int8)...", file=sys.stderr, flush=True)
                try:
                    spoken_words, seg_lines = _transcribe_with_faster_whisper(
                        audio_path, model_size, "cpu", "int8", slice_start=slice_start, slice_dur=slice_dur
                    )
                except Exception as cpu_exc:
                    print(f"[warn] faster-whisper CPU fallback failed ({cpu_exc}); trying pywhispercpp...", file=sys.stderr, flush=True)
                    fw_failed = True
            else:
                print(f"[warn] faster-whisper failed ({exc}); trying pywhispercpp...", file=sys.stderr, flush=True)
                fw_failed = True
    except ImportError:
        fw_failed = True

    if fw_failed and not spoken_words:
        try:
            spoken_words, seg_lines = _transcribe_with_pywhispercpp(
                audio_path, model_size, slice_start=slice_start, slice_dur=slice_dur
            )
        except Exception as cpp_exc:
            print(f"[warn] pywhispercpp unavailable/failed ({cpp_exc}); trying openai-whisper...", file=sys.stderr, flush=True)
            try:
                import whisper  # type: ignore

                model = whisper.load_model(model_size)
                res = model.transcribe(str(audio_path), word_timestamps=True)
                for seg in res.get("segments", []):
                    seg_words = []
                    for w in seg.get("words", []):
                        wt = w["word"].strip()
                        if not wt:
                            continue
                        spoken_words.append({"word": wt.lower(), "text": wt, "start": float(w["start"]), "end": float(w["end"])})
                        seg_words.append({"text": wt, "start": round(float(w["start"]), 3), "end": round(float(w["end"]), 3), "emphasis": len(wt) >= 6})
                    txt = str(seg.get("text", "")).strip()
                    if txt and seg_words:
                        seg_lines.extend(_split_words_into_phrases(seg_words))
            except ImportError:
                print("[warn] Whisper not installed; skipping Whisper sync.", file=sys.stderr)
                return False
            except Exception as exc:
                print(f"[warn] openai-whisper failed ({exc}); skipping Whisper sync.", file=sys.stderr)
                return False

    if not spoken_words:
        print("[warn] Whisper returned no spoken words (instrumental or silent); keeping existing lyrics.", file=sys.stderr)
        return False

    # Replace empty OR auto-generated placeholder phrases with real Whisper transcription
    lyrics_src = manifest.get("art_direction", {}).get("lyrics_source", "")
    is_placeholder = (not manifest.get("lyrics")) or (lyrics_src == "auto_phrases")
    if is_placeholder and seg_lines:
        duration = _ensure_manifest_duration(manifest, seg_lines)
        title_str = str(manifest.get("track", {}).get("title") or "track")
        bpm_val = float(manifest.get("audio_analysis", {}).get("bpm", 120.0) or 120.0)
        total_lines = len(seg_lines)
        for idx, line in enumerate(seg_lines):
            line["index"] = idx
            next_start = seg_lines[idx + 1]["start"] if idx + 1 < total_lines else duration
            line["end"] = round(min(duration, max(line["start"] + 0.35, next_start)), 3)
            line["is_instrumental"] = False
            code_ln, diag = _author_code_line_for_phrase(line.get("text", ""), idx, total_lines, title_str, bpm_val)
            line["code_line"] = code_ln
            if diag is not None:
                line["diagnostic"] = diag
        manifest["lyrics"] = seg_lines
        manifest.setdefault("art_direction", {})["lyrics_source"] = "whisper_transcribed"
        print(f"[whisper] Auto-transcribed {len(seg_lines)} real vocal phrases from audio.", flush=True)
        return True

    clean = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())
    spoken_norm = [clean(w["word"]) for w in spoken_words]
    search_cursor = 0

    aligned_indices: set[int] = set()
    for line_idx, line in enumerate(manifest.get("lyrics", [])):
        tokens = [clean(w["text"]) for w in line.get("words", []) if clean(w["text"])]
        if not tokens:
            continue
        best_i = -1
        best_score = 0.0
        win_len = len(tokens)
        limit = min(len(spoken_norm), search_cursor + 45)
        for i in range(search_cursor, max(search_cursor + 1, limit - win_len + 1)):
            cand = " ".join(spoken_norm[i : i + win_len])
            ref = " ".join(tokens)
            score = difflib.SequenceMatcher(None, ref, cand).ratio()
            if score > best_score:
                best_score = score
                best_i = i
        if best_i >= 0 and best_score >= 0.45:
            matched_slice = spoken_words[best_i : min(len(spoken_words), best_i + win_len)]
            line["start"] = round(matched_slice[0]["start"], 3)
            line["speak_end"] = round(max(line["start"] + 0.25, matched_slice[-1]["end"]), 3)
            line_words = line.get("words", [])
            if len(line_words) == len(matched_slice):
                for lw, mw in zip(line_words, matched_slice):
                    ws = round(float(mw["start"]), 3)
                    we = round(max(ws + 0.05, float(mw["end"])), 3)
                    lw["start"] = ws
                    lw["end"] = we
            elif line_words:
                m_cnt = len(matched_slice)
                l_cnt = len(line_words)
                for k, lw in enumerate(line_words):
                    m0 = min(m_cnt - 1, int(k * m_cnt / l_cnt))
                    m1 = min(m_cnt - 1, max(m0, int((k + 1) * m_cnt / l_cnt) - 1))
                    ws = round(float(matched_slice[m0]["start"]), 3)
                    we = round(max(ws + 0.05, float(matched_slice[m1]["end"])), 3)
                    lw["start"] = ws
                    lw["end"] = we
            aligned_indices.add(line_idx)
            search_cursor = best_i + max(1, win_len // 2)

    # Fix end timestamps sequentially and only repace unaligned fallback lines
    lines = manifest.get("lyrics", [])
    duration = _ensure_manifest_duration(manifest, lines)
    for i, line in enumerate(lines):
        next_start = lines[i + 1]["start"] if i + 1 < len(lines) else duration
        line["end"] = round(min(duration, max(line["start"] + 0.35, next_start)), 3)
    repace_vocals(manifest, skip_indices=aligned_indices)
    return True


def _decode_vocal_envelope_40hz(audio_path: Path, clip_start: float, clip_end: float) -> tuple[list[float], list[float]] | None:
    """Decode 280-3400Hz vocal formant band via FFmpeg into 40Hz (25ms) normalized RMS envelope."""
    ffmpeg = shutil.which("ffmpeg")
    if not ffmpeg or not audio_path.exists():
        return None
    sr = 16000
    hop = sr // 40  # 25ms
    clip_dur = max(0.5, clip_end - clip_start)
    try:
        res = subprocess.run(
            [
                ffmpeg,
                "-v",
                "error",
                "-nostdin",
                "-ss",
                f"{clip_start:.3f}",
                "-t",
                f"{clip_dur:.3f}",
                "-i",
                str(audio_path),
                "-vn",
                "-af",
                "highpass=f=280,lowpass=f=3400",
                "-f",
                "f32le",
                "-ac",
                "1",
                "-ar",
                str(sr),
                "-",
            ],
            capture_output=True,
            timeout=25,
        )
        raw_len = len(res.stdout) - (len(res.stdout) % 4)
        if raw_len < hop * 4:
            return None
        try:
            import numpy as np  # type: ignore

            y = np.frombuffer(res.stdout[:raw_len], dtype=np.float32)
            n_frames = len(y) // hop
            frames = y[: n_frames * hop].reshape(n_frames, hop)
            rms = np.sqrt(np.mean(frames * frames, axis=1)).tolist()
        except ImportError:
            samples = struct.unpack(f"<{raw_len // 4}f", res.stdout[:raw_len])
            n_frames = len(samples) // hop
            rms = []
            for f_i in range(n_frames):
                seg = samples[f_i * hop : (f_i + 1) * hop]
                rms.append(math.sqrt(sum(v * v for v in seg) / len(seg)))
        peak = max(rms) if rms else 1.0
        peak = peak if peak > 1e-6 else 1.0
        norm_rms = [float(v / peak) for v in rms]
        times = [clip_start + i * (hop / float(sr)) for i in range(len(norm_rms))]
        return times, norm_rms
    except Exception:
        return None


def energy_align(manifest: dict[str, Any], audio_path: Path) -> bool:
    """Offline vocal-formant (280-3400Hz) onset & burst alignment using FFmpeg only."""
    lines = manifest.get("lyrics", [])
    if not lines:
        return False

    track = manifest.get("track", {})
    duration = float(track.get("duration_sec", 30.0) or 30.0)
    clip_start = max(0.0, float(track.get("clip_start", 0.0) or 0.0))
    clip_end = float(track.get("clip_end", duration) or duration)
    if clip_end <= clip_start:
        clip_start, clip_end = 0.0, duration

    # Focus on lines overlapping the active clip window; if none do, map all lines into it
    active_idxs = [
        i
        for i, ln in enumerate(lines)
        if float(ln.get("end", 0.0)) > clip_start + 0.05 and float(ln.get("start", 0.0)) < clip_end - 0.05
    ]
    if not active_idxs:
        active_idxs = list(range(len(lines)))
        span = max(len(lines) * 1.1, clip_end - clip_start)
        step = span / len(lines)
        for pos, i in enumerate(active_idxs):
            lines[i]["start"] = round(clip_start + pos * step, 3)
            lines[i]["end"] = round(min(clip_end, clip_start + (pos + 1) * step), 3)

    env = _decode_vocal_envelope_40hz(audio_path, clip_start, clip_end)
    if env is not None:
        times, rms = env
        flux = [0.0] + [max(0.0, rms[j] - rms[j - 1]) for j in range(1, len(rms))]
        noise_floor = max(0.08, (sum(rms) / max(1, len(rms))) * 0.45)

        prev_speak_end = clip_start
        for k_pos, li in enumerate(active_idxs):
            line = lines[li]
            nominal_s = max(clip_start, float(line["start"]))
            next_nom = float(lines[active_idxs[k_pos + 1]]["start"]) if k_pos + 1 < len(active_idxs) else clip_end
            lo_bound = max(clip_start, prev_speak_end + 0.06, nominal_s - 0.65)
            hi_bound = min(clip_end - 0.40, next_nom - 0.45, nominal_s + 0.65)
            if hi_bound > lo_bound:
                best_t = nominal_s
                best_score = -1.0
                for t_val, f_val, r_val in zip(times, flux, rms):
                    if lo_bound <= t_val <= hi_bound:
                        dist_pen = abs(t_val - nominal_s) * 0.12
                        score = (f_val * 0.72 + r_val * 0.28) - dist_pen
                        if score > best_score:
                            best_score = score
                            best_t = t_val
                line["start"] = round(best_t, 3)

            # Estimate vocal burst end within [start + min_nat, min(next_bound, start + max_nat)]
            words = line.get("words", [])
            if not words:
                words = [{"text": tok, "start": line["start"], "end": line["end"], "emphasis": False} for tok in (line.get("text") or "").split()]
            syls = [estimate_syllables(w["text"]) for w in words] or [2]
            nat_dur = max(0.95, sum(syls) * 0.30 + 0.30)
            upper_end = min(clip_end, float(lines[active_idxs[k_pos + 1]]["start"]) if k_pos + 1 < len(active_idxs) else clip_end)
            burst_end = min(upper_end, line["start"] + nat_dur)

            # Refine burst end by finding sustained vocal dip (>175ms below noise floor) after start + 0.55s
            silence_run = 0
            for t_val, r_val in zip(times, rms):
                if t_val < line["start"] + 0.55:
                    continue
                if t_val >= min(upper_end, line["start"] + nat_dur * 1.15):
                    break
                if r_val < noise_floor:
                    silence_run += 1
                    if silence_run >= 7:  # 175ms @ 40Hz
                        burst_end = max(line["start"] + 0.55, t_val - 0.12)
                        break
                else:
                    silence_run = 0

            speak_span = max(0.40, min(burst_end - line["start"], max(0.45, (upper_end - line["start"]) * 0.94)))
            weights = [
                (estimate_syllables(w["text"]) + 0.25 * len(w["text"])) for w in words
            ]
            # Modulate word span mildly by local vocal energy inside word slice
            total_w = sum(weights) or 1.0
            cursor = float(line["start"])
            for w, wt in zip(words, weights):
                wdur = speak_span * (wt / total_w)
                w["start"] = round(cursor, 3)
                w["end"] = round(min(upper_end, max(cursor + 0.07, cursor + wdur)), 3)
                cursor = w["end"]
            line["words"] = words
            line["speak_end"] = round(words[-1]["end"], 3) if words else round(line["start"] + speak_span, 3)
            prev_speak_end = float(line["speak_end"])

    # Normalize sequential line end boundaries across entire manifest and repace safely
    duration = _ensure_manifest_duration(manifest, lines)
    for i, line in enumerate(lines):
        next_start = float(lines[i + 1]["start"]) if i + 1 < len(lines) else duration
        line["end"] = round(min(duration, max(float(line["start"]) + 0.35, next_start)), 3)
        if "speak_end" in line:
            line["speak_end"] = round(min(float(line["end"]), max(float(line["start"]) + 0.25, float(line["speak_end"]))), 3)
    if env is None:
        repace_vocals(manifest)
    return True


def audit_manifest(manifest: dict[str, Any]) -> None:
    """Print human-readable timing table and highlight potential sync issues."""
    track = manifest.get("track", {})
    c_start = float(track.get("clip_start", 0.0))
    c_end = float(track.get("clip_end", track.get("duration_sec", 0.0)))
    print(f"Track: {track.get('artist')} - {track.get('title')} | Window: {c_start:.2f}s -> {c_end:.2f}s")
    print("-" * 86)
    for line in manifest.get("lyrics", []):
        st = float(line["start"])
        se = float(line.get("speak_end", line["end"]))
        en = float(line["end"])
        in_win = "IN " if (en > c_start and st < c_end) else "OUT"
        flag = ""
        if (en - st) > 6.0 and (se - st) > 5.0:
            flag = " [WARN: slow typing span -> run --repace]"
        elif (en - st) < 0.4:
            flag = " [WARN: very short line]"
        print(f"#{line['index']:02d} [{in_win}] {st:6.2f}s -> {se:6.2f}s (hold {en:6.2f}s) | {line['text']}{flag}")


def main() -> int:
    parser = argparse.ArgumentParser(description="Audit, shift, repace, or Whisper-align song_manifest.json lyrics.")
    parser.add_argument("manifest", type=Path, help="Path to song_manifest.json.")
    parser.add_argument("--audit", action="store_true", help="Print timing audit table.")
    parser.add_argument("--offset", type=float, default=0.0, help="Global shift in seconds (+ delays, - advances).")
    parser.add_argument("--anchor-line", type=int, help="Line index to lock onto --anchor-time.")
    parser.add_argument("--anchor-time", type=float, help="Target timestamp in seconds for --anchor-line.")
    parser.add_argument("--repace", action="store_true", help="Clamp speak_end and word timings to natural vocal pace.")
    parser.add_argument("--whisper-align", action="store_true", help="Force-align lyrics using faster-whisper/whisper (auto-falls back to --energy-align offline).")
    parser.add_argument("--energy-align", action="store_true", help="Offline FFmpeg vocal-formant (280-3400Hz) phrase & word alignment.")
    parser.add_argument("--audio", type=Path, help="Audio path (required with --whisper-align or --energy-align).")
    parser.add_argument("--model", type=str, default="base", help="Whisper model size (tiny/base/small).")
    parser.add_argument("--device", type=str, default="auto", choices=["auto", "cpu", "cuda"], help="Whisper compute device.")
    parser.add_argument("--full-track-whisper", action="store_true", help="Transcribe entire track instead of clip window.")
    parser.add_argument("--out", type=Path, help="Output manifest path (defaults to in-place overwrite).")
    parser.add_argument("--cuda-worker-audio", type=Path, help=argparse.SUPPRESS)
    parser.add_argument("--cuda-worker-out", type=Path, help=argparse.SUPPRESS)
    args = parser.parse_args()

    if args.cuda_worker_audio and args.cuda_worker_out:
        sw, sl = _transcribe_with_faster_whisper(args.cuda_worker_audio, args.model, "cuda", "float16")
        args.cuda_worker_out.write_text(
            json.dumps({"spoken_words": sw, "seg_lines": sl}, ensure_ascii=False),
            encoding="utf-8",
        )
        return 0

    manifest = json.loads(args.manifest.read_text(encoding="utf-8"))
    modified = False

    if args.anchor_line is not None and args.anchor_time is not None:
        lines = manifest.get("lyrics", [])
        if 0 <= args.anchor_line < len(lines):
            delta = args.anchor_time - float(lines[args.anchor_line]["start"])
            kept = shift_manifest(manifest, delta)
            print(f"[sync] Anchored line #{args.anchor_line} -> {args.anchor_time:.2f}s (delta {delta:+.3f}s, {kept} lines kept)")
            modified = True
        else:
            print(f"[error] --anchor-line {args.anchor_line} out of range (0..{len(lines)-1})", file=sys.stderr)
            return 1

    if args.offset != 0.0:
        kept = shift_manifest(manifest, args.offset)
        print(f"[sync] Shifted all lyrics by {args.offset:+.3f}s ({kept} lines kept)")
        modified = True

    whisper_ok = False
    energy_ok = False
    if args.whisper_align:
        if not args.audio or not args.audio.exists():
            print("[error] Provide valid --audio path for --whisper-align.", file=sys.stderr)
            return 1
        if whisper_align(
            manifest,
            args.audio,
            model_size=args.model,
            device_pref=args.device,
            full_track=args.full_track_whisper,
        ):
            print("[sync] Whisper forced alignment completed.")
            whisper_ok = True
            modified = True
        elif manifest.get("lyrics") and energy_align(manifest, args.audio):
            print("[sync] Whisper unavailable/offline -> aligned lyrics to vocal-formant energy via FFmpeg.")
            energy_ok = True
            modified = True
        else:
            print("[whisper] Skipped or no vocals detected; keeping existing timings.")

    if args.energy_align and not whisper_ok and not energy_ok:
        if not args.audio or not args.audio.exists():
            print("[error] Provide valid --audio path for --energy-align.", file=sys.stderr)
            return 1
        if energy_align(manifest, args.audio):
            print("[sync] Offline vocal-formant energy alignment completed.")
            energy_ok = True
            modified = True

    if args.repace and not whisper_ok and not energy_ok:
        repace_vocals(manifest)
        print("[sync] Repaced vocal speak_end & word slots.")
        modified = True

    if modified:
        out_path = args.out or args.manifest
        out_path.write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")
        print(f"[saved] {out_path}")

    if args.audit or not modified:
        audit_manifest(manifest)

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
