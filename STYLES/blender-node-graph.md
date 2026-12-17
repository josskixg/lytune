[← Library / Katalog](README.md#editors) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=blender-node-graph&theme=cyberpunk-glitch#playground)

# Shader / Blueprint Node Graph

`blender-node-graph` · Editors · EDM, cyberpunk, hyperpop, synthwave, electronic

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Node Graph at 02.80 s](../docs/previews/blender-node-graph-verse.jpg)](../docs/previews/blender-node-graph-verse.jpg) | [![Node Graph at 07.10 s](../docs/previews/blender-node-graph.jpg)](../docs/previews/blender-node-graph.jpg) | [![Node Graph at 12.55 s](../docs/previews/blender-node-graph-outro.jpg)](../docs/previews/blender-node-graph-outro.jpg) |

## English

Visual shader node network with glowing cubic Bezier wires and beat signal pulses connecting Audio Input, Lyric Shader, and Code Output nodes.

**Editing tip** — Let the cables carry motion during a short instrumental fill between lyrics.

## Bahasa Indonesia

Kotak-kotak pengolah warna tersambung lewat kabel melengkung seperti di Blender. Cahaya merambat di sepanjang kabel saat ketukan masuk.

**Saran penyuntingan** — Manfaatkan gerak kabel saat ada isian instrumental di antara lirik.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo blender-node-graph theme=cyberpunk-glitch preview` |
| Codex | `$lytune-studio demo blender-node-graph theme=cyberpunk-glitch preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `cyberpunk-glitch` | `#00f5d4` · `#ff2a85` | `none` | `gimbal-3d` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out blender-node-graph.mp4 --variant blender-node-graph --theme cyberpunk-glitch --fx none --width 720 --height 1280 --renderer chromium
```

[← Contribution Map](github-contrib-heatmap.md) · [All styles / Semua style](README.md) · [PR Checks →](github-pr-checks.md)
