[← Library / Katalog](README.md#editors) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=arc-browser-url-zoom&theme=cherry-blossom-night#playground)

# Browser Command URL Zoom

`arc-browser-url-zoom` · Editors · tech reels, synth pop, indie, UI showcase

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Address Bar at 02.80 s](../docs/previews/arc-browser-url-zoom-verse.jpg)](../docs/previews/arc-browser-url-zoom-verse.jpg) | [![Address Bar at 07.10 s](../docs/previews/arc-browser-url-zoom.jpg)](../docs/previews/arc-browser-url-zoom.jpg) | [![Address Bar at 12.55 s](../docs/previews/arc-browser-url-zoom-outro.jpg)](../docs/previews/arc-browser-url-zoom-outro.jpg) |

## English

Floating browser command bar zooming in and panning across https://lytune.dev/ slugs as lyrics type above a glass stage card.

**Editing tip** — Choose a phrase with a short readable slug so the destination remains recognizable.

## Bahasa Indonesia

Kamera mendekati bilah perintah peramban. Potongan lirik diketik seperti bagian alamat situs di atas teks utama lagu.

**Saran penyuntingan** — Pilih frasa yang menghasilkan alamat pendek agar tujuan tetap mudah dikenali.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo arc-browser-url-zoom theme=cherry-blossom-night preview` |
| Codex | `$lytune-studio demo arc-browser-url-zoom theme=cherry-blossom-night preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `cherry-blossom-night` | `#fb7185` · `#f9a8d4` | `none` | `typing-zoom` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out arc-browser-url-zoom.mp4 --variant arc-browser-url-zoom --theme cherry-blossom-night --fx none --width 720 --height 1280 --renderer chromium
```

[← Search](google-search-zoom.md) · [All styles / Semua style](README.md) · [Minimap →](sublime-minimap-zoom.md)
