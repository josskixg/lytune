[← Library / Katalog](README.md#wrapped) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=wrapped-triptych&theme=cherry-blossom-night#playground)

# Wrapped Photo Triptych

`wrapped-triptych` · Wrapped · nostalgia, acoustic, city pop

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Triptych at 02.80 s](../docs/previews/wrapped-triptych-verse.jpg)](../docs/previews/wrapped-triptych-verse.jpg) | [![Triptych at 07.10 s](../docs/previews/wrapped-triptych.jpg)](../docs/previews/wrapped-triptych.jpg) | [![Triptych at 12.55 s](../docs/previews/wrapped-triptych-outro.jpg)](../docs/previews/wrapped-triptych-outro.jpg) |

## English

Three staggered crops of one cover move like a shutter above a closing lyric.

**Editing tip** — Keep the face in the middle third so the two seams frame it as the strips move.

## Bahasa Indonesia

Satu foto dibagi menjadi tiga bidang. Tiap bidang bergeser seperti rana kamera, sementara kutipan lirik muncul di bawahnya.

**Saran penyuntingan** — Letakkan wajah di sepertiga tengah agar sambungan panel mengapit wajah saat bergerak.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo wrapped-triptych theme=cherry-blossom-night preview` |
| Codex | `$lytune-studio demo wrapped-triptych theme=cherry-blossom-night preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri. Tambahkan `photo="foto.jpg"` untuk sampul sendiri. / Add `photo="cover.jpg"` for a custom cover.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `cherry-blossom-night` | `#fb7185` · `#f9a8d4` | `none` | `gimbal-3d` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3) · [Cover / Sampul](../docs/media/night-train.png)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out wrapped-triptych.mp4 --variant wrapped-triptych --theme cherry-blossom-night --fx none --width 720 --height 1280 --renderer chromium --photo docs/media/night-train.png
```

[← Echo](wrapped-echo.md) · [All styles / Semua style](README.md) · [Wrapped Poster →](spotify-wrapped-poster.md)
