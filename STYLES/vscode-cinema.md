[← Library / Katalog](README.md#editors) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=vscode-cinema&theme=vscode-neon-tokyo#playground)

# VS Code Cinema

`vscode-cinema` · Editors · indie pop, romantic, late-night coding, emotional pop

| 02.80 s | 07.10 s | 12.55 s | 15.94 s |
| :---: | :---: | :---: | :---: |
| [![VS Code Cinema at 02.80 s](../docs/previews/vscode-cinema-verse.jpg)](../docs/previews/vscode-cinema-verse.jpg) | [![VS Code Cinema at 07.10 s](../docs/previews/vscode-cinema.jpg)](../docs/previews/vscode-cinema.jpg) | [![VS Code Cinema at 12.55 s](../docs/previews/vscode-cinema-outro.jpg)](../docs/previews/vscode-cinema-outro.jpg) | [![VS Code Cinema at 15.94 s](../docs/previews/vscode-cinema-push.jpg)](../docs/previews/vscode-cinema-push.jpg) |

## English

The camera follows the typing cursor across a syntax-highlighted editor. The gutter shows edits and inline diagnostics mark the resolution. In the final shot, the camera pulls back to show the terminal pushing the commit.

**Editing tip** — Leave a little silence after the last sung line so the camera can pull back for the terminal push.

## Bahasa Indonesia

Kamera mengikuti kursor saat kode diketik. Penanda di tepi editor memperlihatkan perubahan, lalu pesan diagnostik muncul di samping baris terakhir. Pada penutup, kamera mundur untuk memperlihatkan perintah git push di terminal.

**Saran penyuntingan** — Sisakan jeda setelah vokal terakhir agar kamera sempat mundur dan menampilkan perintah git push.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo vscode-cinema theme=vscode-neon-tokyo preview` |
| Codex | `$lytune-studio demo vscode-cinema theme=vscode-neon-tokyo preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vscode-neon-tokyo` | `#38bdf8` · `#f472b6` | `none` | `typing-zoom` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out vscode-cinema.mp4 --variant vscode-cinema --theme vscode-neon-tokyo --fx none --width 720 --height 1280 --renderer chromium
```

[← Slash Command](ai-slash-command-zoom.md) · [All styles / Semua style](README.md) · [Git Diff →](git-diff-story.md)
