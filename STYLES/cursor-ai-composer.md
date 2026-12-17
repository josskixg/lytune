[← Library / Katalog](README.md#editors) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=cursor-ai-composer&theme=spotify-emerald-stage#playground)

# Cursor AI Agent Composer

`cursor-ai-composer` · Editors · dev memes, coding beats, synth pop, upbeat, tech reels

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![AI Composer at 02.80 s](../docs/previews/cursor-ai-composer-verse.jpg)](../docs/previews/cursor-ai-composer-verse.jpg) | [![AI Composer at 07.10 s](../docs/previews/cursor-ai-composer.jpg)](../docs/previews/cursor-ai-composer.jpg) | [![AI Composer at 12.55 s](../docs/previews/cursor-ai-composer-outro.jpg)](../docs/previews/cursor-ai-composer-outro.jpg) |

## English

Modern AI IDE Composer card pairing agent thought chips, glowing green diff patches, Accept All pill, and kinetic lyric headline.

**Editing tip** — Phrase the lyric as an edit request and use the green diff for its answer.

## Bahasa Indonesia

Panel asisten kode menyorot usulan perubahan dengan warna hijau. Lirik tampil bersama pilihan Accept All untuk menerima seluruh perubahan.

**Saran penyuntingan** — Tulis lirik seperti permintaan revisi lalu gunakan diff hijau sebagai jawabannya.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo cursor-ai-composer theme=spotify-emerald-stage preview` |
| Codex | `$lytune-studio demo cursor-ai-composer theme=spotify-emerald-stage preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `spotify-emerald-stage` | `#1ed760` · `#38bdf8` | `none` | `typing-zoom` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out cursor-ai-composer.mp4 --variant cursor-ai-composer --theme spotify-emerald-stage --fx none --width 720 --height 1280 --renderer chromium
```

[← Storybook](storybook-component-doc.md) · [All styles / Semua style](README.md) · [Macro Cursor →](macro-cursor-zoom-type.md)
