#!/usr/bin/env python3
"""
acquire_audio.py - Acquire local or searched audio tracks and synced .lrc lyrics.

Supports:
  1. Inspecting a local audio file (.mp3, .wav, .m4a, .flac, .ogg) and fetching
     matching synced lyrics from LRCLIB (https://lrclib.net).
  2. Searching for a song by query ("Artist - Title") to fetch synced lyrics
     and download/preview audio via yt-dlp or iTunes Search API fallback.
"""

from __future__ import annotations

import argparse
import json
import re
import shutil
import subprocess
import sys
import urllib.parse
import urllib.request
from pathlib import Path
from typing import Any


LRCLIB_SEARCH_URL = "https://lrclib.net/api/search"
ITUNES_SEARCH_URL = "https://itunes.apple.com/search"
USER_AGENT = "LyricCodeStudio/1.0 (https://github.com/lyric-code-studio)"
URL_PREFIX_RE = re.compile(r"^https?://", re.I)
DIRECT_AUDIO_EXTS = (".mp3", ".m4a", ".wav", ".flac", ".ogg", ".opus")
LRC_TS_CHECK_RE = re.compile(r"\[\d{1,2}:\d{2}")


def http_get_json(url: str, timeout: int = 15) -> Any:
    """Perform a simple GET request returning decoded JSON."""
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return json.loads(resp.read().decode("utf-8"))


def download_file(url: str, dest: Path, timeout: int = 30) -> Path:
    """Download a binary file from URL to destination path."""
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=timeout) as resp, dest.open("wb") as fh:
        shutil.copyfileobj(resp, fh)
    return dest


def fetch_lrclib_lyrics(query: str, duration_sec: float | None = None) -> tuple[dict[str, Any] | None, str]:
    """Search LRCLIB for synced or plain lyrics matching query, returning (data, status)."""
    encoded = urllib.parse.urlencode({"q": query})
    url = f"{LRCLIB_SEARCH_URL}?{encoded}"
    try:
        results = http_get_json(url)
    except Exception as exc:
        print(f"[warn] LRCLIB lookup failed: {exc}", file=sys.stderr)
        return None, "unreachable"

    if not isinstance(results, list) or not results:
        return None, "not_found"

    # Prefer entries with syncedLyrics and closest duration if provided
    def score(item: dict[str, Any]) -> tuple[int, float]:
        has_synced = 1 if item.get("syncedLyrics") else 0
        dur = item.get("duration") or 0
        diff = abs(float(dur) - duration_sec) if duration_sec else 0.0
        return (has_synced, -diff)

    best = max(results, key=score)
    return {
        "trackName": best.get("trackName"),
        "artistName": best.get("artistName"),
        "albumName": best.get("albumName"),
        "duration": best.get("duration"),
        "syncedLyrics": best.get("syncedLyrics"),
        "plainLyrics": best.get("plainLyrics"),
    }, "ok"


def extract_slug_hint(url: str) -> dict[str, str]:
    """Infer readable artist/title hints from a track URL path when offline."""
    parsed = urllib.parse.urlparse(url)
    segs = [urllib.parse.unquote(s).strip() for s in parsed.path.split("/") if s.strip()]
    clean_seg = lambda s: re.sub(r"-\d{5,}$", "", s).replace("-", " ").replace("_", " ").strip()
    if len(segs) >= 2:
        artist_hint = clean_seg(segs[-2])
        title_hint = clean_seg(segs[-1])
    elif segs:
        artist_hint = ""
        title_hint = clean_seg(segs[-1])
    else:
        artist_hint, title_hint = "", ""
    query_hint = " ".join(p for p in (artist_hint, title_hint) if p).strip()
    return {
        "artist_hint": artist_hint,
        "title_hint": title_hint,
        "query_hint": query_hint,
    }


def probe_media_ffprobe(audio_path: Path) -> dict[str, Any]:
    """Extract duration and ID3/MP4 format tags (title, artist, album, lyrics) via ffprobe."""
    info: dict[str, Any] = {}
    ffprobe = shutil.which("ffprobe")
    if ffprobe and audio_path.exists():
        try:
            raw = subprocess.check_output(
                [
                    ffprobe,
                    "-v",
                    "error",
                    "-show_entries",
                    "format=duration:format_tags",
                    "-of",
                    "json",
                    str(audio_path),
                ],
                text=True,
                stderr=subprocess.DEVNULL,
            )
            payload = json.loads(raw) if raw.strip() else {}
            fmt = payload.get("format", {})
            if fmt.get("duration") is not None:
                info["duration_sec"] = float(fmt["duration"])
            raw_tags = fmt.get("tags") or {}
            tags = {str(k).lower(): str(v).strip() for k, v in raw_tags.items() if v is not None and str(v).strip()}
            if tags.get("title"):
                info["title"] = tags["title"]
            artist = tags.get("artist") or tags.get("album_artist") or tags.get("performer")
            if artist:
                info["artist"] = artist
            if tags.get("album"):
                info["album"] = tags["album"]
            for k, v in tags.items():
                if k in ("lyrics", "unsyncedlyrics", "uslt") or k.startswith(("lyrics-", "lyrics:", "uslt")):
                    info["embedded_lyrics"] = v
                    break
        except Exception:
            pass
    if "duration_sec" not in info:
        dur = probe_duration_ffprobe(audio_path)
        if dur is not None:
            info["duration_sec"] = dur
    return info


