[← Library / Katalog](README.md#music) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=piano-roll-midi&theme=vaporwave-crt#playground)

# DAW MIDI Piano Roll

`piano-roll-midi` · Music · synthwave, city pop, electronic, EDM, pop

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Piano Roll at 02.80 s](../docs/previews/piano-roll-midi-verse.jpg)](../docs/previews/piano-roll-midi-verse.jpg) | [![Piano Roll at 07.10 s](../docs/previews/piano-roll-midi.jpg)](../docs/previews/piano-roll-midi.jpg) | [![Piano Roll at 12.55 s](../docs/previews/piano-roll-midi-outro.jpg)](../docs/previews/piano-roll-midi-outro.jpg) |

## English

Digital audio workstation piano roll scrolling deterministic MIDI notes across a glowing playhead paired with bold lyrics and live code.

**Editing tip** — Choose a melodic run with clear attacks so the moving notes are easy to track.

## Bahasa Indonesia

Balok nada MIDI bergeser melewati garis penunjuk yang menyala. Posisi tiap balok memperlihatkan tinggi nada seperti di editor musik.

**Saran penyuntingan** — Pilih rangkaian melodi dengan awal nada yang jelas supaya gerak not mudah diikuti.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo piano-roll-midi theme=vaporwave-crt preview` |
| Codex | `$lytune-studio demo piano-roll-midi theme=vaporwave-crt preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vaporwave-crt` | `#ff71ce` · `#01cdfe` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out piano-roll-midi.mp4 --variant piano-roll-midi --theme vaporwave-crt --fx none --width 720 --height 1280 --renderer chromium
```

[← Step Sequencer](drum-machine-sequencer.md) · [All styles / Semua style](README.md) · [Wireframe Cube →](raytracing-wireframe-cube.md)
