[← Library / Katalog](README.md#music) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=drum-machine-sequencer&theme=lofi-cassette#playground)

# TR-808 Step Sequencer

`drum-machine-sequencer` · Music · hip-hop, chillhop, lo-fi, trap, electronic

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Step Sequencer at 02.80 s](../docs/previews/drum-machine-sequencer-verse.jpg)](../docs/previews/drum-machine-sequencer-verse.jpg) | [![Step Sequencer at 07.10 s](../docs/previews/drum-machine-sequencer.jpg)](../docs/previews/drum-machine-sequencer.jpg) | [![Step Sequencer at 12.55 s](../docs/previews/drum-machine-sequencer-outro.jpg)](../docs/previews/drum-machine-sequencer-outro.jpg) |

## English

Hardware drum machine grid with a 4x16 beat-synced step matrix, sweeping playhead, LCD lyric screen, and live code bar.

**Editing tip** — Pick a clear four-beat pattern so the moving playhead is easy to anticipate.

## Bahasa Indonesia

Empat baris tombol membagi pola drum menjadi 16 langkah. Penanda waktu menyapu tombol yang menyala sesuai irama.

**Saran penyuntingan** — Pilih pola empat ketukan yang jelas agar gerak penunjuk mudah diikuti.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo drum-machine-sequencer theme=lofi-cassette preview` |
| Codex | `$lytune-studio demo drum-machine-sequencer theme=lofi-cassette preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `lofi-cassette` | `#f59e0b` · `#fb923c` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out drum-machine-sequencer.mp4 --variant drum-machine-sequencer --theme lofi-cassette --fx none --width 720 --height 1280 --renderer chromium
```

[← ASCII Donut](ascii-donut-terminal.md) · [All styles / Semua style](README.md) · [Piano Roll →](piano-roll-midi.md)
