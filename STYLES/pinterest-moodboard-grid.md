[← Library / Katalog](README.md#photography) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=pinterest-moodboard-grid&theme=matcha-latte-zen#playground)

# Aesthetic Bento Moodboard Collage

`pinterest-moodboard-grid` · Photography · aesthetic, dream pop, indie, pinterest, chill

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Moodboard at 02.80 s](../docs/previews/pinterest-moodboard-grid-verse.jpg)](../docs/previews/pinterest-moodboard-grid-verse.jpg) | [![Moodboard at 07.10 s](../docs/previews/pinterest-moodboard-grid.jpg)](../docs/previews/pinterest-moodboard-grid.jpg) | [![Moodboard at 12.55 s](../docs/previews/pinterest-moodboard-grid-outro.jpg)](../docs/previews/pinterest-moodboard-grid-outro.jpg) |

## English

Curated vertical bento moodboard pairing a tall portrait photo tile, palette swatch chip, BPM telemetry card, and bold lyric block.

**Editing tip** — Choose a tall portrait and match the theme accent to a color in the photo.

## Bahasa Indonesia

Potret, contoh warna, dan angka tempo tersusun dalam kisi vertikal. Penonton bisa melihat palet foto dan karakter musik dalam satu tampilan.

**Saran penyuntingan** — Pilih potret vertikal dan cocokkan aksen tema dengan satu warna di foto.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo pinterest-moodboard-grid theme=matcha-latte-zen preview` |
| Codex | `$lytune-studio demo pinterest-moodboard-grid theme=matcha-latte-zen preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri. Tambahkan `photo="foto.jpg"` untuk sampul sendiri. / Add `photo="cover.jpg"` for a custom cover.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `matcha-latte-zen` | `#86efac` · `#fcd34d` | `none` | `gimbal-3d` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3) · [Cover / Sampul](../docs/media/night-train.png)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out pinterest-moodboard-grid.mp4 --variant pinterest-moodboard-grid --theme matcha-latte-zen --fx none --width 720 --height 1280 --renderer chromium --photo docs/media/night-train.png
```

[← CD Booklet](cd-jewel-case-insert.md) · [All styles / Semua style](README.md) · [Film Poster →](cinema-imax-poster.md)
