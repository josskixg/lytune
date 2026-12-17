[← Library / Katalog](README.md#retro) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=htop-system-monitor&theme=vscode-gruvbox#playground)

# Linux htop / btop Telemetry

`htop-system-monitor` · Retro · lo-fi, chillhop, focus beats, synth, deep house

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Process Monitor at 02.80 s](../docs/previews/htop-system-monitor-verse.jpg)](../docs/previews/htop-system-monitor-verse.jpg) | [![Process Monitor at 07.10 s](../docs/previews/htop-system-monitor.jpg)](../docs/previews/htop-system-monitor.jpg) | [![Process Monitor at 12.55 s](../docs/previews/htop-system-monitor-outro.jpg)](../docs/previews/htop-system-monitor-outro.jpg) |

## English

ASCII system resource monitor with 4 beat-reactive telemetry meters (CPU0, CPU1, BEAT, SYNC), active lyric banner, and live process table.

**Editing tip** — Try an instrumental break with a short refrain so the meters have room to move.

## Bahasa Indonesia

Empat meter di bagian atas monitor Linux bergerak mengikuti musik. Daftar proses di bawahnya ikut berubah saat lagu berjalan.

**Saran penyuntingan** — Coba selingan instrumental dengan refrein pendek agar perubahan meter lebih menonjol.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo htop-system-monitor theme=vscode-gruvbox preview` |
| Codex | `$lytune-studio demo htop-system-monitor theme=vscode-gruvbox preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vscode-gruvbox` | `#fabd2f` · `#fe8019` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out htop-system-monitor.mp4 --variant htop-system-monitor --theme vscode-gruvbox --fx none --width 720 --height 1280 --renderer chromium
```

[← BIOS Boot](retro-bios-boot.md) · [All styles / Semua style](README.md) · [Hex Dump →](hex-memory-dumper.md)
