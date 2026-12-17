[← Library / Katalog](README.md#data) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=swagger-openapi-spec&theme=vscode-catppuccin#playground)

# GraphQL / OpenAPI Playground

`swagger-openapi-spec` · Data · indie pop, modern pop, R&B, lo-fi

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![OpenAPI at 02.80 s](../docs/previews/swagger-openapi-spec-verse.jpg)](../docs/previews/swagger-openapi-spec-verse.jpg) | [![OpenAPI at 07.10 s](../docs/previews/swagger-openapi-spec.jpg)](../docs/previews/swagger-openapi-spec.jpg) | [![OpenAPI at 12.55 s](../docs/previews/swagger-openapi-spec-outro.jpg)](../docs/previews/swagger-openapi-spec-outro.jpg) |

## English

Interactive GraphQL query editor typing structured lyric queries on top while streaming glowing JSON + display lyric responses below.

**Editing tip** — Keep the query compact so viewers can read the response in the same beat.

## Bahasa Indonesia

Kode permintaan API muncul di panel editor. Lirik ditampilkan dalam kartu respons dengan status 200 OK.

**Saran penyuntingan** — Ringkas kueri agar penonton sempat membaca respons dalam ketukan yang sama.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo swagger-openapi-spec theme=vscode-catppuccin preview` |
| Codex | `$lytune-studio demo swagger-openapi-spec theme=vscode-catppuccin preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vscode-catppuccin` | `#cba6f7` · `#f5c2e7` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out swagger-openapi-spec.mp4 --variant swagger-openapi-spec --theme vscode-catppuccin --fx none --width 720 --height 1280 --renderer chromium
```

[← WebSocket](websocket-packet-sniffer.md) · [All styles / Semua style](README.md) · [Redis Cache →](redis-cache-monitor.md)
