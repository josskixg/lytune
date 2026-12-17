[← Library / Katalog](README.md#photography) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=spotify-canvas-loop&theme=spotify-emerald-stage#playground)

# Full-Bleed Vertical Canvas Story

`spotify-canvas-loop` · Photography · reggaeton, pop, chill, spotify canvas, viral

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Canvas Loop at 02.80 s](../docs/previews/spotify-canvas-loop-verse.jpg)](../docs/previews/spotify-canvas-loop-verse.jpg) | [![Canvas Loop at 07.10 s](../docs/previews/spotify-canvas-loop.jpg)](../docs/previews/spotify-canvas-loop.jpg) | [![Canvas Loop at 12.55 s](../docs/previews/spotify-canvas-loop-outro.jpg)](../docs/previews/spotify-canvas-loop-outro.jpg) |

## English

Full-bleed 9:16 photo Canvas with smooth Ken Burns zoom, deep vignette gradient, bold floating synced lyrics, and bottom scrub bar.

**Editing tip** — Leave breathing room around the subject for the slow zoom and keep the lower area dark.

## Bahasa Indonesia

Foto memenuhi layar vertikal dan perlahan mendekat. Lirik tetap berada di bagian bawah agar bagian utama foto mudah dilihat.

**Saran penyuntingan** — Sisakan ruang di sekitar subjek untuk zoom perlahan dan pilih area bawah yang gelap.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo spotify-canvas-loop theme=spotify-emerald-stage preview` |
| Codex | `$lytune-studio demo spotify-canvas-loop theme=spotify-emerald-stage preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri. Tambahkan `photo="foto.jpg"` untuk sampul sendiri. / Add `photo="cover.jpg"` for a custom cover.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `spotify-emerald-stage` | `#1ed760` · `#38bdf8` | `none` | `cinema-239` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3) · [Cover / Sampul](../docs/media/night-train.png)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out spotify-canvas-loop.mp4 --variant spotify-canvas-loop --theme spotify-emerald-stage --fx none --width 720 --height 1280 --renderer chromium --photo docs/media/night-train.png
```

[← Gallery](museum-gallery-plaque.md) · [All styles / Semua style](README.md) · [Hanging Print →](polaroid-clothesline-drop.md)
