[← Library / Katalog](README.md#messages) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=macos-notification-stack&theme=liquid-glass#playground)

# Glass Push Notification Stack

`macos-notification-stack` · Messages · R&B, dream pop, modern pop, late-night, reels

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Notifications at 02.80 s](../docs/previews/macos-notification-stack-verse.jpg)](../docs/previews/macos-notification-stack-verse.jpg) | [![Notifications at 07.10 s](../docs/previews/macos-notification-stack.jpg)](../docs/previews/macos-notification-stack.jpg) | [![Notifications at 12.55 s](../docs/previews/macos-notification-stack-outro.jpg)](../docs/previews/macos-notification-stack-outro.jpg) |

## English

Lockscreen clock header with stacked frosted-glass notification cards expanding the active lyric and embedded syntax-highlighted code.

**Editing tip** — Split a long message at the pause so each thought gets a separate notification.

## Bahasa Indonesia

Notifikasi bertumpuk di bawah jam layar kunci. Salah satu kartu kaca buram membuka lebih lebar untuk menampilkan kode.

**Saran penyuntingan** — Pecah pesan panjang pada jeda agar setiap gagasan mendapat notifikasi sendiri.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo macos-notification-stack theme=liquid-glass preview` |
| Codex | `$lytune-studio demo macos-notification-stack theme=liquid-glass preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `liquid-glass` | `#ff7eb6` · `#60a5fa` | `none` | `iphone-frame` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out macos-notification-stack.mp4 --variant macos-notification-stack --theme liquid-glass --fx none --width 720 --height 1280 --renderer chromium
```

[← Dev Thread](slack-dev-thread.md) · [All styles / Semua style](README.md) · [iMessage →](iphone-imessage-typing.md)
