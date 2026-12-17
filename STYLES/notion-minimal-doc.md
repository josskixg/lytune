[← Library / Katalog](README.md#lyrics) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=notion-minimal-doc&theme=vscode-rose-pine#playground)

# Notion Editorial Page

`notion-minimal-doc` · Lyrics · acoustic, study vibes, dream pop, galau, aesthetic

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Notion at 02.80 s](../docs/previews/notion-minimal-doc-verse.jpg)](../docs/previews/notion-minimal-doc-verse.jpg) | [![Notion at 07.10 s](../docs/previews/notion-minimal-doc.jpg)](../docs/previews/notion-minimal-doc.jpg) | [![Notion at 12.55 s](../docs/previews/notion-minimal-doc-outro.jpg)](../docs/previews/notion-minimal-doc-outro.jpg) |

## English

Clean knowledge-base page card with cover accent bar, callout quote block for word-synced lyrics, and inline syntax-highlighted code block.

**Editing tip** — Write the lyric as a journal entry and keep the strongest sentence in the callout.

## Bahasa Indonesia

Halaman catatan bergaya Notion menempatkan lirik dalam kotak kutipan. Kode pendek menyatu dengan isi dokumen.

**Saran penyuntingan** — Susun lirik seperti catatan harian dan taruh kalimat terkuat di kotak kutipan.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo notion-minimal-doc theme=vscode-rose-pine preview` |
| Codex | `$lytune-studio demo notion-minimal-doc theme=vscode-rose-pine preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vscode-rose-pine` | `#ebbcba` · `#c4a7e7` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out notion-minimal-doc.mp4 --variant notion-minimal-doc --theme vscode-rose-pine --fx none --width 720 --height 1280 --renderer chromium
```

[← Letterbox](cinema-letterbox-sub.md) · [All styles / Semua style](README.md) · [Receipt →](cyber-receipt-thermal.md)
