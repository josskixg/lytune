# Panduan style Lytune

Untuk memanggil style lewat chat, lihat [panduan perintah Claude Code dan Codex](COMMANDS.md). Contoh untuk Claude Code adalah `/lytune-studio demo wrapped-orbit theme=wrapped-acid-lime clean`.

Pilih **varian** untuk mengatur susunan visual, **tema** untuk warna, dan **FX** untuk gerakan kamera atau bingkai. Klik ID di tabel untuk melihat rangkaian gambar, penjelasan dalam dua bahasa, dan perintah render. [Buka katalog bergambar](STYLES/README.md). Gunakan kolom FX bila ingin menambah gerakan. Semua ID bisa disalin ke CLI.

## Wrapped dalam satu video

| 1 · Orbit | 2 · Tempo | 3 · Echo | 4 · Triptych |
| --- | --- | --- | --- |
| ![Sampul dengan orbit dua warna](docs/recap/orbit.png) | ![BPM dan gelombang](docs/recap/tempo.png) | ![Kata aktif dicetak berulang](docs/recap/echo.png) | ![Sampul terbagi tiga panel](docs/recap/triptych.png) |

Empat frame di atas memakai [manifest contoh](examples/sample-manifest-code-lofi.json), tema `wrapped-acid-lime` dan `--clean`. Bentuk konsentris muncul saat tidak ada foto. Unggah satu foto dengan subjek di tengah untuk mengisi Orbit dan Triptych. Tempo dan Echo tidak memerlukan foto.

