[← Library / Katalog](README.md#editors) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=vim-neovim-zen&theme=vscode-catppuccin#playground)

# Neovim Modal Zen

`vim-neovim-zen` · Editors · lo-fi, ambient, indie folk, late-night coding, chill

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Neovim at 02.80 s](../docs/previews/vim-neovim-zen-verse.jpg)](../docs/previews/vim-neovim-zen-verse.jpg) | [![Neovim at 07.10 s](../docs/previews/vim-neovim-zen.jpg)](../docs/previews/vim-neovim-zen.jpg) | [![Neovim at 12.55 s](../docs/previews/vim-neovim-zen-outro.jpg)](../docs/previews/vim-neovim-zen-outro.jpg) |

## English

Minimalist distraction-free Neovim buffer with relative line numbers, block modal cursor, floating lyric banner, and two-row lualine status bar.

**Editing tip** — Give consecutive lines similar lengths to keep the block cursor moving steadily.

## Bahasa Indonesia

Kursor kotak menandai posisi ketikan di editor Neovim. Nomor baris dihitung dari baris aktif, dengan informasi mode di dasar layar.

**Saran penyuntingan** — Samakan panjang beberapa baris berturut-turut supaya gerak kursor blok stabil.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo vim-neovim-zen theme=vscode-catppuccin preview` |
| Codex | `$lytune-studio demo vim-neovim-zen theme=vscode-catppuccin preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vscode-catppuccin` | `#cba6f7` · `#f5c2e7` | `none` | `typing-zoom` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out vim-neovim-zen.mp4 --variant vim-neovim-zen --theme vscode-catppuccin --fx none --width 720 --height 1280 --renderer chromium
```

[← Agent Stream](ai-chat-prompt.md) · [All styles / Semua style](README.md) · [Debugger →](debugger-stacktrace.md)
