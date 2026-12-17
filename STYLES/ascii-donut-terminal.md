[← Library / Katalog](README.md#music) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=ascii-donut-terminal&theme=code-terminal#playground)

# Generative 3D ASCII Torus

`ascii-donut-terminal` · Music · chiptune, lo-fi, techno, coding beats, retro

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![ASCII Donut at 02.80 s](../docs/previews/ascii-donut-terminal-verse.jpg)](../docs/previews/ascii-donut-terminal-verse.jpg) | [![ASCII Donut at 07.10 s](../docs/previews/ascii-donut-terminal.jpg)](../docs/previews/ascii-donut-terminal.jpg) | [![ASCII Donut at 12.55 s](../docs/previews/ascii-donut-terminal-outro.jpg)](../docs/previews/ascii-donut-terminal-outro.jpg) |

## English

Real-time deterministic 3D ASCII donut rotating to the track's BPM and energy alongside bold lyric readouts and syntax-highlighted code.

**Editing tip** — Use high contrast and avoid zoom to keep the small characters forming the ring visible.

## Bahasa Indonesia

Karakter terminal membentuk donat tiga dimensi yang berputar mengikuti tempo. Lirik dan kode muncul di sekitar bentuk itu.

**Saran penyuntingan** — Pilih kontras tinggi tanpa zoom agar karakter kecil pembentuk cincin tetap terbaca.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo ascii-donut-terminal theme=code-terminal preview` |
| Codex | `$lytune-studio demo ascii-donut-terminal theme=code-terminal preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `code-terminal` | `#38bdf8` · `#f472b6` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out ascii-donut-terminal.mp4 --variant ascii-donut-terminal --theme code-terminal --fx none --width 720 --height 1280 --renderer chromium
```

[← Audio Orb](shader-audio-orb.md) · [All styles / Semua style](README.md) · [Step Sequencer →](drum-machine-sequencer.md)
