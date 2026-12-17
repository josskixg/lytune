[← Library / Katalog](README.md#editors) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=git-diff-story&theme=vscode-dracula#playground)

# Git Diff / PR Story

`git-diff-story` · Editors · breakup, move-on, reflective, ballad, alt rock

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Git Diff at 02.80 s](../docs/previews/git-diff-story-verse.jpg)](../docs/previews/git-diff-story-verse.jpg) | [![Git Diff at 07.10 s](../docs/previews/git-diff-story.jpg)](../docs/previews/git-diff-story.jpg) | [![Git Diff at 12.55 s](../docs/previews/git-diff-story-outro.jpg)](../docs/previews/git-diff-story-outro.jpg) |

## English

Code-review diff view contrasting previous emotions (- red removed lines) against new realizations (+ green added lines), complete with commit hash header, diff counters, and 3D macro camera glide.

**Editing tip** — Put the old thought in diff_old and the answer in code_line. The red and green rows then tell a two-part story.

## Bahasa Indonesia

Kamera menyusuri perubahan lirik seperti saat meninjau kode. Baris lama dicoret merah, lalu baris penggantinya muncul dalam warna hijau.

**Saran penyuntingan** — Isi diff_old dengan pikiran lama dan code_line dengan jawabannya. Baris merah dan hijau akan membentuk cerita dua babak.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo git-diff-story theme=vscode-dracula preview` |
| Codex | `$lytune-studio demo git-diff-story theme=vscode-dracula preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vscode-dracula` | `#ff79c6` · `#8be9fd` | `none` | `keystroke-shake` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out git-diff-story.mp4 --variant git-diff-story --theme vscode-dracula --fx none --width 720 --height 1280 --renderer chromium
```

[← VS Code Cinema](vscode-cinema.md) · [All styles / Semua style](README.md) · [Commit Graph →](git-blame-timeline.md)
