[← Library / Katalog](README.md#wrapped) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=wrapped-echo&theme=wrapped-acid-lime#playground)

# Wrapped Lyric Echo

`wrapped-echo` · Wrapped · rap, hooks, hyperpop

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Echo at 02.80 s](../docs/previews/wrapped-echo-verse.jpg)](../docs/previews/wrapped-echo-verse.jpg) | [![Echo at 07.10 s](../docs/previews/wrapped-echo.jpg)](../docs/previews/wrapped-echo.jpg) | [![Echo at 12.55 s](../docs/previews/wrapped-echo-outro.jpg)](../docs/previews/wrapped-echo-outro.jpg) |

## English

A kinetic poster that repeats the current word in alternating outline and solid type.

**Editing tip** — Choose a hook with one distinctive word. Its outline repeats while the full lyric remains below.

## Bahasa Indonesia

Kata yang sedang dinyanyikan dicetak berulang dalam huruf tebal dan garis luar. Baris lirik lengkap tetap terlihat di bawahnya.

**Saran penyuntingan** — Pilih reff dengan satu kata khas. Garis luar kata itu berulang sementara lirik lengkap tetap tampil di bawah.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo wrapped-echo theme=wrapped-acid-lime preview` |
| Codex | `$lytune-studio demo wrapped-echo theme=wrapped-acid-lime preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `wrapped-acid-lime` | `#b8ff01` · `#ff3b9a` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out wrapped-echo.mp4 --variant wrapped-echo --theme wrapped-acid-lime --fx none --width 720 --height 1280 --renderer chromium
```

[← Tempo](wrapped-tempo.md) · [All styles / Semua style](README.md) · [Triptych →](wrapped-triptych.md)
