[← Library / Katalog](README.md#wrapped) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=wrapped-story&theme=wrapped-acid-lime#playground)

# Wrapped Story Mix

`wrapped-story` · Wrapped · recap, medley, reels

| 02.80 s | 07.10 s | 11.45 s | 12.55 s |
| :---: | :---: | :---: | :---: |
| [![Wrapped Story at 02.80 s](../docs/previews/wrapped-story-verse.jpg)](../docs/previews/wrapped-story-verse.jpg) | [![Wrapped Story at 07.10 s](../docs/previews/wrapped-story.jpg)](../docs/previews/wrapped-story.jpg) | [![Wrapped Story at 11.45 s](../docs/previews/wrapped-story-echo.jpg)](../docs/previews/wrapped-story-echo.jpg) | [![Wrapped Story at 12.55 s](../docs/previews/wrapped-story-outro.jpg)](../docs/previews/wrapped-story-outro.jpg) |

## English

Orbit opens on the cover. Tempo brings in the pulse, Echo follows the current word and Triptych closes on three slices of the same image.

**Editing tip** — A 16-second clip gives Orbit, Tempo, Echo and Triptych four seconds each. Reorder them with a custom sequence.

## Bahasa Indonesia

Satu video berganti tampilan secara otomatis. Orbit membuka dengan sampul, Tempo menonjolkan ketukan, Echo mengulang kata aktif, lalu Triptych menutup dengan tiga potongan foto.

**Saran penyuntingan** — Klip 16 detik memberi Orbit, Tempo, Echo, dan Triptych masing-masing empat detik. Ubah susunannya dengan urutan kustom.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo wrapped-story theme=wrapped-acid-lime preview` |
| Codex | `$lytune-studio demo wrapped-story theme=wrapped-acid-lime preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri. Tambahkan `photo="foto.jpg"` untuk sampul sendiri. / Add `photo="cover.jpg"` for a custom cover.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `wrapped-acid-lime` | `#b8ff01` · `#ff3b9a` | `none` | `gimbal-3d` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3) · [Cover / Sampul](../docs/media/night-train.png)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out wrapped-story.mp4 --variant wrapped-story --theme wrapped-acid-lime --fx none --width 720 --height 1280 --renderer chromium --photo docs/media/night-train.png
```

[← Sound Era](wrapped-artist-persona.md) · [All styles / Semua style](README.md) · [Orbit →](wrapped-orbit.md)
