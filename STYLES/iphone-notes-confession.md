[← Library / Katalog](README.md#messages) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=iphone-notes-confession&theme=editorial-film#playground)

# Apple Notes Late-Night Draft

`iphone-notes-confession` · Messages · acoustic, ballad, sad vibes, folk, storytelling

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Notes at 02.80 s](../docs/previews/iphone-notes-confession-verse.jpg)](../docs/previews/iphone-notes-confession-verse.jpg) | [![Notes at 07.10 s](../docs/previews/iphone-notes-confession.jpg)](../docs/previews/iphone-notes-confession.jpg) | [![Notes at 12.55 s](../docs/previews/iphone-notes-confession-outro.jpg)](../docs/previews/iphone-notes-confession-outro.jpg) |

## English

Minimalist dark iOS Notes editor stamped Today at 02:17 AM typing raw midnight confessions with blinking yellow cursor and code comment strip.

**Editing tip** — Start with an unsent message and give the last word a little room before the cut.

## Bahasa Indonesia

Lirik terasa seperti pengakuan yang belum dikirim. Jam 02.17, kursor ketik, dan komentar kode melengkapi halaman catatan di ponsel.

**Saran penyuntingan** — Awali dengan pesan yang belum terkirim dan beri jeda setelah kata terakhir sebelum berpindah.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo iphone-notes-confession theme=editorial-film preview` |
| Codex | `$lytune-studio demo iphone-notes-confession theme=editorial-film preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `editorial-film` | `#e0a96d` · `#c87d55` | `none` | `iphone-frame` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out iphone-notes-confession.mp4 --variant iphone-notes-confession --theme editorial-film --fx none --width 720 --height 1280 --renderer chromium
```

[← Instagram Notes](instagram-notes-lyric.md) · [All styles / Semua style](README.md) · [WhatsApp →](whatsapp-dark-chat.md)
