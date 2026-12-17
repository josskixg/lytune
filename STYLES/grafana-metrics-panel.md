[← Library / Katalog](README.md#data) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=grafana-metrics-panel&theme=vscode-ayu-mirage#playground)

# Grafana Telemetry Dashboard

`grafana-metrics-panel` · Data · synthwave, dev memes, indie pop, deep house, upbeat

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Metrics at 02.80 s](../docs/previews/grafana-metrics-panel-verse.jpg)](../docs/previews/grafana-metrics-panel-verse.jpg) | [![Metrics at 07.10 s](../docs/previews/grafana-metrics-panel.jpg)](../docs/previews/grafana-metrics-panel.jpg) | [![Metrics at 12.55 s](../docs/previews/grafana-metrics-panel-outro.jpg)](../docs/previews/grafana-metrics-panel-outro.jpg) |

## English

Dark observability dashboard with live latency/BPM stat cards, beat-reactive time-series area graph, and PromQL lyric annotations.

**Editing tip** — Choose a passage with a gradual crescendo so the area chart has a readable contour.

## Bahasa Indonesia

Musik dipantau lewat panel bergaya Grafana. Kartu angka, grafik berwarna, dan kueri PromQL berbagi tempat dengan lirik.

**Saran penyuntingan** — Pilih bagian dengan volume yang naik perlahan agar bentuk grafik mudah dibaca.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo grafana-metrics-panel theme=vscode-ayu-mirage preview` |
| Codex | `$lytune-studio demo grafana-metrics-panel theme=vscode-ayu-mirage preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vscode-ayu-mirage` | `#ffcc66` · `#73d0ff` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out grafana-metrics-panel.mp4 --variant grafana-metrics-panel --theme vscode-ayu-mirage --fx none --width 720 --height 1280 --renderer chromium
```

[← Packet Trace](wireshark-packet-trace.md) · [All styles / Semua style](README.md) · [Compose Stack →](docker-compose-stack.md)
