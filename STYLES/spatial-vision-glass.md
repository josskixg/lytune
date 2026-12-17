[← Library / Katalog](README.md#lyrics) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=spatial-vision-glass&theme=vscode-kanagawa-wave#playground)

# VisionOS Spatial Glass Stage

`spatial-vision-glass` · Lyrics · dream pop, future bass, electronic, aesthetic tech

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Spatial Glass at 02.80 s](../docs/previews/spatial-vision-glass-verse.jpg)](../docs/previews/spatial-vision-glass-verse.jpg) | [![Spatial Glass at 07.10 s](../docs/previews/spatial-vision-glass.jpg)](../docs/previews/spatial-vision-glass.jpg) | [![Spatial Glass at 12.55 s](../docs/previews/spatial-vision-glass-outro.jpg)](../docs/previews/spatial-vision-glass-outro.jpg) |

## English

Frosted spatial glass window floating in 3D perspective above a glowing bottom grabber bar and angled background code terminal.

**Editing tip** — Use a bright text palette against the blurred terminal to separate the two layers.

## Bahasa Indonesia

Jendela kaca melayang di depan terminal yang tampak kabur. Perbedaan ketajaman membuat lirik di depan terasa terpisah dari deretan kode.

**Saran penyuntingan** — Gunakan warna teks terang di depan terminal buram agar dua lapisannya mudah dibedakan.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo spatial-vision-glass theme=vscode-kanagawa-wave preview` |
| Codex | `$lytune-studio demo spatial-vision-glass theme=vscode-kanagawa-wave preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vscode-kanagawa-wave` | `#7e9cd8` · `#ffa066` | `none` | `gimbal-3d` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out spatial-vision-glass.mp4 --variant spatial-vision-glass --theme vscode-kanagawa-wave --fx none --width 720 --height 1280 --renderer chromium
```

[← Instant Film](instant-polaroid-frame.md) · [All styles / Semua style](README.md) · [Split Output →](chat-compiler-split.md)
