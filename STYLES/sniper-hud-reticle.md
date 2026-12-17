[← Library / Katalog](README.md#retro) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=sniper-hud-reticle&theme=matrix-phosphor-green#playground)

# Tactical Lock-On Zoom Frame

`sniper-hud-reticle` · Retro · phonk, cyberpunk, techno, trap, gaming

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Reticle at 02.80 s](../docs/previews/sniper-hud-reticle-verse.jpg)](../docs/previews/sniper-hud-reticle-verse.jpg) | [![Reticle at 07.10 s](../docs/previews/sniper-hud-reticle.jpg)](../docs/previews/sniper-hud-reticle.jpg) | [![Reticle at 12.55 s](../docs/previews/sniper-hud-reticle-outro.jpg)](../docs/previews/sniper-hud-reticle-outro.jpg) |

## English

Contracting tactical reticle brackets locking and zooming onto each new lyric line with live ZOOM 2.8x telemetry and coordinates.

**Editing tip** — Give the target one short phrase at a time so the zoom can settle.

## Bahasa Indonesia

Garis pembidik menyempit di sekitar lirik baru. Kamera memperbesar bagian itu hingga 2,8 kali sebelum berpindah ke baris berikutnya.

**Saran penyuntingan** — Berikan satu frasa pendek setiap kali agar zoom sempat berhenti pada target.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo sniper-hud-reticle theme=matrix-phosphor-green preview` |
| Codex | `$lytune-studio demo sniper-hud-reticle theme=matrix-phosphor-green preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `matrix-phosphor-green` | `#22c55e` · `#84cc16` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out sniper-hud-reticle.mp4 --variant sniper-hud-reticle --theme matrix-phosphor-green --fx none --width 720 --height 1280 --renderer chromium
```

[← Neofetch](neofetch-system-card.md) · [All styles / Semua style](README.md) · [CLI Stream →](terminal-cli-stream.md)
