[← Library / Katalog](README.md#lyrics) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=spotify-code-card&theme=liquid-glass#playground)

# Liquid Glass Player + Code Pill

`spotify-code-card` · Lyrics · R&B, dream pop, chill, mainstream reels, ballad

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Glass Player at 02.80 s](../docs/previews/spotify-code-card-verse.jpg)](../docs/previews/spotify-code-card-verse.jpg) | [![Glass Player at 07.10 s](../docs/previews/spotify-code-card.jpg)](../docs/previews/spotify-code-card.jpg) | [![Glass Player at 12.55 s](../docs/previews/spotify-code-card-outro.jpg)](../docs/previews/spotify-code-card-outro.jpg) |

## English

Frosted glass music player card with BPM-synced rotating vinyl ring, bold word-highlighted lyrics, audio visualizer bars, and a translucent floating poetic code pill.

**Editing tip** — Keep the artist credit short to leave room beside the spinning disc.

## Bahasa Indonesia

Piringan hitam berputar mengikuti tempo di dalam pemutar musik tembus pandang. Potongan kode mengambang di dekat informasi lagu.

**Saran penyuntingan** — Pakai nama artis yang ringkas agar ruang di samping piringan tetap lega.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo spotify-code-card theme=liquid-glass preview` |
| Codex | `$lytune-studio demo spotify-code-card theme=liquid-glass preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `liquid-glass` | `#ff7eb6` · `#60a5fa` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out spotify-code-card.mp4 --variant spotify-code-card --theme liquid-glass --fx none --width 720 --height 1280 --renderer chromium
```

[← Notebook Cells](notebook-markdown.md) · [All styles / Semua style](README.md) · [Spotlight →](macos-spotlight-cmd.md)
