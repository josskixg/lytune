[← Library / Katalog](README.md#retro) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=browser-console-repl&theme=vscode-dracula#playground)

# Interactive JS/TS REPL

`browser-console-repl` · Retro · indie pop, dev humor, lo-fi coding, synth pop

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Console REPL at 02.80 s](../docs/previews/browser-console-repl-verse.jpg)](../docs/previews/browser-console-repl-verse.jpg) | [![Console REPL at 07.10 s](../docs/previews/browser-console-repl.jpg)](../docs/previews/browser-console-repl.jpg) | [![Console REPL at 12.55 s](../docs/previews/browser-console-repl-outro.jpg)](../docs/previews/browser-console-repl-outro.jpg) |

## English

Live browser console REPL alternating evaluated code inputs and lyric string outputs with energy diagnostic badges.

**Editing tip** — Pair each expression with a compact lyric that reads like its return value.

## Bahasa Indonesia

Konsol peramban memperlihatkan percakapan singkat antara kode dan lagu. Satu perintah masuk, lalu lirik muncul sebagai nilai yang dikembalikan.

**Saran penyuntingan** — Pasangkan ekspresi dengan lirik ringkas yang terasa seperti nilai hasil eksekusi.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo browser-console-repl theme=vscode-dracula preview` |
| Codex | `$lytune-studio demo browser-console-repl theme=vscode-dracula preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vscode-dracula` | `#ff79c6` · `#8be9fd` | `none` | `typing-zoom` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out browser-console-repl.mp4 --variant browser-console-repl --theme vscode-dracula --fx none --width 720 --height 1280 --renderer chromium
```

[← Matrix Pass](qr-matrix-badge.md) · [All styles / Semua style](README.md) · [Windows 95 →](win95-desktop-dialog.md)
