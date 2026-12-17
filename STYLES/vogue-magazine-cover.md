[← Library / Katalog](README.md#photography) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=vogue-magazine-cover&theme=vogue-ivory-noir#playground)

# Editorial Fashion Magazine Cover

`vogue-magazine-cover` · Photography · editorial, fashion, portrait, indie, hip-hop

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Magazine at 02.80 s](../docs/previews/vogue-magazine-cover-verse.jpg)](../docs/previews/vogue-magazine-cover-verse.jpg) | [![Magazine at 07.10 s](../docs/previews/vogue-magazine-cover.jpg)](../docs/previews/vogue-magazine-cover.jpg) | [![Magazine at 12.55 s](../docs/previews/vogue-magazine-cover-outro.jpg)](../docs/previews/vogue-magazine-cover-outro.jpg) |

## English

High-fashion magazine front cover (ISSUE 09) layering high-contrast serif headlines and synced lyrics over a framed portrait photo + barcode.

**Editing tip** — Leave space above the subject's head for the masthead and along the sides for cover lines.

## Bahasa Indonesia

Potret memenuhi sampul majalah mode. Nomor edisi, judul besar, dan kode batang mengapit wajah seperti pada majalah cetak.

**Saran penyuntingan** — Sisakan ruang di atas kepala untuk nama majalah dan di sisi foto untuk judul artikel.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo vogue-magazine-cover theme=vogue-ivory-noir preview` |
| Codex | `$lytune-studio demo vogue-magazine-cover theme=vogue-ivory-noir preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri. Tambahkan `photo="foto.jpg"` untuk sampul sendiri. / Add `photo="cover.jpg"` for a custom cover.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vogue-ivory-noir` | `#e5c185` · `#d6d3d1` | `none` | `gimbal-3d` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3) · [Cover / Sampul](../docs/media/night-train.png)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out vogue-magazine-cover.mp4 --variant vogue-magazine-cover --theme vogue-ivory-noir --fx none --width 720 --height 1280 --renderer chromium --photo docs/media/night-train.png
```

[← Sing Cover](apple-music-sing-cover.md) · [All styles / Semua style](README.md) · [Holo Card →](kpop-hologram-photocard.md)
