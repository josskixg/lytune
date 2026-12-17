[← Library / Katalog](README.md#editors) · [Open in studio / Coba di studio](https://josskixg.github.io/lytune/?variant=regex-live-matcher&theme=vscode-dracula#playground)

# Regex101 Live Matcher

`regex-live-matcher` · Editors · indie pop, rap, alt rock, lyrical, upbeat

| 02.80 s | 07.10 s | 12.55 s |
| :---: | :---: | :---: |
| [![Regex Matcher at 02.80 s](../docs/previews/regex-live-matcher-verse.jpg)](../docs/previews/regex-live-matcher-verse.jpg) | [![Regex Matcher at 07.10 s](../docs/previews/regex-live-matcher.jpg)](../docs/previews/regex-live-matcher.jpg) | [![Regex Matcher at 12.55 s](../docs/previews/regex-live-matcher-outro.jpg)](../docs/previews/regex-live-matcher-outro.jpg) |

## English

Live regular expression debugger highlighting matched lyric tokens in glowing accent pills alongside captured groups and executable code statements.

**Editing tip** — Give repeated words separate timestamps so each match gets a distinct entrance.

## Bahasa Indonesia

Pencocok pola menyorot bagian lirik yang sesuai dengan ekspresi reguler. Hasilnya dipisah ke dalam kelompok agar tiap potongan kata mudah dikenali.

**Saran penyuntingan** — Beri waktu terpisah pada kata yang diulang agar tiap sorotan muncul bergantian.

## Chat / Panggil lewat agen

| Agent | [Preview five frames / Pratinjau lima gambar](../COMMANDS.md) |
| --- | --- |
| Claude Code | `/lytune-studio demo regex-live-matcher theme=vscode-dracula preview` |
| Codex | `$lytune-studio demo regex-live-matcher theme=vscode-dracula preview` |

Remove `preview` for MP4. Replace `demo` with `audio="song.mp3"` for your own track.

Hapus `preview` untuk MP4. Ganti `demo` dengan `audio="lagu.mp3"` untuk memakai lagu sendiri.

## Render setup / Pengaturan render

| Theme / Tema | Accent / Aksen | Preview FX / Efek contoh | Try / Coba juga |
| --- | --- | --- | --- |
| `vscode-dracula` | `#ff79c6` · `#8be9fd` | `none` | `beat-punch` |

[Sample manifest / Manifest contoh](../examples/sample-manifest-code-lofi.json) · [Audio](../docs/media/midnight-compile.mp3)

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out regex-live-matcher.mp4 --variant regex-live-matcher --theme vscode-dracula --fx none --width 720 --height 1280 --renderer chromium
```

[← Design Inspect](figma-design-inspect.md) · [All styles / Semua style](README.md) · [Contribution Map →](github-contrib-heatmap.md)
