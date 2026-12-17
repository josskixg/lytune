[← Library / Katalog](README.md#lyrics) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=capcut-3d-tilt-bounce&theme=vscode-synthwave-84#playground)

# Viral 3D Perspective Tilt-Bounce

`capcut-3d-tilt-bounce` · Lyrics · phonk, EDM, TikTok edits, chorus hooks, hyperpop

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Tilt & Bounce at 02.80 s](../docs/previews/capcut-3d-tilt-bounce-verse.jpg)](../docs/previews/capcut-3d-tilt-bounce-verse.jpg) | [![Tilt & Bounce at 07.10 s](../docs/previews/capcut-3d-tilt-bounce.jpg)](../docs/previews/capcut-3d-tilt-bounce.jpg) | [![Tilt & Bounce at 12.55 s](../docs/previews/capcut-3d-tilt-bounce-outro.jpg)](../docs/previews/capcut-3d-tilt-bounce-outro.jpg) |

## English

Floating glossy 3D lyric card swinging through perspective rotateX/rotateY angles with beat-synced zoom punch and layered glow.

**Editing tip** — Use the bounce on a repeated hook. Leave extra space around the words for the tilt.

## Bahasa Indonesia

Kartu kaca berayun hingga sisi-sisinya terlihat dari sudut berbeda. Setiap ketukan membuat kartu mendekat sebentar lalu memantul kembali.

**Saran penyuntingan** — Pakai pantulan pada reff berulang dan beri ruang di sekitar kata saat kartu miring.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo capcut-3d-tilt-bounce theme=vscode-synthwave-84 preview` |
| Codex | `$lytune-studio demo capcut-3d-tilt-bounce theme=vscode-synthwave-84 preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vscode-synthwave-84` | `#ff7edb` · `#36f9f6` | `none` | `gimbal-3d` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out capcut-3d-tilt-bounce.mp4 --variant capcut-3d-tilt-bounce --theme vscode-synthwave-84 --fx none --width 720 --height 1280 --renderer chromium
```

[← Typewriter](typewriter-carriage-zoom.md) · [All styles / Semua style](README.md) · [Handycam →](handycam-rec-viewfinder.md)
