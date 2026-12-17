[← Library / Katalog](README.md#retro) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=hex-memory-dumper&theme=cyberpunk-glitch#playground)

# Hex Editor / Disassembler

`hex-memory-dumper` · Retro · phonk, EDM, cyberpunk, industrial, hyperpop

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Hex Dump at 02.80 s](../docs/previews/hex-memory-dumper-verse.jpg)](../docs/previews/hex-memory-dumper-verse.jpg) | [![Hex Dump at 07.10 s](../docs/previews/hex-memory-dumper.jpg)](../docs/previews/hex-memory-dumper.jpg) | [![Hex Dump at 12.55 s](../docs/previews/hex-memory-dumper-outro.jpg)](../docs/previews/hex-memory-dumper-outro.jpg) |

## English

Low-level memory inspector decoding active lyric characters into live hex offsets, byte pairs, ASCII columns, and assembly/code instructions.

**Editing tip** — Try a short ASCII refrain so readers can connect the bytes to the letters.

## Bahasa Indonesia

Teks lagu ditampilkan seperti isi memori komputer. Deretan angka heksadesimal bisa dibandingkan langsung dengan karakter di kolom ASCII.

**Saran penyuntingan** — Pakai refrein singkat berhuruf Latin sederhana agar pembaca bisa mencocokkan byte dan huruf.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo hex-memory-dumper theme=cyberpunk-glitch preview` |
| Codex | `$lytune-studio demo hex-memory-dumper theme=cyberpunk-glitch preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `cyberpunk-glitch` | `#00f5d4` · `#ff2a85` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out hex-memory-dumper.mp4 --variant hex-memory-dumper --theme cyberpunk-glitch --fx none --width 720 --height 1280 --renderer chromium
```

[← Process Monitor](htop-system-monitor.md) · [All styles / Semua style](README.md) · [PCB Trace →](circuit-pcb-trace.md)
