[← Library / Katalog](README.md#messages) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=tiktok-live-stream&theme=crimson-velvet-noir#playground)

# TikTok LIVE Comment & Hearts

`tiktok-live-stream` · Messages · TikTok, IG Reels, pop, EDM, live vibes

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Live Stream at 02.80 s](../docs/previews/tiktok-live-stream-verse.jpg)](../docs/previews/tiktok-live-stream-verse.jpg) | [![Live Stream at 07.10 s](../docs/previews/tiktok-live-stream.jpg)](../docs/previews/tiktok-live-stream.jpg) | [![Live Stream at 12.55 s](../docs/previews/tiktok-live-stream-outro.jpg)](../docs/previews/tiktok-live-stream-outro.jpg) |

## English

Vertical LIVE stream frame with viewer counter pill, scrolling translucent comments, zoomed pinned lyric box, and floating hearts.

**Editing tip** — Try a call-and-response section so the moving reactions feel like a crowd reply.

## Bahasa Indonesia

Lirik tampil di tengah siaran langsung ala TikTok. Jumlah penonton berubah, komentar bergulir, dan ikon hati melayang ke atas.

**Saran penyuntingan** — Coba bagian sahut-menyahut agar reaksi yang bergerak terasa seperti jawaban penonton.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo tiktok-live-stream theme=crimson-velvet-noir preview` |
| Codex | `$lytune-studio demo tiktok-live-stream theme=crimson-velvet-noir preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `crimson-velvet-noir` | `#f43f5e` · `#fb923c` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out tiktok-live-stream.mp4 --variant tiktok-live-stream --theme crimson-velvet-noir --fx none --width 720 --height 1280 --renderer chromium
```

[← WhatsApp](whatsapp-dark-chat.md) · [All styles / Semua style](README.md) · [Close Friends →](instagram-close-friends.md)
