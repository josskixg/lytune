[← Library / Katalog](README.md#lyrics) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=markdown-docs-preview&theme=editorial-film#playground)

# MDX Editorial Docs Split

`markdown-docs-preview` · Lyrics · acoustic, ballad, galau, folk, study vibes

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![MDX Preview at 02.80 s](../docs/previews/markdown-docs-preview-verse.jpg)](../docs/previews/markdown-docs-preview-verse.jpg) | [![MDX Preview at 07.10 s](../docs/previews/markdown-docs-preview.jpg)](../docs/previews/markdown-docs-preview.jpg) | [![MDX Preview at 12.55 s](../docs/previews/markdown-docs-preview-outro.jpg)](../docs/previews/markdown-docs-preview-outro.jpg) |

## English

Dual-pane documentation editor pairing raw MDX markdown & fenced code above with warm rendered serif editorial typography and a hairline progress bar below.

**Editing tip** — Choose a complete sentence that works as both a markdown source line and a quotation.

## Bahasa Indonesia

Bagian atas memperlihatkan cara menulis bait dalam Markdown. Di bawahnya, teks yang sama tampil seperti halaman buku dengan huruf serif dan warna hangat.

**Saran penyuntingan** — Pilih satu kalimat utuh yang enak dibaca sebagai sumber Markdown sekaligus kutipan.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo markdown-docs-preview theme=editorial-film preview` |
| Codex | `$lytune-studio demo markdown-docs-preview theme=editorial-film preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `editorial-film` | `#e0a96d` · `#c87d55` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out markdown-docs-preview.mp4 --variant markdown-docs-preview --theme editorial-film --fx none --width 720 --height 1280 --renderer chromium
```

[← Spotlight](macos-spotlight-cmd.md) · [All styles / Semua style](README.md) · [Music Stage →](apple-music-code-stage.md)
