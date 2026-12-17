[← Library / Katalog](README.md#editors) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=macro-cursor-zoom-type&theme=vscode-neon-tokyo#playground)

# Viral Cursor-Follow Zoom Type

`macro-cursor-zoom-type` · Editors · viral reels, TikTok, indie pop, coding beats, synth pop

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Macro Cursor at 02.80 s](../docs/previews/macro-cursor-zoom-type-verse.jpg)](../docs/previews/macro-cursor-zoom-type-verse.jpg) | [![Macro Cursor at 07.10 s](../docs/previews/macro-cursor-zoom-type.jpg)](../docs/previews/macro-cursor-zoom-type.jpg) | [![Macro Cursor at 12.55 s](../docs/previews/macro-cursor-zoom-type-outro.jpg)](../docs/previews/macro-cursor-zoom-type-outro.jpg) |

## English

Macro 3D camera zooming 1.48x and panning left-to-right tracking every typed character and neon block caret before pulling back cleanly.

**Editing tip** — Short lines keep the close-up from racing across the screen between words.

## Bahasa Indonesia

Kamera memperbesar teks hingga 1,48 kali lalu mengikuti ujung kursor. Penonton melihat huruf demi huruf terbentuk dari dekat.

**Saran penyuntingan** — Baris pendek menjaga agar kamera jarak dekat tidak melesat terlalu jauh antarkata.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo macro-cursor-zoom-type theme=vscode-neon-tokyo preview` |
| Codex | `$lytune-studio demo macro-cursor-zoom-type theme=vscode-neon-tokyo preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vscode-neon-tokyo` | `#38bdf8` · `#f472b6` | `none` | `typing-zoom` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out macro-cursor-zoom-type.mp4 --variant macro-cursor-zoom-type --theme vscode-neon-tokyo --fx none --width 720 --height 1280 --renderer chromium
```

[← AI Composer](cursor-ai-composer.md) · [All styles / Semua style](README.md) · [Search →](google-search-zoom.md)
