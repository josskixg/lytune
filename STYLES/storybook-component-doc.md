[← Library / Katalog](README.md#editors) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=storybook-component-doc&theme=cherry-blossom-night#playground)

# Storybook UI Component Spec

`storybook-component-doc` · Editors · indie pop, modern pop, R&B, UI design, upbeat

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Storybook at 02.80 s](../docs/previews/storybook-component-doc-verse.jpg)](../docs/previews/storybook-component-doc-verse.jpg) | [![Storybook at 07.10 s](../docs/previews/storybook-component-doc.jpg)](../docs/previews/storybook-component-doc.jpg) | [![Storybook at 12.55 s](../docs/previews/storybook-component-doc-outro.jpg)](../docs/previews/storybook-component-doc-outro.jpg) |

## English

Frontend component workshop showcasing a live-rendered LyricCard preview canvas paired with interactive props table and JSX code snippet.

**Editing tip** — Use variations of the same phrase so each change reads like a new component state.

## Bahasa Indonesia

Lirik ditampilkan sebagai contoh komponen LyricCard di Storybook. Tabel properti dan cuplikan JSX memperlihatkan bagaimana kartu itu disusun.

**Saran penyuntingan** — Variasikan frasa yang sama agar setiap perubahan menyerupai kondisi baru komponen.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo storybook-component-doc theme=cherry-blossom-night preview` |
| Codex | `$lytune-studio demo storybook-component-doc theme=cherry-blossom-night preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `cherry-blossom-night` | `#fb7185` · `#f9a8d4` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out storybook-component-doc.mp4 --variant storybook-component-doc --theme cherry-blossom-night --fx none --width 720 --height 1280 --renderer chromium
```

[← Merge Conflict](git-merge-conflict.md) · [All styles / Semua style](README.md) · [AI Composer →](cursor-ai-composer.md)
