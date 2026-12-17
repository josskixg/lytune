[← Library / Katalog](README.md#wrapped) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=spotify-wrapped-poster&theme=sunset-miami-drive#playground)

# Wrapped Aura Kinetic Poster

`spotify-wrapped-poster` · Wrapped · pop, dance, year-end, TikTok, upbeat

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Wrapped Poster at 02.80 s](../docs/previews/spotify-wrapped-poster-verse.jpg)](../docs/previews/spotify-wrapped-poster-verse.jpg) | [![Wrapped Poster at 07.10 s](../docs/previews/spotify-wrapped-poster.jpg)](../docs/previews/spotify-wrapped-poster.jpg) | [![Wrapped Poster at 12.55 s](../docs/previews/spotify-wrapped-poster-outro.jpg)](../docs/previews/spotify-wrapped-poster-outro.jpg) |

## English

Vibrant dual-gradient aura orb backdrop with stacked bold poster typography, TOP 0.01% TRACK badge, and monospace code receipt strip.

**Editing tip** — Use two to five strong words for the stack. The percentile is decorative.

## Bahasa Indonesia

Huruf besar bertumpuk di atas gradasi warna. Lencana persentase pendengar membuatnya tampak seperti poster rangkuman musik tahunan.

**Saran penyuntingan** — Pilih dua sampai lima kata yang kuat untuk susunan vertikal. Angka persentil bersifat dekoratif.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo spotify-wrapped-poster theme=sunset-miami-drive preview` |
| Codex | `$lytune-studio demo spotify-wrapped-poster theme=sunset-miami-drive preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `sunset-miami-drive` | `#fb923c` · `#ec4899` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out spotify-wrapped-poster.mp4 --variant spotify-wrapped-poster --theme sunset-miami-drive --fx none --width 720 --height 1280 --renderer chromium
```

[← Triptych](wrapped-triptych.md) · [All styles / Semua style](README.md) · [Top Song →](wrapped-aura-photo.md)
