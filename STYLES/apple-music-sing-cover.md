[← Library / Katalog](README.md#photography) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=apple-music-sing-cover&theme=crimson-velvet-noir#playground)

# Apple Music Blurred Cover & Sing

`apple-music-sing-cover` · Photography · karaoke, pop, ballad, R&B, mainstream

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Sing Cover at 02.80 s](../docs/previews/apple-music-sing-cover-verse.jpg)](../docs/previews/apple-music-sing-cover-verse.jpg) | [![Sing Cover at 07.10 s](../docs/previews/apple-music-sing-cover.jpg)](../docs/previews/apple-music-sing-cover.jpg) | [![Sing Cover at 12.55 s](../docs/previews/apple-music-sing-cover-outro.jpg)](../docs/previews/apple-music-sing-cover-outro.jpg) |

## English

Lush blurred photo backdrop with floating square cover art, animated track bar, and oversized word-by-word glowing Apple Music Sing lyrics.

**Editing tip** — Pick artwork with a strong color silhouette. The blurred layer inherits its colors.

## Bahasa Indonesia

Foto yang sama tampil tajam sebagai sampul persegi dan samar sebagai latar. Setiap kata menyala bergantian mengikuti nyanyian.

**Saran penyuntingan** — Pilih sampul dengan warna yang tegas karena lapisan buram mengambil warna yang sama.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo apple-music-sing-cover theme=crimson-velvet-noir preview` |
| Codex | `$lytune-studio demo apple-music-sing-cover theme=crimson-velvet-noir preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri. Tambahkan `photo="foto.jpg"` untuk sampul sendiri. / Add `photo="cover.jpg"` for a custom cover.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `crimson-velvet-noir` | `#f43f5e` · `#fb923c` | `none` | `gimbal-3d` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3) · [Cover / Sampul](../docs/media/night-train.png)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out apple-music-sing-cover.mp4 --variant apple-music-sing-cover --theme crimson-velvet-noir --fx none --width 720 --height 1280 --renderer chromium --photo docs/media/night-train.png
```

[← Lock Screen](ios-lockscreen-player.md) · [All styles / Semua style](README.md) · [Magazine →](vogue-magazine-cover.md)
