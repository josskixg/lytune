[← Library / Katalog](README.md#retro) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=terminal-cli-stream&theme=vscode-gruvbox#playground)

# Terminal CLI Stream

`terminal-cli-stream` · Retro · lo-fi, chillhop, hip-hop, focus beats, synth

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![CLI Stream at 02.80 s](../docs/previews/terminal-cli-stream-verse.jpg)](../docs/previews/terminal-cli-stream-verse.jpg) | [![CLI Stream at 07.10 s](../docs/previews/terminal-cli-stream.jpg)](../docs/previews/terminal-cli-stream.jpg) | [![CLI Stream at 12.55 s](../docs/previews/terminal-cli-stream-outro.jpg)](../docs/previews/terminal-cli-stream-outro.jpg) |

## English

Full-screen zsh/tmux developer terminal streaming live commands, lyric stdout logs, animated ASCII progress bars, and real-time audio spectrum telemetry.

**Editing tip** — Start each phrase with a verb so the lyrics read like commands.

## Bahasa Indonesia

Perintah dan lirik mengalir di terminal seperti keluaran program. Deretan karakter menandai posisi lagu, sementara meter di sampingnya mengikuti keras lembutnya suara.

**Saran penyuntingan** — Awali tiap frasa dengan kata kerja agar lirik terbaca seperti perintah terminal.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo terminal-cli-stream theme=vscode-gruvbox preview` |
| Codex | `$lytune-studio demo terminal-cli-stream theme=vscode-gruvbox preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vscode-gruvbox` | `#fabd2f` · `#fe8019` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out terminal-cli-stream.mp4 --variant terminal-cli-stream --theme vscode-gruvbox --fx none --width 720 --height 1280 --renderer chromium
```

[← Reticle](sniper-hud-reticle.md) · [All styles / Semua style](README.md) · [Matrix HUD →](matrix-hacker-hud.md)
