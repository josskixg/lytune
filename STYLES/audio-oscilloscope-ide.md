[← Library / Katalog](README.md#music) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=audio-oscilloscope-ide&theme=vaporwave-crt#playground)

# Synth Oscilloscope + Live Code

`audio-oscilloscope-ide` · Music · synthwave, electronic, EDM, city pop, lo-fi

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Oscilloscope at 02.80 s](../docs/previews/audio-oscilloscope-ide-verse.jpg)](../docs/previews/audio-oscilloscope-ide-verse.jpg) | [![Oscilloscope at 07.10 s](../docs/previews/audio-oscilloscope-ide.jpg)](../docs/previews/audio-oscilloscope-ide.jpg) | [![Oscilloscope at 12.55 s](../docs/previews/audio-oscilloscope-ide-outro.jpg)](../docs/previews/audio-oscilloscope-ide-outro.jpg) |

## English

Dual-trace harmonic audio oscilloscope and 32-band spectrum canvas paired with bold word-highlighted lyrics and a live-coding TidalCycles/TS deck.

**Editing tip** — Choose a passage with sustained notes and a clear kick to contrast the trace and spectrum.

## Bahasa Indonesia

Dua gelombang suara dan 32 pita frekuensi bergerak bersama musik. Lirik tebal tetap terbaca di antara grafik dan baris kode.

**Saran penyuntingan** — Pilih bagian dengan nada panjang dan ketukan bas yang jelas agar gelombang dan spektrum terlihat berbeda.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo audio-oscilloscope-ide theme=vaporwave-crt preview` |
| Codex | `$lytune-studio demo audio-oscilloscope-ide theme=vaporwave-crt preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vaporwave-crt` | `#ff71ce` · `#01cdfe` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out audio-oscilloscope-ide.mp4 --variant audio-oscilloscope-ide --theme vaporwave-crt --fx none --width 720 --height 1280 --renderer chromium
```

[← Waveform](waveform-seekbar-zoom.md) · [All styles / Semua style](README.md) · [Cassette →](cassette-tape-deck.md)
