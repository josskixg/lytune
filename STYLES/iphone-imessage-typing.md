[← Library / Katalog](README.md#messages) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=iphone-imessage-typing&theme=imessage-midnight-blue#playground)

# iMessage Midnight Chat

`iphone-imessage-typing` · Messages · R&B, galau, viral reels, indie pop, late-night

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![iMessage at 02.80 s](../docs/previews/iphone-imessage-typing-verse.jpg)](../docs/previews/iphone-imessage-typing-verse.jpg) | [![iMessage at 07.10 s](../docs/previews/iphone-imessage-typing.jpg)](../docs/previews/iphone-imessage-typing.jpg) | [![iMessage at 12.55 s](../docs/previews/iphone-imessage-typing-outro.jpg)](../docs/previews/iphone-imessage-typing-outro.jpg) |

## English

Authentic iOS midnight message thread with glowing outgoing bubbles, animated 3-dot typing indicator, Delivered timestamp, and bottom code reaction bar.

**Editing tip** — Leave a short gap before a reply so the typing indicator has time to appear.

## Bahasa Indonesia

Percakapan tengah malam berlangsung dalam gelembung pesan ala iMessage. Tiga titik memberi jeda sebelum balasan berikutnya muncul.

**Saran penyuntingan** — Beri sedikit jeda sebelum balasan agar indikator mengetik sempat terlihat.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo iphone-imessage-typing theme=imessage-midnight-blue preview` |
| Codex | `$lytune-studio demo iphone-imessage-typing theme=imessage-midnight-blue preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `imessage-midnight-blue` | `#0a84ff` · `#5e5ce6` | `none` | `iphone-frame` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out iphone-imessage-typing.mp4 --variant iphone-imessage-typing --theme imessage-midnight-blue --fx none --width 720 --height 1280 --renderer chromium
```

[← Notifications](macos-notification-stack.md) · [All styles / Semua style](README.md) · [Instagram Notes →](instagram-notes-lyric.md)
