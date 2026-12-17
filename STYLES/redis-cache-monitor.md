[← Library / Katalog](README.md#data) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=redis-cache-monitor&theme=vscode-dracula#playground)

# Redis CLI & Cache Monitor

`redis-cache-monitor` · Data · indie pop, synth pop, dev memes, lo-fi coding, electronic

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Redis Cache at 02.80 s](../docs/previews/redis-cache-monitor-verse.jpg)](../docs/previews/redis-cache-monitor-verse.jpg) | [![Redis Cache at 07.10 s](../docs/previews/redis-cache-monitor.jpg)](../docs/previews/redis-cache-monitor.jpg) | [![Redis Cache at 12.55 s](../docs/previews/redis-cache-monitor-outro.jpg)](../docs/previews/redis-cache-monitor-outro.jpg) |

## English

In-memory Redis server monitor displaying hit-rate telemetry, active key/TTL inspection, and streaming MONITOR lyric commands.

**Editing tip** — Use a repeated line as a recurring key, then change the last word on the next pass.

## Bahasa Indonesia

Tampilan Redis memperlihatkan kunci yang sedang dibaca, sisa masa berlakunya, dan persentase data yang ditemukan. Perintah baru terus muncul di bagian MONITOR.

**Saran penyuntingan** — Pakai baris berulang sebagai kunci lalu ganti kata terakhir pada pengulangan berikutnya.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo redis-cache-monitor theme=vscode-dracula preview` |
| Codex | `$lytune-studio demo redis-cache-monitor theme=vscode-dracula preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vscode-dracula` | `#ff79c6` · `#8be9fd` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out redis-cache-monitor.mp4 --variant redis-cache-monitor --theme vscode-dracula --fx none --width 720 --height 1280 --renderer chromium
```

[← OpenAPI](swagger-openapi-spec.md) · [All styles / Semua style](README.md) · [Terraform Plan →](terraform-plan-diff.md)
