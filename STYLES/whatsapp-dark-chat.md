[← Library / Katalog](README.md#messages) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=whatsapp-dark-chat&theme=spotify-emerald-stage#playground)

# WhatsApp Dark Chat & Voice Note

`whatsapp-dark-chat` · Messages · galau, R&B, viral reels, Indonesian pop, late-night

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![WhatsApp at 02.80 s](../docs/previews/whatsapp-dark-chat-verse.jpg)](../docs/previews/whatsapp-dark-chat-verse.jpg) | [![WhatsApp at 07.10 s](../docs/previews/whatsapp-dark-chat.jpg)](../docs/previews/whatsapp-dark-chat.jpg) | [![WhatsApp at 12.55 s](../docs/previews/whatsapp-dark-chat-outro.jpg)](../docs/previews/whatsapp-dark-chat-outro.jpg) |

## English

Dark WhatsApp conversation with mengetik indicator, beat-reactive voice-note waveform pill, outgoing green bubble with blue ticks, and code bar.

**Editing tip** — Split a duet into alternating messages and keep each reply shorter than a screenful.

## Bahasa Indonesia

Lirik hadir sebagai pesan WhatsApp dalam mode gelap. Status mengetik, gelombang pesan suara, dan centang biru memberi jeda di antara balasan.

**Saran penyuntingan** — Pisahkan duet menjadi pesan bergantian dan batasi panjang setiap balasan.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo whatsapp-dark-chat theme=spotify-emerald-stage preview` |
| Codex | `$lytune-studio demo whatsapp-dark-chat theme=spotify-emerald-stage preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `spotify-emerald-stage` | `#1ed760` · `#38bdf8` | `none` | `iphone-frame` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out whatsapp-dark-chat.mp4 --variant whatsapp-dark-chat --theme spotify-emerald-stage --fx none --width 720 --height 1280 --renderer chromium
```

[← Notes](iphone-notes-confession.md) · [All styles / Semua style](README.md) · [Live Stream →](tiktok-live-stream.md)
