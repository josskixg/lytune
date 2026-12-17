# Lytune Studio · Panduan pemanggilan / Command guide

[README](README.md) · [115 style](STYLES/README.md) · [40 tema](assets/themes.json) · [8 FX](STYLES.md) · [English](#english)

## Mulai dari satu pesan

Buka folder **lytune** di aplikasi agen. Pilih **satu** contoh sesuai aplikasi, lalu tempel di chat. Gunakan sesi baru bila daftar skill belum diperbarui.

**Claude Code** menggunakan [skill proyek](.claude/skills/lytune-studio/SKILL.md) dengan awalan `/`. [Dokumentasi Claude Code](https://code.claude.com/docs/en/skills)

```text
/lytune-studio demo wrapped-story theme=wrapped-acid-lime clean preview
```

**Codex** menggunakan [skill proyek](.agents/skills/lytune-studio/SKILL.md) dengan awalan `$`. Ketik `$` lalu pilih **Lytune Studio**. [Dokumentasi Codex](https://developers.openai.com/codex/skills/)

```text
$lytune-studio demo wrapped-story theme=wrapped-acid-lime clean preview
```

Keduanya meminta **lima gambar PNG** dari lagu demo 16 detik. Hapus `preview` untuk membuat satu MP4. Ganti awalan saja untuk memakai contoh berikut di Codex. Seluruh contoh merupakan pesan untuk agen. Untuk menjalankan Python dari terminal, lihat [padanan CLI](#cli).

Jika kamu memasang [skill utama](SKILL.md) secara terpisah, namanya tetap `lyric-code-studio`. Pilih skill itu di aplikasi dan kirim isi pesan setelah awalan. Pintasan `lytune-studio` tersedia dalam checkout proyek ini. Di browser, **How to use → Agent skill** menyusun pesan dari pengaturan saat ini.

## Memilih style atau tema

| Yang ingin kamu lakukan | Pesan untuk Claude Code |
| --- | --- |
| Lihat bantuan tanpa render | `/lytune-studio help` |
| Cari style berdasarkan suasana | `/lytune-studio list style foto nostalgia` |
| Cari ID tema Wrapped | `/lytune-studio list theme wrapped` |
| Pilih hanya tema | `/lytune-studio demo wrapped-acid-lime` |
| Pilih hanya style | `/lytune-studio demo vscode-cinema` |
| Atur tampilan dan gerakan | `/lytune-studio demo vscode-cinema theme=vscode-dracula fx=typing-zoom preview` |
| Pakai lagu yang dilampirkan | `/lytune-studio wrapped-triptych theme=cherry-blossom-night clean` |

**Style** mengatur bentuk dan gerakan adegan. **Tema** mengatur palet warna. **FX** menambahkan efek kamera atau bingkai. ID tunggal boleh ditulis tanpa nama kolom. Misalnya, `wrapped-orbit` adalah style dan `wrapped-acid-lime` adalah tema. Kalau ragu, tulis `style=...` atau `theme=...`.

Jika hanya memberi tema, agen memakai `wrapped-story` untuk tema berawalan `wrapped-` dan `vscode-cinema` untuk tema lain. Jika hanya memberi style, agen memakai tema dari [pasangan bawaan](scripts/render_variants.py). Jika belum ada audio, lampirkan file, beri sumber, atau tambahkan `demo`. Perintah kosong menampilkan bantuan.

## Dari bahan sendiri ke video

**1. Video vertikal dengan lirik berwaktu**

```text
/lytune-studio audio="Musik/Lampu Kota.mp3" lyrics="Musik/Lampu Kota.lrc" style=vscode-cinema theme=vscode-neon-tokyo fx=typing-zoom start=42 duration=20 aspect=9:16
```

Agen mengambil bagian 00:42–01:02. Gunakan tanda kutip untuk nama file yang mengandung spasi. File LRC memakai waktu lagu asli. Kalau hanya punya teks, pakai `lyrics="lirik.txt"` dan minta agen memeriksa sinkronisasinya.

**2. Sampul sendiri dan label yang bisa dipilih**

```text
/lytune-studio audio="lagu.wav" photo="foto.jpg" style=wrapped-orbit theme=wrapped-tangerine-pop overlays=title,artist aspect=1:1 duration=15
```

Judul dan artis tetap terlihat. Untuk menghilangkan keduanya bersama label, inisial, dan merek, ganti `overlays=title,artist` dengan `clean`. Untuk menyalakan tulisan Lytune dan label seperti ON REPEAT, gunakan `overlays=watermark,labels,title,artist,initials`. Watermark mati secara bawaan. Kontrol teks selain watermark berlaku untuk empat adegan recap baru. Lirik tetap tampil. [Detail overlay](STYLES.md)

<a id="mix"></a>
**3. Satu video berisi beberapa style**

```text
/lytune-studio audio="lagu.mp3" lyrics="lagu.lrc" photo="cover.jpg" mix=wrapped-orbit,lyrics-karaoke-glow,lyrics-karaoke-glow,wrapped-triptych theme=wrapped-ultraviolet-aura fx=none start=30 duration=24 aspect=9:16 clean
```

| Waktu di video | Waktu di lagu | Tampilan |
| --- | --- | --- |
| 00:00–00:06 | 00:30–00:36 | Orbit membuka dengan foto |
| 00:06–00:18 | 00:36–00:48 | Karaoke mendapat dua bagian berurutan |
| 00:18–00:24 | 00:48–00:54 | Triptych menutup dengan tiga potongan foto |

Semua bagian sama panjang. Ulangi ID untuk menahan style lebih lama. Tema dan FX berlaku untuk seluruh video. Pakai `style=wrapped-story` sebagai jalan pintas untuk Orbit → Tempo → Echo → Triptych. Untuk membuat **file terpisah**, minta agen menjalankan [batch render](README.md#batch-compile-banyak-varian-30-detik).

**4. Versi lebar sepanjang lagu**

```text
/lytune-studio audio="konser.flac" lyrics="konser.lrc" style=cinema-letterbox-sub theme=editorial-film duration=full aspect=16:9 fps=30
```

**5. Bahasa sehari-hari juga boleh**

```text
/lytune-studio Pakai MP3 dan foto yang kulampirkan. Ambil 20 detik dari menit 1:05. Buka dengan Orbit, lanjut Echo, tutup dengan Triptych. Pakai warna ungu, matikan semua label recap, dan tunjukkan pratinjau dulu.
```

## English

Open the repository in your agent. Use `/lytune-studio` in Claude Code or `$lytune-studio` in Codex. The original standalone skill is named `lyric-code-studio`. These are chat requests interpreted by the agent. The browser can prepare a prompt under **How to use → Agent skill**. It does not send your files to the agent.

```text
$lytune-studio demo wrapped-triptych theme=cherry-blossom-night clean preview
```

This returns five stills using the bundled audio and cover. Remove `preview` for video. Use `help` for syntax or `list style photo` to browse without rendering. A bare style uses its suggested palette. A bare theme selects Wrapped Story for Wrapped palettes and VS Code Cinema otherwise.

```text
$lytune-studio audio="My Song.mp3" lyrics="My Song.lrc" photo="cover.jpg" mix=wrapped-orbit,wrapped-tempo,wrapped-echo,wrapped-triptych theme=wrapped-acid-lime start=45 duration=24 aspect=9:16 overlays=title,artist
```

This creates one vertical MP4 from 00:45 to 01:09 with four six-second scenes. Repeat an ID for a longer section. The palette and FX apply across the clip. Replace `overlays=title,artist` with `clean` to hide all optional recap text. Branding is off by default. Use the same time base as the original song for LRC timestamps.

## Parameter / Option reference

| Chat | Fungsi / Meaning | Pemetaan agen ke pipeline / Agent mapping |
| --- | --- | --- |
| `demo` | Audio dan lirik contoh / Bundled example | Use the sample manifest and MP3 directly. Use the bundled cover for photo styles. |
| `audio="..."`, `query="Artist - Title"`, `url="..."` | Pilih satu sumber / One source | `acquire_audio.py` with `--input`, `--query` or `--url`. Remote sources depend on access. |
| `lyrics="..."`, `title="..."`, `artist="..."` | LRC, TXT dan metadata / Lyrics and metadata | `analyze_audio.py --lyrics --title --artist` with corresponding values. Copy the demo manifest before editing its metadata. |
| `style=ID` or `mix=ID,ID` | Satu tampilan atau urutan / Layout or sequence | Render with either `--variant` or `--sequence`. |
| `theme=ID`, `fx=ID` | Warna dan kamera / Palette and camera | Render with `--theme` and `--fx`. Default FX is `none`. |
| `photo="..."`, `photo=none` | Sampul atau tanpa foto / Cover or no photo | Pass `--photo` or omit cover sources including embedded art. |
| `start=42 duration=20` | Detik / Seconds | Analyze with `--clip-start 42 --clip-duration 20`. Without a start, auto-select a highlight. Default for new audio is 30 s. |
| `duration=full` | Lagu penuh / Whole track | Analyze with `--clip-duration 0`. Set render `--max-duration 0` for the entire manifest, including clips longer than 30 s. |
| `aspect=9:16`, `16:9`, `1:1` | Rasio / Aspect ratio | Set `--aspect` in analysis and matching render `--width` and `--height` (720×1280, 1280×720 or 720×720 for demo). |
| `fps=30` | Frame per detik / Frame rate | `--fps 30` |
| `clean` or `overlays=title,artist` | Teks tambahan / Optional recap text | Use either `--clean` or `--overlays title,artist`. |
| `preview` | Lima PNG / Five stills | `--keyframes-only --out <directory>`. Otherwise use `--out <file.mp4>`. |

<a id="cli"></a>
## Contoh terminal / Terminal equivalent

Setelah memasang [prasyarat](README.md#prasyarat), jalankan perintah berikut di direktori utama untuk mencoba contoh pertama tanpa agen. This reproduces the opening example from a terminal.

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --photo docs/media/night-train.png --variant wrapped-story --theme wrapped-acid-lime --clean --width 720 --height 1280 --renderer chromium --keyframes-only --out work/preview
```

**Jika perintah tidak muncul / Troubleshooting**

- Pastikan aplikasi membuka root repo, termasuk folder tersembunyi `.claude` atau `.agents`. Periksa daftar skill setelah membuka sesi baru. / Open the repository root with the hidden skill folders present and check the skill picker in a new session.
- Jika agen tidak bisa membaca file dari browser, lampirkan file asli atau ganti nama file dengan jalur lokal. / Attach the originals or give paths accessible to the agent.
- Jika ID ditolak, gunakan `list style` atau `list theme`. / Check the spelling in the [catalog](STYLES/README.md).
