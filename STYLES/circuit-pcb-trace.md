[← Library / Katalog](README.md#retro) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=circuit-pcb-trace&theme=vscode-nord-frost#playground)

# PCB Circuit Board Trace

`circuit-pcb-trace` · Retro · electronic, synthwave, techno, ambient, minimal

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![PCB Trace at 02.80 s](../docs/previews/circuit-pcb-trace-verse.jpg)](../docs/previews/circuit-pcb-trace-verse.jpg) | [![PCB Trace at 07.10 s](../docs/previews/circuit-pcb-trace.jpg)](../docs/previews/circuit-pcb-trace.jpg) | [![PCB Trace at 12.55 s](../docs/previews/circuit-pcb-trace-outro.jpg)](../docs/previews/circuit-pcb-trace-outro.jpg) |

## English

Deterministic 45-degree copper trace and via network animated with beat signal pulses around a central microchip displaying lyrics and embedded code.

**Editing tip** — Place a short hook in the center and let the moving signal lead the eye inward.

## Bahasa Indonesia

Pulsa cahaya menyusuri jalur tembaga di papan sirkuit. Semua jalur mengarah ke cip di tengah yang memuat lirik.

**Saran penyuntingan** — Gunakan penggalan reff pendek di tengah agar gerak sinyal mengarahkan pandangan ke sana.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo circuit-pcb-trace theme=vscode-nord-frost preview` |
| Codex | `$lytune-studio demo circuit-pcb-trace theme=vscode-nord-frost preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vscode-nord-frost` | `#88c0d0` · `#81a1c1` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out circuit-pcb-trace.mp4 --variant circuit-pcb-trace --theme vscode-nord-frost --fx none --width 720 --height 1280 --renderer chromium
```

[← Hex Dump](hex-memory-dumper.md) · [All styles / Semua style](README.md) · [Package Install →](npm-package-installer.md)
