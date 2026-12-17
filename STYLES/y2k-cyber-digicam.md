[← Library / Katalog](README.md#photography) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=y2k-cyber-digicam&theme=y2k-chrome-silver#playground)

# Y2K CyberShot Digicam LCD

`y2k-cyber-digicam` · Photography · Y2K, nostalgia, city pop, indie, memories

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Digicam at 02.80 s](../docs/previews/y2k-cyber-digicam-verse.jpg)](../docs/previews/y2k-cyber-digicam-verse.jpg) | [![Digicam at 07.10 s](../docs/previews/y2k-cyber-digicam.jpg)](../docs/previews/y2k-cyber-digicam.jpg) | [![Digicam at 12.55 s](../docs/previews/y2k-cyber-digicam-outro.jpg)](../docs/previews/y2k-cyber-digicam-outro.jpg) |

## English

Nostalgic 2000s digital camera LCD viewfinder with green AF focus brackets, FINE 5.0MP readout, orange date stamp over photo, and subtitle lyrics.

**Editing tip** — Keep the focal point inside the autofocus brackets and the date corner clear.

## Bahasa Indonesia

Foto terlihat melalui layar kamera digital era 2000-an. Kotak fokus hijau, informasi resolusi, dan cap tanggal mengelilingi gambar.

**Saran penyuntingan** — Tempatkan subjek di dalam penanda fokus dan kosongkan sudut untuk tanggal.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo y2k-cyber-digicam theme=y2k-chrome-silver preview` |
| Codex | `$lytune-studio demo y2k-cyber-digicam theme=y2k-chrome-silver preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri. Tambahkan `photo="foto.jpg"` untuk sampul sendiri. / Add `photo="cover.jpg"` for a custom cover.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `y2k-chrome-silver` | `#60a5fa` · `#e2e8f0` | `none` | `rec-viewfinder` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3) · [Cover / Sampul](../docs/media/night-train.png)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out y2k-cyber-digicam.mp4 --variant y2k-cyber-digicam --theme y2k-chrome-silver --fx none --width 720 --height 1280 --renderer chromium --photo docs/media/night-train.png
```

[← Holo Card](kpop-hologram-photocard.md) · [All styles / Semua style](README.md) · [Film Strip →](kodak-film-contact.md)
