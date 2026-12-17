[← Library / Katalog](README.md#retro) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=matrix-hacker-hud&theme=cyberpunk-glitch#playground)

# Matrix / CRT Hacker HUD

`matrix-hacker-hud` · Retro · phonk, EDM, cyberpunk, hyperpop, rap

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Matrix HUD at 02.80 s](../docs/previews/matrix-hacker-hud-verse.jpg)](../docs/previews/matrix-hacker-hud-verse.jpg) | [![Matrix HUD at 07.10 s](../docs/previews/matrix-hacker-hud.jpg)](../docs/previews/matrix-hacker-hud.jpg) | [![Matrix HUD at 12.55 s](../docs/previews/matrix-hacker-hud-outro.jpg)](../docs/previews/matrix-hacker-hud-outro.jpg) |

## English

High-contrast CRT phosphor terminal with falling code rain, concentric beat-reactive radar rings, chromatic glitch bursts on kicks, and oversized monospace lyric statements.

**Editing tip** — Use a sparse verse before a loud drop so the change in the radar pulse is visible.

## Bahasa Indonesia

Huruf dan angka berjatuhan di layar bergaya monitor tabung. Lingkaran radar berdenyut mengikuti irama, sesekali diselingi pergeseran warna.

**Saran penyuntingan** — Coba bait yang tenang sebelum bagian drop supaya perubahan denyut radar terlihat.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo matrix-hacker-hud theme=cyberpunk-glitch preview` |
| Codex | `$lytune-studio demo matrix-hacker-hud theme=cyberpunk-glitch preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `cyberpunk-glitch` | `#00f5d4` · `#ff2a85` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out matrix-hacker-hud.mp4 --variant matrix-hacker-hud --theme cyberpunk-glitch --fx none --width 720 --height 1280 --renderer chromium
```

[← CLI Stream](terminal-cli-stream.md) · [All styles / Semua style](README.md) · [Kernel Panic →](bsod-kernel-panic.md)
