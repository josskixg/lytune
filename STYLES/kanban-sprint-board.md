[← Library / Katalog](README.md#editors) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=kanban-sprint-board&theme=editorial-film#playground)

# Linear / Issue Tracker Card

`kanban-sprint-board` · Editors · acoustic, indie rock, ballad, study vibes

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Sprint Board at 02.80 s](../docs/previews/kanban-sprint-board-verse.jpg)](../docs/previews/kanban-sprint-board-verse.jpg) | [![Sprint Board at 07.10 s](../docs/previews/kanban-sprint-board.jpg)](../docs/previews/kanban-sprint-board.jpg) | [![Sprint Board at 12.55 s](../docs/previews/kanban-sprint-board-outro.jpg)](../docs/previews/kanban-sprint-board-outro.jpg) |

## English

Editorial sprint tracker displaying each lyric as an active ticket card with priority badge, live-typed implementation snippet, and 3-lane sprint flow.

**Editing tip** — Turn each lyric into a short task and keep its implementation in the code block.

## Bahasa Indonesia

Lirik menjadi kartu tugas di papan proyek dengan tiga kolom. Setiap kartu memuat tanda prioritas dan cuplikan kode.

**Saran penyuntingan** — Buat setiap lirik seperti tugas singkat dan taruh cara mengerjakannya di blok kode.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo kanban-sprint-board theme=editorial-film preview` |
| Codex | `$lytune-studio demo kanban-sprint-board theme=editorial-film preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `editorial-film` | `#e0a96d` · `#c87d55` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out kanban-sprint-board.mp4 --variant kanban-sprint-board --theme editorial-film --fx none --width 720 --height 1280 --renderer chromium
```

[← Debugger](debugger-stacktrace.md) · [All styles / Semua style](README.md) · [Design Inspect →](figma-design-inspect.md)
