[← Library / Katalog](README.md#editors) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=ai-chat-prompt&theme=vaporwave-crt#playground)

# AI Coding Agent Stream

`ai-chat-prompt` · Editors · viral tech reels, lo-fi coding, modern pop, synthwave

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Agent Stream at 02.80 s](../docs/previews/ai-chat-prompt-verse.jpg)](../docs/previews/ai-chat-prompt-verse.jpg) | [![Agent Stream at 07.10 s](../docs/previews/ai-chat-prompt.jpg)](../docs/previews/ai-chat-prompt.jpg) | [![Agent Stream at 12.55 s](../docs/previews/ai-chat-prompt-outro.jpg)](../docs/previews/ai-chat-prompt-outro.jpg) |

## English

Modern AI assistant thread pairing a concise lyric prompt with a streaming syntax-highlighted code block, live token-speed indicator, and animated cursor.

**Editing tip** — Choose a lyric that sounds like a request and let the code complete the thought.

## Bahasa Indonesia

Lirik muncul sebagai pertanyaan di ruang obrolan. Asisten pemrograman menjawabnya dengan mengetik kode sambil menampilkan kecepatan penulisan.

**Saran penyuntingan** — Pilih lirik yang terdengar seperti permintaan, lalu lengkapi maksudnya lewat kode.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo ai-chat-prompt theme=vaporwave-crt preview` |
| Codex | `$lytune-studio demo ai-chat-prompt theme=vaporwave-crt preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vaporwave-crt` | `#ff71ce` · `#01cdfe` | `none` | `typing-zoom` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out ai-chat-prompt.mp4 --variant ai-chat-prompt --theme vaporwave-crt --fx none --width 720 --height 1280 --renderer chromium
```

[← Commit Graph](git-blame-timeline.md) · [All styles / Semua style](README.md) · [Neovim →](vim-neovim-zen.md)
