[← Library / Katalog](README.md#lyrics) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=kinetic-crash-zoom&theme=cyberpunk-glitch#playground)

# Beat-Sync Strobe Crash-Zoom

`kinetic-crash-zoom` · Lyrics · phonk, trap, EDM, rock chorus, hype

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Crash Zoom at 02.80 s](../docs/previews/kinetic-crash-zoom-verse.jpg)](../docs/previews/kinetic-crash-zoom-verse.jpg) | [![Crash Zoom at 07.10 s](../docs/previews/kinetic-crash-zoom.jpg)](../docs/previews/kinetic-crash-zoom.jpg) | [![Crash Zoom at 12.55 s](../docs/previews/kinetic-crash-zoom-outro.jpg)](../docs/previews/kinetic-crash-zoom-outro.jpg) |

## English

High-impact chorus frame with rhythmic focal-length zoom punches, RAW 60FPS corner crop marks, and slammed bold lyric typography.

**Editing tip** — Save this effect for the first downbeat of a chorus. Keep the main word near the center.

## Bahasa Indonesia

Saat ketukan masuk, kamera mendadak mendekati lirik tebal lalu menjauh lagi. Tanda batas gambar di sudut memberi kesan rekaman mentah.

**Saran penyuntingan** — Pakai saat ketukan pertama reff dan jaga kata utama tetap dekat pusat layar.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo kinetic-crash-zoom theme=cyberpunk-glitch preview` |
| Codex | `$lytune-studio demo kinetic-crash-zoom theme=cyberpunk-glitch preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `cyberpunk-glitch` | `#00f5d4` · `#ff2a85` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out kinetic-crash-zoom.mp4 --variant kinetic-crash-zoom --theme cyberpunk-glitch --fx none --width 720 --height 1280 --renderer chromium
```

[← Handycam](handycam-rec-viewfinder.md) · [All styles / Semua style](README.md) · [Paused Film →](cinema-pause-overlay.md)
