[← Library / Katalog](README.md#lyrics) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=handycam-rec-viewfinder&theme=amber-crt-vintage#playground)

# 90s Camcorder REC Zoom Frame

`handycam-rec-viewfinder` · Lyrics · lo-fi, city pop, nostalgia, vaporwave, indie rock

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Handycam at 02.80 s](../docs/previews/handycam-rec-viewfinder-verse.jpg)](../docs/previews/handycam-rec-viewfinder-verse.jpg) | [![Handycam at 07.10 s](../docs/previews/handycam-rec-viewfinder.jpg)](../docs/previews/handycam-rec-viewfinder.jpg) | [![Handycam at 12.55 s](../docs/previews/handycam-rec-viewfinder-outro.jpg)](../docs/previews/handycam-rec-viewfinder-outro.jpg) |

## English

Retro optical viewfinder with corner focus brackets, blinking red REC dot, battery HUD, dynamic 1.0x-2.4x zoom slider, and lyric subtitle.

**Editing tip** — Let the built-in viewfinder frame a quiet memory. Avoid adding a second REC overlay.

## Bahasa Indonesia

Bingkai kamera video membatasi sudut gambar. Indikator REC, penghitung waktu, dan skala pembesaran bergerak selama pengambilan gambar.

**Saran penyuntingan** — Biarkan bingkai kamera bawaan mengapit lirik kenangan. Hindari menambah lapisan REC kedua.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo handycam-rec-viewfinder theme=amber-crt-vintage preview` |
| Codex | `$lytune-studio demo handycam-rec-viewfinder theme=amber-crt-vintage preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `amber-crt-vintage` | `#ffb000` · `#f97316` | `none` | `rec-viewfinder` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out handycam-rec-viewfinder.mp4 --variant handycam-rec-viewfinder --theme amber-crt-vintage --fx none --width 720 --height 1280 --renderer chromium
```

[← Tilt & Bounce](capcut-3d-tilt-bounce.md) · [All styles / Semua style](README.md) · [Crash Zoom →](kinetic-crash-zoom.md)
