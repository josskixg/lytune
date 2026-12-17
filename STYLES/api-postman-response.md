[← Library / Katalog](README.md#data) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=api-postman-response&theme=vscode-catppuccin#playground)

# API JSON Inspector

`api-postman-response` · Data · backend dev memes, indie pop, synth pop, upbeat

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![API Inspector at 02.80 s](../docs/previews/api-postman-response-verse.jpg)](../docs/previews/api-postman-response-verse.jpg) | [![API Inspector at 07.10 s](../docs/previews/api-postman-response.jpg)](../docs/previews/api-postman-response.jpg) | [![API Inspector at 12.55 s](../docs/previews/api-postman-response-outro.jpg)](../docs/previews/api-postman-response-outro.jpg) |

## English

REST API client UI (POST /api/v1/feelings -> 200 OK) streaming live syntax-highlighted JSON lyric payloads, HTTP status badges, and beat-reactive latency telemetry.

**Editing tip** — Use a short song title. Its slug shares the endpoint bar with the response status.

## Bahasa Indonesia

Satu baris lirik dikirim seperti permintaan POST ke server. Setelah status 200 OK muncul, isi respons JSON terisi sedikit demi sedikit.

**Saran penyuntingan** — Gunakan judul pendek agar alamat permintaan dan status respons tetap muat di bagian atas.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo api-postman-response theme=vscode-catppuccin preview` |
| Codex | `$lytune-studio demo api-postman-response theme=vscode-catppuccin preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vscode-catppuccin` | `#cba6f7` · `#f5c2e7` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out api-postman-response.mp4 --variant api-postman-response --theme vscode-catppuccin --fx none --width 720 --height 1280 --renderer chromium
```

[← Compose Stack](docker-compose-stack.md) · [All styles / Semua style](README.md) · [Build Pipeline →](docker-ci-pipeline.md)
