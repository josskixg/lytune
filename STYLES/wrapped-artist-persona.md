[← Library / Katalog](README.md#wrapped) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=wrapped-artist-persona&theme=wrapped-ultraviolet-aura#playground)

# Wrapped Sound-Era Persona Slide

`wrapped-artist-persona` · Wrapped · wrapped, indie pop, tiktok, storytelling

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Sound Era at 02.80 s](../docs/previews/wrapped-artist-persona-verse.jpg)](../docs/previews/wrapped-artist-persona-verse.jpg) | [![Sound Era at 07.10 s](../docs/previews/wrapped-artist-persona.jpg)](../docs/previews/wrapped-artist-persona.jpg) | [![Sound Era at 12.55 s](../docs/previews/wrapped-artist-persona-outro.jpg)](../docs/previews/wrapped-artist-persona-outro.jpg) |

## English

Vibrant personality card pairing a glowing circular aura portrait, SOUND ERA badge, word-pop synced lyrics, and 4-bar audio stats.

**Editing tip** — Keep the eyes near the center of the portrait so the halo does not cut across the face.

## Bahasa Indonesia

Potret bundar dikelilingi lingkaran cahaya di bawah judul Sound Era. Tiga kartu kecil merangkum karakter musiknya dalam angka.

**Saran penyuntingan** — Letakkan mata dekat pusat potret agar bingkai lingkaran tidak memotong wajah.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo wrapped-artist-persona theme=wrapped-ultraviolet-aura preview` |
| Codex | `$lytune-studio demo wrapped-artist-persona theme=wrapped-ultraviolet-aura preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri. Tambahkan `photo="foto.jpg"` untuk sampul sendiri. / Add `photo="cover.jpg"` for a custom cover.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `wrapped-ultraviolet-aura` | `#c084fc` · `#fb7185` | `none` | `gimbal-3d` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3) · [Cover / Sampul](../docs/media/night-train.png)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out wrapped-artist-persona.mp4 --variant wrapped-artist-persona --theme wrapped-ultraviolet-aura --fx none --width 720 --height 1280 --renderer chromium --photo docs/media/night-train.png
```

[← Top Song](wrapped-aura-photo.md) · [All styles / Semua style](README.md) · [Wrapped Story →](wrapped-story.md)
