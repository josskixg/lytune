[← Library / Katalog](README.md#retro) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=gameboy-pixel-hud&theme=vscode-gruvbox#playground)

# Retro 8-Bit RPG Dialogue

`gameboy-pixel-hud` · Retro · chiptune, indie pop, retro, gaming, lo-fi

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Pixel RPG at 02.80 s](../docs/previews/gameboy-pixel-hud-verse.jpg)](../docs/previews/gameboy-pixel-hud-verse.jpg) | [![Pixel RPG at 07.10 s](../docs/previews/gameboy-pixel-hud.jpg)](../docs/previews/gameboy-pixel-hud.jpg) | [![Pixel RPG at 12.55 s](../docs/previews/gameboy-pixel-hud-outro.jpg)](../docs/previews/gameboy-pixel-hud-outro.jpg) |

## English

Handheld RPG battle HUD with HP/MP energy bars, classic dialogue box featuring word-highlighted lyrics, and an [EQUIP CODE] panel.

**Editing tip** — Write a lyric like a line of dialogue. Short sentences suit the pixel text box.

## Bahasa Indonesia

Lirik muncul di kotak dialog permainan 8-bit. Bilah nyawa dan energi mendampingi pilihan untuk memasang kode sebagai perlengkapan.

**Saran penyuntingan** — Susun lirik seperti dialog pendek agar muat di kotak teks piksel.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo gameboy-pixel-hud theme=vscode-gruvbox preview` |
| Codex | `$lytune-studio demo gameboy-pixel-hud theme=vscode-gruvbox preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vscode-gruvbox` | `#fabd2f` · `#fe8019` | `none` | `keystroke-shake` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out gameboy-pixel-hud.mp4 --variant gameboy-pixel-hud --theme vscode-gruvbox --fx none --width 720 --height 1280 --renderer chromium
```

[← Package Install](npm-package-installer.md) · [All styles / Semua style](README.md) · [SSH Login →](ssh-server-motd.md)
