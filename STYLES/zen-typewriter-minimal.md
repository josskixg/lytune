[← Library / Katalog](README.md#lyrics) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=zen-typewriter-minimal&theme=editorial-film#playground)

# Swiss Minimalist Kinetic Code

`zen-typewriter-minimal` · Lyrics · acoustic, ambient, ballad, study vibes, indie

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Zen Type at 02.80 s](../docs/previews/zen-typewriter-minimal-verse.jpg)](../docs/previews/zen-typewriter-minimal-verse.jpg) | [![Zen Type at 07.10 s](../docs/previews/zen-typewriter-minimal.jpg)](../docs/previews/zen-typewriter-minimal.jpg) | [![Zen Type at 12.55 s](../docs/previews/zen-typewriter-minimal-outro.jpg)](../docs/previews/zen-typewriter-minimal-outro.jpg) |

## English

Generous-whitespace editorial Swiss layout with thin timestamp header, centered word-highlighted lyric, hairline progress, and quiet code line.

**Editing tip** — Let a single line linger after the vocal ends to make use of the empty space.

## Bahasa Indonesia

Ruang kosong yang luas dan garis tipis mengarahkan mata ke kata yang sedang diketik. Kode hadir dalam ukuran kecil agar lirik tetap menonjol.

**Saran penyuntingan** — Biarkan satu baris bertahan sesaat setelah vokal selesai agar ruang kosong terasa berarti.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo zen-typewriter-minimal theme=editorial-film preview` |
| Codex | `$lytune-studio demo zen-typewriter-minimal theme=editorial-film preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `editorial-film` | `#e0a96d` · `#c87d55` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out zen-typewriter-minimal.mp4 --variant zen-typewriter-minimal --theme editorial-film --fx none --width 720 --height 1280 --renderer chromium
```

[← EXIF Frame](polaroid-exif-frame.md) · [All styles / Semua style](README.md) · [Letterbox →](cinema-letterbox-sub.md)
