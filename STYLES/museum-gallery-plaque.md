[← Library / Katalog](README.md#photography) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=museum-gallery-plaque&theme=editorial-film#playground)

# Fine-Art Museum Frame & Placard

`museum-gallery-plaque` · Photography · classical, ambient, ballad, fine art, indie

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Gallery at 02.80 s](../docs/previews/museum-gallery-plaque-verse.jpg)](../docs/previews/museum-gallery-plaque-verse.jpg) | [![Gallery at 07.10 s](../docs/previews/museum-gallery-plaque.jpg)](../docs/previews/museum-gallery-plaque.jpg) | [![Gallery at 12.55 s](../docs/previews/museum-gallery-plaque-outro.jpg)](../docs/previews/museum-gallery-plaque-outro.jpg) |

## English

Spotlighted gallery wall showcasing a matted museum photo frame above a crisp exhibition placard with serif synced lyrics and track provenance.

**Editing tip** — Use a single strong image and a quiet line that could stand on an exhibition label.

## Bahasa Indonesia

Sorot lampu mengarah ke foto berbingkai di dinding galeri. Lirik dicetak dengan huruf serif pada plakat keterangan karya.

**Saran penyuntingan** — Pilih satu gambar yang kuat dan lirik tenang seperti keterangan karya di pameran.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo museum-gallery-plaque theme=editorial-film preview` |
| Codex | `$lytune-studio demo museum-gallery-plaque theme=editorial-film preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri. Tambahkan `photo="foto.jpg"` untuk sampul sendiri. / Add `photo="cover.jpg"` for a custom cover.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `editorial-film` | `#e0a96d` · `#c87d55` | `none` | `gimbal-3d` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3) · [Cover / Sampul](../docs/media/night-train.png)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out museum-gallery-plaque.mp4 --variant museum-gallery-plaque --theme editorial-film --fx none --width 720 --height 1280 --renderer chromium --photo docs/media/night-train.png
```

[← Vinyl Sleeve](vinyl-gatefold-sleeve.md) · [All styles / Semua style](README.md) · [Canvas Loop →](spotify-canvas-loop.md)
