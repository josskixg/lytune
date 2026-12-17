[← Library / Katalog](README.md#photography) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=scrapbook-ransom-collage&theme=polaroid-golden-hour#playground)

# Paper Cutout Zine & Tape Collage

`scrapbook-ransom-collage` · Photography · indie pop, punk, alt, collage, aesthetic

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Scrapbook at 02.80 s](../docs/previews/scrapbook-ransom-collage-verse.jpg)](../docs/previews/scrapbook-ransom-collage-verse.jpg) | [![Scrapbook at 07.10 s](../docs/previews/scrapbook-ransom-collage.jpg)](../docs/previews/scrapbook-ransom-collage.jpg) | [![Scrapbook at 12.55 s](../docs/previews/scrapbook-ransom-collage-outro.jpg)](../docs/previews/scrapbook-ransom-collage-outro.jpg) |

## English

Tactile indie scrapbook collage pairing a masking-taped tilted photo print, cutout highlight lyric tiles, and inked artist stamp.

**Editing tip** — Pair a candid photo with a short phrase so the cutout words have room to breathe.

## Bahasa Indonesia

Foto miring direkatkan dengan selotip di atas beberapa lapis kertas. Setiap kata terlihat seperti potongan dari halaman majalah yang berbeda.

**Saran penyuntingan** — Pasangkan foto spontan dengan frasa pendek agar potongan kata tidak berdesakan.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo scrapbook-ransom-collage theme=polaroid-golden-hour preview` |
| Codex | `$lytune-studio demo scrapbook-ransom-collage theme=polaroid-golden-hour preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri. Tambahkan `photo="foto.jpg"` untuk sampul sendiri. / Add `photo="cover.jpg"` for a custom cover.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `polaroid-golden-hour` | `#fb923c` · `#f472b6` | `none` | `gimbal-3d` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3) · [Cover / Sampul](../docs/media/night-train.png)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out scrapbook-ransom-collage.mp4 --variant scrapbook-ransom-collage --theme polaroid-golden-hour --fx none --width 720 --height 1280 --renderer chromium --photo docs/media/night-train.png
```

[← Film Strip](kodak-film-contact.md) · [All styles / Semua style](README.md) · [Front Page →](newspaper-front-headline.md)
