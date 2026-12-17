[← Library / Katalog](README.md#editors) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=github-contrib-heatmap&theme=vscode-catppuccin#playground)

# GitHub Contribution Heatmap

`github-contrib-heatmap` · Editors · indie folk, late-night coding, lo-fi, reflective, pop

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Contribution Map at 02.80 s](../docs/previews/github-contrib-heatmap-verse.jpg)](../docs/previews/github-contrib-heatmap-verse.jpg) | [![Contribution Map at 07.10 s](../docs/previews/github-contrib-heatmap.jpg)](../docs/previews/github-contrib-heatmap.jpg) | [![Contribution Map at 12.55 s](../docs/previews/github-contrib-heatmap-outro.jpg)](../docs/previews/github-contrib-heatmap-outro.jpg) |

## English

Developer profile heatmap with a deterministic 16x7 beat-reactive contribution grid, streak telemetry, and a pinned lyric commit card.

**Editing tip** — Use a recurring line for the pinned commit. Let the grid provide the variation.

## Bahasa Indonesia

Petak kontribusi GitHub menyala mengikuti ketukan. Di dekat kisi berukuran 16 × 7 itu, sebuah kartu menampilkan lirik sebagai pesan commit.

**Saran penyuntingan** — Ulangi satu baris untuk commit yang disematkan dan biarkan pola petak memberi variasi.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo github-contrib-heatmap theme=vscode-catppuccin preview` |
| Codex | `$lytune-studio demo github-contrib-heatmap theme=vscode-catppuccin preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vscode-catppuccin` | `#cba6f7` · `#f5c2e7` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out github-contrib-heatmap.mp4 --variant github-contrib-heatmap --theme vscode-catppuccin --fx none --width 720 --height 1280 --renderer chromium
```

[← Regex Matcher](regex-live-matcher.md) · [All styles / Semua style](README.md) · [Node Graph →](blender-node-graph.md)
