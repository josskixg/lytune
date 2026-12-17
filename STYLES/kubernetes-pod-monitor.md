[← Library / Katalog](README.md#data) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=kubernetes-pod-monitor&theme=code-terminal#playground)

# Kubernetes k9s Monitor

`kubernetes-pod-monitor` · Data · hip-hop, techno, cyberpunk, coding beats, trap

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Pod Monitor at 02.80 s](../docs/previews/kubernetes-pod-monitor-verse.jpg)](../docs/previews/kubernetes-pod-monitor-verse.jpg) | [![Pod Monitor at 07.10 s](../docs/previews/kubernetes-pod-monitor.jpg)](../docs/previews/kubernetes-pod-monitor.jpg) | [![Pod Monitor at 12.55 s](../docs/previews/kubernetes-pod-monitor-outro.jpg)](../docs/previews/kubernetes-pod-monitor-outro.jpg) |

## English

k9s cluster dashboard tracking live pod health, CPU/MEM beat pulses, and streaming kubectl logs paired with syntax-highlighted lyric code.

**Editing tip** — Keep the camera steady so the status table and the log remain legible at once.

## Bahasa Indonesia

Tabel Kubernetes menampilkan kondisi tiap pod. Di bawahnya, keluaran perintah kubectl terus bergulir seiring pergantian lirik.

**Saran penyuntingan** — Gunakan kamera stabil agar tabel status dan log bisa dibaca bersamaan.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo kubernetes-pod-monitor theme=code-terminal preview` |
| Codex | `$lytune-studio demo kubernetes-pod-monitor theme=code-terminal preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `code-terminal` | `#38bdf8` · `#f472b6` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out kubernetes-pod-monitor.mp4 --variant kubernetes-pod-monitor --theme code-terminal --fx none --width 720 --height 1280 --renderer chromium
```

[← Network Log](chrome-devtools-network.md) · [All styles / Semua style](README.md) · [WebSocket →](websocket-packet-sniffer.md)
