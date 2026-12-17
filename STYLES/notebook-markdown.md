[← Library / Katalog](README.md#lyrics) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=notebook-markdown&theme=vscode-nord-frost#playground)

# Interactive Notebook Cells

`notebook-markdown` · Lyrics · acoustic, folk, galau, aesthetic study, indie

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Notebook Cells at 02.80 s](../docs/previews/notebook-markdown-verse.jpg)](../docs/previews/notebook-markdown-verse.jpg) | [![Notebook Cells at 07.10 s](../docs/previews/notebook-markdown.jpg)](../docs/previews/notebook-markdown.jpg) | [![Notebook Cells at 12.55 s](../docs/previews/notebook-markdown-outro.jpg)](../docs/previews/notebook-markdown-outro.jpg) |

## English

Jupyter-inspired notebook alternating compact code cells (In [n]:) with warm editorial serif/markdown rendered output cards (Out [n]:) that glide into focus smoothly.

**Editing tip** — Pair a short question in the input with a sung answer in the output.

## Bahasa Indonesia

Setiap bait menjadi satu sel di Jupyter Notebook. Kode masuk di bagian In, lalu lirik tampil sebagai hasilnya di bagian Out dengan huruf serif.

**Saran penyuntingan** — Pasangkan pertanyaan singkat di sel masukan dengan jawaban yang dinyanyikan di bawahnya.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo notebook-markdown theme=vscode-nord-frost preview` |
| Codex | `$lytune-studio demo notebook-markdown theme=vscode-nord-frost preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vscode-nord-frost` | `#88c0d0` · `#81a1c1` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out notebook-markdown.mp4 --variant notebook-markdown --theme vscode-nord-frost --fx none --width 720 --height 1280 --renderer chromium
```

[← Split Output](chat-compiler-split.md) · [All styles / Semua style](README.md) · [Glass Player →](spotify-code-card.md)
