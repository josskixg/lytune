[← Library / Katalog](README.md#retro) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=bsod-kernel-panic&theme=cyberpunk-glitch#playground)

# Kernel Panic / Glitch Crash

`bsod-kernel-panic` · Retro · phonk, hyperpop, cyberpunk, EDM, trap

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Kernel Panic at 02.80 s](../docs/previews/bsod-kernel-panic-verse.jpg)](../docs/previews/bsod-kernel-panic-verse.jpg) | [![Kernel Panic at 07.10 s](../docs/previews/bsod-kernel-panic.jpg)](../docs/previews/bsod-kernel-panic.jpg) | [![Kernel Panic at 12.55 s](../docs/previews/bsod-kernel-panic-outro.jpg)](../docs/previews/bsod-kernel-panic-outro.jpg) |

## English

Theme-adaptive fatal exception crash screen with oversized chromatic glitch lyric statements, fault-address code registers, and core-dump progress.

**Editing tip** — Cut to the crash screen on a single emphatic word, then return to a calmer layout.

## Bahasa Indonesia

Layar seolah mengalami kegagalan sistem. Warna huruf bergeser dan bilah kemajuan bergerak seakan komputer sedang menyimpan laporan kesalahan.

**Saran penyuntingan** — Masuk ke layar crash pada satu kata yang kuat, lalu kembali ke tampilan yang lebih tenang.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo bsod-kernel-panic theme=cyberpunk-glitch preview` |
| Codex | `$lytune-studio demo bsod-kernel-panic theme=cyberpunk-glitch preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `cyberpunk-glitch` | `#00f5d4` · `#ff2a85` | `none` | `keystroke-shake` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out bsod-kernel-panic.mp4 --variant bsod-kernel-panic --theme cyberpunk-glitch --fx none --width 720 --height 1280 --renderer chromium
```

[← Matrix HUD](matrix-hacker-hud.md) · [All styles / Semua style](README.md) · [BIOS Boot →](retro-bios-boot.md)
