[← Library / Katalog](README.md#lyrics) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=cinema-pause-overlay&theme=vscode-vesper-amber#playground)

# Streaming Pause HUD Frame

`cinema-pause-overlay` · Lyrics · ballad, editorial, sad vibes, soundtrack, indie

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Paused Film at 02.80 s](../docs/previews/cinema-pause-overlay-verse.jpg)](../docs/previews/cinema-pause-overlay-verse.jpg) | [![Paused Film at 07.10 s](../docs/previews/cinema-pause-overlay.jpg)](../docs/previews/cinema-pause-overlay.jpg) | [![Paused Film at 12.55 s](../docs/previews/cinema-pause-overlay-outro.jpg)](../docs/previews/cinema-pause-overlay-outro.jpg) |

## English

Darkened cinematic streaming pause overlay with S01:E07 title badge, warm yellow italic film subtitle, red scrub bar, and code line.

**Editing tip** — Choose a line that works as a standalone quote when the player appears paused.

## Bahasa Indonesia

Tampilan pemutar film membeku seolah penonton baru menekan jeda. Takarir kuning tetap terlihat bersama nomor musim dan episode.

**Saran penyuntingan** — Pilih satu baris yang bisa berdiri sendiri sebagai kutipan saat pemutar terlihat dijeda.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo cinema-pause-overlay theme=vscode-vesper-amber preview` |
| Codex | `$lytune-studio demo cinema-pause-overlay theme=vscode-vesper-amber preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vscode-vesper-amber` | `#ffc799` · `#99ffe4` | `none` | `cinema-239` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out cinema-pause-overlay.mp4 --variant cinema-pause-overlay --theme vscode-vesper-amber --fx none --width 720 --height 1280 --renderer chromium
```

[← Crash Zoom](kinetic-crash-zoom.md) · [All styles / Semua style](README.md) · [Instant Film →](instant-polaroid-frame.md)
