#!/usr/bin/env python3
"""
render_html_to_mp4.py - Deterministic 60fps headless browser renderer + FFmpeg audio muxer.

Starts a local HTTP server in `--studio-dir`, drives the HTML5 studio's
`window.__LYRIC_STUDIO__.seekTo(timeSec)` hook frame-by-frame via Playwright Chromium,
and encodes PNG frames + original audio into a crisp H.264 MP4 via FFmpeg.

Supports `--keyframes-only` to rapidly export 3-5 PNG stills (intro, verse, chorus)
for visual QA before committing to a full 60fps video render.
"""

from __future__ import annotations

import argparse
import base64
import bisect
import functools
import http.server
import io
import json
import math
import os
import re
import shutil
import socketserver
import subprocess
import sys
import tempfile
import threading
import time
import urllib.parse
from pathlib import Path
from typing import Any


def _probe_nvenc_preset() -> str | None:
    """Return usable h264_nvenc preset style ('p' or 'legacy') or None if NVENC is unavailable."""
    for test_preset, kind in (("p3", "p"), ("fast", "legacy")):
        try:
            res = subprocess.run(
                [
                    "ffmpeg", "-y", "-f", "lavfi", "-i", "color=c=black:s=256x256:d=0.05",
                    "-c:v", "h264_nvenc", "-preset", test_preset, "-pix_fmt", "yuv420p", "-f", "null", "-",
                ],
                capture_output=True,
                timeout=6,
            )
            if res.returncode == 0:
                return kind
        except Exception:
            continue
    return None


def detect_nvenc() -> bool:
    """Return True if FFmpeg h264_nvenc is usable on an available NVIDIA GPU."""
    return _probe_nvenc_preset() is not None


def build_video_codec_args(hwaccel: str, preset: str, crf: int) -> tuple[list[str], str]:
    """Choose NVENC GPU H.264 or CPU libx264 arguments."""
    nv_kind: str | None = None
    if hwaccel == "nvenc":
        nv_kind = _probe_nvenc_preset() or "p"
    elif hwaccel == "auto":
        nv_kind = _probe_nvenc_preset()

    if nv_kind is not None:
        if nv_kind == "p":
            nv_preset = {"veryfast": "p1", "fast": "p3", "medium": "p4"}.get(preset, "p3")
        else:
            nv_preset = {"veryfast": "fast", "fast": "fast", "medium": "medium"}.get(preset, "fast")
        return ["-c:v", "h264_nvenc", "-preset", nv_preset, "-cq", str(crf)], f"h264_nvenc ({nv_preset})"
    return ["-c:v", "libx264", "-preset", preset, "-crf", str(crf)], f"libx264 ({preset})"


def start_static_server(directory: Path, virtual_files: dict[str, Path] | None = None) -> tuple[socketserver.ThreadingTCPServer, int]:
    """Serve studio directory + optional virtual manifest/theme/photo routes without modifying disk."""
    vmap: dict[str, Path] = {}
    for route, fpath in (virtual_files or {}).items():
        if fpath and fpath.exists() and fpath.is_file():
            key = "/" + route.lstrip("/")
            vmap[key] = fpath

    class QuietHandler(http.server.SimpleHTTPRequestHandler):
        def __init__(self, *args, **kwargs):
            super().__init__(*args, directory=str(directory), **kwargs)

        def translate_path(self, path: str) -> str:
            req_path = urllib.parse.unquote(urllib.parse.urlsplit(path).path)
            if req_path in vmap:
                return str(vmap[req_path])
            return super().translate_path(path)

        def log_message(self, format, *args):
            pass

    server = socketserver.ThreadingTCPServer(("127.0.0.1", 0), QuietHandler)
    port = server.server_address[1]
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    return server, port


