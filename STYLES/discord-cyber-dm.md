[← Library / Katalog](README.md#messages) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=discord-cyber-dm&theme=vscode-one-dark-pro#playground)

# Discord Dark DM & Rich Presence

`discord-cyber-dm` · Messages · gaming, dev memes, EDM, phonk, lo-fi

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Discord DM at 02.80 s](../docs/previews/discord-cyber-dm-verse.jpg)](../docs/previews/discord-cyber-dm-verse.jpg) | [![Discord DM at 07.10 s](../docs/previews/discord-cyber-dm.jpg)](../docs/previews/discord-cyber-dm.jpg) | [![Discord DM at 12.55 s](../docs/previews/discord-cyber-dm-outro.jpg)](../docs/previews/discord-cyber-dm-outro.jpg) |

## English

Dark Discord channel pairing a live Listening to Track Rich Presence embed card with typing indicator and syntax-highlighted code block.

**Editing tip** — Use a short artist name so the listening status fits beside the conversation.

## Bahasa Indonesia

Pesan pribadi di Discord diselingi kartu Spotify yang menunjukkan lagu yang sedang diputar. Penanda mengetik muncul menjelang balasan.

**Saran penyuntingan** — Pakai nama artis yang pendek agar status lagu muat di samping percakapan.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo discord-cyber-dm theme=vscode-one-dark-pro preview` |
| Codex | `$lytune-studio demo discord-cyber-dm theme=vscode-one-dark-pro preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vscode-one-dark-pro` | `#61afef` · `#c678dd` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out discord-cyber-dm.mp4 --variant discord-cyber-dm --theme vscode-one-dark-pro --fx none --width 720 --height 1280 --renderer chromium
```

[← Close Friends](instagram-close-friends.md) · [All styles / Semua style](README.md) · [Dev Thread →](slack-dev-thread.md)
