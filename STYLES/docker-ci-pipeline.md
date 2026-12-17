[← Library / Katalog](README.md#data) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=docker-ci-pipeline&theme=vscode-neon-tokyo#playground)

# CI/CD Build Pipeline

`docker-ci-pipeline` · Data · electronic, synth pop, upbeat, dev reels, hip-hop

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Build Pipeline at 02.80 s](../docs/previews/docker-ci-pipeline-verse.jpg)](../docs/previews/docker-ci-pipeline-verse.jpg) | [![Build Pipeline at 07.10 s](../docs/previews/docker-ci-pipeline.jpg)](../docs/previews/docker-ci-pipeline.jpg) | [![Build Pipeline at 12.55 s](../docs/previews/docker-ci-pipeline-outro.jpg)](../docs/previews/docker-ci-pipeline-outro.jpg) |

## English

GitHub Actions / Docker multi-stage build runner with 4-step live pipeline stepper, streaming timestamped build logs, and progress telemetry.

**Editing tip** — Try four short phrases with a clear final beat for the build stages.

## Bahasa Indonesia

Lagu melewati empat tahap seperti proses pengujian dan rilis aplikasi. Penanda tahap berpindah seiring munculnya catatan proses baru.

**Saran penyuntingan** — Coba empat frasa pendek dengan ketukan akhir yang tegas untuk tahapan build.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo docker-ci-pipeline theme=vscode-neon-tokyo preview` |
| Codex | `$lytune-studio demo docker-ci-pipeline theme=vscode-neon-tokyo preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vscode-neon-tokyo` | `#38bdf8` · `#f472b6` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out docker-ci-pipeline.mp4 --variant docker-ci-pipeline --theme vscode-neon-tokyo --fx none --width 720 --height 1280 --renderer chromium
```

[← API Inspector](api-postman-response.md) · [All styles / Semua style](README.md) · [SQL Results →](sql-database-query.md)
