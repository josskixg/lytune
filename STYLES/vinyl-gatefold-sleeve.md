[← Library / Katalog](README.md#photography) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=vinyl-gatefold-sleeve&theme=vinyl-warm-walnut#playground)

# Vinyl Record Emerging from Sleeve

`vinyl-gatefold-sleeve` · Photography · vinyl, lo-fi, jazzhop, soul, classic

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Vinyl Sleeve at 02.80 s](../docs/previews/vinyl-gatefold-sleeve-verse.jpg)](../docs/previews/vinyl-gatefold-sleeve-verse.jpg) | [![Vinyl Sleeve at 07.10 s](../docs/previews/vinyl-gatefold-sleeve.jpg)](../docs/previews/vinyl-gatefold-sleeve.jpg) | [![Vinyl Sleeve at 12.55 s](../docs/previews/vinyl-gatefold-sleeve-outro.jpg)](../docs/previews/vinyl-gatefold-sleeve-outro.jpg) |

## English

Square photo album sleeve with a grooved vinyl disc sliding halfway out and spinning smoothly to BPM above warm synced liner lyrics.

**Editing tip** — Use square artwork with the subject off the right edge where the disc emerges.

## Bahasa Indonesia

Piringan hitam menyembul dari sampul album bergambar foto. Alur di permukaannya terlihat saat piringan berputar mengikuti tempo.

**Saran penyuntingan** — Pilih sampul persegi dan jauhkan subjek dari sisi kanan tempat piringan muncul.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo vinyl-gatefold-sleeve theme=vinyl-warm-walnut preview` |
| Codex | `$lytune-studio demo vinyl-gatefold-sleeve theme=vinyl-warm-walnut preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri. Tambahkan `photo="foto.jpg"` untuk sampul sendiri. / Add `photo="cover.jpg"` for a custom cover.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vinyl-warm-walnut` | `#eab308` · `#f97316` | `none` | `gimbal-3d` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3) · [Cover / Sampul](../docs/media/night-train.png)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out vinyl-gatefold-sleeve.mp4 --variant vinyl-gatefold-sleeve --theme vinyl-warm-walnut --fx none --width 720 --height 1280 --renderer chromium --photo docs/media/night-train.png
```

[← Front Page](newspaper-front-headline.md) · [All styles / Semua style](README.md) · [Gallery →](museum-gallery-plaque.md)
