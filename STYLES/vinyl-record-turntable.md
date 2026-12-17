[← Library / Katalog](README.md#music) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=vinyl-record-turntable&theme=sunset-miami-drive#playground)

# Turntable Vinyl Deck

`vinyl-record-turntable` · Music · lo-fi, jazzhop, R&B, city pop, soul

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Turntable at 02.80 s](../docs/previews/vinyl-record-turntable-verse.jpg)](../docs/previews/vinyl-record-turntable-verse.jpg) | [![Turntable at 07.10 s](../docs/previews/vinyl-record-turntable.jpg)](../docs/previews/vinyl-record-turntable.jpg) | [![Turntable at 12.55 s](../docs/previews/vinyl-record-turntable-outro.jpg)](../docs/previews/vinyl-record-turntable-outro.jpg) |

## English

Realistic rotating vinyl platter with concentric grooves, angled tonearm tracking progress, word-synced lyrics, and compact code tag.

**Editing tip** — Keep this layout through an instrumental bar so the stylus and grooves stay in focus.

## Bahasa Indonesia

Piringan hitam beralur berputar di bawah lengan pemutar. Lirik berganti mengikuti posisi lagu.

**Saran penyuntingan** — Pertahankan tampilan ini selama satu birama instrumental agar jarum dan alur piringan terlihat.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo vinyl-record-turntable theme=sunset-miami-drive preview` |
| Codex | `$lytune-studio demo vinyl-record-turntable theme=sunset-miami-drive preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `sunset-miami-drive` | `#fb923c` · `#ec4899` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out vinyl-record-turntable.mp4 --variant vinyl-record-turntable --theme sunset-miami-drive --fx none --width 720 --height 1280 --renderer chromium
```

[← Wireframe Cube](raytracing-wireframe-cube.md) · [All styles / Semua style](README.md) · [Sonar →](cyber-radar-sonar.md)