def download_url_audio(url: str, out_dir: Path) -> tuple[Path | None, dict[str, Any]]:
    """Download audio from SoundCloud/YouTube/TikTok via yt-dlp or direct HTTP audio fallback."""
    slug_meta = extract_slug_hint(url)
    ytdlp = shutil.which("yt-dlp")
    if ytdlp:
        output_tpl = str(out_dir / "audio.%(ext)s")
        cmd = [
            ytdlp,
            url,
            "--no-playlist",
            "-x",
            "--audio-format",
            "mp3",
            "--audio-quality",
            "0",
            "--write-info-json",
            "-o",
            output_tpl,
        ]
        try:
            res = subprocess.run(cmd, capture_output=True, text=True, timeout=120)
            audio_found: Path | None = None
            for cand in sorted(out_dir.glob("audio.*")):
                if cand.suffix.lower() not in (".json", ".part", ".ytdl") and cand.is_file():
                    audio_found = cand
                    break
            meta: dict[str, Any] = {"source": "yt-dlp-url", **slug_meta}
            for ij in sorted(out_dir.glob("audio*.info.json")):
                try:
                    info_data = json.loads(ij.read_text(encoding="utf-8"))
                    title = info_data.get("track") or info_data.get("title")
                    artist = info_data.get("artist") or info_data.get("uploader") or info_data.get("creator")
                    if title:
                        meta["title"] = str(title).strip()
                    if artist:
                        meta["artist"] = str(artist).strip()
                    if info_data.get("album"):
                        meta["album"] = str(info_data["album"]).strip()
                    if info_data.get("thumbnail"):
                        meta["artwork_url"] = str(info_data["thumbnail"]).strip()
                except Exception:
                    pass
                finally:
                    ij.unlink(missing_ok=True)
            if audio_found is not None and audio_found.exists():
                return audio_found, meta
            err_tail = (res.stderr or res.stdout or "").strip()[-240:]
            if err_tail:
                print(f"[warn] yt-dlp URL download unavailable: {err_tail}", file=sys.stderr)
        except Exception as exc:
            print(f"[warn] yt-dlp URL download failed: {exc}", file=sys.stderr)

    # Direct HTTP audio link fallback (when URL itself points to mp3/m4a/wav/etc.)
    parsed_path = urllib.parse.urlparse(url).path.lower()
    ext_cand = next((ext for ext in DIRECT_AUDIO_EXTS if parsed_path.endswith(ext)), "")
    try:
        req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
        with urllib.request.urlopen(req, timeout=20) as resp:
            ctype = str(resp.headers.get("Content-Type") or "").lower()
            if ctype.startswith("audio/") or ext_cand:
                ext = ext_cand or (".m4a" if "mp4" in ctype else ".mp3")
                dest = out_dir / f"audio{ext}"
                with dest.open("wb") as fh:
                    shutil.copyfileobj(resp, fh)
                if dest.exists() and dest.stat().st_size > 1024:
                    return dest, {"source": "direct_url", **slug_meta}
    except Exception as exc:
        print(f"[warn] Direct URL fetch failed: {exc}", file=sys.stderr)

    return None, {"network_blocked": True, **slug_meta}


def probe_duration_ffprobe(audio_path: Path) -> float | None:
    """Return audio duration in seconds using ffprobe if available."""
    ffprobe = shutil.which("ffprobe")
    if not ffprobe:
        return None
    cmd = [
        ffprobe,
        "-v",
        "error",
        "-show_entries",
        "format=duration",
        "-of",
        "default=noprint_wrappers=1:nokey=1",
        str(audio_path),
    ]
    try:
        out = subprocess.check_output(cmd, text=True, stderr=subprocess.DEVNULL).strip()
        return float(out) if out else None
    except Exception:
        return None


