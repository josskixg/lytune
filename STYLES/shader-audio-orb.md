[← Library / Katalog](README.md#music) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=shader-audio-orb&theme=vaporwave-crt#playground)

# Audio-Reactive Orb + Code

`shader-audio-orb` · Music · synthwave, EDM, vaporwave, dream pop, ambient

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Audio Orb at 02.80 s](../docs/previews/shader-audio-orb-verse.jpg)](../docs/previews/shader-audio-orb-verse.jpg) | [![Audio Orb at 07.10 s](../docs/previews/shader-audio-orb.jpg)](../docs/previews/shader-audio-orb.jpg) | [![Audio Orb at 12.55 s](../docs/previews/shader-audio-orb-outro.jpg)](../docs/previews/shader-audio-orb-outro.jpg) |

## English

Concentric wireframe audio orb with radial beat-reactive spikes on canvas paired with centered word-highlighted lyrics and a floating code pill.

**Editing tip** — Hold a long vowel through a change in energy to show the spikes expanding.

## Bahasa Indonesia

Bola dari jaring garis berubah mengikuti suara. Garis-garis memancar keluar setiap kali ketukan masuk, dengan potongan kode mengambang di dekatnya.

**Saran penyuntingan** — Pilih vokal panjang yang melewati perubahan energi agar duri pada bola terlihat mengembang.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo shader-audio-orb theme=vaporwave-crt preview` |
| Codex | `$lytune-studio demo shader-audio-orb theme=vaporwave-crt preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vaporwave-crt` | `#ff71ce` · `#01cdfe` | `none` | `gimbal-3d` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out shader-audio-orb.mp4 --variant shader-audio-orb --theme vaporwave-crt --fx none --width 720 --height 1280 --renderer chromium
```

[← Cassette](cassette-tape-deck.md) · [All styles / Semua style](README.md) · [ASCII Donut →](ascii-donut-terminal.md)
