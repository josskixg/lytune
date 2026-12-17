[← Library / Katalog](README.md#data) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=terraform-plan-diff&theme=vscode-catppuccin#playground)

# Terraform IaC Plan Diff

`terraform-plan-diff` · Data · breakup, move-on, reflective, storytelling, alt rock

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Terraform Plan at 02.80 s](../docs/previews/terraform-plan-diff-verse.jpg)](../docs/previews/terraform-plan-diff-verse.jpg) | [![Terraform Plan at 07.10 s](../docs/previews/terraform-plan-diff.jpg)](../docs/previews/terraform-plan-diff.jpg) | [![Terraform Plan at 12.55 s](../docs/previews/terraform-plan-diff-outro.jpg)](../docs/previews/terraform-plan-diff-outro.jpg) |

## English

Infrastructure-as-code plan view rendering each lyric as a live-typed HCL resource block with resource change summary and apply progress.

**Editing tip** — Write the verse as a change of plans and put the decision in the chorus.

## Bahasa Indonesia

Rencana perubahan infrastruktur ditulis dalam blok kode Terraform. Bilah kemajuan menunjukkan sejauh mana perubahan itu sudah diterapkan.

**Saran penyuntingan** — Buat bait seperti perubahan rencana dan letakkan keputusan pada bagian reff.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo terraform-plan-diff theme=vscode-catppuccin preview` |
| Codex | `$lytune-studio demo terraform-plan-diff theme=vscode-catppuccin preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vscode-catppuccin` | `#cba6f7` · `#f5c2e7` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out terraform-plan-diff.mp4 --variant terraform-plan-diff --theme vscode-catppuccin --fx none --width 720 --height 1280 --renderer chromium
```

[← Redis Cache](redis-cache-monitor.md) · [All styles / Semua style](README.md) · [Stock Ticker →](stock-ticker-bloomberg.md)
