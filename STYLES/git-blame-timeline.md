[← Library / Katalog](README.md#editors) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=git-blame-timeline&theme=lofi-cassette#playground)

# Git Commit Graph Timeline

`git-blame-timeline` · Editors · storytelling, nostalgia, indie rock, reflective

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Commit Graph at 02.80 s](../docs/previews/git-blame-timeline-verse.jpg)](../docs/previews/git-blame-timeline-verse.jpg) | [![Commit Graph at 07.10 s](../docs/previews/git-blame-timeline.jpg)](../docs/previews/git-blame-timeline.jpg) | [![Commit Graph at 12.55 s](../docs/previews/git-blame-timeline-outro.jpg)](../docs/previews/git-blame-timeline-outro.jpg) |

## English

Vertical glowing Git branch graph (HEAD -> main) where each lyric lands as a timestamped commit node with short SHA hash, conventional tag, and smooth vertical scroll.

**Editing tip** — Order the lines chronologically so each commit marks a new event.

## Bahasa Indonesia

Riwayat Git menjadi garis waktu lagu. Setiap titik mewakili satu perubahan, dan titik yang menyala menandai lirik yang sedang dinyanyikan.

**Saran penyuntingan** — Susun baris lirik sesuai urutan waktu agar tiap commit menandai kejadian baru.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo git-blame-timeline theme=lofi-cassette preview` |
| Codex | `$lytune-studio demo git-blame-timeline theme=lofi-cassette preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `lofi-cassette` | `#f59e0b` · `#fb923c` | `none` | `gimbal-3d` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out git-blame-timeline.mp4 --variant git-blame-timeline --theme lofi-cassette --fx none --width 720 --height 1280 --renderer chromium
```

[← Git Diff](git-diff-story.md) · [All styles / Semua style](README.md) · [Agent Stream →](ai-chat-prompt.md)
