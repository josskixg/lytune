[← Library / Katalog](README.md#lyrics) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=polaroid-exif-frame&theme=editorial-film#playground)

# 35mm Film / EXIF Code Card

`polaroid-exif-frame` · Lyrics · acoustic, folk, ballad, galau, nostalgia

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![EXIF Frame at 02.80 s](../docs/previews/polaroid-exif-frame-verse.jpg)](../docs/previews/polaroid-exif-frame-verse.jpg) | [![EXIF Frame at 07.10 s](../docs/previews/polaroid-exif-frame.jpg)](../docs/previews/polaroid-exif-frame.jpg) | [![EXIF Frame at 12.55 s](../docs/previews/polaroid-exif-frame-outro.jpg)](../docs/previews/polaroid-exif-frame-outro.jpg) |

## English

Darkroom matte frame pairing warm editorial serif lyrics with camera EXIF exposure telemetry, film frame counter, and poetic code strip.

**Editing tip** — Treat the lyric as a caption for a memory. This frame uses text and metadata without a photo input.

## Bahasa Indonesia

Lirik dicetak dengan huruf serif pada bingkai foto 35 mm. Data kamera dan baris kode di tepinya memberi kesan lembar cetak dari kamar gelap.

**Saran penyuntingan** — Buat lirik seperti keterangan sebuah kenangan. Bingkai ini memakai teks dan metadata tanpa masukan foto.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo polaroid-exif-frame theme=editorial-film preview` |
| Codex | `$lytune-studio demo polaroid-exif-frame theme=editorial-film preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `editorial-film` | `#e0a96d` · `#c87d55` | `none` | `rec-viewfinder` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out polaroid-exif-frame.mp4 --variant polaroid-exif-frame --theme editorial-film --fx none --width 720 --height 1280 --renderer chromium
```

[← Music Stage](apple-music-code-stage.md) · [All styles / Semua style](README.md) · [Zen Type →](zen-typewriter-minimal.md)
