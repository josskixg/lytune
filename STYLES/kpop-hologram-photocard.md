[← Library / Katalog](README.md#photography) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=kpop-hologram-photocard&theme=kpop-pastel-holo#playground)

# K-Pop 3D Holographic Photocard

`kpop-hologram-photocard` · Photography · K-pop, idol, pop, fandom edit, aesthetic

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Holo Card at 02.80 s](../docs/previews/kpop-hologram-photocard-verse.jpg)](../docs/previews/kpop-hologram-photocard-verse.jpg) | [![Holo Card at 07.10 s](../docs/previews/kpop-hologram-photocard.jpg)](../docs/previews/kpop-hologram-photocard.jpg) | [![Holo Card at 12.55 s](../docs/previews/kpop-hologram-photocard-outro.jpg)](../docs/previews/kpop-hologram-photocard-outro.jpg) |

## English

Collectors rounded photocard tilting smoothly in 3D perspective with rainbow holographic foil shimmer sweep, star deco, and synced lyric badge.

**Editing tip** — Keep faces away from the edges so the foil sweep and tilt frame them cleanly.

## Bahasa Indonesia

Foto menjadi kartu koleksi yang berayun dalam ruang tiga dimensi. Kilau warna pelangi bergeser mengikuti sudut kartu.

**Saran penyuntingan** — Jauhkan wajah dari tepi agar kilau hologram dan kemiringan kartu tetap membingkai subjek.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo kpop-hologram-photocard theme=kpop-pastel-holo preview` |
| Codex | `$lytune-studio demo kpop-hologram-photocard theme=kpop-pastel-holo preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri. Tambahkan `photo="foto.jpg"` untuk sampul sendiri. / Add `photo="cover.jpg"` for a custom cover.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `kpop-pastel-holo` | `#f9a8d4` · `#7dd3fc` | `none` | `gimbal-3d` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3) · [Cover / Sampul](../docs/media/night-train.png)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out kpop-hologram-photocard.mp4 --variant kpop-hologram-photocard --theme kpop-pastel-holo --fx none --width 720 --height 1280 --renderer chromium --photo docs/media/night-train.png
```

[← Magazine](vogue-magazine-cover.md) · [All styles / Semua style](README.md) · [Digicam →](y2k-cyber-digicam.md)
