[← Library / Katalog](README.md#music) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=raytracing-wireframe-cube&theme=arctic-aurora-borealis#playground)

# 3D Wireframe Cube HUD

`raytracing-wireframe-cube` · Music · EDM, synthwave, cyberpunk, electronic, hyperpop

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Wireframe Cube at 02.80 s](../docs/previews/raytracing-wireframe-cube-verse.jpg)](../docs/previews/raytracing-wireframe-cube-verse.jpg) | [![Wireframe Cube at 07.10 s](../docs/previews/raytracing-wireframe-cube.jpg)](../docs/previews/raytracing-wireframe-cube.jpg) | [![Wireframe Cube at 12.55 s](../docs/previews/raytracing-wireframe-cube-outro.jpg)](../docs/previews/raytracing-wireframe-cube-outro.jpg) |

## English

Real-time 3D perspective wireframe cube rotating smoothly to BPM and beat energy inside a sci-fi viewport with kinetic lyrics and code.

**Editing tip** — Choose a regular pulse and let the rotation reveal the cube's depth.

## Bahasa Indonesia

Kubus transparan dari garis perspektif berputar mengikuti tempo. Lirik dan kode berada di lapisan depan agar tetap terbaca.

**Saran penyuntingan** — Pilih ketukan teratur dan biarkan putaran menunjukkan kedalaman kubus.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo raytracing-wireframe-cube theme=arctic-aurora-borealis preview` |
| Codex | `$lytune-studio demo raytracing-wireframe-cube theme=arctic-aurora-borealis preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `arctic-aurora-borealis` | `#2dd4bf` · `#a78bfa` | `none` | `gimbal-3d` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out raytracing-wireframe-cube.mp4 --variant raytracing-wireframe-cube --theme arctic-aurora-borealis --fx none --width 720 --height 1280 --renderer chromium
```

[← Piano Roll](piano-roll-midi.md) · [All styles / Semua style](README.md) · [Turntable →](vinyl-record-turntable.md)
