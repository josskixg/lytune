[← Library / Katalog](README.md#photography) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=newspaper-front-headline&theme=newspaper-ink-sepia#playground)

# Vintage Broadsheet Front Page

`newspaper-front-headline` · Photography · storytelling, acoustic, indie rock, editorial

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Front Page at 02.80 s](../docs/previews/newspaper-front-headline-verse.jpg)](../docs/previews/newspaper-front-headline-verse.jpg) | [![Front Page at 07.10 s](../docs/previews/newspaper-front-headline.jpg)](../docs/previews/newspaper-front-headline.jpg) | [![Front Page at 12.55 s](../docs/previews/newspaper-front-headline-outro.jpg)](../docs/previews/newspaper-front-headline-outro.jpg) |

## English

Editorial newspaper front page (THE MIDNIGHT CHRONICLE) displaying a framed feature photo, bold serif lyric headline, and edition metadata.

**Editing tip** — Use a lyric that sounds like a headline. Keep the main subject clear at newspaper scale.

## Bahasa Indonesia

Lirik menjadi berita utama di halaman depan The Midnight Chronicle. Huruf serif besar dan foto berita membuatnya tampak seperti koran cetak.

**Saran penyuntingan** — Pilih lirik yang terdengar seperti kepala berita dan subjek yang masih jelas saat foto diperkecil.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo newspaper-front-headline theme=newspaper-ink-sepia preview` |
| Codex | `$lytune-studio demo newspaper-front-headline theme=newspaper-ink-sepia preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri. Tambahkan `photo="foto.jpg"` untuk sampul sendiri. / Add `photo="cover.jpg"` for a custom cover.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `newspaper-ink-sepia` | `#f59e0b` · `#ef4444` | `none` | `gimbal-3d` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3) · [Cover / Sampul](../docs/media/night-train.png)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out newspaper-front-headline.mp4 --variant newspaper-front-headline --theme newspaper-ink-sepia --fx none --width 720 --height 1280 --renderer chromium --photo docs/media/night-train.png
```

[← Scrapbook](scrapbook-ransom-collage.md) · [All styles / Semua style](README.md) · [Vinyl Sleeve →](vinyl-gatefold-sleeve.md)
