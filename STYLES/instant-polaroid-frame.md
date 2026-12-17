[← Library / Katalog](README.md#lyrics) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=instant-polaroid-frame&theme=matcha-latte-zen#playground)

# 35mm Instant Film Frame

`instant-polaroid-frame` · Lyrics · nostalgia, acoustic, indie folk, ballad, memories

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Instant Film at 02.80 s](../docs/previews/instant-polaroid-frame-verse.jpg)](../docs/previews/instant-polaroid-frame-verse.jpg) | [![Instant Film at 07.10 s](../docs/previews/instant-polaroid-frame.jpg)](../docs/previews/instant-polaroid-frame.jpg) | [![Instant Film at 12.55 s](../docs/previews/instant-polaroid-frame-outro.jpg)](../docs/previews/instant-polaroid-frame-outro.jpg) |

## English

Softly swaying instant-film frame featuring a developing gradient exposure window, bold handwritten-style lyric caption, and EXIF code stamp.

**Editing tip** — Use a date or place as the lyric to make the built-in exposure frame feel personal.

## Bahasa Indonesia

Bingkai foto instan berayun perlahan saat warna mulai muncul di bidang gambar. Lirik bergaya tulisan tangan dan data kamera mengisi tepinya.

**Saran penyuntingan** — Gunakan tanggal atau tempat dalam lirik agar bingkai film bawaan terasa pribadi.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo instant-polaroid-frame theme=matcha-latte-zen preview` |
| Codex | `$lytune-studio demo instant-polaroid-frame theme=matcha-latte-zen preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `matcha-latte-zen` | `#86efac` · `#fcd34d` | `none` | `rec-viewfinder` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out instant-polaroid-frame.mp4 --variant instant-polaroid-frame --theme matcha-latte-zen --fx none --width 720 --height 1280 --renderer chromium
```

[← Paused Film](cinema-pause-overlay.md) · [All styles / Semua style](README.md) · [Spatial Glass →](spatial-vision-glass.md)
