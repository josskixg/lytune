[← Library / Katalog](README.md#data) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=sql-database-query&theme=vscode-nord-frost#playground)

# SQL Query & Result Table

`sql-database-query` · Data · indie pop, storytelling, backend memes, groove

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![SQL Results at 02.80 s](../docs/previews/sql-database-query-verse.jpg)](../docs/previews/sql-database-query-verse.jpg) | [![SQL Results at 07.10 s](../docs/previews/sql-database-query.jpg)](../docs/previews/sql-database-query.jpg) | [![SQL Results at 12.55 s](../docs/previews/sql-database-query-outro.jpg)](../docs/previews/sql-database-query-outro.jpg) |

## English

Database client executing a live-typed SELECT query over feelings and rendering an interactive result grid with active row highlight and energy meter.

**Editing tip** — Choose parallel phrases so the highlighted row is easy to compare with its neighbors.

## Bahasa Indonesia

Perintah SQL diketik di atas tabel hasil. Baris lirik yang sedang diputar disorot dan dilengkapi pengukur energi suara.

**Saran penyuntingan** — Pakai frasa berpola sama supaya baris aktif mudah dibandingkan dengan baris sekitarnya.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo sql-database-query theme=vscode-nord-frost preview` |
| Codex | `$lytune-studio demo sql-database-query theme=vscode-nord-frost preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vscode-nord-frost` | `#88c0d0` · `#81a1c1` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out sql-database-query.mp4 --variant sql-database-query --theme vscode-nord-frost --fx none --width 720 --height 1280 --renderer chromium
```

[← Build Pipeline](docker-ci-pipeline.md) · [All styles / Semua style](README.md) · [Network Log →](chrome-devtools-network.md)
