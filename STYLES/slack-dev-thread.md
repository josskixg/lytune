[← Library / Katalog](README.md#messages) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=slack-dev-thread&theme=vscode-monokai-pro#playground)

# Dev Chat / Discord Code Thread

`slack-dev-thread` · Messages · indie pop, upbeat, dev humor, storytelling

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Dev Thread at 02.80 s](../docs/previews/slack-dev-thread-verse.jpg)](../docs/previews/slack-dev-thread-verse.jpg) | [![Dev Thread at 07.10 s](../docs/previews/slack-dev-thread.jpg)](../docs/previews/slack-dev-thread.jpg) | [![Dev Thread at 12.55 s](../docs/previews/slack-dev-thread-outro.jpg)](../docs/previews/slack-dev-thread-outro.jpg) |

## English

Engineering team channel thread where each lyric arrives as a live message with avatar badge, embedded code block, beat-reactive reactions, and typing indicator.

**Editing tip** — Alternate questions and replies to make the changes of speaker feel deliberate.

## Bahasa Indonesia

Bait lagu tersusun seperti percakapan tim di Slack. Avatar, balasan berupa kode, dan reaksi yang muncul mengikuti ketukan memberi petunjuk siapa yang sedang bicara.

**Saran penyuntingan** — Selang-selingkan pertanyaan dan jawaban agar pergantian pengirim terasa alami.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo slack-dev-thread theme=vscode-monokai-pro preview` |
| Codex | `$lytune-studio demo slack-dev-thread theme=vscode-monokai-pro preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vscode-monokai-pro` | `#ffd866` · `#ff6188` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out slack-dev-thread.mp4 --variant slack-dev-thread --theme vscode-monokai-pro --fx none --width 720 --height 1280 --renderer chromium
```

[← Discord DM](discord-cyber-dm.md) · [All styles / Semua style](README.md) · [Notifications →](macos-notification-stack.md)
