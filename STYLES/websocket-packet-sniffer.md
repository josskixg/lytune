[← Library / Katalog](README.md#data) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=websocket-packet-sniffer&theme=vscode-neon-tokyo#playground)

# WebSocket Frame Sniffer

`websocket-packet-sniffer` · Data · synth pop, electronic, hyperpop, tech reels

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![WebSocket at 02.80 s](../docs/previews/websocket-packet-sniffer-verse.jpg)](../docs/previews/websocket-packet-sniffer-verse.jpg) | [![WebSocket at 07.10 s](../docs/previews/websocket-packet-sniffer.jpg)](../docs/previews/websocket-packet-sniffer.jpg) | [![WebSocket at 12.55 s](../docs/previews/websocket-packet-sniffer-outro.jpg)](../docs/previews/websocket-packet-sniffer-outro.jpg) |

## English

Real-time bidirectional socket inspector alternating outgoing/incoming lyric frames with expanded payload telemetry and live typing code.

**Editing tip** — Pair a call and a response to match the two directions of traffic.

## Bahasa Indonesia

Setiap pesan WebSocket ditandai panah masuk atau keluar. Isi pesan ikut berubah saat lirik beralih ke baris berikutnya.

**Saran penyuntingan** — Pasangkan seruan dengan jawaban untuk mengikuti dua arah lalu lintas data.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo websocket-packet-sniffer theme=vscode-neon-tokyo preview` |
| Codex | `$lytune-studio demo websocket-packet-sniffer theme=vscode-neon-tokyo preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vscode-neon-tokyo` | `#38bdf8` · `#f472b6` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out websocket-packet-sniffer.mp4 --variant websocket-packet-sniffer --theme vscode-neon-tokyo --fx none --width 720 --height 1280 --renderer chromium
```

[← Pod Monitor](kubernetes-pod-monitor.md) · [All styles / Semua style](README.md) · [OpenAPI →](swagger-openapi-spec.md)
