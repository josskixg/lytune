[← Library / Katalog](README.md#data) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=stock-ticker-bloomberg&theme=vscode-gruvbox#playground)

# Quant Terminal + Sparkline

`stock-ticker-bloomberg` · Data · phonk, upbeat, rap, hype, dev humor

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Stock Ticker at 02.80 s](../docs/previews/stock-ticker-bloomberg-verse.jpg)](../docs/previews/stock-ticker-bloomberg-verse.jpg) | [![Stock Ticker at 07.10 s](../docs/previews/stock-ticker-bloomberg.jpg)](../docs/previews/stock-ticker-bloomberg.jpg) | [![Stock Ticker at 12.55 s](../docs/previews/stock-ticker-bloomberg-outro.jpg)](../docs/previews/stock-ticker-bloomberg-outro.jpg) |

## English

Financial quant dashboard with live energy/beat area sparkline chart, order-book tick feed, headline lyric, and code formula.

**Editing tip** — Try a rising vocal phrase as the chart builds toward a peak.

## Bahasa Indonesia

Lirik disajikan seperti kabar pasar di terminal bursa. Grafik harga, daftar pesanan, dan rumus berubah bersama musik.

**Saran penyuntingan** — Coba frasa vokal yang menanjak saat grafik bergerak menuju puncak.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo stock-ticker-bloomberg theme=vscode-gruvbox preview` |
| Codex | `$lytune-studio demo stock-ticker-bloomberg theme=vscode-gruvbox preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vscode-gruvbox` | `#fabd2f` · `#fe8019` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out stock-ticker-bloomberg.mp4 --variant stock-ticker-bloomberg --theme vscode-gruvbox --fx none --width 720 --height 1280 --renderer chromium
```

[← Terraform Plan](terraform-plan-diff.md) · [All styles / Semua style](README.md) · [Packet Trace →](wireshark-packet-trace.md)
