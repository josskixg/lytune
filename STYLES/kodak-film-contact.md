[← Library / Katalog](README.md#photography) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=kodak-film-contact&theme=kodak-portra-warm#playground)

# 35mm Kodak Film Strip Roll

`kodak-film-contact` · Photography · film, indie folk, acoustic, nostalgia, ballad

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Film Strip at 02.80 s](../docs/previews/kodak-film-contact-verse.jpg)](../docs/previews/kodak-film-contact-verse.jpg) | [![Film Strip at 07.10 s](../docs/previews/kodak-film-contact.jpg)](../docs/previews/kodak-film-contact.jpg) | [![Film Strip at 12.55 s](../docs/previews/kodak-film-contact-outro.jpg)](../docs/previews/kodak-film-contact-outro.jpg) |

## English

Perforated analog film strip roll featuring dual photo exposures with frame numbers, light-leak glow, and warm cinema subtitle lyrics.

**Editing tip** — Use a wider scene that can survive two different crops of the same photograph.

## Bahasa Indonesia

Dua cetakan foto tersusun dalam pita film berlubang di kedua sisi. Nomor bingkai dan semburat cahaya hangat menemani lirik seperti takarir film.

**Saran penyuntingan** — Pilih adegan luas yang tetap menarik saat foto yang sama dipotong menjadi dua bingkai.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo kodak-film-contact theme=kodak-portra-warm preview` |
| Codex | `$lytune-studio demo kodak-film-contact theme=kodak-portra-warm preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri. Tambahkan `photo="foto.jpg"` untuk sampul sendiri. / Add `photo="cover.jpg"` for a custom cover.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `kodak-portra-warm` | `#f59e0b` · `#fb923c` | `none` | `cinema-239` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3) · [Cover / Sampul](../docs/media/night-train.png)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out kodak-film-contact.mp4 --variant kodak-film-contact --theme kodak-portra-warm --fx none --width 720 --height 1280 --renderer chromium --photo docs/media/night-train.png
```

[← Digicam](y2k-cyber-digicam.md) · [All styles / Semua style](README.md) · [Scrapbook →](scrapbook-ransom-collage.md)
