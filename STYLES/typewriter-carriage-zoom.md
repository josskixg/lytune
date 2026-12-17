[← Library / Katalog](README.md#lyrics) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=typewriter-carriage-zoom&theme=editorial-film#playground)

# Paper Typewriter Carriage Pan

`typewriter-carriage-zoom` · Lyrics · acoustic, folk, ballad, storytelling, indie

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Typewriter at 02.80 s](../docs/previews/typewriter-carriage-zoom-verse.jpg)](../docs/previews/typewriter-carriage-zoom-verse.jpg) | [![Typewriter at 07.10 s](../docs/previews/typewriter-carriage-zoom.jpg)](../docs/previews/typewriter-carriage-zoom.jpg) | [![Typewriter at 12.55 s](../docs/previews/typewriter-carriage-zoom-outro.jpg)](../docs/previews/typewriter-carriage-zoom-outro.jpg) |

## English

Warm editorial paper sheet gliding horizontally like a vintage mechanical typewriter carriage with ink-stamp bounce and monospace footnote.

**Editing tip** — Break a thought at its comma so the carriage can reset where the singer breathes.

## Bahasa Indonesia

Lembar kertas bergeser ke kiri setiap kali mesin tik mencetak huruf. Titik ketukan tetap mudah diikuti saat baris bertambah panjang.

**Saran penyuntingan** — Potong kalimat di tanda koma agar mesin tik kembali ke awal saat penyanyi mengambil napas.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo typewriter-carriage-zoom theme=editorial-film preview` |
| Codex | `$lytune-studio demo typewriter-carriage-zoom theme=editorial-film preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `editorial-film` | `#e0a96d` · `#c87d55` | `none` | `typing-zoom` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out typewriter-carriage-zoom.mp4 --variant typewriter-carriage-zoom --theme editorial-film --fx none --width 720 --height 1280 --renderer chromium
```

[← Karaoke Glow](lyrics-karaoke-glow.md) · [All styles / Semua style](README.md) · [Tilt & Bounce →](capcut-3d-tilt-bounce.md)
