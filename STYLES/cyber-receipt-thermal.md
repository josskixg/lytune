[← Library / Katalog](README.md#lyrics) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=cyber-receipt-thermal&theme=amber-crt-vintage#playground)

# Thermal Code Receipt

`cyber-receipt-thermal` · Lyrics · indie pop, aesthetic reels, R&B, lo-fi, modern pop

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Receipt at 02.80 s](../docs/previews/cyber-receipt-thermal-verse.jpg)](../docs/previews/cyber-receipt-thermal-verse.jpg) | [![Receipt at 07.10 s](../docs/previews/cyber-receipt-thermal.jpg)](../docs/previews/cyber-receipt-thermal.jpg) | [![Receipt at 12.55 s](../docs/previews/cyber-receipt-thermal-outro.jpg)](../docs/previews/cyber-receipt-thermal-outro.jpg) |

## English

Stylized perforated digital receipt printing itemized lyric timestamps, beat subtotal, checksum barcode, and monospace code footer.

**Editing tip** — End each line at a natural pause to give the receipt a readable list of timestamps.

## Bahasa Indonesia

Setiap baris lirik tercetak bersama penanda waktunya seperti rincian belanja di struk kasir. Kode batang melengkapi bagian bawah kertas.

**Saran penyuntingan** — Akhiri setiap baris pada jeda alami agar daftar waktu pada struk mudah dibaca.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo cyber-receipt-thermal theme=amber-crt-vintage preview` |
| Codex | `$lytune-studio demo cyber-receipt-thermal theme=amber-crt-vintage preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `amber-crt-vintage` | `#ffb000` · `#f97316` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out cyber-receipt-thermal.mp4 --variant cyber-receipt-thermal --theme amber-crt-vintage --fx none --width 720 --height 1280 --renderer chromium
```

[← Notion](notion-minimal-doc.md) · [All styles / Semua style](README.md) · [Karaoke Glow →](lyrics-karaoke-glow.md)
