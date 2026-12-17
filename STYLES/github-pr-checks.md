[← Library / Katalog](README.md#editors) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=github-pr-checks&theme=vscode-neon-tokyo#playground)

# GitHub PR Merge & CI Checks

`github-pr-checks` · Editors · indie rock, upbeat pop, dev reels, storytelling

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![PR Checks at 02.80 s](../docs/previews/github-pr-checks-verse.jpg)](../docs/previews/github-pr-checks-verse.jpg) | [![PR Checks at 07.10 s](../docs/previews/github-pr-checks.jpg)](../docs/previews/github-pr-checks.jpg) | [![PR Checks at 12.55 s](../docs/previews/github-pr-checks-outro.jpg)](../docs/previews/github-pr-checks-outro.jpg) |

## English

Pull Request merge card tracking 4 live CI status checks, active lyric PR title, typing implementation snippet, and merge readiness badge.

**Editing tip** — Use a sequence of promises and finish with a short resolution for the merge.

## Bahasa Indonesia

Empat pemeriksaan berjalan di kartu pull request GitHub. Statusnya berubah hingga tombol penggabungan kode siap digunakan.

**Saran penyuntingan** — Coba rangkaian janji dan tutup dengan satu keputusan pendek saat proses merge.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo github-pr-checks theme=vscode-neon-tokyo preview` |
| Codex | `$lytune-studio demo github-pr-checks theme=vscode-neon-tokyo preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vscode-neon-tokyo` | `#38bdf8` · `#f472b6` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out github-pr-checks.mp4 --variant github-pr-checks --theme vscode-neon-tokyo --fx none --width 720 --height 1280 --renderer chromium
```

[← Node Graph](blender-node-graph.md) · [All styles / Semua style](README.md) · [Online Judge →](leetcode-judge-pass.md)