def extract_embedded_cover(audio_path: Path, out_dir: Path) -> Path | None:
    """Extract embedded ID3/MP4 album cover art to cover.jpg via FFmpeg if present."""
    ffmpeg = shutil.which("ffmpeg")
    if not ffmpeg or not audio_path.exists():
        return None
    cover_path = out_dir / "cover.jpg"
    try:
        subprocess.run(
            [ffmpeg, "-y", "-v", "error", "-nostdin", "-i", str(audio_path), "-an", "-vcodec", "mjpeg", "-frames:v", "1", str(cover_path)],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
            timeout=10,
        )
        if cover_path.exists() and cover_path.stat().st_size > 512:
            return cover_path
    except Exception:
        pass
    return None


def download_via_ytdlp(query: str, out_dir: Path) -> Path | None:
    """Attempt audio download via yt-dlp CLI if installed."""
    ytdlp = shutil.which("yt-dlp")
    if not ytdlp:
        return None

    output_tpl = str(out_dir / "audio.%(ext)s")
    cmd = [
        ytdlp,
        f"ytsearch1:{query} audio",
        "-x",
        "--audio-format",
        "mp3",
        "--audio-quality",
        "0",
        "--no-playlist",
        "-o",
        output_tpl,
    ]
    try:
        subprocess.run(cmd, check=True)
        mp3_path = out_dir / "audio.mp3"
        return mp3_path if mp3_path.exists() else None
    except subprocess.CalledProcessError as exc:
        print(f"[warn] yt-dlp failed ({exc.returncode}); trying fallback.", file=sys.stderr)
        return None


def download_itunes_preview(query: str, out_dir: Path) -> tuple[Path | None, dict[str, Any]]:
    """Fallback: fetch 30-second AAC preview and artwork URL from iTunes Search API."""
    encoded = urllib.parse.urlencode({"term": query, "media": "music", "limit": "1"})
    url = f"{ITUNES_SEARCH_URL}?{encoded}"
    try:
        data = http_get_json(url)
        results = data.get("results", [])
        if not results:
            return None, {}
        item = results[0]
        preview_url = item.get("previewUrl")
        meta = {
            "title": item.get("trackName"),
            "artist": item.get("artistName"),
            "album": item.get("collectionName"),
            "artwork_url": (item.get("artworkUrl100") or "").replace("100x100", "600x600"),
            "source": "itunes_preview_30s",
        }
        if not preview_url:
            return None, meta
        m4a_path = out_dir / "audio_preview.m4a"
        download_file(preview_url, m4a_path)
        return m4a_path, meta
    except Exception as exc:
        print(f"[warn] iTunes preview lookup failed: {exc}", file=sys.stderr)
        return None, {}


