[← Library / Katalog](README.md#messages) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=instagram-close-friends&theme=liquid-glass#playground)

# IG Story Close-Friends Sticker

`instagram-close-friends` · Messages · IG Reels, R&B, indie pop, dream pop, galau

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Close Friends at 02.80 s](../docs/previews/instagram-close-friends-verse.jpg)](../docs/previews/instagram-close-friends-verse.jpg) | [![Close Friends at 07.10 s](../docs/previews/instagram-close-friends.jpg)](../docs/previews/instagram-close-friends.jpg) | [![Close Friends at 12.55 s](../docs/previews/instagram-close-friends-outro.jpg)](../docs/previews/instagram-close-friends-outro.jpg) |

## English

Multi-segment IG Story progress bars, green Close Friends star badge, tilted frosted lyric sticker with word-pop, and code reply bar.

**Editing tip** — Use a private aside that could fit on a tilted story sticker.

## Bahasa Indonesia

Penanda hijau Close Friends muncul di bawah garis durasi Story. Lirik ditempelkan agak miring seperti stiker.

**Saran penyuntingan** — Pilih ungkapan pribadi yang muat di stiker cerita miring.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo instagram-close-friends theme=liquid-glass preview` |
| Codex | `$lytune-studio demo instagram-close-friends theme=liquid-glass preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `liquid-glass` | `#ff7eb6` · `#60a5fa` | `none` | `iphone-frame` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out instagram-close-friends.mp4 --variant instagram-close-friends --theme liquid-glass --fx none --width 720 --height 1280 --renderer chromium
```

[← Live Stream](tiktok-live-stream.md) · [All styles / Semua style](README.md) · [Discord DM →](discord-cyber-dm.md)
