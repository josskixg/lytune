[← Library / Katalog](README.md#retro) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=retro-bios-boot&theme=vscode-gruvbox#playground)

# Retro BIOS / POST Boot Screen

`retro-bios-boot` · Retro · chiptune, retro, vaporwave, synth, lo-fi

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![BIOS Boot at 02.80 s](../docs/previews/retro-bios-boot-verse.jpg)](../docs/previews/retro-bios-boot-verse.jpg) | [![BIOS Boot at 07.10 s](../docs/previews/retro-bios-boot.jpg)](../docs/previews/retro-bios-boot.jpg) | [![BIOS Boot at 12.55 s](../docs/previews/retro-bios-boot-outro.jpg)](../docs/previews/retro-bios-boot-outro.jpg) |

## English

Double-bordered CRT Award BIOS POST screen with hardware diagnostics, [ OK ] / [LOAD] boot log lines, block cursor, and function-key footer.

**Editing tip** — Use this as an intro. Switch to the main layout once the vocal arrives.

## Bahasa Indonesia

Layar komputer lawas menampilkan pemeriksaan perangkat satu per satu. Penanda OK dan LOAD muncul di samping baris teks dengan kursor kotak.

**Saran penyuntingan** — Pakai sebagai pembuka dan pindah ke tampilan utama saat vokal masuk.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo retro-bios-boot theme=vscode-gruvbox preview` |
| Codex | `$lytune-studio demo retro-bios-boot theme=vscode-gruvbox preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vscode-gruvbox` | `#fabd2f` · `#fe8019` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out retro-bios-boot.mp4 --variant retro-bios-boot --theme vscode-gruvbox --fx none --width 720 --height 1280 --renderer chromium
```

[← Kernel Panic](bsod-kernel-panic.md) · [All styles / Semua style](README.md) · [Process Monitor →](htop-system-monitor.md)
