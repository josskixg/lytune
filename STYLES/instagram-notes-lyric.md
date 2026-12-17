[← Library / Katalog](README.md#messages) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=instagram-notes-lyric&theme=matcha-latte-zen#playground)

# Instagram Notes Bubble

`instagram-notes-lyric` · Messages · TikTok, IG Reels, indie pop, dream pop, acoustic

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Instagram Notes at 02.80 s](../docs/previews/instagram-notes-lyric-verse.jpg)](../docs/previews/instagram-notes-lyric-verse.jpg) | [![Instagram Notes at 07.10 s](../docs/previews/instagram-notes-lyric.jpg)](../docs/previews/instagram-notes-lyric.jpg) | [![Instagram Notes at 12.55 s](../docs/previews/instagram-notes-lyric-outro.jpg)](../docs/previews/instagram-notes-lyric-outro.jpg) |

## English

Floating frosted-glass thought bubble hovering above a glowing avatar ring with live equalizer bars, bold centered lyric, and subtle code footer.

**Editing tip** — Use one self-contained thought that still makes sense above a small avatar.

## Bahasa Indonesia

Sepotong lirik muncul di atas avatar seperti catatan singkat di Instagram. Pengukur irama mungil bergerak di dekatnya.

**Saran penyuntingan** — Gunakan satu gagasan utuh yang tetap terbaca di atas avatar kecil.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo instagram-notes-lyric theme=matcha-latte-zen preview` |
| Codex | `$lytune-studio demo instagram-notes-lyric theme=matcha-latte-zen preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `matcha-latte-zen` | `#86efac` · `#fcd34d` | `none` | `iphone-frame` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out instagram-notes-lyric.mp4 --variant instagram-notes-lyric --theme matcha-latte-zen --fx none --width 720 --height 1280 --renderer chromium
```

[← iMessage](iphone-imessage-typing.md) · [All styles / Semua style](README.md) · [Notes →](iphone-notes-confession.md)
