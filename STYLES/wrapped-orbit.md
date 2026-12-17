[← Library / Katalog](README.md#wrapped) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=wrapped-orbit&theme=wrapped-ultraviolet-aura#playground)

# Wrapped Orbit Cover

`wrapped-orbit` · Wrapped · dream pop, R&B, indie

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Orbit at 02.80 s](../docs/previews/wrapped-orbit-verse.jpg)](../docs/previews/wrapped-orbit-verse.jpg) | [![Orbit at 07.10 s](../docs/previews/wrapped-orbit.jpg)](../docs/previews/wrapped-orbit.jpg) | [![Orbit at 12.55 s](../docs/previews/wrapped-orbit-outro.jpg)](../docs/previews/wrapped-orbit-outro.jpg) |

## English

A scalloped record sleeve with a rotating orbit, optional circular photo, and word-synced lyrics.

**Editing tip** — Center the subject in the round crop. Without a photo, turn off initials for an abstract record.

## Bahasa Indonesia

Dua lapis kelopak bergerigi berputar mengelilingi sampul bundar mengikuti ketukan. Di bawahnya, sorotan warna mengikuti kata yang sedang dinyanyikan.

**Saran penyuntingan** — Posisikan subjek di tengah lingkaran. Tanpa foto, matikan inisial untuk tampilan piringan abstrak.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo wrapped-orbit theme=wrapped-ultraviolet-aura preview` |
| Codex | `$lytune-studio demo wrapped-orbit theme=wrapped-ultraviolet-aura preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri. Tambahkan `photo="foto.jpg"` untuk sampul sendiri. / Add `photo="cover.jpg"` for a custom cover.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `wrapped-ultraviolet-aura` | `#c084fc` · `#fb7185` | `none` | `gimbal-3d` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3) · [Cover / Sampul](../docs/media/night-train.png)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out wrapped-orbit.mp4 --variant wrapped-orbit --theme wrapped-ultraviolet-aura --fx none --width 720 --height 1280 --renderer chromium --photo docs/media/night-train.png
```

[← Wrapped Story](wrapped-story.md) · [All styles / Semua style](README.md) · [Tempo →](wrapped-tempo.md)
