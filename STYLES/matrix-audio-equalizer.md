[← Library / Katalog](README.md#music) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=matrix-audio-equalizer&theme=vscode-synthwave-84#playground)

# LED Spectrum Analyzer

`matrix-audio-equalizer` · Music · EDM, synthwave, house, hip-hop, phonk

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![LED Spectrum at 02.80 s](../docs/previews/matrix-audio-equalizer-verse.jpg)](../docs/previews/matrix-audio-equalizer-verse.jpg) | [![LED Spectrum at 07.10 s](../docs/previews/matrix-audio-equalizer.jpg)](../docs/previews/matrix-audio-equalizer.jpg) | [![LED Spectrum at 12.55 s](../docs/previews/matrix-audio-equalizer-outro.jpg)](../docs/previews/matrix-audio-equalizer-outro.jpg) |

## English

24-band segmented vintage LED graphic equalizer with falling peak-hold caps driving kinetic lyrics and live DSP code.

**Editing tip** — Look for a passage with alternating quiet and loud hits so the peaks stand apart.

## Bahasa Indonesia

Dua puluh empat kolom lampu naik dan turun mengikuti rentang frekuensi musik. Titik tertinggi bertahan sejenak sebelum ikut turun.

**Saran penyuntingan** — Cari bagian dengan ketukan pelan dan keras bergantian agar puncak spektrum terlihat jelas.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo matrix-audio-equalizer theme=vscode-synthwave-84 preview` |
| Codex | `$lytune-studio demo matrix-audio-equalizer theme=vscode-synthwave-84 preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vscode-synthwave-84` | `#ff7edb` · `#36f9f6` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out matrix-audio-equalizer.mp4 --variant matrix-audio-equalizer --theme vscode-synthwave-84 --fx none --width 720 --height 1280 --renderer chromium
```

[← Sonar](cyber-radar-sonar.md) · [All styles / Semua style](README.md) · [Waveform →](waveform-seekbar-zoom.md)
