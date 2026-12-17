[← Library / Katalog](README.md#lyrics) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=lyrics-karaoke-glow&theme=crimson-velvet-noir#playground)

# Viral TikTok Word-Pop Glow

`lyrics-karaoke-glow` · Lyrics · TikTok, phonk, EDM, pop, chorus hooks

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Karaoke Glow at 02.80 s](../docs/previews/lyrics-karaoke-glow-verse.jpg)](../docs/previews/lyrics-karaoke-glow-verse.jpg) | [![Karaoke Glow at 07.10 s](../docs/previews/lyrics-karaoke-glow.jpg)](../docs/previews/lyrics-karaoke-glow.jpg) | [![Karaoke Glow at 12.55 s](../docs/previews/lyrics-karaoke-glow-outro.jpg)](../docs/previews/lyrics-karaoke-glow-outro.jpg) |

## English

Oversized centered kinetic word-by-word typography highlighting each spoken word in a glowing accent pill with a quiet code bar below.

**Editing tip** — Check the word timings on fast syllables. A late highlight is especially visible here.

## Bahasa Indonesia

Setiap kata mendapat giliran disorot dengan bidang neon. Pergantian sorotan memandu pembaca bernyanyi mengikuti vokal.

**Saran penyuntingan** — Periksa waktu kata pada suku kata cepat karena sorotan yang terlambat mudah terlihat.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo lyrics-karaoke-glow theme=crimson-velvet-noir preview` |
| Codex | `$lytune-studio demo lyrics-karaoke-glow theme=crimson-velvet-noir preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `crimson-velvet-noir` | `#f43f5e` · `#fb923c` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out lyrics-karaoke-glow.mp4 --variant lyrics-karaoke-glow --theme crimson-velvet-noir --fx none --width 720 --height 1280 --renderer chromium
```

[← Receipt](cyber-receipt-thermal.md) · [All styles / Semua style](README.md) · [Typewriter →](typewriter-carriage-zoom.md)
