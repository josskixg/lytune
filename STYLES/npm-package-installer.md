[← Library / Katalog](README.md#retro) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=npm-package-installer&theme=vscode-monokai-pro#playground)

# Package Manager Install Tree

`npm-package-installer` · Retro · dev humor, indie pop, lo-fi coding, upbeat

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Package Install at 02.80 s](../docs/previews/npm-package-installer-verse.jpg)](../docs/previews/npm-package-installer-verse.jpg) | [![Package Install at 07.10 s](../docs/previews/npm-package-installer.jpg)](../docs/previews/npm-package-installer.jpg) | [![Package Install at 12.55 s](../docs/previews/npm-package-installer-outro.jpg)](../docs/previews/npm-package-installer-outro.jpg) |

## English

CLI dependency resolver rendering each lyric phrase as an installed package node in an ASCII tree with live spinner, package card, and timing stats.

**Editing tip** — Use related phrases like package names and keep punctuation sparse.

## Bahasa Indonesia

Setiap baris lagu menjadi paket yang dipasang lewat npm. Susunan bercabang memperlihatkan hubungan antarpaket seiring proses berjalan.

**Saran penyuntingan** — Gunakan frasa yang saling berkaitan seperti nama paket dan batasi tanda baca.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo npm-package-installer theme=vscode-monokai-pro preview` |
| Codex | `$lytune-studio demo npm-package-installer theme=vscode-monokai-pro preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vscode-monokai-pro` | `#ffd866` · `#ff6188` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out npm-package-installer.mp4 --variant npm-package-installer --theme vscode-monokai-pro --fx none --width 720 --height 1280 --renderer chromium
```

[← PCB Trace](circuit-pcb-trace.md) · [All styles / Semua style](README.md) · [Pixel RPG →](gameboy-pixel-hud.md)