def main() -> int:
    parser = argparse.ArgumentParser(description="Acquire audio & synced lyrics for Lyric Code Studio.")
    parser.add_argument("--input", type=str, help="Path to local audio file (.mp3/.wav/.m4a/.flac) or audio URL.")
    parser.add_argument("--url", type=str, help="Direct song/track URL (SoundCloud, YouTube, TikTok, Bandcamp, or audio URL).")
    parser.add_argument("--query", type=str, help="Song search query, e.g. 'Hindia - Evaluasi', or URL.")
    parser.add_argument("--out", type=Path, default=Path("./workspace/media"), help="Output directory.")
    parser.add_argument("--preview-only", action="store_true", help="Force 30s iTunes preview instead of yt-dlp.")
    args = parser.parse_args()

    target_url = args.url
    local_input: Path | None = None
    search_query_arg = args.query
    if args.input:
        if URL_PREFIX_RE.match(args.input):
            target_url = target_url or args.input
        else:
            local_input = Path(args.input)
    if search_query_arg and URL_PREFIX_RE.match(search_query_arg):
        target_url = target_url or search_query_arg
        search_query_arg = None

    if not local_input and not target_url and not search_query_arg:
        parser.error("Provide at least --input, --url, or --query.")

    args.out.mkdir(parents=True, exist_ok=True)
    result_meta: dict[str, Any] = {
        "audio_path": None,
        "lrc_path": None,
        "plain_lyrics_path": None,
        "network_blocked": False,
        "lrclib_status": "skipped",
    }

    audio_path: Path | None = None
    input_stem = ""
    if local_input:
        if not local_input.exists():
            print(f"[error] Input audio not found: {local_input}", file=sys.stderr)
            return 1
        input_stem = local_input.stem
        dest = args.out / f"audio{local_input.suffix.lower()}"
        if local_input.resolve() != dest.resolve():
            shutil.copy2(local_input, dest)
        audio_path = dest
        result_meta["source"] = "local_file"
    elif target_url:
        audio_path, url_meta = download_url_audio(target_url, args.out)
        result_meta.update(url_meta)
    elif search_query_arg:
        if not args.preview_only:
            audio_path = download_via_ytdlp(search_query_arg, args.out)
            if audio_path:
                result_meta["source"] = "yt-dlp"
        if not audio_path:
            audio_path, itunes_meta = download_itunes_preview(search_query_arg, args.out)
            result_meta.update(itunes_meta)
            if not audio_path:
                result_meta["network_blocked"] = True

    if audio_path and audio_path.exists():
        result_meta["audio_path"] = str(audio_path)
        media_info = probe_media_ffprobe(audio_path)
        if media_info.get("duration_sec") is not None:
            result_meta["duration_sec"] = media_info["duration_sec"]
        for key in ("title", "artist", "album"):
            if media_info.get(key) and not result_meta.get(key):
                result_meta[key] = media_info[key]
        if not result_meta.get("title") and input_stem:
            cleaned_stem = input_stem.replace("_", " ").strip()
            if " - " in cleaned_stem:
                a_part, t_part = cleaned_stem.split(" - ", 1)
                result_meta.setdefault("artist", a_part.strip())
                result_meta["title"] = t_part.strip()
            else:
                result_meta["title"] = cleaned_stem
        if media_info.get("embedded_lyrics"):
            emb_lyrics = str(media_info["embedded_lyrics"]).strip()
            if LRC_TS_CHECK_RE.search(emb_lyrics):
                lrc_path = args.out / "lyrics.lrc"
                lrc_path.write_text(emb_lyrics, encoding="utf-8")
                result_meta["lrc_path"] = str(lrc_path)
            else:
                plain_path = args.out / "lyrics_plain.txt"
                plain_path.write_text(emb_lyrics, encoding="utf-8")
                result_meta["plain_lyrics_path"] = str(plain_path)

        cover_path = extract_embedded_cover(audio_path, args.out)
        if cover_path:
            result_meta["artwork_path"] = str(cover_path)
        elif result_meta.get("artwork_url"):
            try:
                dl_cover = args.out / "cover.jpg"
                download_file(str(result_meta["artwork_url"]), dl_cover)
                if dl_cover.exists() and dl_cover.stat().st_size > 512:
                    result_meta["artwork_path"] = str(dl_cover)
            except Exception:
                pass

    search_query = (
        search_query_arg
        or " ".join(p for p in (result_meta.get("artist"), result_meta.get("title")) if p).strip()
        or result_meta.get("query_hint")
        or (input_stem.replace("_", " ").replace("-", " ").strip() if input_stem else "")
    )
    if search_query and not result_meta.get("lrc_path"):
        lrc_data, lrclib_status = fetch_lrclib_lyrics(search_query, result_meta.get("duration_sec"))
        result_meta["lrclib_status"] = lrclib_status
        if lrclib_status == "unreachable":
            result_meta["network_blocked"] = True
        if lrc_data:
            if lrc_data.get("trackName") and not result_meta.get("title"):
                result_meta["title"] = lrc_data["trackName"]
            if lrc_data.get("artistName") and not result_meta.get("artist"):
                result_meta["artist"] = lrc_data["artistName"]
            if lrc_data.get("albumName") and not result_meta.get("album"):
                result_meta["album"] = lrc_data["albumName"]

            if lrc_data.get("syncedLyrics"):
                lrc_path = args.out / "lyrics.lrc"
                lrc_path.write_text(lrc_data["syncedLyrics"], encoding="utf-8")
                result_meta["lrc_path"] = str(lrc_path)
            if lrc_data.get("plainLyrics") and not result_meta.get("plain_lyrics_path"):
                plain_path = args.out / "lyrics_plain.txt"
                plain_path.write_text(lrc_data["plainLyrics"], encoding="utf-8")
                result_meta["plain_lyrics_path"] = str(plain_path)

    if audio_path and audio_path.exists():
        result_meta["status"] = "ready"
        exit_code = 0
    else:
        result_meta["status"] = "audio_unavailable_offline"
        result_meta["hint"] = (
            "Sandbox/network blocked external audio download. Ask the user to upload the audio file "
            "(.mp3/.m4a/.wav) and run acquire_audio.py --input <file> -> Lytune will render 100% offline."
        )
        exit_code = 2

    meta_path = args.out / "acquisition_meta.json"
    meta_path.write_text(json.dumps(result_meta, indent=2, ensure_ascii=False), encoding="utf-8")
    print(json.dumps(result_meta, indent=2, ensure_ascii=False))
    return exit_code


if __name__ == "__main__":
    raise SystemExit(main())