- **Playground** — Klik **Wrapped Story** untuk mengisi empat pilihan yang bisa diedit. Ubah urutan lewat dropdown, tambahkan adegan dengan **+ Add style**, atau hapus dengan **×**. Tombol Wrapped Story mengganti susunan saat ini. Geser timeline untuk melihat perpindahan. Memilih `wrapped-story` sebagai satu varian juga menghasilkan empat adegan.
- **Colab** — Pilih `wrapped-story` di **VARIANT** atau isi **STYLE_SEQUENCE** dengan ID dipisahkan koma. Di Gradio, buka **Style sequence & watermark**. Urutan kustom menggantikan pilihan Variant, termasuk ALL.
- **CLI** — Gunakan salah satu dari `--variant` dan `--sequence`. Perintah berikut memakai manifest dan audio dari [pipeline lokal](README.md#pipeline-cepat-30-detik).

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest work/song_manifest.json --audio work/media/audio.mp3 --out work/recap.mp4 --variant wrapped-story --theme wrapped-acid-lime --clean --renderer chromium
```

Untuk memulai dengan foto, menahan karaoke lebih lama, lalu menutup dengan potongan foto, gunakan urutan berikut.

```bash
python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio --manifest work/song_manifest.json --audio work/media/audio.mp3 --out work/mix.mp4 --sequence wrapped-orbit,lyrics-karaoke-glow,lyrics-karaoke-glow,wrapped-triptych --theme wrapped-ultraviolet-aura --photo work/cover.jpg --max-duration 24 --clean
```

Klip 24 detik itu menampilkan Orbit selama 6 detik, karaoke selama 12 detik, lalu Triptych selama 6 detik. Adegan dibagi sama rata sepanjang durasi hasil render. Memasukkan `wrapped-story` menyumbang empat bagian. Potongan dihitung dari awal klip, termasuk saat `clip_start` bukan nol. Audio dan waktu lirik berjalan terus. Tema dan FX berlaku sepanjang video. Untuk merender seluruh rentang manifest, gunakan `--max-duration 0`.

## Watermark dan teks

Buka **Watermark & recap text** di playground. Centang elemen yang ingin ditampilkan. **Hide all** sama dengan `--clean`. Di notebook, isi **OVERLAYS** dengan daftar yang sama atau `none`.

| Elemen | Nilai CLI | Bawaan | Yang berubah |
| --- | --- | --- | --- |
| Lytune watermark | `watermark` | Mati | Menampilkan nama Lytune pada desain yang memuat branding, termasuk tulisan LYTUNE / RECAP. |
| Scene label | `labels` | Mati | Nama adegan seperti ON REPEAT, THE TEMPO, LYRIC ECHO, atau FINAL CUT. |
| Song title | `title` | Aktif | Judul lagu di bawah lirik. |
| Artist name | `artist` | Aktif | Nama artis di bawah judul. |
| Cover initials | `initials` | Aktif | Dua karakter awal nama artis jika tidak ada foto. |

Pengaturan watermark berlaku di semua varian. Empat pengaturan lain mengatur teks tambahan di Orbit, Tempo, Echo, dan Triptych. Contohnya, `--overlays title,artist` menyisakan judul dan artis. `--overlays watermark,labels,title,artist,initials` menyalakan semuanya. Lirik, angka BPM pada Tempo, dan kata utama pada Echo tetap terlihat. Teks yang sudah menyatu dengan foto, lirik pengguna, serta bagian desain seperti jam ponsel tetap ada.

Untuk menyimpan pilihan di manifest, gabungkan properti ini ke dalam objek `art_direction` yang sudah ada. `overlays` kosong berarti semua elemen tambahan mati. Opsi CLI mengalahkan isian manifest. Tanpa opsi CLI, `sequence` diutamakan atas `variant`.

```json
{
  "sequence": ["wrapped-orbit", "wrapped-echo", "spotify-canvas-loop"],
  "overlays": []
}
```

## Lirik panjang dan ukuran layar

- Pada empat adegan baru, teks turun baris berdasarkan lebar aktual. Ukuran huruf mengecil jika baris tambahan memerlukan ruang. Kata panjang tanpa spasi dapat terbelah sambil mempertahankan sorotan kata. Untuk bait sangat panjang, pisahkan frasa dengan timestamp LRC agar huruf tetap besar.
- Di **9:16** dan **1:1**, visual berada di atas lirik. Di **16:9**, visual dan lirik berdampingan. Ukuran CLI yang bisa dicoba ialah `--width 720 --height 1280`, `--width 1080 --height 1080`, atau `--width 1280 --height 720`.
- Pilih `--fx none` jika keterbacaan paling penting. Zoom dan bingkai bisa menutupi tepi. Tambahkan `--keyframes-only` dengan `--out work/qa` untuk memeriksa lima frame.
- Chromium menampilkan desain lengkap. Pillow memakai pendekatan sederhana per keluarga visual. Playground memakai renderer yang sama untuk empat adegan baru, sementara sebagian tampilan lama disederhanakan. Tempo memakai BPM hasil analisis di CLI, 96 BPM pada demo web, dan indikator LIVE saat memakai audio lokal di web. Badge peringkat pada desain Wrapped lama bersifat dekoratif.

## Katalog berdasarkan kegunaan

- [Wrapped dan recap](#wrapped-dan-recap) · 8 pilihan
- [Foto dan sampul](#foto-dan-sampul) · 18 pilihan
- [Chat dan media sosial](#chat-dan-media-sosial) · 9 pilihan
- [Karaoke dan tipografi](#karaoke-dan-tipografi) · 19 pilihan
- [Musik dan visualisasi audio](#musik-dan-visualisasi-audio) · 11 pilihan
- [Editor dan proses kreatif](#editor-dan-proses-kreatif) · 22 pilihan
- [Terminal dan perangkat retro](#terminal-dan-perangkat-retro) · 15 pilihan
- [Data dan infrastruktur](#data-dan-infrastruktur) · 13 pilihan

### Wrapped dan recap

Coba Story untuk satu video lengkap. Orbit dan Triptych bisa menggunakan foto yang sama. Pilih Echo untuk bagian yang punya kata kunci kuat.

| Panduan per style | Tampilan | Cocok untuk | Tema awal | FX |
| --- | --- | --- | --- | --- |
| [`wrapped-story`](STYLES/wrapped-story.md) | Satu video berganti otomatis dari Orbit ke Tempo, Echo, lalu Triptych | recap, medley, reels | `wrapped-acid-lime` | `none` |
| [`wrapped-orbit`](STYLES/wrapped-orbit.md) | Sampul bundar dengan orbit bergerigi berputar mengikuti ketukan dan sorotan kata | dream pop, R&B, indie | `wrapped-ultraviolet-aura` | `none` |
| [`wrapped-tempo`](STYLES/wrapped-tempo.md) | Angka BPM di atas pita bergelombang yang bergerak mengikuti ketukan | EDM, house, synth pop | `wrapped-tangerine-pop` | `none` |
| [`wrapped-echo`](STYLES/wrapped-echo.md) | Kata aktif berulang sebagai cetakan tebal dan garis luar di atas lirik lengkap | rap, hooks, hyperpop | `wrapped-acid-lime` | `none` |
| [`wrapped-triptych`](STYLES/wrapped-triptych.md) | Tiga potongan satu foto bergerak seperti rana kamera di atas kutipan lirik | nostalgia, acoustic, city pop | `cherry-blossom-night` | `none` |
| [`spotify-wrapped-poster`](STYLES/spotify-wrapped-poster.md) | Poster aura gradasi dengan tipografi bertumpuk tebal dan badge `TOP 0.01%` | Pop, Year-End, TikTok | `sunset-miami-drive` | `none` |
| [`wrapped-aura-photo`](STYLES/wrapped-aura-photo.md) | Kartu foto `#1 TOP SONG` gaya Spotify Wrapped dan lirik bertumpuk dan percentile | Pop, R&B, Wrapped, Foto | `wrapped-acid-lime` | `none` |
| [`wrapped-artist-persona`](STYLES/wrapped-artist-persona.md) | Slide `SOUND ERA` potret lingkaran halo dan statistik audio 3 kartu | Indie Pop, TikTok, Wrapped | `wrapped-ultraviolet-aura` | `none` |

### Foto dan sampul

Semua pilihan dalam bagian ini menerima foto opsional. Gunakan potret dengan ruang kosong di tepi untuk layout layar penuh. Untuk cetakan dan sampul album, tempatkan wajah di tengah karena rasio bingkai berubah.

| Panduan per style | Tampilan | Cocok untuk | Tema awal | FX |
| --- | --- | --- | --- | --- |
| [`ios-lockscreen-player`](STYLES/ios-lockscreen-player.md) | Wallpaper foto Lockscreen iOS `02:17` dan notifikasi lirik dan Now Playing dock | Galau, R&B, Romantic | `imessage-midnight-blue` | `iphone-frame` |
| [`apple-music-sing-cover`](STYLES/apple-music-sing-cover.md) | Backdrop foto blur Apple Music dan cover persegi dan word-glow Sing mode | Karaoke, Pop, Ballad | `crimson-velvet-noir` | `none` |
| [`vogue-magazine-cover`](STYLES/vogue-magazine-cover.md) | Sampul majalah fashion `LYTUNE ISSUE 09` di atas foto potret dan barcode | Editorial, Fashion, Hip-Hop | `vogue-ivory-noir` | `none` |
| [`kpop-hologram-photocard`](STYLES/kpop-hologram-photocard.md) | Photocard kolektor 3D berayun dengan kilau foil hologram pelangi | K-Pop, Pop, Fandom Edit | `kpop-pastel-holo` | `gimbal-3d` |
| [`y2k-cyber-digicam`](STYLES/y2k-cyber-digicam.md) | LCD viewfinder digicam 2000-an `FINE 5.0MP`, AF hijau, dan stamp tanggal | Y2K, Nostalgia, City Pop | `y2k-chrome-silver` | `rec-viewfinder` |
| [`kodak-film-contact`](STYLES/kodak-film-contact.md) | Roll film 35mm berlubang sprocket dengan dual exposure foto dan subtitle | Film, Acoustic, Indie Folk | `kodak-portra-warm` | `cinema-239` |
| [`scrapbook-ransom-collage`](STYLES/scrapbook-ransom-collage.md) | Kolase zine kertas dan masking tape dengan foto miring dan kata potongan | Indie Pop, Alt, Collage | `polaroid-golden-hour` | `none` |
| [`newspaper-front-headline`](STYLES/newspaper-front-headline.md) | Halaman depan koran `THE MIDNIGHT CHRONICLE` dengan foto berita dan tajuk serif | Storytelling, Indie Rock | `newspaper-ink-sepia` | `none` |
| [`vinyl-gatefold-sleeve`](STYLES/vinyl-gatefold-sleeve.md) | Sampul album foto dan piringan vinyl beralur keluar berputar sesuai BPM | Vinyl, Lo-Fi, Jazzhop | `vinyl-warm-walnut` | `none` |
| [`museum-gallery-plaque`](STYLES/museum-gallery-plaque.md) | Dinding galeri sorotan bingkai foto museum dan plakat pameran lirik serif | Classical, Ambient, Fine Art | `editorial-film` | `none` |
| [`spotify-canvas-loop`](STYLES/spotify-canvas-loop.md) | Story Canvas 9:16 foto full-bleed dengan Ken Burns zoom dan lirik bawah | Pop, Chill, Spotify Canvas | `spotify-emerald-stage` | `cinema-239` |
| [`polaroid-clothesline-drop`](STYLES/polaroid-clothesline-drop.md) | Foto instan tergantung berayun di tali jepit dengan tulisan lirik hangat | Memories, Folk, Romantic | `polaroid-golden-hour` | `none` |
| [`couple-chat-wallpaper`](STYLES/couple-chat-wallpaper.md) | Wallpaper foto redup di balik bubble chat kaca buram dua arah | Couple, Romantic, R&B | `cherry-blossom-night` | `iphone-frame` |
| [`festival-tour-poster`](STYLES/festival-tour-poster.md) | Poster konser `WORLD TOUR` gaya Swiss membingkai foto dan headline chorus | Rock, EDM, Live Tour | `wrapped-tangerine-pop` | `beat-punch` |
| [`vhs-camcorder-memory`](STYLES/vhs-camcorder-memory.md) | HUD rekaman VHS `PLAY ▶` 1998 di atas foto dan subtitle kuning klasik | Retro 90s, Lo-Fi, Synthwave | `amber-crt-vintage` | `rec-viewfinder` |
| [`cd-jewel-case-insert`](STYLES/cd-jewel-case-insert.md) | Kotak mika CD transparan dengan spine engsel bergerigi dan booklet foto | Y2K, Alt Rock, 2000s | `y2k-chrome-silver` | `none` |
| [`pinterest-moodboard-grid`](STYLES/pinterest-moodboard-grid.md) | Moodboard bento vertikal memadukan foto potret, swatch warna, dan BPM | Aesthetic, Dream Pop, Indie | `matcha-latte-zen` | `none` |
| [`cinema-imax-poster`](STYLES/cinema-imax-poster.md) | Poster film IMAX dramatis dengan foto, kutipan miring, dan blok kredit bawah | Soundtrack, Cinematic, Epic | `vogue-ivory-noir` | `none` |

### Chat dan media sosial

Pilih satu frasa per pesan. Gunakan jeda antarkalimat untuk memberi waktu membaca percakapan.

| Panduan per style | Tampilan | Cocok untuk | Tema awal | FX |
| --- | --- | --- | --- | --- |
| [`slack-dev-thread`](STYLES/slack-dev-thread.md) | Thread chat tim developer dengan avatar, blok kode, reaksi beat, dan typing bar | Indie Pop, Upbeat, Dev Humor | `vscode-monokai-pro` | `none` |
| [`macos-notification-stack`](STYLES/macos-notification-stack.md) | Jam lockscreen dan tumpukan notifikasi kaca buram dengan ekspansi kode | R&B, Dream Pop, Modern Pop | `liquid-glass` | `iphone-frame` |
| [`iphone-imessage-typing`](STYLES/iphone-imessage-typing.md) | Chat iMessage tengah malam dan gelembung typing `•••` dan reaction kode | R&B, Galau, Viral Reels | `imessage-midnight-blue` | `iphone-frame` |
| [`instagram-notes-lyric`](STYLES/instagram-notes-lyric.md) | Balon pikiran Instagram Notes di atas avatar dan mini visualizer beat | TikTok, IG Reels, Dream Pop | `matcha-latte-zen` | `iphone-frame` |
| [`iphone-notes-confession`](STYLES/iphone-notes-confession.md) | Draf Apple Notes `Today at 02:17 AM` dengan kursor dan komentar kode | Acoustic, Ballad, Galau | `editorial-film` | `iphone-frame` |
| [`whatsapp-dark-chat`](STYLES/whatsapp-dark-chat.md) | Chat WhatsApp gelap dan status mengetik, waveform voice note, dan centang biru | Galau, R&B, Viral Reels | `spotify-emerald-stage` | `iphone-frame` |
| [`tiktok-live-stream`](STYLES/tiktok-live-stream.md) | Layar TikTok LIVE dengan counter penonton, chat bergulir, dan hearts | TikTok, IG Reels, Pop | `crimson-velvet-noir` | `beat-punch` |
| [`instagram-close-friends`](STYLES/instagram-close-friends.md) | IG Story progress bar, badge hijau `★ Close Friends`, dan stiker lirik miring | IG Reels, R&B, Dream Pop | `liquid-glass` | `iphone-frame` |
| [`discord-cyber-dm`](STYLES/discord-cyber-dm.md) | DM Discord gelap dan embed Rich Presence Spotify dan typing indicator | Gaming, EDM, Phonk | `vscode-one-dark-pro` | `none` |

### Karaoke dan tipografi

Gunakan sorotan per kata untuk reff cepat. Untuk balada, beri ruang pada satu kalimat dengan tampilan minimal atau subtitle.

| Panduan per style | Tampilan | Cocok untuk | Tema awal | FX |
| --- | --- | --- | --- | --- |
| [`chat-compiler-split`](STYLES/chat-compiler-split.md) | Dual-pane vertikal: kode mengetik di atas dan tipografi kinetik live di bawah | Upbeat Pop, Chorus Reels, R&B | `vscode-monokai-pro` | `none` |
| [`notebook-markdown`](STYLES/notebook-markdown.md) | Jupyter Notebook dengan sel kode `In [n]:` dan kartu editorial serif `Out [n]:` | Acoustic, Folk, Galau, Study Vibes | `vscode-nord-frost` | `none` |
| [`spotify-code-card`](STYLES/spotify-code-card.md) | Liquid Glass Music Player dan piringan vinyl berputar sesuai BPM dan floating code pill | Dream Pop, R&B, Mainstream Reels | `liquid-glass` | `none` |
| [`macos-spotlight-cmd`](STYLES/macos-spotlight-cmd.md) | Command palette kaca buram ala Raycast/Spotlight dengan lirik dan aksi kode | Dream Pop, R&B, Modern Pop | `liquid-glass` | `gimbal-3d` |
| [`markdown-docs-preview`](STYLES/markdown-docs-preview.md) | Split MDX source di atas dan render editorial serif hangat di bawah | Acoustic, Ballad, Galau, Folk | `editorial-film` | `none` |
| [`apple-music-code-stage`](STYLES/apple-music-code-stage.md) | Panggung lirik fokus ala Apple Music dengan highlight per kata dan code pill | R&B, Pop, Ballad, Reels | `liquid-glass` | `none` |
| [`polaroid-exif-frame`](STYLES/polaroid-exif-frame.md) | Kartu darkroom 35mm dengan lirik serif, metadata EXIF, dan strip kode | Acoustic, Folk, Ballad | `editorial-film` | `rec-viewfinder` |
| [`zen-typewriter-minimal`](STYLES/zen-typewriter-minimal.md) | Layout Swiss ultra-minimal dengan whitespace lega, hairline, dan kode sunyi | Acoustic, Ambient, Ballad | `editorial-film` | `none` |
| [`cinema-letterbox-sub`](STYLES/cinema-letterbox-sub.md) | Layar film anamorphic 2.39:1 matte dengan subtitle serif dan code footer | Ballad, Editorial, Folk | `vscode-vesper-amber` | `cinema-239` |
| [`notion-minimal-doc`](STYLES/notion-minimal-doc.md) | Halaman Notion minimalis dengan callout quote lirik dan blok kode inline | Acoustic, Study, Dream Pop | `vscode-rose-pine` | `none` |
| [`cyber-receipt-thermal`](STYLES/cyber-receipt-thermal.md) | Struk termal digital berisi daftar timestamp lirik, barcode, dan kode | Indie Pop, Aesthetic, Lo-Fi | `amber-crt-vintage` | `none` |
| [`lyrics-karaoke-glow`](STYLES/lyrics-karaoke-glow.md) | Tipografi TikTok word-by-word dengan sorotan pill neon dan kode bar | TikTok, Phonk, EDM, Pop | `crimson-velvet-noir` | `beat-punch` |
| [`typewriter-carriage-zoom`](STYLES/typewriter-carriage-zoom.md) | Kertas mesin tik mekanik bergeser ke kiri mengikuti carriage ketikan | Acoustic, Ballad, Folk | `editorial-film` | `typing-zoom` |
| [`capcut-3d-tilt-bounce`](STYLES/capcut-3d-tilt-bounce.md) | Kartu kaca 3D berayun dalam perspektif dan bounce zoom per ketukan beat | Phonk, EDM, Hyperpop | `vscode-synthwave-84` | `gimbal-3d` |
| [`handycam-rec-viewfinder`](STYLES/handycam-rec-viewfinder.md) | Viewfinder camcorder `● REC`, bracket sudut, timecode, dan zoom bar dinamis | Lo-Fi, City Pop, Nostalgia | `amber-crt-vintage` | `rec-viewfinder` |
| [`kinetic-crash-zoom`](STYLES/kinetic-crash-zoom.md) | Crash-zoom chorus berdentum sesuai beat dan crop mark `RAW 60FPS` | Phonk, Trap, Hype | `cyberpunk-glitch` | `beat-punch` |
| [`cinema-pause-overlay`](STYLES/cinema-pause-overlay.md) | Frame pause streaming gelap `PAUSED • S01:E07` dengan subtitle kuning | Ballad, Editorial, Soundtrack | `vscode-vesper-amber` | `cinema-239` |
| [`instant-polaroid-frame`](STYLES/instant-polaroid-frame.md) | Frame instant-film berayun halus dengan jendela eksposur dan stamp EXIF | Acoustic, Memories, Folk | `matcha-latte-zen` | `rec-viewfinder` |
| [`spatial-vision-glass`](STYLES/spatial-vision-glass.md) | Jendela kaca spasial 3D mengambang di depan terminal kode buram | Dream Pop, Future Bass | `vscode-kanagawa-wave` | `gimbal-3d` |

### Musik dan visualisasi audio

Pilih gerakan periodik untuk intro instrumental. Pakai spektrum atau sequencer untuk beat yang tajam.

| Panduan per style | Tampilan | Cocok untuk | Tema awal | FX |
| --- | --- | --- | --- | --- |
| [`audio-oscilloscope-ide`](STYLES/audio-oscilloscope-ide.md) | Osiloskop dual-trace dan spektrum 32-band pada canvas, lirik bold, dan live code | Synthwave, Electronic, City Pop | `vaporwave-crt` | `beat-punch` |
| [`cassette-tape-deck`](STYLES/cassette-tape-deck.md) | Tape deck kaset analog dengan reel berputar sesuai BPM, VU meter, dan code strip | Lo-Fi, Chillhop, City Pop | `lofi-cassette` | `none` |
| [`shader-audio-orb`](STYLES/shader-audio-orb.md) | Orb wireframe audio-reaktif dengan radial beat spikes dan floating code pill | Synthwave, EDM, Vaporwave | `vaporwave-crt` | `gimbal-3d` |
| [`ascii-donut-terminal`](STYLES/ascii-donut-terminal.md) | Torus 3D ASCII generatif berputar sesuai BPM dan lirik dan kode | Chiptune, Lo-Fi, Techno | `code-terminal` | `none` |
| [`drum-machine-sequencer`](STYLES/drum-machine-sequencer.md) | Step sequencer TR-808 4×16 reaktif beat dengan playhead menyapu | Hip-Hop, Chillhop, Trap | `lofi-cassette` | `beat-punch` |
| [`piano-roll-midi`](STYLES/piano-roll-midi.md) | Piano roll MIDI DAW dengan blok not bergulir dan playhead bercahaya | Synthwave, City Pop, EDM | `vaporwave-crt` | `none` |
| [`raytracing-wireframe-cube`](STYLES/raytracing-wireframe-cube.md) | Kubus 3D wireframe perspektif berputar sesuai BPM dan HUD lirik/kode | EDM, Synthwave, Cyberpunk | `arctic-aurora-borealis` | `gimbal-3d` |
| [`vinyl-record-turntable`](STYLES/vinyl-record-turntable.md) | Turntable vinyl berputar dengan groove dan tonearm dan lirik sinkron | Lo-Fi, Jazzhop, R&B, Soul | `sunset-miami-drive` | `none` |
| [`cyber-radar-sonar`](STYLES/cyber-radar-sonar.md) | Radar sonar taktis menyapu di canvas dengan target beat dan HUD lirik | Phonk, Techno, Trap, EDM | `matrix-phosphor-green` | `gimbal-3d` |
| [`matrix-audio-equalizer`](STYLES/matrix-audio-equalizer.md) | Spektrum analyzer LED 24-band dengan peak-hold dan kode DSP live | EDM, Synthwave, House | `vscode-synthwave-84` | `beat-punch` |
| [`waveform-seekbar-zoom`](STYLES/waveform-seekbar-zoom.md) | Waveform 32-bar menyala melewati playhead di atas lirik dan kode | House, Rap, Electronic | `arctic-aurora-borealis` | `none` |

### Editor dan proses kreatif

Mulai dari editor untuk nuansa coding. Gunakan diff untuk dua gagasan yang berlawanan atau timeline untuk menceritakan perubahan bertahap.

| Panduan per style | Tampilan | Cocok untuk | Tema awal | FX |
| --- | --- | --- | --- | --- |
| [`vscode-cinema`](STYLES/vscode-cinema.md) | Full-bleed VS Code dan kamera 3D macro mengikuti kursor, error/ok diagnostics, dan zoom-out `git push` terminal | Indie Pop, Romantic, Late-Night Coding | `vscode-neon-tokyo` | `typing-zoom` |
| [`git-diff-story`](STYLES/git-diff-story.md) | Pull Request Diff (`- perasaan lama` merah coret vs `+ lirik baru` hijau) dan kamera 3D | Breakup, Move-On, Ballad, Alt Rock | `vscode-dracula` | `keystroke-shake` |
| [`git-blame-timeline`](STYLES/git-blame-timeline.md) | Vertical Git Commit Graph (`HEAD -> main`) dengan node commit bercahaya | Storytelling, Nostalgia, Indie Rock | `lofi-cassette` | `gimbal-3d` |
| [`ai-chat-prompt`](STYLES/ai-chat-prompt.md) | Antarmuka AI Coding Agent (`tok/s` live) dengan prompt bubble dan streaming kode | Viral Tech Reels, Lo-Fi Coding | `vaporwave-crt` | `typing-zoom` |
| [`vim-neovim-zen`](STYLES/vim-neovim-zen.md) | Buffer Neovim minimalis, nomor baris relatif, kursor blok, dan status lualine | Lo-Fi, Ambient, Indie Folk, Chill | `vscode-catppuccin` | `typing-zoom` |
| [`debugger-stacktrace`](STYLES/debugger-stacktrace.md) | IDE step-debugger dengan breakpoint aktif, panel watch locals, dan call stack | Breakup, Alt Rock, Emotional Pop | `vscode-dracula` | `none` |
| [`kanban-sprint-board`](STYLES/kanban-sprint-board.md) | Kartu tiket sprint ala Linear dengan tag prioritas, snippet kode, dan 3 lane | Acoustic, Indie Rock, Ballad | `editorial-film` | `none` |
| [`figma-design-inspect`](STYLES/figma-design-inspect.md) | Kanvas Figma dengan handle seleksi, dimensi redline, dan drawer Dev Inspect | Dream Pop, R&B, UI Design | `liquid-glass` | `none` |
| [`regex-live-matcher`](STYLES/regex-live-matcher.md) | Regex101 debugger yang menyorot token lirik cocok beserta capture group | Indie Pop, Rap, Alt Rock | `vscode-dracula` | `none` |
| [`github-contrib-heatmap`](STYLES/github-contrib-heatmap.md) | Heatmap kontribusi GitHub 16×7 reaktif beat dan kartu pinned lyric commit | Indie Folk, Late-Night Coding | `vscode-catppuccin` | `none` |
| [`blender-node-graph`](STYLES/blender-node-graph.md) | Shader node graph dengan kabel Bezier bercahaya dan pulsa beat | EDM, Cyberpunk, Hyperpop | `cyberpunk-glitch` | `gimbal-3d` |
| [`github-pr-checks`](STYLES/github-pr-checks.md) | Kartu PR GitHub dengan 4 status check CI live dan tombol merge siap | Indie Rock, Upbeat Pop, Dev | `vscode-neon-tokyo` | `none` |
| [`leetcode-judge-pass`](STYLES/leetcode-judge-pass.md) | Online Judge UI dengan kode solusi dan badge testcase `Accepted (0ms)` | Dev Humor, Coding Beats | `vscode-one-dark-pro` | `none` |
| [`git-merge-conflict`](STYLES/git-merge-conflict.md) | Blok konflik merge `<<<<<<< HEAD` vs `>>>>>>> main` dan Accept Both | Breakup, Alt Rock, Indie | `vscode-github-dark` | `keystroke-shake` |
| [`storybook-component-doc`](STYLES/storybook-component-doc.md) | Workshop UI Storybook merender komponen LyricCard dan tabel props/JSX | Indie Pop, UI Design, R&B | `cherry-blossom-night` | `none` |
| [`cursor-ai-composer`](STYLES/cursor-ai-composer.md) | Panel Cursor AI Composer (`Accept All`) dengan diff kode hijau dan lirik | Dev Memes, Coding Beats | `spotify-emerald-stage` | `typing-zoom` |
| [`macro-cursor-zoom-type`](STYLES/macro-cursor-zoom-type.md) | Kamera zoom 1.48x dan pan mengikuti kursor pengetikan huruf demi huruf | Viral Reels, TikTok, Synth Pop | `vscode-neon-tokyo` | `typing-zoom` |
| [`google-search-zoom`](STYLES/google-search-zoom.md) | Search bar dengan efek zoom-pan mengetik lirik dan saran autocomplete | TikTok, Dev Humor, Upbeat | `vscode-github-dark` | `typing-zoom` |
| [`arc-browser-url-zoom`](STYLES/arc-browser-url-zoom.md) | Command bar browser `⌘T` zoom-pan mengetik slug URL di atas panggung lirik | Tech Reels, Synth Pop | `cherry-blossom-night` | `typing-zoom` |
| [`sublime-minimap-zoom`](STYLES/sublime-minimap-zoom.md) | Viewport editor zoom mengikuti caret dan minimap kode bergulir di kanan | Coding Beats, Synthwave | `vscode-ayu-mirage` | `typing-zoom` |
| [`figma-infinite-canvas`](STYLES/figma-infinite-canvas.md) | Kanvas Figma bergrid titik dengan badge zoom `164%` menggeser artboard | UI Design, Indie Pop | `vscode-rose-pine` | `gimbal-3d` |
| [`ai-slash-command-zoom`](STYLES/ai-slash-command-zoom.md) | Zoom ke command chip `/lyrics` yang membuka output sparkle dan kode live | AI Reels, Dev Memes | `imessage-midnight-blue` | `typing-zoom` |

### Terminal dan perangkat retro

Teks monospace paling jelas saat kamera stabil. Pilih CRT untuk tekstur analog atau layar sistem klasik untuk adegan nostalgia.

| Panduan per style | Tampilan | Cocok untuk | Tema awal | FX |
| --- | --- | --- | --- | --- |
| [`terminal-cli-stream`](STYLES/terminal-cli-stream.md) | Terminal `zsh/tmux` live stream dengan ASCII progress bar dan amplitude meter | Lo-Fi, Chillhop, Hip-Hop, Synth | `vscode-gruvbox` | `none` |
| [`matrix-hacker-hud`](STYLES/matrix-hacker-hud.md) | CRT phosphor, falling code glyphs, beat radar rings, dan chromatic glitch | Phonk, EDM, Cyberpunk, Hyperpop | `cyberpunk-glitch` | `beat-punch` |
| [`bsod-kernel-panic`](STYLES/bsod-kernel-panic.md) | Layar crash kernel panic adaptif dengan glitch kromatik dan progress core dump | Phonk, Hyperpop, Cyberpunk, EDM | `cyberpunk-glitch` | `keystroke-shake` |
| [`retro-bios-boot`](STYLES/retro-bios-boot.md) | Layar CRT Award BIOS dengan daftar POST `[ OK ]`/`[LOAD]` dan kursor blok | Chiptune, Retro, Vaporwave, Lo-Fi | `vscode-gruvbox` | `none` |
| [`htop-system-monitor`](STYLES/htop-system-monitor.md) | Monitor resource Linux htop dengan 4 meter beat/energi dan tabel proses live | Lo-Fi, Chillhop, Deep House | `vscode-gruvbox` | `none` |
| [`hex-memory-dumper`](STYLES/hex-memory-dumper.md) | Hex dump memori yang mendekode karakter lirik menjadi byte hex dan ASCII | Phonk, EDM, Cyberpunk, Hyperpop | `cyberpunk-glitch` | `none` |
| [`circuit-pcb-trace`](STYLES/circuit-pcb-trace.md) | Jalur tembaga PCB 45° dan pulsa sinyal menuju mikrocip lirik di tengah | Electronic, Synthwave, Techno | `vscode-nord-frost` | `beat-punch` |
| [`npm-package-installer`](STYLES/npm-package-installer.md) | Pohon dependensi CLI `npm install` yang meresolve tiap lirik jadi paket | Dev Humor, Indie Pop, Upbeat | `vscode-monokai-pro` | `none` |
| [`gameboy-pixel-hud`](STYLES/gameboy-pixel-hud.md) | HUD RPG 8-bit dengan bar HP/MP, kotak dialog lirik, dan `[EQUIP CODE]` | Chiptune, Retro, Gaming | `vscode-gruvbox` | `keystroke-shake` |
| [`ssh-server-motd`](STYLES/ssh-server-motd.md) | Banner login SSH Linux dengan metrik MOTD, kutipan lirik, dan shell prompt | Chill, Ambient, Focus Beats | `vscode-nord-frost` | `none` |
| [`qr-matrix-badge`](STYLES/qr-matrix-badge.md) | Kartu pass cybernetic dengan data matrix 11×11 deterministik per lirik | Hyperpop, Cyberpunk, Phonk | `vscode-monokai-pro` | `none` |
| [`browser-console-repl`](STYLES/browser-console-repl.md) | REPL konsol browser interaktif (`> code` → `← "lyric"`) | Indie Pop, Dev Humor, Lo-Fi | `vscode-dracula` | `typing-zoom` |
| [`win95-desktop-dialog`](STYLES/win95-desktop-dialog.md) | Kotak dialog OS 95 klasik dengan bevel piksel, alert lirik, dan code bar | Vaporwave, Chiptune, Lo-Fi | `vscode-synthwave-84` | `keystroke-shake` |
| [`neofetch-system-card`](STYLES/neofetch-system-card.md) | Kartu Neofetch terminal Linux dengan ASCII logo, info lagu, dan palet | Lo-Fi, Coding Beats, Chill | `vscode-everforest` | `none` |
| [`sniper-hud-reticle`](STYLES/sniper-hud-reticle.md) | Reticle lock-on taktis menyempit dan zoom 2.8x mengunci setiap lirik baru | Phonk, Cyberpunk, Techno | `matrix-phosphor-green` | `beat-punch` |

### Data dan infrastruktur

Gunakan baris lirik singkat untuk panel padat. Biarkan grafik atau status proses mengikuti beat saat vokal berhenti.

| Panduan per style | Tampilan | Cocok untuk | Tema awal | FX |
| --- | --- | --- | --- | --- |
| [`api-postman-response`](STYLES/api-postman-response.md) | REST API Inspector (`POST /api/v1/... -> 200 OK`) dengan streaming payload JSON | Dev Memes, Indie Pop, Synth Pop | `vscode-catppuccin` | `none` |
| [`docker-ci-pipeline`](STYLES/docker-ci-pipeline.md) | Pipeline CI/CD 4-tahap dengan stepper aktif, build log live, dan progress bar | Electronic, Synth Pop, Upbeat | `vscode-neon-tokyo` | `none` |
| [`sql-database-query`](STYLES/sql-database-query.md) | Query SQL live dan tabel hasil baris aktif dengan meter energi audio | Indie Pop, Storytelling, Groove | `vscode-nord-frost` | `none` |
| [`chrome-devtools-network`](STYLES/chrome-devtools-network.md) | DevTools Network Waterfall dengan bar timing bertingkat dan preview payload | Synth Pop, Indie Pop, Electronic | `vscode-neon-tokyo` | `none` |
| [`kubernetes-pod-monitor`](STYLES/kubernetes-pod-monitor.md) | Monitor cluster k9s dengan tabel status pod dan streaming `kubectl logs -f` | Hip-Hop, Techno, Cyberpunk | `code-terminal` | `none` |
| [`websocket-packet-sniffer`](STYLES/websocket-packet-sniffer.md) | Sniffer frame WebSocket dua arah (`▲ OUT` / `▼ IN`) dan payload live | Synth Pop, Electronic, Tech Reels | `vscode-neon-tokyo` | `none` |
| [`swagger-openapi-spec`](STYLES/swagger-openapi-spec.md) | Playground GraphQL / OpenAPI dengan editor query dan kartu respons 200 OK | Indie Pop, Modern Pop, R&B | `vscode-catppuccin` | `none` |
| [`redis-cache-monitor`](STYLES/redis-cache-monitor.md) | Monitor Redis CLI dengan hit-rate, key/TTL aktif, dan feed `MONITOR` | Indie Pop, Synth Pop, Electronic | `vscode-dracula` | `none` |
| [`terraform-plan-diff`](STYLES/terraform-plan-diff.md) | Terraform IaC plan dengan blok resource HCL live-typed dan progress apply | Breakup, Move-On, Alt Rock | `vscode-catppuccin` | `none` |
| [`stock-ticker-bloomberg`](STYLES/stock-ticker-bloomberg.md) | Terminal quant dengan chart sparkline area, order-book tick, dan formula kode | Phonk, Upbeat, Hype | `vscode-gruvbox` | `none` |
| [`wireshark-packet-trace`](STYLES/wireshark-packet-trace.md) | Tabel dissector paket Wireshark dan panel hex/ASCII payload lirik | Electronic, Cyberpunk, Techno | `vscode-solarized-osaka` | `none` |
| [`grafana-metrics-panel`](STYLES/grafana-metrics-panel.md) | Dashboard telemetry Grafana dengan stat card, grafik area, dan PromQL | Synthwave, Dev Memes, Pop | `vscode-ayu-mirage` | `none` |
| [`docker-compose-stack`](STYLES/docker-compose-stack.md) | Status container Docker Compose dan log stdout live dan snippet YAML | Tech Reels, Hip-Hop, EDM | `vscode-kanagawa-wave` | `none` |
