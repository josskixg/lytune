[← Library / Katalog](README.md#lyrics) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=cinema-letterbox-sub&theme=vscode-vesper-amber#playground)

# Anamorphic Cinema Subtitle

`cinema-letterbox-sub` · Lyrics · ballad, editorial, indie folk, acoustic, film score

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Letterbox at 02.80 s](../docs/previews/cinema-letterbox-sub-verse.jpg)](../docs/previews/cinema-letterbox-sub-verse.jpg) | [![Letterbox at 07.10 s](../docs/previews/cinema-letterbox-sub.jpg)](../docs/previews/cinema-letterbox-sub.jpg) | [![Letterbox at 12.55 s](../docs/previews/cinema-letterbox-sub-outro.jpg)](../docs/previews/cinema-letterbox-sub-outro.jpg) |

## English

2.39:1 matte letterbox film stage with subtle vignette grain, serif widescreen subtitles, camera timecode, and minimalist bottom code bar.

**Editing tip** — Keep each subtitle to one breath and check it against the lower black bar.

## Bahasa Indonesia

Bidang gambar lebar 2,39 banding 1 diapit dua bilah hitam. Lirik muncul sebagai takarir berhuruf serif, dengan kode di bagian bawah.

**Saran penyuntingan** — Batasi tiap takarir sepanjang satu tarikan napas dan cek posisinya terhadap bilah hitam bawah.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo cinema-letterbox-sub theme=vscode-vesper-amber preview` |
| Codex | `$lytune-studio demo cinema-letterbox-sub theme=vscode-vesper-amber preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vscode-vesper-amber` | `#ffc799` · `#99ffe4` | `none` | `cinema-239` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out cinema-letterbox-sub.mp4 --variant cinema-letterbox-sub --theme vscode-vesper-amber --fx none --width 720 --height 1280 --renderer chromium
```

[← Zen Type](zen-typewriter-minimal.md) · [All styles / Semua style](README.md) · [Notion →](notion-minimal-doc.md)
