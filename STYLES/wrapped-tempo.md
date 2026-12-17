[← Library / Katalog](README.md#wrapped) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=wrapped-tempo&theme=wrapped-tangerine-pop#playground)

# Wrapped Tempo Rush

`wrapped-tempo` · Wrapped · EDM, house, synth pop

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Tempo at 02.80 s](../docs/previews/wrapped-tempo-verse.jpg)](../docs/previews/wrapped-tempo-verse.jpg) | [![Tempo at 07.10 s](../docs/previews/wrapped-tempo.jpg)](../docs/previews/wrapped-tempo.jpg) | [![Tempo at 12.55 s](../docs/previews/wrapped-tempo-outro.jpg)](../docs/previews/wrapped-tempo-outro.jpg) |

## English

Rippling bands change with the energy of the track. The central tempo pulses on each beat while the lyric highlights follow the vocal.

**Editing tip** — Use a track with a clear pulse. The number comes from audio analysis in the full renderer.

## Bahasa Indonesia

Angka tempo berdenyut di tengah pita bergelombang. Gerak pita berubah mengikuti energi musik, sedangkan sorotan lirik mengikuti vokal.

**Saran penyuntingan** — Gunakan lagu dengan ketukan jelas. Angka tempo berasal dari analisis audio di renderer lengkap.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo wrapped-tempo theme=wrapped-tangerine-pop preview` |
| Codex | `$lytune-studio demo wrapped-tempo theme=wrapped-tangerine-pop preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `wrapped-tangerine-pop` | `#ff6b2c` · `#facc15` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out wrapped-tempo.mp4 --variant wrapped-tempo --theme wrapped-tangerine-pop --fx none --width 720 --height 1280 --renderer chromium
```

[← Orbit](wrapped-orbit.md) · [All styles / Semua style](README.md) · [Echo →](wrapped-echo.md)
