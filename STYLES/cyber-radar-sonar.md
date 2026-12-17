[← Library / Katalog](README.md#music) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=cyber-radar-sonar&theme=matrix-phosphor-green#playground)

# Tactical Radar Sonar

`cyber-radar-sonar` · Music · phonk, techno, EDM, trap, cyberpunk

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Sonar at 02.80 s](../docs/previews/cyber-radar-sonar-verse.jpg)](../docs/previews/cyber-radar-sonar-verse.jpg) | [![Sonar at 07.10 s](../docs/previews/cyber-radar-sonar.jpg)](../docs/previews/cyber-radar-sonar.jpg) | [![Sonar at 12.55 s](../docs/previews/cyber-radar-sonar-outro.jpg)](../docs/previews/cyber-radar-sonar-outro.jpg) |

## English

Rotating green/cyan tactical radar sweep on canvas pinging deterministic beat targets alongside bold HUD lyrics and code telemetry.

**Editing tip** — Try a bass-heavy break where the sweep can take the lead between vocal lines.

## Bahasa Indonesia

Garis radar berputar menyapu layar. Titik-titik sasaran menyala mengikuti ketukan di sekitar panel lirik.

**Saran penyuntingan** — Coba bagian dengan bas kuat agar sapuan radar menonjol di sela vokal.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo cyber-radar-sonar theme=matrix-phosphor-green preview` |
| Codex | `$lytune-studio demo cyber-radar-sonar theme=matrix-phosphor-green preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `matrix-phosphor-green` | `#22c55e` · `#84cc16` | `none` | `gimbal-3d` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out cyber-radar-sonar.mp4 --variant cyber-radar-sonar --theme matrix-phosphor-green --fx none --width 720 --height 1280 --renderer chromium
```

[← Turntable](vinyl-record-turntable.md) · [All styles / Semua style](README.md) · [LED Spectrum →](matrix-audio-equalizer.md)
