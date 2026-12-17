[← Library / Katalog](README.md#lyrics) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=apple-music-code-stage&theme=liquid-glass#playground)

# Kinetic Focus Lyrics + Code

`apple-music-code-stage` · Lyrics · R&B, pop, ballad, mainstream reels, dream pop

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Music Stage at 02.80 s](../docs/previews/apple-music-code-stage-verse.jpg)](../docs/previews/apple-music-code-stage-verse.jpg) | [![Music Stage at 07.10 s](../docs/previews/apple-music-code-stage.jpg)](../docs/previews/apple-music-code-stage.jpg) | [![Music Stage at 12.55 s](../docs/previews/apple-music-code-stage-outro.jpg)](../docs/previews/apple-music-code-stage-outro.jpg) |

## English

Full-bleed focus lyric stage with softly faded previous/next lines framing oversized word-by-word highlighted lyrics and a minimalist floating code ticker.

**Editing tip** — Mark the strongest word in the manifest with emphasis so the vocal peak has a visual cue.

## Bahasa Indonesia

Sorotan berpindah dari kata ke kata di panggung lirik ala Apple Music. Potongan kode tetap terlihat dalam kotak kecil di dekat lirik.

**Saran penyuntingan** — Tandai kata terkuat dengan emphasis di manifest agar puncak vokal punya penanda visual.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo apple-music-code-stage theme=liquid-glass preview` |
| Codex | `$lytune-studio demo apple-music-code-stage theme=liquid-glass preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `liquid-glass` | `#ff7eb6` · `#60a5fa` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out apple-music-code-stage.mp4 --variant apple-music-code-stage --theme liquid-glass --fx none --width 720 --height 1280 --renderer chromium
```

[← MDX Preview](markdown-docs-preview.md) · [All styles / Semua style](README.md) · [EXIF Frame →](polaroid-exif-frame.md)
