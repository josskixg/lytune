[← Library / Katalog](README.md#lyrics) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=macos-spotlight-cmd&theme=liquid-glass#playground)

# Raycast / Command Palette

`macos-spotlight-cmd` · Lyrics · dream pop, R&B, modern pop, aesthetic reels

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Spotlight at 02.80 s](../docs/previews/macos-spotlight-cmd-verse.jpg)](../docs/previews/macos-spotlight-cmd-verse.jpg) | [![Spotlight at 07.10 s](../docs/previews/macos-spotlight-cmd.jpg)](../docs/previews/macos-spotlight-cmd.jpg) | [![Spotlight at 12.55 s](../docs/previews/macos-spotlight-cmd-outro.jpg)](../docs/previews/macos-spotlight-cmd-outro.jpg) |

## English

Frosted-glass Spotlight/Raycast command palette modal featuring word-highlighted lyric search queries, live-typing action code, and shortcut hints.

**Editing tip** — Use the title or another recurring phrase as a short search query.

## Bahasa Indonesia

Lirik diketik ke kolom pencarian tembus pandang ala Spotlight. Daftar di bawahnya menawarkan tindakan yang berkaitan dengan kode.

**Saran penyuntingan** — Jadikan judul atau frasa yang sering diulang sebagai kueri singkat.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo macos-spotlight-cmd theme=liquid-glass preview` |
| Codex | `$lytune-studio demo macos-spotlight-cmd theme=liquid-glass preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `liquid-glass` | `#ff7eb6` · `#60a5fa` | `none` | `gimbal-3d` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out macos-spotlight-cmd.mp4 --variant macos-spotlight-cmd --theme liquid-glass --fx none --width 720 --height 1280 --renderer chromium
```

[← Glass Player](spotify-code-card.md) · [All styles / Semua style](README.md) · [MDX Preview →](markdown-docs-preview.md)
