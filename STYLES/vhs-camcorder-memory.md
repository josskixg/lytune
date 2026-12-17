[← Library / Katalog](README.md#photography) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=vhs-camcorder-memory&theme=amber-crt-vintage#playground)

# 1998 VHS Home-Video Memory

`vhs-camcorder-memory` · Photography · retro, synthwave, lo-fi, 90s, nostalgia

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![VHS Memory at 02.80 s](../docs/previews/vhs-camcorder-memory-verse.jpg)](../docs/previews/vhs-camcorder-memory-verse.jpg) | [![VHS Memory at 07.10 s](../docs/previews/vhs-camcorder-memory.jpg)](../docs/previews/vhs-camcorder-memory.jpg) | [![VHS Memory at 12.55 s](../docs/previews/vhs-camcorder-memory-outro.jpg)](../docs/previews/vhs-camcorder-memory-outro.jpg) |

## English

Retro VHS tape playback HUD (PLAY ▶, SLP, DEC 06 1998) with subtle tracking scanlines over your photo and classic yellow broadcast subtitles.

**Editing tip** — Try a low-light photograph with a dark lower edge for the yellow subtitles.

## Bahasa Indonesia

Foto terlihat seperti cuplikan kaset video dari tahun 1998. Tanda pemutaran dan takarir kuning meniru tampilan rekaman rumahan.

**Saran penyuntingan** — Coba foto minim cahaya dengan area bawah gelap agar takarir kuning terbaca.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo vhs-camcorder-memory theme=amber-crt-vintage preview` |
| Codex | `$lytune-studio demo vhs-camcorder-memory theme=amber-crt-vintage preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri. Tambahkan `photo="foto.jpg"` untuk sampul sendiri. / Add `photo="cover.jpg"` for a custom cover.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `amber-crt-vintage` | `#ffb000` · `#f97316` | `none` | `rec-viewfinder` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3) · [Cover / Sampul](../docs/media/night-train.png)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out vhs-camcorder-memory.mp4 --variant vhs-camcorder-memory --theme amber-crt-vintage --fx none --width 720 --height 1280 --renderer chromium --photo docs/media/night-train.png
```

[← Tour Poster](festival-tour-poster.md) · [All styles / Semua style](README.md) · [CD Booklet →](cd-jewel-case-insert.md)
