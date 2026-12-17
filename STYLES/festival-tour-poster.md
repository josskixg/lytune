[← Library / Katalog](README.md#photography) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=festival-tour-poster&theme=wrapped-tangerine-pop#playground)

# Concert Lineup & Tour Poster

`festival-tour-poster` · Photography · rock, EDM, pop, hype, live tour

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Tour Poster at 02.80 s](../docs/previews/festival-tour-poster-verse.jpg)](../docs/previews/festival-tour-poster-verse.jpg) | [![Tour Poster at 07.10 s](../docs/previews/festival-tour-poster.jpg)](../docs/previews/festival-tour-poster.jpg) | [![Tour Poster at 12.55 s](../docs/previews/festival-tour-poster-outro.jpg)](../docs/previews/festival-tour-poster-outro.jpg) |

## English

Bold Swiss music-festival poster framing the central photo with WORLD TOUR banner, oversized chorus headline lyrics, and ticket barcode.

**Editing tip** — Choose a chorus line that could double as a festival name and keep it short.

## Bahasa Indonesia

Tulisan World Tour membingkai foto panggung bersama kode batang tiket. Bagian refrein dicetak sebesar judul utama poster konser.

**Saran penyuntingan** — Pilih penggalan reff pendek yang juga cocok menjadi nama festival.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo festival-tour-poster theme=wrapped-tangerine-pop preview` |
| Codex | `$lytune-studio demo festival-tour-poster theme=wrapped-tangerine-pop preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri. Tambahkan `photo="foto.jpg"` untuk sampul sendiri. / Add `photo="cover.jpg"` for a custom cover.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `wrapped-tangerine-pop` | `#ff6b2c` · `#facc15` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3) · [Cover / Sampul](../docs/media/night-train.png)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out festival-tour-poster.mp4 --variant festival-tour-poster --theme wrapped-tangerine-pop --fx none --width 720 --height 1280 --renderer chromium --photo docs/media/night-train.png
```

[← Chat Wallpaper](couple-chat-wallpaper.md) · [All styles / Semua style](README.md) · [VHS Memory →](vhs-camcorder-memory.md)
