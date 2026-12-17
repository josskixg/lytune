[← Library / Katalog](README.md#data) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=wireshark-packet-trace&theme=vscode-solarized-osaka#playground)

# Wireshark Packet Inspector

`wireshark-packet-trace` · Data · electronic, cyberpunk, tech reels, techno, synth pop

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Packet Trace at 02.80 s](../docs/previews/wireshark-packet-trace-verse.jpg)](../docs/previews/wireshark-packet-trace-verse.jpg) | [![Packet Trace at 07.10 s](../docs/previews/wireshark-packet-trace.jpg)](../docs/previews/wireshark-packet-trace.jpg) | [![Packet Trace at 12.55 s](../docs/previews/wireshark-packet-trace-outro.jpg)](../docs/previews/wireshark-packet-trace-outro.jpg) |

## English

Live network protocol dissector table with color-coded frame rows, hex/ASCII payload pane, and streaming lyric TCP segments.

**Editing tip** — Use short fragments so each packet fits next to the payload inspector.

## Bahasa Indonesia

Tabel bergaya Wireshark mencatat paket yang lewat. Panel di bawahnya mengurai lirik menjadi angka heksadesimal dan karakter ASCII.

**Saran penyuntingan** — Gunakan penggalan pendek agar tiap paket muat di samping pemeriksa isi data.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo wireshark-packet-trace theme=vscode-solarized-osaka preview` |
| Codex | `$lytune-studio demo wireshark-packet-trace theme=vscode-solarized-osaka preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vscode-solarized-osaka` | `#2aa198` · `#b58900` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out wireshark-packet-trace.mp4 --variant wireshark-packet-trace --theme vscode-solarized-osaka --fx none --width 720 --height 1280 --renderer chromium
```

[← Stock Ticker](stock-ticker-bloomberg.md) · [All styles / Semua style](README.md) · [Metrics →](grafana-metrics-panel.md)
