[← Library / Katalog](README.md#photography) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=cinema-imax-poster&theme=vogue-ivory-noir#playground)

# Theatrical Movie Poster & Credits

`cinema-imax-poster` · Photography · soundtrack, cinematic, orchestral, ballad, epic

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Film Poster at 02.80 s](../docs/previews/cinema-imax-poster-verse.jpg)](../docs/previews/cinema-imax-poster-verse.jpg) | [![Film Poster at 07.10 s](../docs/previews/cinema-imax-poster.jpg)](../docs/previews/cinema-imax-poster.jpg) | [![Film Poster at 12.55 s](../docs/previews/cinema-imax-poster-outro.jpg)](../docs/previews/cinema-imax-poster-outro.jpg) |

## English

IMAX theatrical film poster framing a dramatic portrait photo with top critic laurels, italic widescreen lyric tagline, and billing block.

**Editing tip** — Use a portrait with a strong silhouette and turn the lyric into a one-line tagline.

## Bahasa Indonesia

Foto menjadi gambar utama poster film. Kutipan lirik dicetak miring di atas deretan kredit kecil di bagian bawah.

**Saran penyuntingan** — Pilih potret dengan siluet tegas lalu jadikan lirik sebagai slogan film satu baris.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo cinema-imax-poster theme=vogue-ivory-noir preview` |
| Codex | `$lytune-studio demo cinema-imax-poster theme=vogue-ivory-noir preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri. Tambahkan `photo="foto.jpg"` untuk sampul sendiri. / Add `photo="cover.jpg"` for a custom cover.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vogue-ivory-noir` | `#e5c185` · `#d6d3d1` | `none` | `gimbal-3d` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3) · [Cover / Sampul](../docs/media/night-train.png)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out cinema-imax-poster.mp4 --variant cinema-imax-poster --theme vogue-ivory-noir --fx none --width 720 --height 1280 --renderer chromium --photo docs/media/night-train.png
```

[← Moodboard](pinterest-moodboard-grid.md) · [All styles / Semua style](README.md) · [Lock Screen →](ios-lockscreen-player.md)
