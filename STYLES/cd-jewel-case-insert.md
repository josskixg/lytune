[← Library / Katalog](README.md#photography) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=cd-jewel-case-insert&theme=y2k-chrome-silver#playground)

# Y2K Clear CD Jewel Case Booklet

`cd-jewel-case-insert` · Photography · Y2K, alt rock, pop punk, R&B, 2000s

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![CD Booklet at 02.80 s](../docs/previews/cd-jewel-case-insert-verse.jpg)](../docs/previews/cd-jewel-case-insert-verse.jpg) | [![CD Booklet at 07.10 s](../docs/previews/cd-jewel-case-insert.jpg)](../docs/previews/cd-jewel-case-insert.jpg) | [![CD Booklet at 12.55 s](../docs/previews/cd-jewel-case-insert-outro.jpg)](../docs/previews/cd-jewel-case-insert-outro.jpg) |

## English

Transparent polycarbonate CD jewel case with ridged left spine hinge framing cover photo, spinning mini disc badge, and liner-note lyrics.

**Editing tip** — Keep lettering and faces away from the left edge, where the case hinge sits.

## Bahasa Indonesia

Foto mengisi buklet di balik kotak CD bening. Engsel bergerigi dan punggung kotak tetap terlihat di sisi sampul.

**Saran penyuntingan** — Jauhkan tulisan dan wajah dari tepi kiri tempat engsel kotak CD.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo cd-jewel-case-insert theme=y2k-chrome-silver preview` |
| Codex | `$lytune-studio demo cd-jewel-case-insert theme=y2k-chrome-silver preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri. Tambahkan `photo="foto.jpg"` untuk sampul sendiri. / Add `photo="cover.jpg"` for a custom cover.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `y2k-chrome-silver` | `#60a5fa` · `#e2e8f0` | `none` | `gimbal-3d` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3) · [Cover / Sampul](../docs/media/night-train.png)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out cd-jewel-case-insert.mp4 --variant cd-jewel-case-insert --theme y2k-chrome-silver --fx none --width 720 --height 1280 --renderer chromium --photo docs/media/night-train.png
```

[← VHS Memory](vhs-camcorder-memory.md) · [All styles / Semua style](README.md) · [Moodboard →](pinterest-moodboard-grid.md)
