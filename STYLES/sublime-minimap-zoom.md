[← Library / Katalog](README.md#editors) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=sublime-minimap-zoom&theme=vscode-ayu-mirage#playground)

# IDE Minimap & Caret Tracking

`sublime-minimap-zoom` · Editors · coding beats, synthwave, lo-fi, ambient

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Minimap at 02.80 s](../docs/previews/sublime-minimap-zoom-verse.jpg)](../docs/previews/sublime-minimap-zoom-verse.jpg) | [![Minimap at 07.10 s](../docs/previews/sublime-minimap-zoom.jpg)](../docs/previews/sublime-minimap-zoom.jpg) | [![Minimap at 12.55 s](../docs/previews/sublime-minimap-zoom-outro.jpg)](../docs/previews/sublime-minimap-zoom-outro.jpg) |

## English

Close-up zoomed editor panning smoothly with the glowing caret alongside a live scrolling code minimap rail on the right.

**Editing tip** — Try a long verse with short code lines so the minimap shows steady progress.

## Bahasa Indonesia

Kamera mengikuti kursor dari dekat. Peta kecil di sisi kanan editor ikut bergulir agar posisi ketikan di seluruh dokumen tetap terlihat.

**Saran penyuntingan** — Coba bait panjang dengan baris kode pendek agar perubahan posisi di peta kecil terlihat.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo sublime-minimap-zoom theme=vscode-ayu-mirage preview` |
| Codex | `$lytune-studio demo sublime-minimap-zoom theme=vscode-ayu-mirage preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vscode-ayu-mirage` | `#ffcc66` · `#73d0ff` | `none` | `typing-zoom` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out sublime-minimap-zoom.mp4 --variant sublime-minimap-zoom --theme vscode-ayu-mirage --fx none --width 720 --height 1280 --renderer chromium
```

[← Address Bar](arc-browser-url-zoom.md) · [All styles / Semua style](README.md) · [Infinite Canvas →](figma-infinite-canvas.md)
