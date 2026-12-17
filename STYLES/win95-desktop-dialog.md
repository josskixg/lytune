[← Library / Katalog](README.md#retro) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=win95-desktop-dialog&theme=vscode-synthwave-84#playground)

# Retro OS 95 Dialog

`win95-desktop-dialog` · Retro · vaporwave, chiptune, retro, lo-fi, city pop

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Windows 95 at 02.80 s](../docs/previews/win95-desktop-dialog-verse.jpg)](../docs/previews/win95-desktop-dialog-verse.jpg) | [![Windows 95 at 07.10 s](../docs/previews/win95-desktop-dialog.jpg)](../docs/previews/win95-desktop-dialog.jpg) | [![Windows 95 at 12.55 s](../docs/previews/win95-desktop-dialog-outro.jpg)](../docs/previews/win95-desktop-dialog-outro.jpg) |

## English

Nostalgic beveled pixel OS dialog box over teal desktop grid featuring classic title bar, warning/lyric message, and live code textbox.

**Editing tip** — Try a confession as a system alert and keep it to one sentence.

## Bahasa Indonesia

Lirik menjadi pesan peringatan di jendela bergaya Windows 95. Bingkai timbul, sudut piksel, dan bilah kode melengkapi tampilannya.

**Saran penyuntingan** — Tulis pengakuan dalam satu kalimat seperti pesan peringatan sistem.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo win95-desktop-dialog theme=vscode-synthwave-84 preview` |
| Codex | `$lytune-studio demo win95-desktop-dialog theme=vscode-synthwave-84 preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vscode-synthwave-84` | `#ff7edb` · `#36f9f6` | `none` | `keystroke-shake` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out win95-desktop-dialog.mp4 --variant win95-desktop-dialog --theme vscode-synthwave-84 --fx none --width 720 --height 1280 --renderer chromium
```

[← Console REPL](browser-console-repl.md) · [All styles / Semua style](README.md) · [Neofetch →](neofetch-system-card.md)
