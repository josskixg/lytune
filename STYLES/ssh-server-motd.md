[← Library / Katalog](README.md#retro) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=ssh-server-motd&theme=vscode-nord-frost#playground)

# Linux SSH MOTD Banner

`ssh-server-motd` · Retro · chill, ambient, focus beats, indie folk, lo-fi

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![SSH Login at 02.80 s](../docs/previews/ssh-server-motd-verse.jpg)](../docs/previews/ssh-server-motd-verse.jpg) | [![SSH Login at 07.10 s](../docs/previews/ssh-server-motd.jpg)](../docs/previews/ssh-server-motd.jpg) | [![SSH Login at 12.55 s](../docs/previews/ssh-server-motd-outro.jpg)](../docs/previews/ssh-server-motd-outro.jpg) |

## English

Clean remote SSH login banner with system MOTD telemetry strip, featured lyric quote card, and live typing shell prompt.

**Editing tip** — Open with a greeting and let the next phrase act as the first command.

## Bahasa Indonesia

Terminal menyambut pengguna yang baru masuk melalui SSH. Di sela informasi sistem dan baris perintah, lirik tampil sebagai pesan pembuka.

**Saran penyuntingan** — Buka dengan sapaan lalu jadikan frasa berikutnya sebagai perintah pertama.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo ssh-server-motd theme=vscode-nord-frost preview` |
| Codex | `$lytune-studio demo ssh-server-motd theme=vscode-nord-frost preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vscode-nord-frost` | `#88c0d0` · `#81a1c1` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out ssh-server-motd.mp4 --variant ssh-server-motd --theme vscode-nord-frost --fx none --width 720 --height 1280 --renderer chromium
```

[← Pixel RPG](gameboy-pixel-hud.md) · [All styles / Semua style](README.md) · [Matrix Pass →](qr-matrix-badge.md)
