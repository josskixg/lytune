[← Library / Katalog](README.md#music) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=cassette-tape-deck&theme=lofi-cassette#playground)

# Analog Cassette Deck + Code

`cassette-tape-deck` · Music · lo-fi, chillhop, jazzhop, nostalgia, city pop

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Cassette at 02.80 s](../docs/previews/cassette-tape-deck-verse.jpg)](../docs/previews/cassette-tape-deck-verse.jpg) | [![Cassette at 07.10 s](../docs/previews/cassette-tape-deck.jpg)](../docs/previews/cassette-tape-deck.jpg) | [![Cassette at 12.55 s](../docs/previews/cassette-tape-deck-outro.jpg)](../docs/previews/cassette-tape-deck-outro.jpg) |

## English

Warm retro cassette deck with dual BPM-synced spinning reels, printed track label, 16-bar VU meter, and floating code ticker strip.

**Editing tip** — Choose a steady groove and skip extra camera shake so the turning reels stay clear.

## Bahasa Indonesia

Dua gulungan pita kaset berputar mengikuti tempo. Jarum pengukur volume bergerak di dekat potongan kode yang memanjang di tepi pemutar.

**Saran penyuntingan** — Pilih irama stabil dan hindari guncangan tambahan agar putaran kaset terlihat jelas.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo cassette-tape-deck theme=lofi-cassette preview` |
| Codex | `$lytune-studio demo cassette-tape-deck theme=lofi-cassette preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `lofi-cassette` | `#f59e0b` · `#fb923c` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out cassette-tape-deck.mp4 --variant cassette-tape-deck --theme lofi-cassette --fx none --width 720 --height 1280 --renderer chromium
```

[← Oscilloscope](audio-oscilloscope-ide.md) · [All styles / Semua style](README.md) · [Audio Orb →](shader-audio-orb.md)