def resolve_worker_count(requested: int, total_frames: int) -> int:
    """Choose safe parallel Chromium worker count."""
    if total_frames < 90:
        return 1
    if requested > 0:
        return min(requested, max(1, total_frames // 30))
    cpus = os.cpu_count() or 2
    if cpus >= 6 and total_frames >= 600:
        return min(6, cpus)
    return max(2, min(4, cpus))


def _launch_chromium(playwright_obj: Any, launch_args: list[str], channel: str = "") -> Any:
    """Launch Chromium preferring exact channel (e.g. 'chromium' full binary) with safe fallbacks."""
    trials = [channel] if channel else ["", "chromium", "chrome"]
    last_err: Exception | None = None
    for ch in trials:
        try:
            kwargs: dict[str, Any] = {"headless": True, "args": launch_args}
            if ch:
                kwargs["channel"] = ch
            return playwright_obj.chromium.launch(**kwargs)
        except Exception as exc:
            last_err = exc
    raise last_err if last_err is not None else RuntimeError("Failed to launch Chromium.")


def select_chromium_launch_args(playwright_obj: Any, gl_pref: str = "auto") -> tuple[list[str], str, str]:
    """Probe headless Chromium GPU Vulkan/EGL rasterization on Linux NVIDIA hosts with safe CPU fallback."""
    base_args: list[str] = ["--proxy-bypass-list=<-loopback>"]
    if sys.platform != "win32":
        base_args.extend(["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"])

    if gl_pref == "cpu" or sys.platform == "win32" or not shutil.which("nvidia-smi"):
        return base_args, "cpu-raster", ""

    if sys.platform.startswith("linux"):
        if Path("/usr/lib64-nvidia").exists():
            ld_cur = os.environ.get("LD_LIBRARY_PATH", "")
            if "/usr/lib64-nvidia" not in ld_cur.split(":"):
                os.environ["LD_LIBRARY_PATH"] = f"/usr/lib64-nvidia:{ld_cur}" if ld_cur else "/usr/lib64-nvidia"
        if "VK_ICD_FILENAMES" not in os.environ:
            try:
                colab_lib = Path("/usr/lib64-nvidia/libGLX_nvidia.so.0")
                if (
                    colab_lib.exists()
                    and not Path("/usr/share/vulkan/icd.d/nvidia_icd.json").exists()
                    and not Path("/etc/vulkan/icd.d/nvidia_icd.json").exists()
                ):
                    icd_path = Path("/tmp/lytune_nvidia_icd.json")
                    icd_path.write_text(
                        json.dumps(
                            {
                                "file_format_version": "1.0.0",
                                "ICD": {
                                    "library_path": str(colab_lib),
                                    "api_version": "1.3",
                                },
                            }
                        ),
                        encoding="utf-8",
                    )
                    os.environ["VK_ICD_FILENAMES"] = str(icd_path)
            except Exception:
                pass

    vulkan_cands = [
        ("gpu-vulkan", ["--use-gl=angle", "--use-angle=vulkan", "--enable-features=Vulkan", "--enable-webgl", "--enable-gpu-rasterization", "--ignore-gpu-blocklist"]),
        ("gpu-vulkan", ["--use-gl=vulkan", "--enable-features=Vulkan", "--enable-webgl", "--enable-gpu-rasterization", "--ignore-gpu-blocklist"]),
    ]
    egl_cands = [
        ("gpu-egl", ["--use-gl=angle", "--use-angle=gl-egl", "--enable-webgl", "--enable-gpu-rasterization", "--ignore-gpu-blocklist"]),
        ("gpu-egl", ["--use-gl=egl", "--enable-webgl", "--enable-gpu-rasterization", "--ignore-gpu-blocklist"]),
    ]
    if gl_pref == "vulkan":
        gpu_candidates = vulkan_cands
    elif gl_pref == "egl":
        gpu_candidates = egl_cands
    else:
        gpu_candidates = vulkan_cands + egl_cands

    for tag, cand in gpu_candidates:
        probe_args = base_args + cand
        for ch in ("chromium", ""):
            browser = None
            try:
                browser = _launch_chromium(playwright_obj, probe_args, channel=ch)
                page = browser.new_page(viewport={"width": 128, "height": 128})
                page.set_content("<canvas id='c' width='64' height='64'></canvas>")
                renderer = page.evaluate(
                    """() => {
                        const c = document.getElementById('c');
                        const gl = c.getContext('webgl2') || c.getContext('webgl');
                        if (!gl) return '';
                        const dbg = gl.getExtension('WEBGL_debug_renderer_info');
                        return dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '') : String(gl.getParameter(gl.RENDERER) || '');
                    }"""
                )
                shot = page.screenshot(type="jpeg", quality=60)
                browser.close()
                browser = None
                low = (renderer or "").lower()
                is_sw = any(k in low for k in ("swiftshader", "llvmpipe", "softpipe", "microsoft basic"))
                if renderer and not is_sw and len(shot) > 100:
                    ch_lbl = f" [{ch or 'headless-shell'}]"
                    return probe_args, f"{tag} ({renderer[:42]}){ch_lbl}", ch
            except Exception:
                if browser is not None:
                    try:
                        browser.close()
                    except Exception:
                        pass
    return base_args, "cpu-raster", ""


def _render_frame_slice(
    playwright_obj: Any,
    url: str,
    width: int,
    height: int,
    fps: int,
    clip_start: float,
    start_frame: int,
    end_frame: int,
    ffmpeg_cmd: list[str],
    launch_args: list[str],
    jpeg_quality: int,
    no_cdp: bool,
    progress_cb: Any = None,
    chrome_channel: str = "",
) -> None:
    """Render frames [start_frame, end_frame) in a single Chromium instance piped to FFmpeg."""
    browser = _launch_chromium(playwright_obj, launch_args, channel=chrome_channel)
    try:
        page = browser.new_page(viewport={"width": width, "height": height}, device_scale_factor=1)
        page.goto(url, wait_until="domcontentloaded")
        page.wait_for_function("() => window.__LYRIC_STUDIO__ && window.__LYRIC_STUDIO__.ready === true")
        page.evaluate("() => Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1200))])")

        cdp = None
        if not no_cdp:
            try:
                cdp = page.context.new_cdp_session(page)
            except Exception:
                cdp = None

        proc = subprocess.Popen(ffmpeg_cmd, stdin=subprocess.PIPE, stderr=subprocess.PIPE)
        assert proc.stdin is not None
        tick_every = max(1, min(fps, 15))
        since_tick = 0
        for frame_idx in range(start_frame, end_frame):
            t = clip_start + (frame_idx / fps)
            page.evaluate("t => window.__LYRIC_STUDIO__.seekTo(t)", t)
            if cdp is not None:
                res = cdp.send("Page.captureScreenshot", {"format": "jpeg", "quality": jpeg_quality})
                frame_bytes = base64.b64decode(res["data"])
            else:
                frame_bytes = page.screenshot(type="jpeg", quality=jpeg_quality)
            proc.stdin.write(frame_bytes)
            since_tick += 1
            if since_tick >= tick_every:
                if progress_cb is not None:
                    progress_cb(since_tick)
                since_tick = 0
        if since_tick > 0 and progress_cb is not None:
            progress_cb(since_tick)
        proc.stdin.close()
        err_bytes = proc.stderr.read() if proc.stderr is not None else b""
        ret = proc.wait()
        if ret != 0:
            err_txt = err_bytes.decode("utf-8", errors="ignore").strip()
            raise RuntimeError(f"FFmpeg pipe failed ({ret}): {err_txt[-500:]}")
    finally:
        browser.close()


def _hex_rgb(hex_color: str, fallback: tuple[int, int, int] = (20, 24, 34)) -> tuple[int, int, int]:
    cleaned = str(hex_color or "").strip().lstrip("#")
    if len(cleaned) != 6:
        return fallback
    try:
        return int(cleaned[0:2], 16), int(cleaned[2:4], 16), int(cleaned[4:6], 16)
    except ValueError:
        return fallback


def _blend_rgb(c1: tuple[int, int, int], c2: tuple[int, int, int], t: float) -> tuple[int, int, int]:
    u = max(0.0, min(1.0, t))
    return (
        int(c1[0] + (c2[0] - c1[0]) * u),
        int(c1[1] + (c2[1] - c1[1]) * u),
        int(c1[2] + (c2[2] - c1[2]) * u),
    )


def _load_font_family(size: int, kind: str = "sans_bold"):
    from PIL import ImageFont  # type: ignore

    mono_candidates = [
        "C:/Windows/Fonts/consolab.ttf" if "bold" in kind else "C:/Windows/Fonts/consola.ttf",
        "C:/Windows/Fonts/lucon.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf" if "bold" in kind else "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationMono-Bold.ttf",
        "/System/Library/Fonts/Menlo.ttc",
    ]
    sans_candidates = [
        "C:/Windows/Fonts/segoeuib.ttf" if "bold" in kind else "C:/Windows/Fonts/segoeui.ttf",
        "C:/Windows/Fonts/arialbd.ttf" if "bold" in kind else "C:/Windows/Fonts/arial.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if "bold" in kind else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if "bold" in kind else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
        "/System/Library/Fonts/Helvetica.ttc",
    ]
    pool = mono_candidates if "mono" in kind else sans_candidates
    for fp in pool:
        if Path(fp).exists():
            try:
                return ImageFont.truetype(fp, size=size)
            except Exception:
                continue
    try:
        return ImageFont.load_default(size=size)
    except TypeError:
        return ImageFont.load_default()


def _wrap_text(draw: Any, text: str, font: Any, max_width: int) -> list[str]:
    words = text.split()
    if not words:
        return []
    lines: list[str] = []
    cur = words[0]
    for w in words[1:]:
        cand = f"{cur} {w}"
        bbox = draw.textbbox((0, 0), cand, font=font)
        if (bbox[2] - bbox[0]) <= max_width:
            cur = cand
        else:
            lines.append(cur)
            cur = w
    lines.append(cur)
    return lines


def _compute_synced_code_chars(code_str: str, line: dict[str, Any] | None, t: float) -> int:
    """Match HTML Studio's prefix lead-in + word-timestamp-locked code typing curve."""
    if not code_str or not line:
        return 0
    l_start = float(line.get("start", 0.0))
    speak_end = float(line.get("speak_end", line.get("end", l_start + 2.0)))
    if t <= l_start:
        return 0
    if t >= speak_end:
        return len(code_str)
    lead_m = re.match(r"^(\s*(?:(?:await|return|const|let|var|if|for|while)\s+|[+-]\s*))", code_str)
    lead_len = min(len(code_str), lead_m.end()) if lead_m else 0
    prefix_frac = lead_len / max(1, len(code_str))
    words = [w for w in line.get("words", []) if str(w.get("text", "")).strip()]
    if words:
        w_idx = len(words) - 1
        frac_in_word = 1.0
        for idx, w in enumerate(words):
            ws = float(w.get("start", l_start))
            we = max(ws + 0.05, float(w.get("end", speak_end)))
            if t < ws:
                w_idx = max(0, idx - 1)
                frac_in_word = 1.0 if idx > 0 else 0.0
                break
            if ws <= t <= we:
                w_idx = idx
                frac_in_word = (t - ws) / (we - ws)
                break
        if t < float(words[0].get("start", l_start)):
            pre_span = max(0.08, float(words[0].get("start", l_start)) - l_start)
            prog = ((t - l_start) / pre_span) * prefix_frac
        else:
            speech_prog = (w_idx + frac_in_word) / len(words)
            prog = prefix_frac + speech_prog * (1.0 - prefix_frac)
    else:
        prog = (t - l_start) / max(0.35, speak_end - l_start)
    return max(0, min(len(code_str), int(round(max(0.0, min(1.0, prog)) * len(code_str)))))


def _resolve_photo_path(args: argparse.Namespace, manifest: dict[str, Any]) -> Path | None:
    if args.photo and args.photo.exists():
        return args.photo
    photo_name = str(manifest.get("track", {}).get("photo_file") or "").strip()
    cands = []
    if photo_name:
        cands.extend([args.studio_dir / photo_name, args.manifest.parent / photo_name, args.audio.parent / photo_name])
    cands.extend([args.audio.parent / "cover.jpg", args.manifest.parent / "cover.jpg", args.studio_dir / "cover.jpg"])
    return next((c for c in cands if c.exists() and c.is_file()), None)


def _variant_archetype(variant_id: str) -> str:
    v = variant_id.lower()
    if v == "wrapped-tempo":
        return "audio_hud"
    if v == "wrapped-echo":
        return "social_card"
    photo_keys = (
        "wrapped", "lockscreen", "apple-music-sing", "vogue", "photocard", "digicam",
        "kodak", "scrapbook", "newspaper", "vinyl", "museum", "canvas-loop", "polaroid",
        "couple-chat", "festival-tour", "vhs-", "cd-jewel", "pinterest", "cinema-imax",
        "spotify-code-card", "cassette", "cinema-pause", "cinema-letterbox",
    )
    viz_keys = ("equalizer", "oscilloscope", "waveform", "radar", "orb", "donut", "cube", "matrix-hacker", "sniper", "htop", "pcb", "blender", "drum", "piano")
    chat_keys = ("imessage", "whatsapp", "discord", "slack", "tiktok", "instagram", "search", "karaoke", "ai-chat", "spotlight", "notification", "lyrics-")
    if any(k in v for k in photo_keys):
        return "photo_stage"
    if any(k in v for k in viz_keys):
        return "audio_hud"
    if any(k in v for k in chat_keys):
        return "social_card"
    return "ide_code"


def render_with_ffmpeg_lavfi(args: argparse.Namespace, clip_start: float, clip_duration: float) -> int:
    """Last-resort zero-dependency pure-FFmpeg visualizer fallback when neither Playwright nor Pillow exist."""
    if args.keyframes_only:
        out_dir = args.out if args.out.suffix == "" else args.out.parent / "keyframes"
        out_dir.mkdir(parents=True, exist_ok=True)
        for idx, name in enumerate(("01_scene_a", "02_scene_b", "03_scene_c", "04_scene_d", "05_scene_e")):
            subprocess.run(
                [
                    "ffmpeg", "-y", "-ss", f"{clip_start + idx * (clip_duration * 0.18):.3f}", "-i", str(args.audio),
                    "-filter_complex", f"[0:a]showwavespic=s={args.width}x{args.height}:colors=0x38bdf8|0xf472b6[v]",
                    "-map", "[v]", "-frames:v", "1", str(out_dir / f"{name}.png"),
                ],
                check=True, capture_output=True,
            )
        return 0
    args.out.parent.mkdir(parents=True, exist_ok=True)
    vcodec_args, _ = build_video_codec_args(args.hwaccel, args.preset, args.crf)
    subprocess.run(
        [
            "ffmpeg", "-y", "-ss", f"{clip_start:.3f}", "-t", f"{clip_duration:.3f}", "-i", str(args.audio),
            "-filter_complex", f"[0:a]showwaves=s={args.width}x{args.height}:mode=cline:rate={args.fps}:colors=0x38bdf8|0xf472b6,format=yuv420p[v]",
            "-map", "[v]", "-map", "0:a", *vcodec_args, "-c:a", "aac", "-b:a", "256k", "-shortest", str(args.out),
        ],
        check=True,
    )
    return 0


def render_with_pillow(
    args: argparse.Namespace,
    manifest: dict[str, Any],
    clip_start: float,
    clip_duration: float,
) -> int:
    """Render song_manifest.json deterministically via Pillow + FFmpeg (0 Chromium required)."""
    try:
        from PIL import Image, ImageDraw, ImageEnhance, ImageFilter  # type: ignore
    except ImportError:
        print("[fallback] Pillow missing -> using pure-FFmpeg waveform fallback.", flush=True)
        return render_with_ffmpeg_lavfi(args, clip_start, clip_duration)

    art = json.loads(json.dumps(manifest.get("art_direction", {})))
    theme_id = args.theme or str(art.get("theme") or "vscode-neon-tokyo")
    fx_mode = args.fx if args.fx != "none" else str(art.get("fx") or "none")
    if args.theme:
        themes_src = Path(__file__).resolve().parent.parent / "assets" / "themes.json"
        if themes_src.exists():
            all_themes = json.loads(themes_src.read_text(encoding="utf-8"))
            if theme_id in all_themes:
                art["palette"] = all_themes[theme_id].get("palette", art.get("palette", {}))

    pal = art.get("palette", {})
    syn = pal.get("syntax", {})
    c_bg = _hex_rgb(pal.get("bg", "#0d1117"), (13, 17, 23))
    c_surf = _hex_rgb(pal.get("surface", "#161b22"), (22, 27, 34))
    c_text = _hex_rgb(pal.get("text", "#e6edf3"), (230, 237, 243))
    c_acc = _hex_rgb(pal.get("accent", "#58a6ff"), (88, 166, 255))
    c_sec = _hex_rgb(pal.get("secondary_accent", pal.get("accent", "#f472b6")), (244, 114, 182))
    c_mut = _hex_rgb(pal.get("muted", "#8b949e"), (139, 148, 158))
    c_kw = _hex_rgb(syn.get("kw", pal.get("secondary_accent", "#c678dd")), c_sec)
    c_fn = _hex_rgb(syn.get("fn", pal.get("accent", "#61afef")), c_acc)
    c_str = _hex_rgb(syn.get("str", "#98c379"), (152, 195, 121))
    c_num = _hex_rgb(syn.get("num", "#d19a66"), (209, 154, 102))

    W, H = int(args.width), int(args.height)
    scale = min(W / 1080.0, H / 1920.0) if H >= W else min(W / 1920.0, H / 1080.0)
    scale = max(0.55, scale)

    f_title = _load_font_family(int(round(36 * scale)), "sans_bold")
    f_meta = _load_font_family(int(round(24 * scale)), "sans")
    f_lyric = _load_font_family(int(round(58 * scale)), "sans_bold")
    f_lyric_sm = _load_font_family(int(round(34 * scale)), "sans")
    f_code = _load_font_family(int(round(31 * scale)), "mono_bold")
    f_code_sm = _load_font_family(int(round(23 * scale)), "mono")
    f_hud = _load_font_family(int(round(21 * scale)), "mono_bold")

    track = manifest.get("track", {})
    title_str = str(track.get("title") or "Untitled Track")
    artist_str = str(track.get("artist") or "Unknown Artist")
    analysis = manifest.get("audio_analysis", {})
    bpm = float(analysis.get("bpm", 120.0) or 120.0)
    beats = [float(b) for b in analysis.get("beats", [])]
    env_pts = analysis.get("energy_envelope", [])
    env_t = [float(p["t"]) for p in env_pts]
    env_e = [float(p["e"]) for p in env_pts]
    lyrics = manifest.get("lyrics", [])

    def energy_at(t_sec: float) -> float:
        if not env_t:
            return 0.45 + 0.25 * abs(math.sin(t_sec * (bpm / 60.0) * math.pi))
        i = bisect.bisect_left(env_t, t_sec)
        if i <= 0:
            return env_e[0]
        if i >= len(env_t):
            return env_e[-1]
        t0, t1 = env_t[i - 1], env_t[i]
        u = (t_sec - t0) / max(1e-5, t1 - t0)
        return env_e[i - 1] + (env_e[i] - env_e[i - 1]) * u

    def beat_pulse_at(t_sec: float) -> float:
        if not beats:
            beat_dur = 60.0 / max(40.0, bpm)
            phase = (t_sec % beat_dur) / beat_dur
            return math.exp(-phase * 5.0)
        i = bisect.bisect_left(beats, t_sec)
        d = min(
            abs(beats[i] - t_sec) if i < len(beats) else 9.0,
            abs(t_sec - beats[i - 1]) if i > 0 else 9.0,
        )
        return max(0.0, math.exp(-d * 9.5))

    def active_lyric_idx(t_sec: float) -> int:
        if not lyrics:
            return -1
        for idx, ln in enumerate(lyrics):
            if float(ln.get("start", 0.0)) <= t_sec < float(ln.get("end", 0.0)):
                return idx
        if t_sec < float(lyrics[0].get("start", 0.0)):
            return 0 if (float(lyrics[0]["start"]) - t_sec) <= 1.2 else -1
        return len(lyrics) - 1

    # Pre-build background surface (with blurred custom photo / album cover or ambient glow)
    base_bg = Image.new("RGB", (W, H), c_bg)
    photo_path = _resolve_photo_path(args, manifest)
    card_photo: Any = None
    if photo_path is not None:
        try:
            src_img = Image.open(photo_path).convert("RGB")
            sw, sh = src_img.size
            cover_scale = max(W / max(1, sw), H / max(1, sh))
            bg_fit = src_img.resize((max(1, int(sw * cover_scale)), max(1, int(sh * cover_scale))))
            cx0, cy0 = max(0, (bg_fit.width - W) // 2), max(0, (bg_fit.height - H) // 2)
            bg_crop = bg_fit.crop((cx0, cy0, cx0 + W, cy0 + H)).filter(ImageFilter.GaussianBlur(radius=28))
            bg_dark = ImageEnhance.Brightness(bg_crop).enhance(0.28)
            base_bg = Image.blend(base_bg, bg_dark, 0.72)

            card_sz = int(min(W, H) * (0.48 if H > W else 0.36))
            p_scale = max(card_sz / max(1, sw), card_sz / max(1, sh))
            p_fit = src_img.resize((max(1, int(sw * p_scale)), max(1, int(sh * p_scale))))
            px0, py0 = max(0, (p_fit.width - card_sz) // 2), max(0, (p_fit.height - card_sz) // 2)
            card_photo = p_fit.crop((px0, py0, px0 + card_sz, py0 + card_sz))
        except Exception:
            card_photo = None

    bg_draw = ImageDraw.Draw(base_bg)
    if photo_path is None or card_photo is None:
        # Subtle multi-ring radial aura
        for r_idx in range(6, 0, -1):
            rad = int(min(W, H) * (0.14 * r_idx))
            col = _blend_rgb(c_bg, c_acc if r_idx % 2 == 0 else c_sec, 0.14 / r_idx)
            cx_a, cy_a = (W // 3, int(H * 0.30)) if r_idx % 2 == 0 else (int(W * 0.72), int(H * 0.68))
            bg_draw.ellipse((cx_a - rad, cy_a - rad, cx_a + rad, cy_a + rad), fill=col)

    scenes = [(vid, _variant_archetype(vid)) for vid in args.scenes]
    safe_kw_re = re.compile(r"\b(const|let|var|await|async|return|if|else|for|while|function|import|from|true|false)\b")

    def draw_code_tokens(draw: Any, x0: int, y0: int, text_slice: str, font: Any, max_w: int) -> tuple[int, int]:
        """Draw clipped single-line syntax-colored code text and return (caret_x, caret_y)."""
        display = text_slice
        while display and draw.textbbox((0, 0), display, font=font)[2] > max_w:
            display = display[1:]
        cx = x0
        parts = re.split(r'("[^"]*"|\'[^\']*\'|\s+|\b\d+(?:\.\d+)?\b)', display)
        for tok in parts:
            if not tok:
                continue
            if tok.startswith(('"', "'")):
                col = c_str
            elif tok.isdigit() or re.match(r"^\d+\.\d+$", tok):
                col = c_num
            elif safe_kw_re.fullmatch(tok):
                col = c_kw
            elif "(" in tok or "." in tok:
                col = c_fn
            else:
                col = c_text
            draw.text((cx, y0), tok, font=font, fill=col)
            bb = draw.textbbox((0, 0), tok, font=font)
            cx += max(0, bb[2] - bb[0])
        return cx, y0

    def render_frame(t_sec: float):
        img = base_bg.copy()
        draw = ImageDraw.Draw(img)
        e_val = energy_at(t_sec)
        pulse = beat_pulse_at(t_sec)
        l_idx = active_lyric_idx(t_sec)
        line = lyrics[l_idx] if 0 <= l_idx < len(lyrics) else None
        progress = max(0.0, min(1.0, (t_sec - clip_start) / max(0.1, clip_duration)))
        pad = int(84 * scale)
        focus_pt: tuple[float, float] | None = None

        variant, archetype = scenes[min(len(scenes) - 1, int(progress * len(scenes)))]

        # Top metadata bar (track / BPM / variant chip)
        chip_y = int(pad * 0.85)
        badges = []
        if "watermark" in args.overlays:
            badges.append("LYTUNE")
        if "labels" in args.overlays or not variant.startswith("wrapped-"):
            badges.extend([variant.upper(), f"{round(bpm)} BPM"])
        if badges:
            badge_txt = "  |  ".join(badges)
            draw.rounded_rectangle((pad, chip_y, min(W - pad, pad + int(580 * scale)), chip_y + int(44 * scale)), radius=14, fill=_blend_rgb(c_surf, c_bg, 0.25), outline=c_acc, width=2)
            draw.text((pad + int(18 * scale), chip_y + int(10 * scale)), badge_txt, font=f_hud, fill=c_acc)

        # Header artist/title
        hd_y = chip_y + int(60 * scale)
        hd_label = " — ".join(v for k, v in (("artist", artist_str), ("title", title_str)) if k in args.overlays)
        while len(hd_label) > 8 and draw.textbbox((0, 0), hd_label, font=f_meta)[2] > (W - pad * 2):
            hd_label = hd_label[:-4] + "..."
        draw.text((pad, hd_y), hd_label, font=f_meta, fill=c_mut)

        if archetype == "photo_stage":
            cy_art = int(H * (0.31 if H >= W else 0.36))
            art_sz = int(min(W, H) * (0.48 if H > W else 0.35))
            ax0, ay0 = (W - art_sz) // 2, cy_art - art_sz // 2
            glow_pad = int((10 + 16 * pulse) * scale)
            draw.rounded_rectangle(
                (ax0 - glow_pad, ay0 - glow_pad, ax0 + art_sz + glow_pad, ay0 + art_sz + glow_pad),
                radius=int(28 * scale),
                fill=_blend_rgb(c_bg, c_acc, 0.28 + 0.25 * pulse),
                outline=c_acc,
                width=3,
            )
            if card_photo is not None:
                p_copy = card_photo.resize((art_sz, art_sz))
                img.paste(p_copy, (ax0, ay0))
                draw = ImageDraw.Draw(img)
            else:
                draw.rounded_rectangle((ax0, ay0, ax0 + art_sz, ay0 + art_sz), radius=int(22 * scale), fill=c_surf, outline=c_sec, width=2)
                initials = "".join(ch for ch in title_str[:2].upper() if ch.isalnum()) or "LT"
                bb_i = draw.textbbox((0, 0), initials, font=f_lyric)
                if "initials" in args.overlays:
                    draw.text(((W - (bb_i[2] - bb_i[0])) // 2, cy_art - (bb_i[3] - bb_i[1]) // 2), initials, font=f_lyric, fill=c_acc)
            lyric_top = ay0 + art_sz + int(56 * scale)
        elif archetype == "audio_hud":
            # 28-band beat-reactive graphic spectrum
            bar_n = 28
            band_w = W - pad * 2
            eq_y0 = int(H * 0.20)
            eq_h = int(H * 0.22)
            bw = max(8, band_w // bar_n - int(8 * scale))
            step_x = band_w / bar_n
            for b_i in range(bar_n):
                wave = 0.5 + 0.5 * math.sin(t_sec * (3.2 + b_i * 0.37) + b_i * 0.65)
                amp = max(0.12, min(1.0, e_val * 0.55 + pulse * 0.35 + wave * 0.38))
                bh = int(eq_h * amp)
                bx = int(pad + b_i * step_x)
                by1 = eq_y0 + eq_h
                by0 = by1 - bh
                bcol = _blend_rgb(c_acc, c_sec, b_i / max(1, bar_n - 1))
                draw.rounded_rectangle((bx, by0, bx + bw, by1), radius=max(3, bw // 4), fill=bcol)
            lyric_top = eq_y0 + eq_h + int(58 * scale)
        else:
            # IDE Code Window OR Social Card (shows scrolling code lines & live caret!)
            box_x0 = pad
            box_y0 = int(H * 0.16)
            box_w = W - pad * 2
            box_h = int(H * (0.37 if H >= W else 0.42))
            draw.rounded_rectangle((box_x0, box_y0, box_x0 + box_w, box_y0 + box_h), radius=int(20 * scale), fill=c_surf, outline=_blend_rgb(c_mut, c_acc, 0.35), width=2)
            # Window traffic dots + filename tab
            hdr_h = int(48 * scale)
            draw.line((box_x0, box_y0 + hdr_h, box_x0 + box_w, box_y0 + hdr_h), fill=_blend_rgb(c_bg, c_mut, 0.35), width=2)
            for di, dc in enumerate(((255, 95, 86), (255, 189, 46), (39, 201, 63))):
                dcx = box_x0 + int((26 + di * 24) * scale)
                dcy = box_y0 + hdr_h // 2
                dr = int(7 * scale)
                draw.ellipse((dcx - dr, dcy - dr, dcx + dr, dcy + dr), fill=dc)
            tab_label = f"{re.sub(r'[^a-z0-9]+', '_', title_str.lower()).strip('_')[:20] or 'track'}.ts"
            draw.text((box_x0 + int(108 * scale), box_y0 + int(12 * scale)), tab_label, font=f_hud, fill=c_text)

            start_row = max(0, (l_idx if l_idx >= 0 else 0) - 3)
            vis_rows = lyrics[start_row : max(start_row + 5, (l_idx + 1) if l_idx >= 0 else 4)]
            row_h = int(56 * scale)
            code_pad_x = box_x0 + int(70 * scale)
            code_max_w = box_w - int(96 * scale)
            for r_off, row_ln in enumerate(vis_rows):
                ry = box_y0 + hdr_h + int(28 * scale) + r_off * row_h
                if ry + row_h > box_y0 + box_h - int(22 * scale):
                    break
                ln_idx = int(row_ln.get("index", start_row + r_off))
                is_cur = ln_idx == l_idx
                draw.text((box_x0 + int(22 * scale), ry + int(2 * scale)), f"{ln_idx + 1:02d}", font=f_code_sm, fill=c_acc if is_cur else c_mut)
                raw_code = str(row_ln.get("code_line") or f'await lyric.sing("{row_ln.get("text", "")}");')
                if is_cur:
                    draw.rectangle((box_x0 + 4, ry - int(6 * scale), box_x0 + box_w - 4, ry + int(40 * scale)), fill=_blend_rgb(c_surf, c_acc, 0.16))
                    draw.rectangle((box_x0 + 4, ry - int(6 * scale), box_x0 + 9, ry + int(40 * scale)), fill=c_acc)
                    n_chars = _compute_synced_code_chars(raw_code, row_ln, t_sec)
                    cx, cy = draw_code_tokens(draw, code_pad_x, ry, raw_code[:n_chars], f_code, code_max_w)
                    # Blinking / solid block caret at active cursor
                    if int(t_sec * 4) % 2 == 0 or n_chars < len(raw_code):
                        draw.rectangle((cx + 2, cy, cx + int(14 * scale), cy + int(34 * scale)), fill=c_acc)
                    focus_pt = (float(cx), float(cy + int(16 * scale)))
                    diag = row_ln.get("diagnostic")
                    if isinstance(diag, dict) and n_chars >= int(len(raw_code) * 0.72):
                        d_col = c_sec if diag.get("type") == "err" else (74, 222, 128)
                        draw.text((code_pad_x, ry + int(36 * scale)), str(diag.get("message", ""))[:54], font=f_hud, fill=d_col)
                elif ln_idx < l_idx:
                    draw_code_tokens(draw, code_pad_x, ry, raw_code, f_code_sm, code_max_w)
            lyric_top = box_y0 + box_h + int(44 * scale)

        # Kinetic word-by-word lyric stage
        if line is not None:
            l_words = line.get("words") or [{"text": w, "start": line["start"], "end": line["end"], "emphasis": False} for w in str(line.get("text", "")).split()]
            max_line_w = W - pad * 2
            x_cur = pad
            y_cur = lyric_top
            line_step = int(78 * scale)
            space_w = int(24 * scale)
            for w_obj in l_words:
                w_txt = str(w_obj.get("text", "")).strip()
                if not w_txt:
                    continue
                bb = draw.textbbox((0, 0), w_txt, font=f_lyric)
                ww = bb[2] - bb[0]
                if x_cur + ww > pad + max_line_w and x_cur > pad:
                    x_cur = pad
                    y_cur += line_step
                ws = float(w_obj.get("start", line.get("start", 0.0)))
                we = float(w_obj.get("end", line.get("end", ws + 0.3)))
                is_active = ws <= t_sec <= we
                is_spoken = t_sec > we
                if is_active:
                    px_pad = int(9 * scale)
                    py_pad = int(6 * scale)
                    draw.rounded_rectangle(
                        (x_cur - px_pad, y_cur - py_pad, x_cur + ww + px_pad, y_cur + int(62 * scale)),
                        radius=int(12 * scale),
                        fill=c_acc,
                    )
                    draw.text((x_cur, y_cur), w_txt, font=f_lyric, fill=c_bg)
                elif is_spoken:
                    draw.text((x_cur, y_cur), w_txt, font=f_lyric, fill=c_text)
                else:
                    draw.text((x_cur, y_cur), w_txt, font=f_lyric, fill=_blend_rgb(c_mut, c_text, 0.32))
                x_cur += ww + space_w + int(4 * scale)

            # Next line subtle preview + live code caption strip
            if archetype in ("photo_stage", "audio_hud", "social_card"):
                code_str = str(line.get("code_line") or f'await lyric.sing("{line.get("text", "")}");')
                n_ch = _compute_synced_code_chars(code_str, line, t_sec)
                strip_y = min(H - int(175 * scale), y_cur + line_step + int(24 * scale))
                draw.rounded_rectangle((pad, strip_y, W - pad, strip_y + int(54 * scale)), radius=int(12 * scale), fill=c_surf, outline=_blend_rgb(c_acc, c_mut, 0.45), width=2)
                draw_code_tokens(draw, pad + int(18 * scale), strip_y + int(12 * scale), code_str[: max(1, n_ch)] + "_", f_code_sm, max_line_w - int(36 * scale))
            elif l_idx + 1 < len(lyrics):
                next_txt = str(lyrics[l_idx + 1].get("text") or "").strip()
                if next_txt:
                    ny = min(H - int(150 * scale), y_cur + line_step + int(20 * scale))
                    for w_ln in _wrap_text(draw, next_txt, f_lyric_sm, max_line_w)[:2]:
                        draw.text((pad, ny), w_ln, font=f_lyric_sm, fill=c_mut)
                        ny += int(42 * scale)

        # Universal bottom progress scrub bar
        bar_y = H - int(66 * scale)
        draw.rounded_rectangle((pad, bar_y, W - pad, bar_y + int(8 * scale)), radius=4, fill=c_surf)
        fill_w = int((W - pad * 2) * progress)
        if fill_w > 4:
            draw.rounded_rectangle((pad, bar_y, pad + fill_w, bar_y + int(8 * scale)), radius=4, fill=c_acc)
        cur_rel = max(0.0, t_sec - clip_start)
        time_lbl = f"{int(cur_rel // 60):02d}:{cur_rel % 60:04.1f} / {int(clip_duration // 60):02d}:{clip_duration % 60:04.1f}"
        draw.text((pad, bar_y - int(32 * scale)), time_lbl, font=f_hud, fill=c_mut)

        # Camera FX & Frame Overlays (bounded pan keeps all padded content inside viewport)
        if fx_mode == "typing-zoom" and focus_pt is not None:
            z = 1.11 + 0.02 * pulse
            cw, ch = W / z, H / z
            max_dx = max(0.0, (W - cw) * 0.42)
            dx = max(-max_dx, min(max_dx, (focus_pt[0] - W * 0.5) * 0.18))
            fx_cx = W * 0.5 + dx
            fx_cy = H * 0.5 + max(-32.0, min(32.0, (focus_pt[1] - H * 0.45) * 0.15))
            x0 = max(0, min(W - int(cw), int(fx_cx - cw * 0.5)))
            y0 = max(0, min(H - int(ch), int(fx_cy - ch * 0.5)))
            img = img.crop((x0, y0, x0 + int(cw), y0 + int(ch))).resize((W, H))
            draw = ImageDraw.Draw(img)
        elif fx_mode in ("beat-punch", "keystroke-shake"):
            z = 1.0 + (0.045 * pulse if fx_mode == "beat-punch" else 0.025 * e_val)
            if z > 1.005:
                cw, ch = W / z, H / z
                jitter_x = int(math.sin(t_sec * 42.0) * 6 * pulse) if fx_mode == "keystroke-shake" else 0
                jitter_y = int(math.cos(t_sec * 37.0) * 5 * pulse) if fx_mode == "keystroke-shake" else 0
                x0 = max(0, min(W - int(cw), int((W - cw) * 0.5) + jitter_x))
                y0 = max(0, min(H - int(ch), int((H - ch) * 0.5) + jitter_y))
                img = img.crop((x0, y0, x0 + int(cw), y0 + int(ch))).resize((W, H))
                draw = ImageDraw.Draw(img)

        if fx_mode == "rec-viewfinder":
            draw.ellipse((pad, int(44 * scale), pad + int(16 * scale), int(60 * scale)), fill=(239, 68, 68))
            draw.text((pad + int(26 * scale), int(40 * scale)), "REC  00:" + f"{cur_rel:05.2f}", font=f_hud, fill=(248, 250, 252))
        elif fx_mode == "cinema-239":
            bar_h = int(H * 0.105)
            draw.rectangle((0, 0, W, bar_h), fill=(0, 0, 0))
            draw.rectangle((0, H - bar_h, W, H), fill=(0, 0, 0))
        elif fx_mode == "iphone-frame":
            draw.rounded_rectangle((10, 10, W - 10, H - 10), radius=int(56 * scale), outline=(72, 76, 92), width=int(12 * scale))
            pill_w = int(210 * scale)
            draw.rounded_rectangle(((W - pill_w) // 2, int(24 * scale), (W + pill_w) // 2, int(58 * scale)), radius=int(17 * scale), fill=(0, 0, 0))

        return img

    t0_wall = time.perf_counter()
    if args.keyframes_only:
        out_dir = args.out if args.out.suffix == "" else args.out.parent / "keyframes"
        out_dir.mkdir(parents=True, exist_ok=True)
        samples = [
            ("01_scene_a", clip_start + min(1.5, clip_duration * 0.05)),
            ("02_scene_b", clip_start + clip_duration * 0.16),
            ("03_scene_c", clip_start + clip_duration * 0.32),
            ("04_scene_d", clip_start + clip_duration * 0.58),
            ("05_scene_e", clip_start + clip_duration * 0.75),
        ]
        for label, t in samples:
            render_frame(t).save(out_dir / f"{label}.png", format="PNG")
        print(f"Exported {len(samples)} Pillow QA keyframes in {time.perf_counter() - t0_wall:.2f}s -> {out_dir}", flush=True)
        return 0

    total_frames = max(1, int(round(clip_duration * args.fps)))
    args.out.parent.mkdir(parents=True, exist_ok=True)
    vcodec_args, vcodec_label = build_video_codec_args(args.hwaccel, args.preset, args.crf)
    print(f"[pillow-fallback] {', '.join(args.scenes)} / {theme_id} | {vcodec_label} | {total_frames} frames @ {W}x{H} {args.fps}fps", flush=True)

    ffmpeg_cmd = [
        "ffmpeg", "-y",
        "-f", "image2pipe", "-vcodec", "mjpeg", "-framerate", str(args.fps), "-i", "-",
        "-ss", f"{clip_start:.3f}", "-t", f"{clip_duration:.3f}",
        "-i", str(args.audio),
        *vcodec_args,
        "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "256k", "-shortest",
        str(args.out),
    ]
    proc = subprocess.Popen(ffmpeg_cmd, stdin=subprocess.PIPE, stderr=subprocess.PIPE)
    assert proc.stdin is not None
    for frame_idx in range(total_frames):
        t = clip_start + (frame_idx / args.fps)
        buf = io.BytesIO()
        render_frame(t).save(buf, format="JPEG", quality=args.jpeg_quality)
        proc.stdin.write(buf.getvalue())
        if frame_idx > 0 and frame_idx % max(1, args.fps * 2) == 0:
            pct = (frame_idx / total_frames) * 100.0
            print(f"[render] {frame_idx}/{total_frames} frames ({pct:.1f}%)", flush=True)
    proc.stdin.close()
    err_bytes = proc.stderr.read() if proc.stderr is not None else b""
    ret = proc.wait()
    if ret != 0:
        raise RuntimeError(f"FFmpeg pipe failed ({ret}): {err_bytes.decode('utf-8', errors='ignore')[-500:]}")
    elapsed = max(0.001, time.perf_counter() - t0_wall)
    print(f"Rendered final video via Pillow ({total_frames} frames in {elapsed:.2f}s, {total_frames / elapsed:.1f} fps) -> {args.out}", flush=True)
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description="Render HTML Studio to MP4 or QA keyframes.")
    parser.add_argument("--studio-dir", type=Path, required=True, help="Directory with index.html & song_manifest.json.")
    parser.add_argument("--manifest", type=Path, required=True, help="Path to song_manifest.json.")
    parser.add_argument("--audio", type=Path, required=True, help="Path to audio file.")
    parser.add_argument("--out", type=Path, required=True, help="Output MP4 path (or directory if --keyframes-only).")
    parser.add_argument("--width", type=int, default=1080)
    parser.add_argument("--height", type=int, default=1920)
    parser.add_argument("--fps", type=int, default=30)
    layouts = parser.add_mutually_exclusive_group()
    layouts.add_argument("--variant", type=str, default="", help="Override visual variant via URL query.")
    layouts.add_argument("--sequence", help="Comma-separated layout IDs, spaced evenly across the rendered clip.")
    text_options = parser.add_mutually_exclusive_group()
    text_options.add_argument("--overlays", help="Comma-separated watermark,labels,title,artist,initials or none. Default: title,artist,initials.")
    text_options.add_argument("--clean", dest="overlays", action="store_const", const="none", help="Hide Lytune branding and optional recap text.")
    parser.add_argument("--theme", type=str, default="", help="Override theme palette via URL query.")
    parser.add_argument("--max-duration", type=float, default=30.0, help="Cap render length in seconds (default 30s; 0 = uncapped).")
    parser.add_argument("--preset", type=str, default="fast", help="Encoder speed preset (veryfast/fast/medium).")
    parser.add_argument("--crf", type=int, default=18, help="Video quality CRF/CQ (default: 18).")
    parser.add_argument("--hwaccel", type=str, default="auto", choices=["auto", "nvenc", "cpu"], help="H.264 encoder backend (default: auto).")
    parser.add_argument("--jpeg-quality", type=int, default=86, help="JPEG capture quality 1-100 (default: 86).")
    parser.add_argument("--chromium-gl", type=str, default="auto", choices=["auto", "vulkan", "egl", "cpu"], help="Chromium GPU raster backend probe (default: auto).")
    parser.add_argument("--fx", type=str, default="none", choices=["none", "typing-zoom", "keystroke-shake", "beat-punch", "gimbal-3d", "rec-viewfinder", "iphone-frame", "cinema-239"], help="Universal camera zoom/motion or frame overlay FX.")
    parser.add_argument("--photo", type=Path, default=None, help="Optional photo/cover image path for photo-Wrapped variants.")
    parser.add_argument("--no-cdp", action="store_true", help="Disable Chromium CDP fast capture and use Playwright screenshot().")
    parser.add_argument("--renderer", type=str, default="auto", choices=["auto", "chromium", "pillow"], help="Render engine: 'auto' tries Chromium and falls back to native Pillow+FFmpeg offline.")
    parser.add_argument("--keyframes-only", action="store_true", help="Only capture 5 representative PNG keyframes for QA.")
    parser.add_argument("--lossless-png", action="store_true", help="Use temp PNG files instead of fast in-memory JPEG pipe.")
    parser.add_argument("--workers", type=int, default=0, help="Parallel Chromium worker processes (0 = auto).")
    parser.add_argument("--shard-url", type=str, default="", help=argparse.SUPPRESS)
    parser.add_argument("--shard-start", type=int, default=-1, help=argparse.SUPPRESS)
    parser.add_argument("--shard-end", type=int, default=-1, help=argparse.SUPPRESS)
    parser.add_argument("--shard-out", type=Path, default=None, help=argparse.SUPPRESS)
    parser.add_argument("--shard-clip-start", type=float, default=0.0, help=argparse.SUPPRESS)
    parser.add_argument("--chrome-args-json", type=str, default="", help=argparse.SUPPRESS)
    parser.add_argument("--chrome-channel", type=str, default="", help=argparse.SUPPRESS)
    args = parser.parse_args()

    if not args.keyframes_only and not shutil.which("ffmpeg"):
        print("[error] FFmpeg binary not found on PATH.", file=sys.stderr)
        return 1

    if args.shard_out is not None and args.shard_url:
        from playwright.sync_api import sync_playwright  # type: ignore

        launch_args = json.loads(args.chrome_args_json) if args.chrome_args_json else []
        shard_ff_cmd = [
            "ffmpeg", "-y",
            "-f", "image2pipe", "-vcodec", "mjpeg", "-framerate", str(args.fps), "-i", "-",
            "-c:v", "copy", str(args.shard_out),
        ]
        with sync_playwright() as p:
            _render_frame_slice(
                p,
                args.shard_url,
                args.width,
                args.height,
                args.fps,
                args.shard_clip_start,
                args.shard_start,
                args.shard_end,
                shard_ff_cmd,
                launch_args,
                args.jpeg_quality,
                args.no_cdp,
                progress_cb=lambda n: print(f"[tick] {n}", flush=True),
                chrome_channel=args.chrome_channel,
            )
        return 0

    manifest = json.loads(args.manifest.read_text(encoding="utf-8"))
    art = manifest.get("art_direction", {})
    if args.overlays is None:
        args.overlays = art.get("overlays", ["title", "artist", "initials"])
    else:
        args.overlays = [] if args.overlays == "none" else [v.strip() for v in args.overlays.split(",")]
    if not isinstance(args.overlays, list) or any(v not in ("watermark", "labels", "title", "artist", "initials") for v in args.overlays):
        parser.error("Use --overlays none or a comma-separated list of watermark,labels,title,artist,initials.")
    if args.sequence is not None:
        requested = [v.strip() for v in args.sequence.split(",")]
    elif args.variant:
        requested = [args.variant]
    else:
        requested = art.get("sequence", [art.get("variant") or art.get("default_variant") or "vscode-cinema"])
    catalog_path = Path(__file__).resolve().parent.parent / "assets" / "variants.json"
    catalog = json.loads(catalog_path.read_text(encoding="utf-8"))
    if not isinstance(requested, list) or not requested:
        parser.error("Expected a non-empty layout sequence.")
    for vid in requested:
        if not isinstance(vid, str) or vid not in catalog:
            parser.error(f"Unknown layout {vid!r}. Use IDs from assets/variants.json.")
    args.scenes = [scene for vid in requested for scene in catalog[vid].get("sequence", [vid])]
    clip_start = float(manifest["track"].get("clip_start", 0.0))
    clip_end = float(manifest["track"].get("clip_end", manifest["track"]["duration_sec"]))
    clip_duration = max(0.5, clip_end - clip_start)
    if args.max_duration > 0:
        clip_duration = min(clip_duration, args.max_duration)

    if args.renderer == "pillow":
        return render_with_pillow(args, manifest, clip_start, clip_duration)

    sync_playwright = None
    try:
        from playwright.sync_api import sync_playwright  # type: ignore
    except ImportError as exc:
        if args.renderer == "chromium":
            print("[error] Playwright is required for --renderer chromium: pip install playwright && playwright install chromium", file=sys.stderr)
            return 1
        print(f"[fallback] Playwright unavailable ({exc}) -> using native Pillow + FFmpeg renderer.", flush=True)
        return render_with_pillow(args, manifest, clip_start, clip_duration)

    # Prepare virtual studio mappings so assets/templates/html-studio works directly with zero file copies
    studio_dir = args.studio_dir
    if not (studio_dir / "index.html").exists():
        default_tpl = Path(__file__).resolve().parent.parent / "assets" / "templates" / "html-studio"
        if (default_tpl / "index.html").exists():
            studio_dir = default_tpl

    virtual_files: dict[str, Path] = {}
    if not (studio_dir / "song_manifest.json").exists() or args.manifest.resolve() != (studio_dir / "song_manifest.json").resolve():
        virtual_files["song_manifest.json"] = args.manifest
    themes_src = Path(__file__).resolve().parent.parent / "assets" / "themes.json"
    if themes_src.exists() and not (studio_dir / "themes.json").exists():
        virtual_files["themes.json"] = themes_src

    q = ["render=1", f"duration={clip_duration}", "overlays=" + ",".join(args.overlays)]
    if len(args.scenes) == 1:
        q.append(f"variant={args.scenes[0]}")
    else:
        q.append("sequence=" + ",".join(args.scenes))
    if args.theme:
        q.append(f"theme={args.theme}")
    if args.fx and args.fx != "none":
        q.append(f"fx={args.fx}")
    if args.photo and args.photo.exists():
        ext = args.photo.suffix.lower() or ".jpg"
        custom_name = f"custom_photo{ext}"
        virtual_files[custom_name] = args.photo
        q.append(f"photo={custom_name}")
    else:
        photo_name = str(manifest.get("track", {}).get("photo_file") or "").strip()
        if photo_name and not (studio_dir / photo_name).exists():
            resolved_cover = _resolve_photo_path(args, manifest)
            if resolved_cover and resolved_cover.exists():
                virtual_files[photo_name] = resolved_cover

    server, port = start_static_server(studio_dir, virtual_files=virtual_files)
    server_active = True
    url = f"http://127.0.0.1:{port}/index.html?{'&'.join(q)}"

    try:
        t_start = time.perf_counter()
        with sync_playwright() as p:
            launch_args, chrome_mode, chrome_channel = select_chromium_launch_args(p, args.chromium_gl)

            # Verify Chromium can actually launch before committing to browser capture
            try:
                probe_b = _launch_chromium(p, launch_args, channel=chrome_channel)
                probe_b.close()
            except Exception as exc:
                if args.renderer == "chromium":
                    raise
                print(f"[fallback] Chromium binary unavailable ({exc}) -> using native Pillow + FFmpeg renderer.", flush=True)
                server.shutdown()
                server.server_close()
                server_active = False
                return render_with_pillow(args, manifest, clip_start, clip_duration)

            if args.keyframes_only:
                browser = _launch_chromium(p, launch_args, channel=chrome_channel)
                page = browser.new_page(viewport={"width": args.width, "height": args.height}, device_scale_factor=1)
                page.goto(url, wait_until="domcontentloaded")
                page.wait_for_function("() => window.__LYRIC_STUDIO__ && window.__LYRIC_STUDIO__.ready === true")
                page.evaluate("() => Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1200))])")
                out_dir = args.out if args.out.suffix == "" else args.out.parent / "keyframes"
                out_dir.mkdir(parents=True, exist_ok=True)
                samples = [
                    ("01_scene_a", clip_start + min(1.5, clip_duration * 0.05)),
                    ("02_scene_b", clip_start + clip_duration * 0.16),
                    ("03_scene_c", clip_start + clip_duration * 0.32),
                    ("04_scene_d", clip_start + clip_duration * 0.58),
                    ("05_scene_e", clip_start + clip_duration * 0.75),
                ]
                for label, t in samples:
                    page.evaluate("t => window.__LYRIC_STUDIO__.seekTo(t)", t)
                    page.screenshot(path=str(out_dir / f"{label}.png"))
                elapsed = time.perf_counter() - t_start
                print(f"Exported {len(samples)} QA keyframes in {elapsed:.2f}s -> {out_dir}", flush=True)
                browser.close()
                return 0

            total_frames = int(round(clip_duration * args.fps))
            workers = 1 if args.lossless_png else resolve_worker_count(args.workers, total_frames)
            args.out.parent.mkdir(parents=True, exist_ok=True)
            vcodec_args, vcodec_label = build_video_codec_args(args.hwaccel, args.preset, args.crf)
            print(f"[chromium] {chrome_mode} | workers={workers}", flush=True)
            print(f"[encoder] {vcodec_label} | {total_frames} frames @ {args.width}x{args.height} {args.fps}fps", flush=True)

            if args.lossless_png:
                browser = _launch_chromium(p, launch_args, channel=chrome_channel)
                page = browser.new_page(viewport={"width": args.width, "height": args.height}, device_scale_factor=1)
                page.goto(url, wait_until="domcontentloaded")
                page.wait_for_function("() => window.__LYRIC_STUDIO__ && window.__LYRIC_STUDIO__.ready === true")
                page.evaluate("() => Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1200))])")
                with tempfile.TemporaryDirectory(prefix="lyric_frames_") as tmp_dir:
                    tmp_path = Path(tmp_dir)
                    for frame_idx in range(total_frames):
                        t = clip_start + (frame_idx / args.fps)
                        page.evaluate("t => window.__LYRIC_STUDIO__.seekTo(t)", t)
                        page.screenshot(path=str(tmp_path / f"frame_{frame_idx:06d}.png"))
                        if frame_idx % max(1, args.fps) == 0:
                            pct = (frame_idx / max(1, total_frames)) * 100
                            print(f"[render] {frame_idx}/{total_frames} frames ({pct:.1f}%)", flush=True)
                    browser.close()
                    ffmpeg_cmd = [
                        "ffmpeg", "-y", "-framerate", str(args.fps),
                        "-i", str(tmp_path / "frame_%06d.png"),
                        "-ss", f"{clip_start:.3f}", "-t", f"{clip_duration:.3f}",
                        "-i", str(args.audio),
                        *vcodec_args,
                        "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "256k", "-shortest",
                        str(args.out),
                    ]
                    subprocess.run(ffmpeg_cmd, check=True)
            elif workers <= 1:
                ffmpeg_cmd = [
                    "ffmpeg", "-y",
                    "-f", "image2pipe", "-vcodec", "mjpeg", "-framerate", str(args.fps), "-i", "-",
                    "-ss", f"{clip_start:.3f}", "-t", f"{clip_duration:.3f}",
                    "-i", str(args.audio),
                    *vcodec_args,
                    "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "256k", "-shortest",
                    str(args.out),
                ]
                done_state = [0]

                def _single_tick(delta: int) -> None:
                    done_state[0] += delta
                    pct = (done_state[0] / max(1, total_frames)) * 100
                    print(f"[render] {done_state[0]}/{total_frames} frames ({pct:.1f}%)", flush=True)

                _render_frame_slice(
                    p,
                    url,
                    args.width,
                    args.height,
                    args.fps,
                    clip_start,
                    0,
                    total_frames,
                    ffmpeg_cmd,
                    launch_args,
                    args.jpeg_quality,
                    args.no_cdp,
                    progress_cb=_single_tick,
                    chrome_channel=chrome_channel,
                )
            else:
                with tempfile.TemporaryDirectory(prefix="lytune_shards_") as shard_dir:
                    shard_root = Path(shard_dir)
                    chunk = (total_frames + workers - 1) // workers
                    shard_specs: list[tuple[int, int, int, Path]] = []
                    for sid in range(workers):
                        s0 = sid * chunk
                        s1 = min(total_frames, s0 + chunk)
                        if s0 < s1:
                            shard_specs.append((sid, s0, s1, shard_root / f"shard_{sid:02d}.mp4"))

                    chrome_json = json.dumps(launch_args)
                    procs: list[tuple[int, subprocess.Popen[str]]] = []
                    for sid, s0, s1, s_out in shard_specs:
                        w_cmd = [
                            sys.executable, str(Path(__file__).resolve()),
                            "--studio-dir", str(args.studio_dir),
                            "--manifest", str(args.manifest),
                            "--audio", str(args.audio),
                            "--out", str(args.out),
                            "--width", str(args.width),
                            "--height", str(args.height),
                            "--fps", str(args.fps),
                            "--jpeg-quality", str(args.jpeg_quality),
                            "--shard-url", url,
                            "--shard-clip-start", f"{clip_start:.6f}",
                            "--shard-start", str(s0),
                            "--shard-end", str(s1),
                            "--shard-out", str(s_out),
                            "--chrome-args-json", chrome_json,
                            "--chrome-channel", chrome_channel,
                        ]
                        if args.no_cdp:
                            w_cmd.append("--no-cdp")
                        procs.append((
                            sid,
                            subprocess.Popen(w_cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True, bufsize=1),
                        ))

                    lock = threading.Lock()
                    done_count = [0]
                    last_report = [0.0]

                    def _pump(pr: subprocess.Popen[str]) -> None:
                        assert pr.stdout is not None
                        for raw in pr.stdout:
                            line = raw.strip()
                            if line.startswith("[tick]"):
                                try:
                                    n = int(line.split()[1])
                                except Exception:
                                    n = 1
                                with lock:
                                    done_count[0] += n
                                    now = time.perf_counter()
                                    if now - last_report[0] >= 0.7 or done_count[0] >= total_frames:
                                        last_report[0] = now
                                        pct = (done_count[0] / max(1, total_frames)) * 100
                                        print(f"[render] {done_count[0]}/{total_frames} frames ({pct:.1f}%)", flush=True)

                    threads = [threading.Thread(target=_pump, args=(pr,), daemon=True) for _, pr in procs]
                    for th in threads:
                        th.start()
                    failed: list[str] = []
                    for sid, pr in procs:
                        err_txt = pr.stderr.read() if pr.stderr is not None else ""
                        rc = pr.wait()
                        if rc != 0:
                            failed.append(f"shard {sid} (exit {rc}): {err_txt.strip()[-400:]}")
                    for th in threads:
                        th.join(timeout=2)
                    if failed:
                        raise RuntimeError("Parallel render worker failed:\n" + "\n".join(failed))

                    concat_file = shard_root / "concat.txt"
                    concat_file.write_text(
                        "\n".join(f"file '{s_out.as_posix()}'" for _, _, _, s_out in shard_specs),
                        encoding="utf-8",
                    )
                    print(f"[mux] Encoding {vcodec_label} from {len(shard_specs)} shards...", flush=True)
                    mux_cmd = [
                        "ffmpeg", "-y",
                        "-f", "concat", "-safe", "0", "-i", str(concat_file),
                        "-ss", f"{clip_start:.3f}", "-t", f"{clip_duration:.3f}",
                        "-i", str(args.audio),
                        "-r", str(args.fps),
                        *vcodec_args,
                        "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "256k", "-shortest",
                        str(args.out),
                    ]
                    mux_res = subprocess.run(mux_cmd, capture_output=True, text=True)
                    if mux_res.returncode != 0:
                        raise RuntimeError(f"Final NVENC/H264 mux failed:\n{mux_res.stderr[-800:]}")

            elapsed = max(0.001, time.perf_counter() - t_start)
            print(f"Rendered final video ({total_frames} frames in {elapsed:.2f}s, {total_frames / elapsed:.1f} fps) -> {args.out}", flush=True)
    except Exception as exc:
        if args.renderer == "chromium":
            raise
        print(f"[fallback] Chromium render failed ({exc}) -> using native Pillow + FFmpeg renderer.", flush=True)
        if server_active:
            server.shutdown()
            server.server_close()
            server_active = False
        return render_with_pillow(args, manifest, clip_start, clip_duration)
    finally:
        if server_active:
            server.shutdown()
            server.server_close()

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
