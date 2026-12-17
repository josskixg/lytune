[← Library / Katalog](README.md#wrapped) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=wrapped-aura-photo&theme=wrapped-acid-lime#playground)

# Wrapped Top-Song Photo Card

`wrapped-aura-photo` · Wrapped · viral reels, pop, wrapped, photo edit, R&B

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Top Song at 02.80 s](../docs/previews/wrapped-aura-photo-verse.jpg)](../docs/previews/wrapped-aura-photo-verse.jpg) | [![Top Song at 07.10 s](../docs/previews/wrapped-aura-photo.jpg)](../docs/previews/wrapped-aura-photo.jpg) | [![Top Song at 12.55 s](../docs/previews/wrapped-aura-photo-outro.jpg)](../docs/previews/wrapped-aura-photo-outro.jpg) |

## English

Spotify Wrapped-inspired photo stage with #1 TOP SONG pill, neon aura photo frame, bold stacked kinetic lyrics, and listener percentile footer.

**Editing tip** — Choose a centered square cover and a short refrain below it. The rank is decorative.

## Bahasa Indonesia

Foto sampul menempati posisi pertama di kartu lagu teratas. Lirik bertumpuk di dekat angka peringkat dan persentase pendengar.

**Saran penyuntingan** — Pilih sampul persegi dengan subjek di tengah dan reff pendek di bawahnya. Peringkat hanya hiasan.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo wrapped-aura-photo theme=wrapped-acid-lime preview` |
| Codex | `$lytune-studio demo wrapped-aura-photo theme=wrapped-acid-lime preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri. Tambahkan `photo="foto.jpg"` untuk sampul sendiri. / Add `photo="cover.jpg"` for a custom cover.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `wrapped-acid-lime` | `#b8ff01` · `#ff3b9a` | `none` | `gimbal-3d` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3) · [Cover / Sampul](../docs/media/night-train.png)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out wrapped-aura-photo.mp4 --variant wrapped-aura-photo --theme wrapped-acid-lime --fx none --width 720 --height 1280 --renderer chromium --photo docs/media/night-train.png
```

[← Wrapped Poster](spotify-wrapped-poster.md) · [All styles / Semua style](README.md) · [Sound Era →](wrapped-artist-persona.md)
