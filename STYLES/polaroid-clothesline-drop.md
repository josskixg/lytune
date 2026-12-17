[← Library / Katalog](README.md#photography) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=polaroid-clothesline-drop&theme=polaroid-golden-hour#playground)

# Hanging Instant Photo Memory

`polaroid-clothesline-drop` · Photography · memories, acoustic, romantic, folk, galau

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Hanging Print at 02.80 s](../docs/previews/polaroid-clothesline-drop-verse.jpg)](../docs/previews/polaroid-clothesline-drop-verse.jpg) | [![Hanging Print at 07.10 s](../docs/previews/polaroid-clothesline-drop.jpg)](../docs/previews/polaroid-clothesline-drop.jpg) | [![Hanging Print at 12.55 s](../docs/previews/polaroid-clothesline-drop-outro.jpg)](../docs/previews/polaroid-clothesline-drop-outro.jpg) |

## English

Swaying instant-film photo clipped to a warm string line with handwritten-feel caption lyrics and golden-hour ambient glow.

**Editing tip** — Choose a portrait with room above the hairline for the clip and string.

## Bahasa Indonesia

Foto instan berayun di tali jemuran, ditahan oleh penjepit kecil. Lirik di tepi bingkai tampak seperti pesan yang ditulis setelah foto dicetak.

**Saran penyuntingan** — Pilih potret dengan ruang di atas kepala untuk penjepit dan tali.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo polaroid-clothesline-drop theme=polaroid-golden-hour preview` |
| Codex | `$lytune-studio demo polaroid-clothesline-drop theme=polaroid-golden-hour preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri. Tambahkan `photo="foto.jpg"` untuk sampul sendiri. / Add `photo="cover.jpg"` for a custom cover.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `polaroid-golden-hour` | `#fb923c` · `#f472b6` | `none` | `gimbal-3d` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3) · [Cover / Sampul](../docs/media/night-train.png)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out polaroid-clothesline-drop.mp4 --variant polaroid-clothesline-drop --theme polaroid-golden-hour --fx none --width 720 --height 1280 --renderer chromium --photo docs/media/night-train.png
```

[← Canvas Loop](spotify-canvas-loop.md) · [All styles / Semua style](README.md) · [Chat Wallpaper →](couple-chat-wallpaper.md)
