[← Library / Katalog](README.md#editors) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=figma-design-inspect&theme=liquid-glass#playground)

# Figma Canvas + Dev Inspect

`figma-design-inspect` · Editors · dream pop, R&B, modern pop, aesthetic reels, UI design

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Design Inspect at 02.80 s](../docs/previews/figma-design-inspect-verse.jpg)](../docs/previews/figma-design-inspect-verse.jpg) | [![Design Inspect at 07.10 s](../docs/previews/figma-design-inspect.jpg)](../docs/previews/figma-design-inspect.jpg) | [![Design Inspect at 12.55 s](../docs/previews/figma-design-inspect-outro.jpg)](../docs/previews/figma-design-inspect-outro.jpg) |

## English

Interactive design canvas featuring corner selection handles, redline bounding dimensions, word-highlighted lyric typography, and a Dev Mode CSS/code drawer.

**Editing tip** — Use a two- or three-word hook so the selection box leaves space for measurements.

## Bahasa Indonesia

Lirik dipilih seperti objek desain di Figma. Titik pegangan dan garis ukuran membingkai teks, lengkap dengan panel pemeriksaan properti.

**Saran penyuntingan** — Gunakan dua atau tiga kata kunci agar angka ukuran di luar kotak seleksi tetap terlihat.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo figma-design-inspect theme=liquid-glass preview` |
| Codex | `$lytune-studio demo figma-design-inspect theme=liquid-glass preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `liquid-glass` | `#ff7eb6` · `#60a5fa` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out figma-design-inspect.mp4 --variant figma-design-inspect --theme liquid-glass --fx none --width 720 --height 1280 --renderer chromium
```

[← Sprint Board](kanban-sprint-board.md) · [All styles / Semua style](README.md) · [Regex Matcher →](regex-live-matcher.md)
