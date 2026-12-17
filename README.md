<div align="center">

<img src="./docs/brand/lytune-mark.svg" alt="Lytune Logo" width="88" height="88" />

# Lytune: Code-Lyric Motion Video Studio

**Skill dan pipeline pembuat video musik/lirik berbasis kodingan yang sinkron dengan vokal & beat, bisa jalan lokal maupun di Google Colab (GPU T4).**

[![Live Site](https://img.shields.io/badge/GitHub%20Pages-Live%20Playground-38bdf8?style=flat-square&logo=github)](https://josskixg.github.io/lytune/)
[![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/josskixg/lytune/blob/main/lytune_colab.ipynb)
![Variants](https://img.shields.io/badge/Visual%20Variants-115-38bdf8?style=flat-square)
![Themes](https://img.shields.io/badge/Color%20Themes-40-f472b6?style=flat-square)
![Combos](https://img.shields.io/badge/Combinations-4600-4ade80?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-94a3b8?style=flat-square)

</div>

---

![Lytune Visual Variants Showcase](./docs/variants_showcase.png)

---

## Cara memanggil Lytune Studio

Buka repo ini di Claude Code atau Codex. Salin **satu** baris sesuai aplikasi yang dipakai. Contoh ini memakai audio bawaan dan menghasilkan lima gambar pratinjau.

| Aplikasi | Pesan di chat |
| --- | --- |
| Claude Code | `/lytune-studio demo wrapped-story theme=wrapped-acid-lime clean preview` |
| Codex | `$lytune-studio demo wrapped-story theme=wrapped-acid-lime clean preview` |

Hapus `preview` untuk membuat MP4. Untuk memakai lagu sendiri, ganti `demo` dengan `audio="lagu.mp3"`. Pintasan proyek ini dipakai di chat agen. Versi instalasi lama tetap bernama `lyric-code-studio`.

[**Panduan pemanggilan lengkap / Command guide**](COMMANDS.md) · [Contoh campuran 24 detik](COMMANDS.md#mix) · [Pilih style dari gambar](STYLES/README.md)

## Wrapped dan campuran style

[**Katalog bergambar 115 style**](./STYLES/README.md) · [Panduan kombinasi & watermark](./STYLES.md)

Setiap varian punya halaman berbahasa Indonesia dan Inggris, rangkaian frame, kiat penyuntingan, dan perintah render siap pakai. Coba [VS Code Cinema](./STYLES/vscode-cinema.md), [Vinyl Sleeve](./STYLES/vinyl-gatefold-sleeve.md), atau [Wrapped Story](./STYLES/wrapped-story.md).

Untuk mencoba secara lokal, buka `docs/index.html` langsung di browser setelah mengunduh repo. Pilih **Style guide** untuk membandingkan hasil render pada beberapa bagian lagu. Pratinjau interaktif menyederhanakan sebagian style lama. Gunakan perintah di panduan tiap style untuk hasil lengkap dari HTML Studio.

| Orbit | Tempo | Echo | Triptych |
| --- | --- | --- | --- |
| ![Orbit](docs/recap/orbit.png) | ![Tempo](docs/recap/tempo.png) | ![Echo](docs/recap/echo.png) | ![Triptych](docs/recap/triptych.png) |

Pilih [Wrapped Story](https://josskixg.github.io/lytune/?variant=wrapped-story&theme=wrapped-acid-lime#playground) untuk berganti otomatis di antara empat adegan. Gunakan **+ Add style** untuk menyusun urutan sendiri. Lirik panjang di keempat adegan ini turun baris dan menyesuaikan ukuran secara otomatis.

Watermark Lytune mati secara default. Buka **Watermark & recap text → Hide all** untuk menyembunyikan juga label adegan, judul, artis, dan inisial pada recap baru. Di CLI pakai `--variant wrapped-story --clean` atau `--sequence wrapped-orbit,lyrics-karaoke-glow,wrapped-triptych`. [Lihat contoh lengkap](./STYLES.md#wrapped-dalam-satu-video).

## Kenapa Lytune?

- **Dual Input Mode + Photo Mode**: Masukkan file audio lokal (`.mp3`, `.m4a`, `.wav`, `.flac`) **atau** cukup beri judul lagu & artis — plus opsional **Foto / Cover Art (`--photo`)** (otomatis ekstrak cover MP3 atau fallback aura gradasi) untuk format Spotify Wrapped, iOS Lockscreen, Vogue Cover, Photocard, Polaroid, Digicam, & Vinyl.
- **115 Varian Layout × 40 Tema Warna × 8 Camera/Frame FX (`4,600` kombinasi dasar)**: Dari **VS Code Cinema 3D Macro**, **Macro Cursor-Follow Zoom Type**, **Google Search Zoom**, **Wrapped Top-Song Photo**, **iOS 18 Lockscreen**, **Vogue Magazine Cover**, **K-Pop Holographic Photocard**, **Y2K Digicam**, hingga **VisionOS Spatial Glass**.
- **Engine & Pipeline Teroptimasi**:
  - **CDP Fast Frame Capture**: `render_html_to_mp4.py` memakai Chromium `Page.captureScreenshot` via CDP (`--preset fast`, `--crf 18`, `--jpeg-quality 92`) langsung ke FFmpeg `image2pipe`, plus opsi `--workers N` di `render_variants.py` untuk batch paralel.
  - **HTML5 Studio Ringan**: Memuat Google Fonts secara dinamis hanya untuk font tema aktif, memangkas host DOM varian yang tidak dipakai saat `boot()`, memoize syntax highlighter, binary-search beat/lyric lookup, dan dirty-key DOM guard.
  - **Analisis Audio O(N)**: Pemilihan jendela chorus 30 detik (`find_best_clip_window`) berjalan dalam waktu linear O(N) memakai prefix sum.
- **Sinkronisasi Vokal Presisi (`sync_lyrics.py`)**:
  - Durasi ketik mengikuti tempo vokal alami (`speak_end`), tidak mulur di jeda instrumental.
  - Dilengkapi kalibrasi `--offset`, `--anchor-line`, `--repace`, dan **Whisper forced-alignment** (`--whisper-align`, auto-detect CUDA GPU `float16` di Colab).
- **Kompilasi Ringan 30 Detik**: Secara default otomatis memilih jendela **30 detik dengan energi chorus tertinggi** dan merender cepat lewat Playwright + FFmpeg `image2pipe` (tanpa menumpuk ribuan PNG di disk).

---

## 115 Varian Layout Visual ([`assets/variants.json`](./assets/variants.json))

| # | Variant ID | Gaya Visual | Cocok Untuk |
| :-: | :--- | :--- | :--- |
| 01 | [`vscode-cinema`](./STYLES/vscode-cinema.md) | Kamera mengikuti kursor saat kode diketik. Penanda di tepi editor memperlihatkan perubahan, lalu pesan diagnostik muncul di samping baris terakhir. Pada penutup, kamera mundur untuk memperlihatkan perintah git push di terminal. | Indie Pop, Romantic, Late-Night Coding |
| 02 | [`git-diff-story`](./STYLES/git-diff-story.md) | Kamera menyusuri perubahan lirik seperti saat meninjau kode. Baris lama dicoret merah, lalu baris penggantinya muncul dalam warna hijau. | Breakup, Move-On, Ballad, Alt Rock |
| 03 | [`terminal-cli-stream`](./STYLES/terminal-cli-stream.md) | Perintah dan lirik mengalir di terminal seperti keluaran program. Deretan karakter menandai posisi lagu, sementara meter di sampingnya mengikuti keras lembutnya suara. | Lo-Fi, Chillhop, Hip-Hop, Synth |
| 04 | [`chat-compiler-split`](./STYLES/chat-compiler-split.md) | Layar terbagi dua. Saat kode diketik di bagian atas, kata-kata dari lirik yang sama bergerak dalam huruf besar di bawahnya. | Upbeat Pop, Chorus Reels, R&B |
| 05 | [`matrix-hacker-hud`](./STYLES/matrix-hacker-hud.md) | Huruf dan angka berjatuhan di layar bergaya monitor tabung. Lingkaran radar berdenyut mengikuti irama, sesekali diselingi pergeseran warna. | Phonk, EDM, Cyberpunk, Hyperpop |
| 06 | [`notebook-markdown`](./STYLES/notebook-markdown.md) | Setiap bait menjadi satu sel di Jupyter Notebook. Kode masuk di bagian In, lalu lirik tampil sebagai hasilnya di bagian Out dengan huruf serif. | Acoustic, Folk, Galau, Study Vibes |
| 07 | [`api-postman-response`](./STYLES/api-postman-response.md) | Satu baris lirik dikirim seperti permintaan POST ke server. Setelah status 200 OK muncul, isi respons JSON terisi sedikit demi sedikit. | Dev Memes, Indie Pop, Synth Pop |
| 08 | [`git-blame-timeline`](./STYLES/git-blame-timeline.md) | Riwayat Git menjadi garis waktu lagu. Setiap titik mewakili satu perubahan, dan titik yang menyala menandai lirik yang sedang dinyanyikan. | Storytelling, Nostalgia, Indie Rock |
| 09 | [`ai-chat-prompt`](./STYLES/ai-chat-prompt.md) | Lirik muncul sebagai pertanyaan di ruang obrolan. Asisten pemrograman menjawabnya dengan mengetik kode sambil menampilkan kecepatan penulisan. | Viral Tech Reels, Lo-Fi Coding |
| 10 | [`spotify-code-card`](./STYLES/spotify-code-card.md) | Piringan hitam berputar mengikuti tempo di dalam pemutar musik tembus pandang. Potongan kode mengambang di dekat informasi lagu. | Dream Pop, R&B, Mainstream Reels |
| 11 | [`vim-neovim-zen`](./STYLES/vim-neovim-zen.md) | Kursor kotak menandai posisi ketikan di editor Neovim. Nomor baris dihitung dari baris aktif, dengan informasi mode di dasar layar. | Lo-Fi, Ambient, Indie Folk, Chill |
| 12 | [`docker-ci-pipeline`](./STYLES/docker-ci-pipeline.md) | Lagu melewati empat tahap seperti proses pengujian dan rilis aplikasi. Penanda tahap berpindah seiring munculnya catatan proses baru. | Electronic, Synth Pop, Upbeat |
| 13 | [`sql-database-query`](./STYLES/sql-database-query.md) | Perintah SQL diketik di atas tabel hasil. Baris lirik yang sedang diputar disorot dan dilengkapi pengukur energi suara. | Indie Pop, Storytelling, Groove |
| 14 | [`debugger-stacktrace`](./STYLES/debugger-stacktrace.md) | Lirik menjadi titik berhenti saat menelusuri program. Panel di samping kode memperlihatkan nilai variabel dan urutan pemanggilan fungsi. | Breakup, Alt Rock, Emotional Pop |
| 15 | [`macos-spotlight-cmd`](./STYLES/macos-spotlight-cmd.md) | Lirik diketik ke kolom pencarian tembus pandang ala Spotlight. Daftar di bawahnya menawarkan tindakan yang berkaitan dengan kode. | Dream Pop, R&B, Modern Pop |
| 16 | [`bsod-kernel-panic`](./STYLES/bsod-kernel-panic.md) | Layar seolah mengalami kegagalan sistem. Warna huruf bergeser dan bilah kemajuan bergerak seakan komputer sedang menyimpan laporan kesalahan. | Phonk, Hyperpop, Cyberpunk, EDM |
| 17 | [`slack-dev-thread`](./STYLES/slack-dev-thread.md) | Bait lagu tersusun seperti percakapan tim di Slack. Avatar, balasan berupa kode, dan reaksi yang muncul mengikuti ketukan memberi petunjuk siapa yang sedang bicara. | Indie Pop, Upbeat, Dev Humor |
| 18 | [`audio-oscilloscope-ide`](./STYLES/audio-oscilloscope-ide.md) | Dua gelombang suara dan 32 pita frekuensi bergerak bersama musik. Lirik tebal tetap terbaca di antara grafik dan baris kode. | Synthwave, Electronic, City Pop |
| 19 | [`kanban-sprint-board`](./STYLES/kanban-sprint-board.md) | Lirik menjadi kartu tugas di papan proyek dengan tiga kolom. Setiap kartu memuat tanda prioritas dan cuplikan kode. | Acoustic, Indie Rock, Ballad |
| 20 | [`retro-bios-boot`](./STYLES/retro-bios-boot.md) | Layar komputer lawas menampilkan pemeriksaan perangkat satu per satu. Penanda OK dan LOAD muncul di samping baris teks dengan kursor kotak. | Chiptune, Retro, Vaporwave, Lo-Fi |
| 21 | [`chrome-devtools-network`](./STYLES/chrome-devtools-network.md) | Baris lagu dicatat seperti permintaan jaringan di DevTools. Panjang dan posisi batang menunjukkan waktunya, sedangkan panel pratinjau memperlihatkan isi pesan. | Synth Pop, Indie Pop, Electronic |
| 22 | [`kubernetes-pod-monitor`](./STYLES/kubernetes-pod-monitor.md) | Tabel Kubernetes menampilkan kondisi tiap pod. Di bawahnya, keluaran perintah kubectl terus bergulir seiring pergantian lirik. | Hip-Hop, Techno, Cyberpunk |
| 23 | [`figma-design-inspect`](./STYLES/figma-design-inspect.md) | Lirik dipilih seperti objek desain di Figma. Titik pegangan dan garis ukuran membingkai teks, lengkap dengan panel pemeriksaan properti. | Dream Pop, R&B, UI Design |
| 24 | [`regex-live-matcher`](./STYLES/regex-live-matcher.md) | Pencocok pola menyorot bagian lirik yang sesuai dengan ekspresi reguler. Hasilnya dipisah ke dalam kelompok agar tiap potongan kata mudah dikenali. | Indie Pop, Rap, Alt Rock |
| 25 | [`htop-system-monitor`](./STYLES/htop-system-monitor.md) | Empat meter di bagian atas monitor Linux bergerak mengikuti musik. Daftar proses di bawahnya ikut berubah saat lagu berjalan. | Lo-Fi, Chillhop, Deep House |
| 26 | [`github-contrib-heatmap`](./STYLES/github-contrib-heatmap.md) | Petak kontribusi GitHub menyala mengikuti ketukan. Di dekat kisi berukuran 16 × 7 itu, sebuah kartu menampilkan lirik sebagai pesan commit. | Indie Folk, Late-Night Coding |
| 27 | [`markdown-docs-preview`](./STYLES/markdown-docs-preview.md) | Bagian atas memperlihatkan cara menulis bait dalam Markdown. Di bawahnya, teks yang sama tampil seperti halaman buku dengan huruf serif dan warna hangat. | Acoustic, Ballad, Galau, Folk |
| 28 | [`apple-music-code-stage`](./STYLES/apple-music-code-stage.md) | Sorotan berpindah dari kata ke kata di panggung lirik ala Apple Music. Potongan kode tetap terlihat dalam kotak kecil di dekat lirik. | R&B, Pop, Ballad, Reels |
| 29 | [`hex-memory-dumper`](./STYLES/hex-memory-dumper.md) | Teks lagu ditampilkan seperti isi memori komputer. Deretan angka heksadesimal bisa dibandingkan langsung dengan karakter di kolom ASCII. | Phonk, EDM, Cyberpunk, Hyperpop |
| 30 | [`circuit-pcb-trace`](./STYLES/circuit-pcb-trace.md) | Pulsa cahaya menyusuri jalur tembaga di papan sirkuit. Semua jalur mengarah ke cip di tengah yang memuat lirik. | Electronic, Synthwave, Techno |
| 31 | [`npm-package-installer`](./STYLES/npm-package-installer.md) | Setiap baris lagu menjadi paket yang dipasang lewat npm. Susunan bercabang memperlihatkan hubungan antarpaket seiring proses berjalan. | Dev Humor, Indie Pop, Upbeat |
| 32 | [`websocket-packet-sniffer`](./STYLES/websocket-packet-sniffer.md) | Setiap pesan WebSocket ditandai panah masuk atau keluar. Isi pesan ikut berubah saat lirik beralih ke baris berikutnya. | Synth Pop, Electronic, Tech Reels |
| 33 | [`swagger-openapi-spec`](./STYLES/swagger-openapi-spec.md) | Kode permintaan API muncul di panel editor. Lirik ditampilkan dalam kartu respons dengan status 200 OK. | Indie Pop, Modern Pop, R&B |
| 34 | [`cassette-tape-deck`](./STYLES/cassette-tape-deck.md) | Dua gulungan pita kaset berputar mengikuti tempo. Jarum pengukur volume bergerak di dekat potongan kode yang memanjang di tepi pemutar. | Lo-Fi, Chillhop, City Pop |
| 35 | [`shader-audio-orb`](./STYLES/shader-audio-orb.md) | Bola dari jaring garis berubah mengikuti suara. Garis-garis memancar keluar setiap kali ketukan masuk, dengan potongan kode mengambang di dekatnya. | Synthwave, EDM, Vaporwave |
| 36 | [`redis-cache-monitor`](./STYLES/redis-cache-monitor.md) | Tampilan Redis memperlihatkan kunci yang sedang dibaca, sisa masa berlakunya, dan persentase data yang ditemukan. Perintah baru terus muncul di bagian MONITOR. | Indie Pop, Synth Pop, Electronic |
| 37 | [`terraform-plan-diff`](./STYLES/terraform-plan-diff.md) | Rencana perubahan infrastruktur ditulis dalam blok kode Terraform. Bilah kemajuan menunjukkan sejauh mana perubahan itu sudah diterapkan. | Breakup, Move-On, Alt Rock |
| 38 | [`blender-node-graph`](./STYLES/blender-node-graph.md) | Kotak-kotak pengolah warna tersambung lewat kabel melengkung seperti di Blender. Cahaya merambat di sepanjang kabel saat ketukan masuk. | EDM, Cyberpunk, Hyperpop |
| 39 | [`ascii-donut-terminal`](./STYLES/ascii-donut-terminal.md) | Karakter terminal membentuk donat tiga dimensi yang berputar mengikuti tempo. Lirik dan kode muncul di sekitar bentuk itu. | Chiptune, Lo-Fi, Techno |
| 40 | [`polaroid-exif-frame`](./STYLES/polaroid-exif-frame.md) | Lirik dicetak dengan huruf serif pada bingkai foto 35 mm. Data kamera dan baris kode di tepinya memberi kesan lembar cetak dari kamar gelap. | Acoustic, Folk, Ballad |
| 41 | [`drum-machine-sequencer`](./STYLES/drum-machine-sequencer.md) | Empat baris tombol membagi pola drum menjadi 16 langkah. Penanda waktu menyapu tombol yang menyala sesuai irama. | Hip-Hop, Chillhop, Trap |
| 42 | [`stock-ticker-bloomberg`](./STYLES/stock-ticker-bloomberg.md) | Lirik disajikan seperti kabar pasar di terminal bursa. Grafik harga, daftar pesanan, dan rumus berubah bersama musik. | Phonk, Upbeat, Hype |
| 43 | [`macos-notification-stack`](./STYLES/macos-notification-stack.md) | Notifikasi bertumpuk di bawah jam layar kunci. Salah satu kartu kaca buram membuka lebih lebar untuk menampilkan kode. | R&B, Dream Pop, Modern Pop |
| 44 | [`github-pr-checks`](./STYLES/github-pr-checks.md) | Empat pemeriksaan berjalan di kartu pull request GitHub. Statusnya berubah hingga tombol penggabungan kode siap digunakan. | Indie Rock, Upbeat Pop, Dev |
| 45 | [`gameboy-pixel-hud`](./STYLES/gameboy-pixel-hud.md) | Lirik muncul di kotak dialog permainan 8-bit. Bilah nyawa dan energi mendampingi pilihan untuk memasang kode sebagai perlengkapan. | Chiptune, Retro, Gaming |
| 46 | [`ssh-server-motd`](./STYLES/ssh-server-motd.md) | Terminal menyambut pengguna yang baru masuk melalui SSH. Di sela informasi sistem dan baris perintah, lirik tampil sebagai pesan pembuka. | Chill, Ambient, Focus Beats |
| 47 | [`piano-roll-midi`](./STYLES/piano-roll-midi.md) | Balok nada MIDI bergeser melewati garis penunjuk yang menyala. Posisi tiap balok memperlihatkan tinggi nada seperti di editor musik. | Synthwave, City Pop, EDM |
| 48 | [`qr-matrix-badge`](./STYLES/qr-matrix-badge.md) | Baris lagu menjadi kartu akses dengan pola kotak 11 × 11. Teks yang sama selalu menghasilkan pola yang sama. | Hyperpop, Cyberpunk, Phonk |
| 49 | [`browser-console-repl`](./STYLES/browser-console-repl.md) | Konsol peramban memperlihatkan percakapan singkat antara kode dan lagu. Satu perintah masuk, lalu lirik muncul sebagai nilai yang dikembalikan. | Indie Pop, Dev Humor, Lo-Fi |
| 50 | [`zen-typewriter-minimal`](./STYLES/zen-typewriter-minimal.md) | Ruang kosong yang luas dan garis tipis mengarahkan mata ke kata yang sedang diketik. Kode hadir dalam ukuran kecil agar lirik tetap menonjol. | Acoustic, Ambient, Ballad |
| 51 | [`wireshark-packet-trace`](./STYLES/wireshark-packet-trace.md) | Tabel bergaya Wireshark mencatat paket yang lewat. Panel di bawahnya mengurai lirik menjadi angka heksadesimal dan karakter ASCII. | Electronic, Cyberpunk, Techno |
| 52 | [`grafana-metrics-panel`](./STYLES/grafana-metrics-panel.md) | Musik dipantau lewat panel bergaya Grafana. Kartu angka, grafik berwarna, dan kueri PromQL berbagi tempat dengan lirik. | Synthwave, Dev Memes, Pop |
| 53 | [`win95-desktop-dialog`](./STYLES/win95-desktop-dialog.md) | Lirik menjadi pesan peringatan di jendela bergaya Windows 95. Bingkai timbul, sudut piksel, dan bilah kode melengkapi tampilannya. | Vaporwave, Chiptune, Lo-Fi |
| 54 | [`cinema-letterbox-sub`](./STYLES/cinema-letterbox-sub.md) | Bidang gambar lebar 2,39 banding 1 diapit dua bilah hitam. Lirik muncul sebagai takarir berhuruf serif, dengan kode di bagian bawah. | Ballad, Editorial, Folk |
| 55 | [`leetcode-judge-pass`](./STYLES/leetcode-judge-pass.md) | Kode ditampilkan sebagai jawaban untuk soal pemrograman. Saat pengujian selesai, tanda Accepted muncul bersama waktu eksekusi. | Dev Humor, Coding Beats |
| 56 | [`raytracing-wireframe-cube`](./STYLES/raytracing-wireframe-cube.md) | Kubus transparan dari garis perspektif berputar mengikuti tempo. Lirik dan kode berada di lapisan depan agar tetap terbaca. | EDM, Synthwave, Cyberpunk |
| 57 | [`vinyl-record-turntable`](./STYLES/vinyl-record-turntable.md) | Piringan hitam beralur berputar di bawah lengan pemutar. Lirik berganti mengikuti posisi lagu. | Lo-Fi, Jazzhop, R&B, Soul |
| 58 | [`git-merge-conflict`](./STYLES/git-merge-conflict.md) | Dua versi lirik bertemu dalam blok konflik Git. Penanda HEAD dan main memisahkan keduanya sebelum pilihan Accept Both muncul. | Breakup, Alt Rock, Indie |
| 59 | [`docker-compose-stack`](./STYLES/docker-compose-stack.md) | Daftar layanan Docker Compose menunjukkan kontainer yang sedang berjalan. Pesan dari tiap layanan bergulir di dekat cuplikan konfigurasi YAML. | Tech Reels, Hip-Hop, EDM |
| 60 | [`neofetch-system-card`](./STYLES/neofetch-system-card.md) | Logo dari karakter ASCII membuka kartu informasi ala Neofetch. Rincian lagu dan deretan contoh warna menggantikan informasi komputer. | Lo-Fi, Coding Beats, Chill |
| 61 | [`notion-minimal-doc`](./STYLES/notion-minimal-doc.md) | Halaman catatan bergaya Notion menempatkan lirik dalam kotak kutipan. Kode pendek menyatu dengan isi dokumen. | Acoustic, Study, Dream Pop |
| 62 | [`cyber-radar-sonar`](./STYLES/cyber-radar-sonar.md) | Garis radar berputar menyapu layar. Titik-titik sasaran menyala mengikuti ketukan di sekitar panel lirik. | Phonk, Techno, Trap, EDM |
| 63 | [`storybook-component-doc`](./STYLES/storybook-component-doc.md) | Lirik ditampilkan sebagai contoh komponen LyricCard di Storybook. Tabel properti dan cuplikan JSX memperlihatkan bagaimana kartu itu disusun. | Indie Pop, UI Design, R&B |
| 64 | [`matrix-audio-equalizer`](./STYLES/matrix-audio-equalizer.md) | Dua puluh empat kolom lampu naik dan turun mengikuti rentang frekuensi musik. Titik tertinggi bertahan sejenak sebelum ikut turun. | EDM, Synthwave, House |
| 65 | [`cyber-receipt-thermal`](./STYLES/cyber-receipt-thermal.md) | Setiap baris lirik tercetak bersama penanda waktunya seperti rincian belanja di struk kasir. Kode batang melengkapi bagian bawah kertas. | Indie Pop, Aesthetic, Lo-Fi |
| 66 | [`iphone-imessage-typing`](./STYLES/iphone-imessage-typing.md) | Percakapan tengah malam berlangsung dalam gelembung pesan ala iMessage. Tiga titik memberi jeda sebelum balasan berikutnya muncul. | R&B, Galau, Viral Reels |
| 67 | [`instagram-notes-lyric`](./STYLES/instagram-notes-lyric.md) | Sepotong lirik muncul di atas avatar seperti catatan singkat di Instagram. Pengukur irama mungil bergerak di dekatnya. | TikTok, IG Reels, Dream Pop |
| 68 | [`cursor-ai-composer`](./STYLES/cursor-ai-composer.md) | Panel asisten kode menyorot usulan perubahan dengan warna hijau. Lirik tampil bersama pilihan Accept All untuk menerima seluruh perubahan. | Dev Memes, Coding Beats |
| 69 | [`lyrics-karaoke-glow`](./STYLES/lyrics-karaoke-glow.md) | Setiap kata mendapat giliran disorot dengan bidang neon. Pergantian sorotan memandu pembaca bernyanyi mengikuti vokal. | TikTok, Phonk, EDM, Pop |
| 70 | [`iphone-notes-confession`](./STYLES/iphone-notes-confession.md) | Lirik terasa seperti pengakuan yang belum dikirim. Jam 02.17, kursor ketik, dan komentar kode melengkapi halaman catatan di ponsel. | Acoustic, Ballad, Galau |
| 71 | [`macro-cursor-zoom-type`](./STYLES/macro-cursor-zoom-type.md) | Kamera memperbesar teks hingga 1,48 kali lalu mengikuti ujung kursor. Penonton melihat huruf demi huruf terbentuk dari dekat. | Viral Reels, TikTok, Synth Pop |
| 72 | [`google-search-zoom`](./STYLES/google-search-zoom.md) | Kamera bergerak menyusuri kotak pencarian saat lirik diketik. Saran pencarian muncul di bawahnya mengikuti masukan terbaru. | TikTok, Dev Humor, Upbeat |
| 73 | [`typewriter-carriage-zoom`](./STYLES/typewriter-carriage-zoom.md) | Lembar kertas bergeser ke kiri setiap kali mesin tik mencetak huruf. Titik ketukan tetap mudah diikuti saat baris bertambah panjang. | Acoustic, Ballad, Folk |
| 74 | [`whatsapp-dark-chat`](./STYLES/whatsapp-dark-chat.md) | Lirik hadir sebagai pesan WhatsApp dalam mode gelap. Status mengetik, gelombang pesan suara, dan centang biru memberi jeda di antara balasan. | Galau, R&B, Viral Reels |
| 75 | [`capcut-3d-tilt-bounce`](./STYLES/capcut-3d-tilt-bounce.md) | Kartu kaca berayun hingga sisi-sisinya terlihat dari sudut berbeda. Setiap ketukan membuat kartu mendekat sebentar lalu memantul kembali. | Phonk, EDM, Hyperpop |
| 76 | [`tiktok-live-stream`](./STYLES/tiktok-live-stream.md) | Lirik tampil di tengah siaran langsung ala TikTok. Jumlah penonton berubah, komentar bergulir, dan ikon hati melayang ke atas. | TikTok, IG Reels, Pop |
| 77 | [`arc-browser-url-zoom`](./STYLES/arc-browser-url-zoom.md) | Kamera mendekati bilah perintah peramban. Potongan lirik diketik seperti bagian alamat situs di atas teks utama lagu. | Tech Reels, Synth Pop |
| 78 | [`handycam-rec-viewfinder`](./STYLES/handycam-rec-viewfinder.md) | Bingkai kamera video membatasi sudut gambar. Indikator REC, penghitung waktu, dan skala pembesaran bergerak selama pengambilan gambar. | Lo-Fi, City Pop, Nostalgia |
| 79 | [`instagram-close-friends`](./STYLES/instagram-close-friends.md) | Penanda hijau Close Friends muncul di bawah garis durasi Story. Lirik ditempelkan agak miring seperti stiker. | IG Reels, R&B, Dream Pop |
| 80 | [`spotify-wrapped-poster`](./STYLES/spotify-wrapped-poster.md) | Huruf besar bertumpuk di atas gradasi warna. Lencana persentase pendengar membuatnya tampak seperti poster rangkuman musik tahunan. | Pop, Year-End, TikTok |
| 81 | [`discord-cyber-dm`](./STYLES/discord-cyber-dm.md) | Pesan pribadi di Discord diselingi kartu Spotify yang menunjukkan lagu yang sedang diputar. Penanda mengetik muncul menjelang balasan. | Gaming, EDM, Phonk |
| 82 | [`sublime-minimap-zoom`](./STYLES/sublime-minimap-zoom.md) | Kamera mengikuti kursor dari dekat. Peta kecil di sisi kanan editor ikut bergulir agar posisi ketikan di seluruh dokumen tetap terlihat. | Coding Beats, Synthwave |
| 83 | [`kinetic-crash-zoom`](./STYLES/kinetic-crash-zoom.md) | Saat ketukan masuk, kamera mendadak mendekati lirik tebal lalu menjauh lagi. Tanda batas gambar di sudut memberi kesan rekaman mentah. | Phonk, Trap, Hype |
| 84 | [`cinema-pause-overlay`](./STYLES/cinema-pause-overlay.md) | Tampilan pemutar film membeku seolah penonton baru menekan jeda. Takarir kuning tetap terlihat bersama nomor musim dan episode. | Ballad, Editorial, Soundtrack |
| 85 | [`waveform-seekbar-zoom`](./STYLES/waveform-seekbar-zoom.md) | Batang gelombang suara menyala saat melewati garis penunjuk di tengah. Lirik dan cuplikan kode terlihat di bawahnya. | House, Rap, Electronic |
| 86 | [`sniper-hud-reticle`](./STYLES/sniper-hud-reticle.md) | Garis pembidik menyempit di sekitar lirik baru. Kamera memperbesar bagian itu hingga 2,8 kali sebelum berpindah ke baris berikutnya. | Phonk, Cyberpunk, Techno |
| 87 | [`figma-infinite-canvas`](./STYLES/figma-infinite-canvas.md) | Bidang desain bergeser di atas latar bertitik. Angka pembesaran memperlihatkan seberapa dekat kamera melihat teks di kanvas. | UI Design, Indie Pop |
| 88 | [`ai-slash-command-zoom`](./STYLES/ai-slash-command-zoom.md) | Kamera mendekati perintah /lyrics. Setelah perintah masuk, kilatan kecil mengawali kemunculan jawaban dan ketikan kode. | AI Reels, Dev Memes |
| 89 | [`instant-polaroid-frame`](./STYLES/instant-polaroid-frame.md) | Bingkai foto instan berayun perlahan saat warna mulai muncul di bidang gambar. Lirik bergaya tulisan tangan dan data kamera mengisi tepinya. | Acoustic, Memories, Folk |
| 90 | [`spatial-vision-glass`](./STYLES/spatial-vision-glass.md) | Jendela kaca melayang di depan terminal yang tampak kabur. Perbedaan ketajaman membuat lirik di depan terasa terpisah dari deretan kode. | Dream Pop, Future Bass |
| 91 | [`wrapped-aura-photo`](./STYLES/wrapped-aura-photo.md) | Foto sampul menempati posisi pertama di kartu lagu teratas. Lirik bertumpuk di dekat angka peringkat dan persentase pendengar. | Pop, R&B, Wrapped, Foto |
| 92 | [`wrapped-artist-persona`](./STYLES/wrapped-artist-persona.md) | Potret bundar dikelilingi lingkaran cahaya di bawah judul Sound Era. Tiga kartu kecil merangkum karakter musiknya dalam angka. | Indie Pop, TikTok, Wrapped |
| 93 | [`ios-lockscreen-player`](./STYLES/ios-lockscreen-player.md) | Foto menjadi latar layar kunci ponsel dengan jam 02.17. Lirik tampil sebagai notifikasi di atas kontrol pemutar musik. | Galau, R&B, Romantic |
| 94 | [`apple-music-sing-cover`](./STYLES/apple-music-sing-cover.md) | Foto yang sama tampil tajam sebagai sampul persegi dan samar sebagai latar. Setiap kata menyala bergantian mengikuti nyanyian. | Karaoke, Pop, Ballad |
| 95 | [`vogue-magazine-cover`](./STYLES/vogue-magazine-cover.md) | Potret memenuhi sampul majalah mode. Nomor edisi, judul besar, dan kode batang mengapit wajah seperti pada majalah cetak. | Editorial, Fashion, Hip-Hop |
| 96 | [`kpop-hologram-photocard`](./STYLES/kpop-hologram-photocard.md) | Foto menjadi kartu koleksi yang berayun dalam ruang tiga dimensi. Kilau warna pelangi bergeser mengikuti sudut kartu. | K-Pop, Pop, Fandom Edit |
| 97 | [`y2k-cyber-digicam`](./STYLES/y2k-cyber-digicam.md) | Foto terlihat melalui layar kamera digital era 2000-an. Kotak fokus hijau, informasi resolusi, dan cap tanggal mengelilingi gambar. | Y2K, Nostalgia, City Pop |
| 98 | [`kodak-film-contact`](./STYLES/kodak-film-contact.md) | Dua cetakan foto tersusun dalam pita film berlubang di kedua sisi. Nomor bingkai dan semburat cahaya hangat menemani lirik seperti takarir film. | Film, Acoustic, Indie Folk |
| 99 | [`scrapbook-ransom-collage`](./STYLES/scrapbook-ransom-collage.md) | Foto miring direkatkan dengan selotip di atas beberapa lapis kertas. Setiap kata terlihat seperti potongan dari halaman majalah yang berbeda. | Indie Pop, Alt, Collage |
| 100 | [`newspaper-front-headline`](./STYLES/newspaper-front-headline.md) | Lirik menjadi berita utama di halaman depan The Midnight Chronicle. Huruf serif besar dan foto berita membuatnya tampak seperti koran cetak. | Storytelling, Indie Rock |
| 101 | [`vinyl-gatefold-sleeve`](./STYLES/vinyl-gatefold-sleeve.md) | Piringan hitam menyembul dari sampul album bergambar foto. Alur di permukaannya terlihat saat piringan berputar mengikuti tempo. | Vinyl, Lo-Fi, Jazzhop |
| 102 | [`museum-gallery-plaque`](./STYLES/museum-gallery-plaque.md) | Sorot lampu mengarah ke foto berbingkai di dinding galeri. Lirik dicetak dengan huruf serif pada plakat keterangan karya. | Classical, Ambient, Fine Art |
| 103 | [`spotify-canvas-loop`](./STYLES/spotify-canvas-loop.md) | Foto memenuhi layar vertikal dan perlahan mendekat. Lirik tetap berada di bagian bawah agar bagian utama foto mudah dilihat. | Pop, Chill, Spotify Canvas |
| 104 | [`polaroid-clothesline-drop`](./STYLES/polaroid-clothesline-drop.md) | Foto instan berayun di tali jemuran, ditahan oleh penjepit kecil. Lirik di tepi bingkai tampak seperti pesan yang ditulis setelah foto dicetak. | Memories, Folk, Romantic |
| 105 | [`couple-chat-wallpaper`](./STYLES/couple-chat-wallpaper.md) | Foto diredupkan agar teks percakapan menonjol. Gelembung pesan tembus pandang muncul bergantian dari dua sisi layar. | Couple, Romantic, R&B |
| 106 | [`festival-tour-poster`](./STYLES/festival-tour-poster.md) | Tulisan World Tour membingkai foto panggung bersama kode batang tiket. Bagian refrein dicetak sebesar judul utama poster konser. | Rock, EDM, Live Tour |
| 107 | [`vhs-camcorder-memory`](./STYLES/vhs-camcorder-memory.md) | Foto terlihat seperti cuplikan kaset video dari tahun 1998. Tanda pemutaran dan takarir kuning meniru tampilan rekaman rumahan. | Retro 90s, Lo-Fi, Synthwave |
| 108 | [`cd-jewel-case-insert`](./STYLES/cd-jewel-case-insert.md) | Foto mengisi buklet di balik kotak CD bening. Engsel bergerigi dan punggung kotak tetap terlihat di sisi sampul. | Y2K, Alt Rock, 2000s |
| 109 | [`pinterest-moodboard-grid`](./STYLES/pinterest-moodboard-grid.md) | Potret, contoh warna, dan angka tempo tersusun dalam kisi vertikal. Penonton bisa melihat palet foto dan karakter musik dalam satu tampilan. | Aesthetic, Dream Pop, Indie |
| 110 | [`cinema-imax-poster`](./STYLES/cinema-imax-poster.md) | Foto menjadi gambar utama poster film. Kutipan lirik dicetak miring di atas deretan kredit kecil di bagian bawah. | Soundtrack, Cinematic, Epic |
| 111 | [`wrapped-orbit`](./STYLES/wrapped-orbit.md) | Dua lapis kelopak bergerigi berputar mengelilingi sampul bundar mengikuti ketukan. Di bawahnya, sorotan warna mengikuti kata yang sedang dinyanyikan. | dream pop, R&B, indie |
| 112 | [`wrapped-tempo`](./STYLES/wrapped-tempo.md) | Angka tempo berdenyut di tengah pita bergelombang. Gerak pita berubah mengikuti energi musik, sedangkan sorotan lirik mengikuti vokal. | EDM, house, synth pop |
| 113 | [`wrapped-echo`](./STYLES/wrapped-echo.md) | Kata yang sedang dinyanyikan dicetak berulang dalam huruf tebal dan garis luar. Baris lirik lengkap tetap terlihat di bawahnya. | rap, hooks, hyperpop |
| 114 | [`wrapped-triptych`](./STYLES/wrapped-triptych.md) | Satu foto dibagi menjadi tiga bidang. Tiap bidang bergeser seperti rana kamera, sementara kutipan lirik muncul di bawahnya. | nostalgia, acoustic, city pop |
| 115 | [`wrapped-story`](./STYLES/wrapped-story.md) | Satu video berganti tampilan secara otomatis. Orbit membuka dengan sampul, Tempo menonjolkan ketukan, Echo mengulang kata aktif, lalu Triptych menutup dengan tiga potongan foto. | recap, medley, reels |

## 8 Camera & Frame FX Universal (`--fx`)

Bisa digabung ke **semua 115 varian**: `none`, `typing-zoom` (kamera zoom & geser mengikuti ketikan), `keystroke-shake`, `beat-punch`, `gimbal-3d`, `rec-viewfinder` (overlay kamera REC), `iphone-frame` (bezel iPhone + Dynamic Island), dan `cinema-239` (bingkai letterbox 2.39:1).

## 40 Tema Warna ([`assets/themes.json`](./assets/themes.json))

- **Dev / IDE Palettes (16)**: `vscode-neon-tokyo`, `vscode-catppuccin`, `vscode-dracula`, `vscode-gruvbox`, `vscode-nord-frost`, `vscode-monokai-pro`, `code-terminal`, `vscode-rose-pine`, `vscode-kanagawa-wave`, `vscode-github-dark`, `vscode-one-dark-pro`, `vscode-ayu-mirage`, `vscode-solarized-osaka`, `vscode-everforest`, `vscode-synthwave-84`, `vscode-vesper-amber`
- **Wrapped, Editorial, Film & Lifestyle Mood Palettes (24)**: `cyberpunk-glitch`, `editorial-film`, `liquid-glass`, `vaporwave-crt`, `lofi-cassette`, `spotify-emerald-stage`, `imessage-midnight-blue`, `matcha-latte-zen`, `cherry-blossom-night`, `matrix-phosphor-green`, `amber-crt-vintage`, `crimson-velvet-noir`, `arctic-aurora-borealis`, `sunset-miami-drive`, `wrapped-acid-lime`, `wrapped-ultraviolet-aura`, `wrapped-tangerine-pop`, `vogue-ivory-noir`, `kodak-portra-warm`, `kpop-pastel-holo`, `y2k-chrome-silver`, `vinyl-warm-walnut`, `newspaper-ink-sepia`, `polaroid-golden-hour`

---

## Cara Pakai

### Opsi 1: Google Colab 1-Click (Disarankan untuk GPU Whisper)
Klik tombol di bawah, pilih **Runtime → T4 GPU**, isi judul lagu / upload MP3, pilih durasi, varian, dan tema, lalu jalankan. Notebook otomatis meng-clone repo `https://github.com/josskixg/lytune` tanpa perlu upload ZIP manual:

[![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/josskixg/lytune/blob/main/lytune_colab.ipynb)

### Opsi 2: Pasang & Update Sebagai Agent Skill (Antigravity / Claude Code / Opencode)

Cukup kirim prompt berikut ke AI agent kamu — baik untuk **install pertama kali** maupun **update ke versi terbaru** (agent akan mengikuti instruksi di `SKILL.md` secara otomatis tanpa perlu `git clone` manual):

```text
Baca https://raw.githubusercontent.com/josskixg/lytune/main/SKILL.md lalu ikuti instruksinya untuk install atau update skill Lytune.
```

### Opsi 3: Jalankan Lokal via CLI

#### Prasyarat
- **Python 3.10+** & **FFmpeg / FFprobe** di `PATH`
- Install paket Python:
  ```bash
  pip install numpy jsonschema playwright faster-whisper yt-dlp
  playwright install chromium
  ```

#### Pipeline Cepat (30 Detik)
```bash
# 1. Akuisisi audio & lirik .lrc (auto-search atau --input file.mp3)
python scripts/acquire_audio.py --query "Hindia - Evaluasi" --out ./work/media

# 2. Parse .lrc ke token kata + tempo vokal alami
python scripts/parse_lrc.py --lrc ./work/media/lyrics.lrc --out ./work/lyrics_tokens.json

# 3. Analisis BPM/energi & otomatis pilih jendela chorus 30 detik
python scripts/analyze_audio.py \
  --audio ./work/media/audio.mp3 \
  --lyrics ./work/lyrics_tokens.json \
  --title "Evaluasi" --artist "Hindia" \
  --variant vscode-cinema --theme vscode-neon-tokyo \
  --aspect 9:16 --clip-duration 30 \
  --out ./work/song_manifest.json

# 4. Kalibrasi & audit sinkronisasi vokal (wajib agar tidak meleset)
python scripts/sync_lyrics.py ./work/song_manifest.json --repace --audit
# Opsional: paksa sinkron ke vokal asli dengan Whisper (auto GPU/CPU)
# python scripts/sync_lyrics.py ./work/song_manifest.json --whisper-align --audio ./work/media/audio.mp3 --repace

# 5. Validasi manifest & render keyframe QA / MP4 30 detik
python scripts/validate_manifest.py ./work/song_manifest.json
python scripts/render_html_to_mp4.py --studio-dir ./assets/templates/html-studio --manifest ./work/song_manifest.json --audio ./work/media/audio.mp3 --out ./work/final_30s.mp4 --fps 30 --max-duration 30
```

#### Batch Compile Banyak Varian (30 Detik per Varian)
```bash
python scripts/render_variants.py \
  --studio-dir ./assets/templates/html-studio \
  --manifest ./work/song_manifest.json \
  --audio ./work/media/audio.mp3 \
  --out-dir ./work/variants_30s \
  --fps 30 --max-duration 30
```

---

## Struktur Proyek

```text
lytune/
├── SKILL.md                          # Instruksi utama Agent Skill
├── README.md                         # Dokumentasi & visual showcase
├── STYLES/                           # Panduan visual EN dan ID per style
├── STYLES.md                         # Panduan tiap varian, urutan adegan, dan watermark
├── lytune_colab.ipynb                # Notebook Google Colab (auto-clone repo)
├── docs/
│   └── variants_showcase.png         # Grid contoh varian visual
├── scripts/
│   ├── acquire_audio.py              # Input MP3 lokal / --url / auto-search LRCLIB + yt-dlp/iTunes
│   ├── parse_lrc.py                  # Parser LRC & teks polos ke token kata + speak_end vokal
│   ├── analyze_audio.py              # Analisis BPM/energi + O(N) 30s peak + beat auto-phrases
│   ├── sync_lyrics.py                # Audit, offset/anchor, repace, --energy-align offline & Whisper GPU
│   ├── validate_manifest.py          # Validasi JSON Schema, kontras, & --sync-skill-md / --check-catalogs
│   ├── render_html_to_mp4.py         # CDP fast Playwright (Vulkan/EGL + multi-worker) & Pillow+FFmpeg offline fallback
│   └── render_variants.py            # Parallel batch compiler 115 varian 30 detik
├── assets/
│   ├── variants.json                 # Katalog 115 varian layout visual
│   ├── themes.json                   # Katalog 40 tema warna & syntax palette
│   ├── manifest.schema.json          # JSON Schema resmi song_manifest.json
│   └── templates/
│       ├── html-studio/              # Multi-variant HTML5/CSS/Canvas studio engine
│       └── remotion-starter/         # Starter proyek video React/TypeScript Remotion
├── references/                       # Panduan arsitektur, tipografi, & troubleshooting
└── examples/                         # Contoh song_manifest.json & sample prompts
```

---

## Lisensi

Dirilis di bawah lisensi [MIT](./LICENSE.txt).
