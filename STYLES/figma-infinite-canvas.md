[← Library / Katalog](README.md#editors) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=figma-infinite-canvas&theme=vscode-rose-pine#playground)

# Infinite Canvas Pan & Zoom

`figma-infinite-canvas` · Editors · UI design, dream pop, indie pop, modern reels

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Infinite Canvas at 02.80 s](../docs/previews/figma-infinite-canvas-verse.jpg)](../docs/previews/figma-infinite-canvas-verse.jpg) | [![Infinite Canvas at 07.10 s](../docs/previews/figma-infinite-canvas.jpg)](../docs/previews/figma-infinite-canvas.jpg) | [![Infinite Canvas at 12.55 s](../docs/previews/figma-infinite-canvas-outro.jpg)](../docs/previews/figma-infinite-canvas-outro.jpg) |

## English

Dotted design canvas with 164% zoom badge smoothly panning onto an active selection artboard frame paired with JSX lyric code.

**Editing tip** — Use a compact headline that remains legible while the artboard moves.

## Bahasa Indonesia

Bidang desain bergeser di atas latar bertitik. Angka pembesaran memperlihatkan seberapa dekat kamera melihat teks di kanvas.

**Saran penyuntingan** — Gunakan judul ringkas yang tetap jelas ketika bidang desain bergeser.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo figma-infinite-canvas theme=vscode-rose-pine preview` |
| Codex | `$lytune-studio demo figma-infinite-canvas theme=vscode-rose-pine preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vscode-rose-pine` | `#ebbcba` · `#c4a7e7` | `none` | `gimbal-3d` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out figma-infinite-canvas.mp4 --variant figma-infinite-canvas --theme vscode-rose-pine --fx none --width 720 --height 1280 --renderer chromium
```

[← Minimap](sublime-minimap-zoom.md) · [All styles / Semua style](README.md) · [Slash Command →](ai-slash-command-zoom.md)
