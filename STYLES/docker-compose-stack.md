[← Library / Katalog](README.md#data) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=docker-compose-stack&theme=vscode-kanagawa-wave#playground)

# Docker Compose Stack

`docker-compose-stack` · Data · tech reels, electronic, hip-hop, focus beats

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Compose Stack at 02.80 s](../docs/previews/docker-compose-stack-verse.jpg)](../docs/previews/docker-compose-stack-verse.jpg) | [![Compose Stack at 07.10 s](../docs/previews/docker-compose-stack.jpg)](../docs/previews/docker-compose-stack.jpg) | [![Compose Stack at 12.55 s](../docs/previews/docker-compose-stack-outro.jpg)](../docs/previews/docker-compose-stack-outro.jpg) |

## English

Multi-container orchestration feed streaming healthy service containers, live stdout lyric logs, and compose YAML snippets.

**Editing tip** — Try short lines over an insistent rhythm so the container logs feel connected.

## Bahasa Indonesia

Daftar layanan Docker Compose menunjukkan kontainer yang sedang berjalan. Pesan dari tiap layanan bergulir di dekat cuplikan konfigurasi YAML.

**Saran penyuntingan** — Coba baris pendek dengan irama tegas agar log antarkontainer terasa menyambung.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo docker-compose-stack theme=vscode-kanagawa-wave preview` |
| Codex | `$lytune-studio demo docker-compose-stack theme=vscode-kanagawa-wave preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vscode-kanagawa-wave` | `#7e9cd8` · `#ffa066` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out docker-compose-stack.mp4 --variant docker-compose-stack --theme vscode-kanagawa-wave --fx none --width 720 --height 1280 --renderer chromium
```

[← Metrics](grafana-metrics-panel.md) · [All styles / Semua style](README.md) · [API Inspector →](api-postman-response.md)
