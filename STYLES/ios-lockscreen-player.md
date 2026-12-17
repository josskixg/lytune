[← Library / Katalog](README.md#photography) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=ios-lockscreen-player&theme=imessage-midnight-blue#playground)

# iOS 18 Lockscreen Wallpaper Player

`ios-lockscreen-player` · Photography · romantic, R&B, galau, aesthetic reels, pop

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Lock Screen at 02.80 s](../docs/previews/ios-lockscreen-player-verse.jpg)](../docs/previews/ios-lockscreen-player-verse.jpg) | [![Lock Screen at 07.10 s](../docs/previews/ios-lockscreen-player.jpg)](../docs/previews/ios-lockscreen-player.jpg) | [![Lock Screen at 12.55 s](../docs/previews/ios-lockscreen-player-outro.jpg)](../docs/previews/ios-lockscreen-player-outro.jpg) |

## English

Authentic iOS lockscreen pairing a 02:17 clock over a custom portrait wallpaper, glowing lyric notification card, and frosted Now Playing dock.

**Editing tip** — Leave the top of the photo uncluttered so the clock stays legible.

## Bahasa Indonesia

Foto menjadi latar layar kunci ponsel dengan jam 02.17. Lirik tampil sebagai notifikasi di atas kontrol pemutar musik.

**Saran penyuntingan** — Sisakan area sederhana di bagian atas foto agar jam terbaca.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo ios-lockscreen-player theme=imessage-midnight-blue preview` |
| Codex | `$lytune-studio demo ios-lockscreen-player theme=imessage-midnight-blue preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri. Tambahkan `photo="foto.jpg"` untuk sampul sendiri. / Add `photo="cover.jpg"` for a custom cover.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `imessage-midnight-blue` | `#0a84ff` · `#5e5ce6` | `none` | `iphone-frame` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3) · [Cover / Sampul](../docs/media/night-train.png)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out ios-lockscreen-player.mp4 --variant ios-lockscreen-player --theme imessage-midnight-blue --fx none --width 720 --height 1280 --renderer chromium --photo docs/media/night-train.png
```

[← Film Poster](cinema-imax-poster.md) · [All styles / Semua style](README.md) · [Sing Cover →](apple-music-sing-cover.md)
