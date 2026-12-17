[← Library / Katalog](README.md#music) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=waveform-seekbar-zoom&theme=arctic-aurora-borealis#playground)

# Audio Waveform Playhead Zoom

`waveform-seekbar-zoom` · Music · house, electronic, rap, hip-hop, pop

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Waveform at 02.80 s](../docs/previews/waveform-seekbar-zoom-verse.jpg)](../docs/previews/waveform-seekbar-zoom-verse.jpg) | [![Waveform at 07.10 s](../docs/previews/waveform-seekbar-zoom.jpg)](../docs/previews/waveform-seekbar-zoom.jpg) | [![Waveform at 12.55 s](../docs/previews/waveform-seekbar-zoom-outro.jpg)](../docs/previews/waveform-seekbar-zoom-outro.jpg) |

## English

Dense 36-bar interactive audio waveform lighting up cleanly across a center playhead above bold synced lyrics and live code.

**Editing tip** — Use a percussive passage and let the moving playhead anchor the words.

## Bahasa Indonesia

Batang gelombang suara menyala saat melewati garis penunjuk di tengah. Lirik dan cuplikan kode terlihat di bawahnya.

**Saran penyuntingan** — Pilih bagian perkusi dan biarkan penunjuk putar menjadi acuan gerak lirik.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo waveform-seekbar-zoom theme=arctic-aurora-borealis preview` |
| Codex | `$lytune-studio demo waveform-seekbar-zoom theme=arctic-aurora-borealis preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `arctic-aurora-borealis` | `#2dd4bf` · `#a78bfa` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out waveform-seekbar-zoom.mp4 --variant waveform-seekbar-zoom --theme arctic-aurora-borealis --fx none --width 720 --height 1280 --renderer chromium
```

[← LED Spectrum](matrix-audio-equalizer.md) · [All styles / Semua style](README.md) · [Oscilloscope →](audio-oscilloscope-ide.md)
