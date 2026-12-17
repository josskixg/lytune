[← Library / Katalog](README.md#photography) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=couple-chat-wallpaper&theme=cherry-blossom-night#playground)

# Photo Wallpaper + Glass Chat Bubbles

`couple-chat-wallpaper` · Photography · couple, romantic, R&B, galau, midnight

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Chat Wallpaper at 02.80 s](../docs/previews/couple-chat-wallpaper-verse.jpg)](../docs/previews/couple-chat-wallpaper-verse.jpg) | [![Chat Wallpaper at 07.10 s](../docs/previews/couple-chat-wallpaper.jpg)](../docs/previews/couple-chat-wallpaper.jpg) | [![Chat Wallpaper at 12.55 s](../docs/previews/couple-chat-wallpaper-outro.jpg)](../docs/previews/couple-chat-wallpaper-outro.jpg) |

## English

Dimmed custom photo wallpaper behind frosted-glass midnight chat bubbles exchanging word-synced lyrics and live voice waveform.

**Editing tip** — Use a low-detail background behind the message bubbles. A distant portrait works well.

## Bahasa Indonesia

Foto diredupkan agar teks percakapan menonjol. Gelembung pesan tembus pandang muncul bergantian dari dua sisi layar.

**Saran penyuntingan** — Pilih latar sederhana di belakang gelembung pesan. Potret dari kejauhan cocok untuk ini.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo couple-chat-wallpaper theme=cherry-blossom-night preview` |
| Codex | `$lytune-studio demo couple-chat-wallpaper theme=cherry-blossom-night preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri. Tambahkan `photo="foto.jpg"` untuk sampul sendiri. / Add `photo="cover.jpg"` for a custom cover.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `cherry-blossom-night` | `#fb7185` · `#f9a8d4` | `none` | `iphone-frame` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3) · [Cover / Sampul](../docs/media/night-train.png)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out couple-chat-wallpaper.mp4 --variant couple-chat-wallpaper --theme cherry-blossom-night --fx none --width 720 --height 1280 --renderer chromium --photo docs/media/night-train.png
```

[← Hanging Print](polaroid-clothesline-drop.md) · [All styles / Semua style](README.md) · [Tour Poster →](festival-tour-poster.md)
