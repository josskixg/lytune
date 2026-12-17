[← Library / Katalog](README.md#editors) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=debugger-stacktrace&theme=vscode-dracula#playground)

# Live Debugger & Watch Panel

`debugger-stacktrace` · Editors · breakup, alt rock, emotional pop, reflective

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Debugger at 02.80 s](../docs/previews/debugger-stacktrace-verse.jpg)](../docs/previews/debugger-stacktrace-verse.jpg) | [![Debugger at 07.10 s](../docs/previews/debugger-stacktrace.jpg)](../docs/previews/debugger-stacktrace.jpg) | [![Debugger at 12.55 s](../docs/previews/debugger-stacktrace-outro.jpg)](../docs/previews/debugger-stacktrace-outro.jpg) |

## English

IDE step-debugger paused on active lyric breakpoints with live watch expression state, memory telemetry, and synchronized call-stack frames.

**Editing tip** — Save an unresolved line for the pause before the chorus. The breakpoint makes the hesitation visible.

## Bahasa Indonesia

Lirik menjadi titik berhenti saat menelusuri program. Panel di samping kode memperlihatkan nilai variabel dan urutan pemanggilan fungsi.

**Saran penyuntingan** — Letakkan kalimat yang menggantung sebelum reff. Breakpoint akan mempertegas keraguan itu.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo debugger-stacktrace theme=vscode-dracula preview` |
| Codex | `$lytune-studio demo debugger-stacktrace theme=vscode-dracula preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vscode-dracula` | `#ff79c6` · `#8be9fd` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out debugger-stacktrace.mp4 --variant debugger-stacktrace --theme vscode-dracula --fx none --width 720 --height 1280 --renderer chromium
```

[← Neovim](vim-neovim-zen.md) · [All styles / Semua style](README.md) · [Sprint Board →](kanban-sprint-board.md)
