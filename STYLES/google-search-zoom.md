[← Library / Katalog](README.md#editors) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=google-search-zoom&theme=vscode-github-dark#playground)

# Search Bar Autocomplete Zoom

`google-search-zoom` · Editors · TikTok, dev humor, pop, upbeat, viral edits

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Search at 02.80 s](../docs/previews/google-search-zoom-verse.jpg)](../docs/previews/google-search-zoom-verse.jpg) | [![Search at 07.10 s](../docs/previews/google-search-zoom.jpg)](../docs/previews/google-search-zoom.jpg) | [![Search at 12.55 s](../docs/previews/google-search-zoom-outro.jpg)](../docs/previews/google-search-zoom-outro.jpg) |

## English

Close-up panning across a glowing search bar typing out each lyric with live autocomplete suggestion chips and code query.

**Editing tip** — Use a question the listener might type into a search box.

## Bahasa Indonesia

Kamera bergerak menyusuri kotak pencarian saat lirik diketik. Saran pencarian muncul di bawahnya mengikuti masukan terbaru.

**Saran penyuntingan** — Pakai pertanyaan yang mungkin diketik pendengar di kolom pencarian.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo google-search-zoom theme=vscode-github-dark preview` |
| Codex | `$lytune-studio demo google-search-zoom theme=vscode-github-dark preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vscode-github-dark` | `#58a6ff` · `#f78166` | `none` | `typing-zoom` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out google-search-zoom.mp4 --variant google-search-zoom --theme vscode-github-dark --fx none --width 720 --height 1280 --renderer chromium
```

[← Macro Cursor](macro-cursor-zoom-type.md) · [All styles / Semua style](README.md) · [Address Bar →](arc-browser-url-zoom.md)
