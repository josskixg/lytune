[← Library / Katalog](README.md#editors) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=ai-slash-command-zoom&theme=imessage-midnight-blue#playground)

# Slash-Command /lyrics Zoom

`ai-slash-command-zoom` · Editors · AI reels, dev memes, tech, upbeat pop

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Slash Command at 02.80 s](../docs/previews/ai-slash-command-zoom-verse.jpg)](../docs/previews/ai-slash-command-zoom-verse.jpg) | [![Slash Command at 07.10 s](../docs/previews/ai-slash-command-zoom.jpg)](../docs/previews/ai-slash-command-zoom.jpg) | [![Slash Command at 12.55 s](../docs/previews/ai-slash-command-zoom-outro.jpg)](../docs/previews/ai-slash-command-zoom-outro.jpg) |

## English

Dark editor zooming closely onto a typed /lyrics slash command chip expanding an AI sparkle output card and syntax-highlighted code.

**Editing tip** — Begin each line with an action verb so it reads like a command.

## Bahasa Indonesia

Kamera mendekati perintah /lyrics. Setelah perintah masuk, kilatan kecil mengawali kemunculan jawaban dan ketikan kode.

**Saran penyuntingan** — Mulai tiap baris dengan kata kerja agar terdengar seperti perintah.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo ai-slash-command-zoom theme=imessage-midnight-blue preview` |
| Codex | `$lytune-studio demo ai-slash-command-zoom theme=imessage-midnight-blue preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `imessage-midnight-blue` | `#0a84ff` · `#5e5ce6` | `none` | `typing-zoom` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out ai-slash-command-zoom.mp4 --variant ai-slash-command-zoom --theme imessage-midnight-blue --fx none --width 720 --height 1280 --renderer chromium
```

[← Infinite Canvas](figma-infinite-canvas.md) · [All styles / Semua style](README.md) · [VS Code Cinema →](vscode-cinema.md)
