[← Library / Katalog](README.md#retro) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=qr-matrix-badge&theme=vscode-monokai-pro#playground)

# Cybernetic Pass / Data Matrix

`qr-matrix-badge` · Retro · hyperpop, cyberpunk, phonk, upbeat, electronic

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Matrix Pass at 02.80 s](../docs/previews/qr-matrix-badge-verse.jpg)](../docs/previews/qr-matrix-badge-verse.jpg) | [![Matrix Pass at 07.10 s](../docs/previews/qr-matrix-badge.jpg)](../docs/previews/qr-matrix-badge.jpg) | [![Matrix Pass at 12.55 s](../docs/previews/qr-matrix-badge-outro.jpg)](../docs/previews/qr-matrix-badge-outro.jpg) |

## English

Futuristic digital pass card featuring a deterministic 11x11 data-matrix grid hashed from each lyric line alongside code barcode telemetry.

**Editing tip** — Use the grid as a changing visual motif. It is decorative and carries no scannable link.

## Bahasa Indonesia

Baris lagu menjadi kartu akses dengan pola kotak 11 × 11. Teks yang sama selalu menghasilkan pola yang sama.

**Saran penyuntingan** — Gunakan pola petak sebagai motif yang berubah. Pola ini dekoratif dan tidak menyimpan tautan yang bisa dipindai.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo qr-matrix-badge theme=vscode-monokai-pro preview` |
| Codex | `$lytune-studio demo qr-matrix-badge theme=vscode-monokai-pro preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vscode-monokai-pro` | `#ffd866` · `#ff6188` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out qr-matrix-badge.mp4 --variant qr-matrix-badge --theme vscode-monokai-pro --fx none --width 720 --height 1280 --renderer chromium
```

[← SSH Login](ssh-server-motd.md) · [All styles / Semua style](README.md) · [Console REPL →](browser-console-repl.md)
