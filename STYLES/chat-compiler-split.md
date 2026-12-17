[← Library / Katalog](README.md#lyrics) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=chat-compiler-split&theme=vscode-monokai-pro#playground)

# Split Code + Live Output

`chat-compiler-split` · Lyrics · upbeat pop, chorus reels, viral hooks, R&B

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Split Output at 02.80 s](../docs/previews/chat-compiler-split-verse.jpg)](../docs/previews/chat-compiler-split-verse.jpg) | [![Split Output at 07.10 s](../docs/previews/chat-compiler-split.jpg)](../docs/previews/chat-compiler-split.jpg) | [![Split Output at 12.55 s](../docs/previews/chat-compiler-split-outro.jpg)](../docs/previews/chat-compiler-split-outro.jpg) |

## English

Dual-pane vertical layout: top pane types poetic syntax-highlighted code in real time while the bottom live-preview pane renders bold kinetic display typography synced to every word and beat.

**Editing tip** — Keep the code on one short line. Let the larger words in the lower pane carry the hook.

## Bahasa Indonesia

Layar terbagi dua. Saat kode diketik di bagian atas, kata-kata dari lirik yang sama bergerak dalam huruf besar di bawahnya.

**Saran penyuntingan** — Batasi kode menjadi satu baris pendek. Biarkan kata besar di panel bawah menonjolkan bagian reff.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo chat-compiler-split theme=vscode-monokai-pro preview` |
| Codex | `$lytune-studio demo chat-compiler-split theme=vscode-monokai-pro preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vscode-monokai-pro` | `#ffd866` · `#ff6188` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out chat-compiler-split.mp4 --variant chat-compiler-split --theme vscode-monokai-pro --fx none --width 720 --height 1280 --renderer chromium
```

[← Spatial Glass](spatial-vision-glass.md) · [All styles / Semua style](README.md) · [Notebook Cells →](notebook-markdown.md)
