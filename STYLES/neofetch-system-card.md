[← Library / Katalog](README.md#retro) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=neofetch-system-card&theme=vscode-everforest#playground)

# Linux Neofetch Info Card

`neofetch-system-card` · Retro · lo-fi, coding beats, ambient, indie folk, chill

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Neofetch at 02.80 s](../docs/previews/neofetch-system-card-verse.jpg)](../docs/previews/neofetch-system-card-verse.jpg) | [![Neofetch at 07.10 s](../docs/previews/neofetch-system-card.jpg)](../docs/previews/neofetch-system-card.jpg) | [![Neofetch at 12.55 s](../docs/previews/neofetch-system-card-outro.jpg)](../docs/previews/neofetch-system-card-outro.jpg) |

## English

Classic terminal system summary with glowing ASCII art badge, key-value track/BPM stats, palette color blocks, and lyric shell prompt.

**Editing tip** — Keep title and artist metadata concise. They share space with the ASCII logo.

## Bahasa Indonesia

Logo dari karakter ASCII membuka kartu informasi ala Neofetch. Rincian lagu dan deretan contoh warna menggantikan informasi komputer.

**Saran penyuntingan** — Ringkas judul dan nama artis karena keduanya berbagi ruang dengan logo ASCII.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo neofetch-system-card theme=vscode-everforest preview` |
| Codex | `$lytune-studio demo neofetch-system-card theme=vscode-everforest preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vscode-everforest` | `#a7c080` · `#e69875` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out neofetch-system-card.mp4 --variant neofetch-system-card --theme vscode-everforest --fx none --width 720 --height 1280 --renderer chromium
```

[← Windows 95](win95-desktop-dialog.md) · [All styles / Semua style](README.md) · [Reticle →](sniper-hud-reticle.md)
