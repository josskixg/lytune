(function () {
  const VARIANTS = [
    { id: "vscode-cinema", name: "VS Code Cinema", group: "Editors", theme: "vscode-neon-tokyo", desc: "The camera follows the typing cursor across a syntax-highlighted editor. The gutter shows edits and inline diagnostics mark the resolution. In the final shot, the camera pulls back to show the terminal pushing the commit.", indonesian: "Kamera mengikuti kursor saat kode diketik. Penanda di tepi editor memperlihatkan perubahan, lalu pesan diagnostik muncul di samping baris terakhir. Pada penutup, kamera mundur untuk memperlihatkan perintah git push di terminal.", tags: "indie pop romantic late-night coding emotional pop" },
    { id: "git-diff-story", name: "Git Diff", group: "Editors", theme: "vscode-dracula", desc: "Code-review diff view contrasting previous emotions (- red removed lines) against new realizations (+ green added lines), complete with commit hash header, diff counters, and 3D macro camera glide.", indonesian: "Kamera menyusuri perubahan lirik seperti saat meninjau kode. Baris lama dicoret merah, lalu baris penggantinya muncul dalam warna hijau.", tags: "breakup move-on reflective ballad alt rock" },
    { id: "terminal-cli-stream", name: "CLI Stream", group: "Retro", theme: "vscode-gruvbox", desc: "Full-screen zsh/tmux developer terminal streaming live commands, lyric stdout logs, animated ASCII progress bars, and real-time audio spectrum telemetry.", indonesian: "Perintah dan lirik mengalir di terminal seperti keluaran program. Deretan karakter menandai posisi lagu, sementara meter di sampingnya mengikuti keras lembutnya suara.", tags: "lo-fi chillhop hip-hop focus beats synth" },
    { id: "chat-compiler-split", name: "Split Output", group: "Lyrics", theme: "vscode-monokai-pro", desc: "Dual-pane vertical layout: top pane types poetic syntax-highlighted code in real time while the bottom live-preview pane renders bold kinetic display typography synced to every word and beat.", indonesian: "Layar terbagi dua. Saat kode diketik di bagian atas, kata-kata dari lirik yang sama bergerak dalam huruf besar di bawahnya.", tags: "upbeat pop chorus reels viral hooks R&B" },
    { id: "matrix-hacker-hud", name: "Matrix HUD", group: "Retro", theme: "cyberpunk-glitch", desc: "High-contrast CRT phosphor terminal with falling code rain, concentric beat-reactive radar rings, chromatic glitch bursts on kicks, and oversized monospace lyric statements.", indonesian: "Huruf dan angka berjatuhan di layar bergaya monitor tabung. Lingkaran radar berdenyut mengikuti irama, sesekali diselingi pergeseran warna.", tags: "phonk EDM cyberpunk hyperpop rap" },
    { id: "notebook-markdown", name: "Notebook Cells", group: "Lyrics", theme: "vscode-nord-frost", desc: "Jupyter-inspired notebook alternating compact code cells (In [n]:) with warm editorial serif/markdown rendered output cards (Out [n]:) that glide into focus smoothly.", indonesian: "Setiap bait menjadi satu sel di Jupyter Notebook. Kode masuk di bagian In, lalu lirik tampil sebagai hasilnya di bagian Out dengan huruf serif.", tags: "acoustic folk galau aesthetic study indie" },
    { id: "api-postman-response", name: "API Inspector", group: "Data", theme: "vscode-catppuccin", desc: "REST API client UI (POST /api/v1/feelings -> 200 OK) streaming live syntax-highlighted JSON lyric payloads, HTTP status badges, and beat-reactive latency telemetry.", indonesian: "Satu baris lirik dikirim seperti permintaan POST ke server. Setelah status 200 OK muncul, isi respons JSON terisi sedikit demi sedikit.", tags: "backend dev memes indie pop synth pop upbeat" },
    { id: "git-blame-timeline", name: "Commit Graph", group: "Editors", theme: "lofi-cassette", desc: "Vertical glowing Git branch graph (HEAD -> main) where each lyric lands as a timestamped commit node with short SHA hash, conventional tag, and smooth vertical scroll.", indonesian: "Riwayat Git menjadi garis waktu lagu. Setiap titik mewakili satu perubahan, dan titik yang menyala menandai lirik yang sedang dinyanyikan.", tags: "storytelling nostalgia indie rock reflective" },
    { id: "ai-chat-prompt", name: "Agent Stream", group: "Editors", theme: "vaporwave-crt", desc: "Modern AI assistant thread pairing a concise lyric prompt with a streaming syntax-highlighted code block, live token-speed indicator, and animated cursor.", indonesian: "Lirik muncul sebagai pertanyaan di ruang obrolan. Asisten pemrograman menjawabnya dengan mengetik kode sambil menampilkan kecepatan penulisan.", tags: "viral tech reels lo-fi coding modern pop synthwave" },
    { id: "spotify-code-card", name: "Glass Player", group: "Lyrics", theme: "liquid-glass", desc: "Frosted glass music player card with BPM-synced rotating vinyl ring, bold word-highlighted lyrics, audio visualizer bars, and a translucent floating poetic code pill.", indonesian: "Piringan hitam berputar mengikuti tempo di dalam pemutar musik tembus pandang. Potongan kode mengambang di dekat informasi lagu.", tags: "R&B dream pop chill mainstream reels ballad" },
    { id: "vim-neovim-zen", name: "Neovim", group: "Editors", theme: "vscode-catppuccin", desc: "Minimalist distraction-free Neovim buffer with relative line numbers, block modal cursor, floating lyric banner, and two-row lualine status bar.", indonesian: "Kursor kotak menandai posisi ketikan di editor Neovim. Nomor baris dihitung dari baris aktif, dengan informasi mode di dasar layar.", tags: "lo-fi ambient indie folk late-night coding chill" },
    { id: "docker-ci-pipeline", name: "Build Pipeline", group: "Data", theme: "vscode-neon-tokyo", desc: "GitHub Actions / Docker multi-stage build runner with 4-step live pipeline stepper, streaming timestamped build logs, and progress telemetry.", indonesian: "Lagu melewati empat tahap seperti proses pengujian dan rilis aplikasi. Penanda tahap berpindah seiring munculnya catatan proses baru.", tags: "electronic synth pop upbeat dev reels hip-hop" },
    { id: "sql-database-query", name: "SQL Results", group: "Data", theme: "vscode-nord-frost", desc: "Database client executing a live-typed SELECT query over feelings and rendering an interactive result grid with active row highlight and energy meter.", indonesian: "Perintah SQL diketik di atas tabel hasil. Baris lirik yang sedang diputar disorot dan dilengkapi pengukur energi suara.", tags: "indie pop storytelling backend memes groove" },
    { id: "debugger-stacktrace", name: "Debugger", group: "Editors", theme: "vscode-dracula", desc: "IDE step-debugger paused on active lyric breakpoints with live watch expression state, memory telemetry, and synchronized call-stack frames.", indonesian: "Lirik menjadi titik berhenti saat menelusuri program. Panel di samping kode memperlihatkan nilai variabel dan urutan pemanggilan fungsi.", tags: "breakup alt rock emotional pop reflective" },
    { id: "macos-spotlight-cmd", name: "Spotlight", group: "Lyrics", theme: "liquid-glass", desc: "Frosted-glass Spotlight/Raycast command palette modal featuring word-highlighted lyric search queries, live-typing action code, and shortcut hints.", indonesian: "Lirik diketik ke kolom pencarian tembus pandang ala Spotlight. Daftar di bawahnya menawarkan tindakan yang berkaitan dengan kode.", tags: "dream pop R&B modern pop aesthetic reels" },
    { id: "bsod-kernel-panic", name: "Kernel Panic", group: "Retro", theme: "cyberpunk-glitch", desc: "Theme-adaptive fatal exception crash screen with oversized chromatic glitch lyric statements, fault-address code registers, and core-dump progress.", indonesian: "Layar seolah mengalami kegagalan sistem. Warna huruf bergeser dan bilah kemajuan bergerak seakan komputer sedang menyimpan laporan kesalahan.", tags: "phonk hyperpop cyberpunk EDM trap" },
    { id: "slack-dev-thread", name: "Dev Thread", group: "Messages", theme: "vscode-monokai-pro", desc: "Engineering team channel thread where each lyric arrives as a live message with avatar badge, embedded code block, beat-reactive reactions, and typing indicator.", indonesian: "Bait lagu tersusun seperti percakapan tim di Slack. Avatar, balasan berupa kode, dan reaksi yang muncul mengikuti ketukan memberi petunjuk siapa yang sedang bicara.", tags: "indie pop upbeat dev humor storytelling" },
    { id: "audio-oscilloscope-ide", name: "Oscilloscope", group: "Music", theme: "vaporwave-crt", desc: "Dual-trace harmonic audio oscilloscope and 32-band spectrum canvas paired with bold word-highlighted lyrics and a live-coding TidalCycles/TS deck.", indonesian: "Dua gelombang suara dan 32 pita frekuensi bergerak bersama musik. Lirik tebal tetap terbaca di antara grafik dan baris kode.", tags: "synthwave electronic EDM city pop lo-fi" },
    { id: "kanban-sprint-board", name: "Sprint Board", group: "Editors", theme: "editorial-film", desc: "Editorial sprint tracker displaying each lyric as an active ticket card with priority badge, live-typed implementation snippet, and 3-lane sprint flow.", indonesian: "Lirik menjadi kartu tugas di papan proyek dengan tiga kolom. Setiap kartu memuat tanda prioritas dan cuplikan kode.", tags: "acoustic indie rock ballad study vibes" },
    { id: "retro-bios-boot", name: "BIOS Boot", group: "Retro", theme: "vscode-gruvbox", desc: "Double-bordered CRT Award BIOS POST screen with hardware diagnostics, [ OK ] / [LOAD] boot log lines, block cursor, and function-key footer.", indonesian: "Layar komputer lawas menampilkan pemeriksaan perangkat satu per satu. Penanda OK dan LOAD muncul di samping baris teks dengan kursor kotak.", tags: "chiptune retro vaporwave synth lo-fi" },
    { id: "chrome-devtools-network", name: "Network Log", group: "Data", theme: "vscode-neon-tokyo", desc: "Browser Network Inspector streaming POST /lyric requests with staggered waterfall timing bars, HTTP status telemetry, and live JSON/code response preview.", indonesian: "Baris lagu dicatat seperti permintaan jaringan di DevTools. Panjang dan posisi batang menunjukkan waktunya, sedangkan panel pratinjau memperlihatkan isi pesan.", tags: "synth pop indie pop dev memes electronic upbeat" },
    { id: "kubernetes-pod-monitor", name: "Pod Monitor", group: "Data", theme: "code-terminal", desc: "k9s cluster dashboard tracking live pod health, CPU/MEM beat pulses, and streaming kubectl logs paired with syntax-highlighted lyric code.", indonesian: "Tabel Kubernetes menampilkan kondisi tiap pod. Di bawahnya, keluaran perintah kubectl terus bergulir seiring pergantian lirik.", tags: "hip-hop techno cyberpunk coding beats trap" },
    { id: "figma-design-inspect", name: "Design Inspect", group: "Editors", theme: "liquid-glass", desc: "Interactive design canvas featuring corner selection handles, redline bounding dimensions, word-highlighted lyric typography, and a Dev Mode CSS/code drawer.", indonesian: "Lirik dipilih seperti objek desain di Figma. Titik pegangan dan garis ukuran membingkai teks, lengkap dengan panel pemeriksaan properti.", tags: "dream pop R&B modern pop aesthetic reels UI design" },
    { id: "regex-live-matcher", name: "Regex Matcher", group: "Editors", theme: "vscode-dracula", desc: "Live regular expression debugger highlighting matched lyric tokens in glowing accent pills alongside captured groups and executable code statements.", indonesian: "Pencocok pola menyorot bagian lirik yang sesuai dengan ekspresi reguler. Hasilnya dipisah ke dalam kelompok agar tiap potongan kata mudah dikenali.", tags: "indie pop rap alt rock lyrical upbeat" },
    { id: "htop-system-monitor", name: "Process Monitor", group: "Retro", theme: "vscode-gruvbox", desc: "ASCII system resource monitor with 4 beat-reactive telemetry meters (CPU0, CPU1, BEAT, SYNC), active lyric banner, and live process table.", indonesian: "Empat meter di bagian atas monitor Linux bergerak mengikuti musik. Daftar proses di bawahnya ikut berubah saat lagu berjalan.", tags: "lo-fi chillhop focus beats synth deep house" },
    { id: "github-contrib-heatmap", name: "Contribution Map", group: "Editors", theme: "vscode-catppuccin", desc: "Developer profile heatmap with a deterministic 16x7 beat-reactive contribution grid, streak telemetry, and a pinned lyric commit card.", indonesian: "Petak kontribusi GitHub menyala mengikuti ketukan. Di dekat kisi berukuran 16 × 7 itu, sebuah kartu menampilkan lirik sebagai pesan commit.", tags: "indie folk late-night coding lo-fi reflective pop" },
    { id: "markdown-docs-preview", name: "MDX Preview", group: "Lyrics", theme: "editorial-film", desc: "Dual-pane documentation editor pairing raw MDX markdown & fenced code above with warm rendered serif editorial typography and a hairline progress bar below.", indonesian: "Bagian atas memperlihatkan cara menulis bait dalam Markdown. Di bawahnya, teks yang sama tampil seperti halaman buku dengan huruf serif dan warna hangat.", tags: "acoustic ballad galau folk study vibes" },
    { id: "apple-music-code-stage", name: "Music Stage", group: "Lyrics", theme: "liquid-glass", desc: "Full-bleed focus lyric stage with softly faded previous/next lines framing oversized word-by-word highlighted lyrics and a minimalist floating code ticker.", indonesian: "Sorotan berpindah dari kata ke kata di panggung lirik ala Apple Music. Potongan kode tetap terlihat dalam kotak kecil di dekat lirik.", tags: "R&B pop ballad mainstream reels dream pop" },
    { id: "hex-memory-dumper", name: "Hex Dump", group: "Retro", theme: "cyberpunk-glitch", desc: "Low-level memory inspector decoding active lyric characters into live hex offsets, byte pairs, ASCII columns, and assembly/code instructions.", indonesian: "Teks lagu ditampilkan seperti isi memori komputer. Deretan angka heksadesimal bisa dibandingkan langsung dengan karakter di kolom ASCII.", tags: "phonk EDM cyberpunk industrial hyperpop" },
    { id: "circuit-pcb-trace", name: "PCB Trace", group: "Retro", theme: "vscode-nord-frost", desc: "Deterministic 45-degree copper trace and via network animated with beat signal pulses around a central microchip displaying lyrics and embedded code.", indonesian: "Pulsa cahaya menyusuri jalur tembaga di papan sirkuit. Semua jalur mengarah ke cip di tengah yang memuat lirik.", tags: "electronic synthwave techno ambient minimal" },
    { id: "npm-package-installer", name: "Package Install", group: "Retro", theme: "vscode-monokai-pro", desc: "CLI dependency resolver rendering each lyric phrase as an installed package node in an ASCII tree with live spinner, package card, and timing stats.", indonesian: "Setiap baris lagu menjadi paket yang dipasang lewat npm. Susunan bercabang memperlihatkan hubungan antarpaket seiring proses berjalan.", tags: "dev humor indie pop lo-fi coding upbeat" },
    { id: "websocket-packet-sniffer", name: "WebSocket", group: "Data", theme: "vscode-neon-tokyo", desc: "Real-time bidirectional socket inspector alternating outgoing/incoming lyric frames with expanded payload telemetry and live typing code.", indonesian: "Setiap pesan WebSocket ditandai panah masuk atau keluar. Isi pesan ikut berubah saat lirik beralih ke baris berikutnya.", tags: "synth pop electronic hyperpop tech reels" },
    { id: "swagger-openapi-spec", name: "OpenAPI", group: "Data", theme: "vscode-catppuccin", desc: "Interactive GraphQL query editor typing structured lyric queries on top while streaming glowing JSON + display lyric responses below.", indonesian: "Kode permintaan API muncul di panel editor. Lirik ditampilkan dalam kartu respons dengan status 200 OK.", tags: "indie pop modern pop R&B lo-fi" },
    { id: "cassette-tape-deck", name: "Cassette", group: "Music", theme: "lofi-cassette", desc: "Warm retro cassette deck with dual BPM-synced spinning reels, printed track label, 16-bar VU meter, and floating code ticker strip.", indonesian: "Dua gulungan pita kaset berputar mengikuti tempo. Jarum pengukur volume bergerak di dekat potongan kode yang memanjang di tepi pemutar.", tags: "lo-fi chillhop jazzhop nostalgia city pop" },
    { id: "shader-audio-orb", name: "Audio Orb", group: "Music", theme: "vaporwave-crt", desc: "Concentric wireframe audio orb with radial beat-reactive spikes on canvas paired with centered word-highlighted lyrics and a floating code pill.", indonesian: "Bola dari jaring garis berubah mengikuti suara. Garis-garis memancar keluar setiap kali ketukan masuk, dengan potongan kode mengambang di dekatnya.", tags: "synthwave EDM vaporwave dream pop ambient" },
    { id: "redis-cache-monitor", name: "Redis Cache", group: "Data", theme: "vscode-dracula", desc: "In-memory Redis server monitor displaying hit-rate telemetry, active key/TTL inspection, and streaming MONITOR lyric commands.", indonesian: "Tampilan Redis memperlihatkan kunci yang sedang dibaca, sisa masa berlakunya, dan persentase data yang ditemukan. Perintah baru terus muncul di bagian MONITOR.", tags: "indie pop synth pop dev memes lo-fi coding electronic" },
    { id: "terraform-plan-diff", name: "Terraform Plan", group: "Data", theme: "vscode-catppuccin", desc: "Infrastructure-as-code plan view rendering each lyric as a live-typed HCL resource block with resource change summary and apply progress.", indonesian: "Rencana perubahan infrastruktur ditulis dalam blok kode Terraform. Bilah kemajuan menunjukkan sejauh mana perubahan itu sudah diterapkan.", tags: "breakup move-on reflective storytelling alt rock" },
    { id: "blender-node-graph", name: "Node Graph", group: "Editors", theme: "cyberpunk-glitch", desc: "Visual shader node network with glowing cubic Bezier wires and beat signal pulses connecting Audio Input, Lyric Shader, and Code Output nodes.", indonesian: "Kotak-kotak pengolah warna tersambung lewat kabel melengkung seperti di Blender. Cahaya merambat di sepanjang kabel saat ketukan masuk.", tags: "EDM cyberpunk hyperpop synthwave electronic" },
    { id: "ascii-donut-terminal", name: "ASCII Donut", group: "Music", theme: "code-terminal", desc: "Real-time deterministic 3D ASCII donut rotating to the track's BPM and energy alongside bold lyric readouts and syntax-highlighted code.", indonesian: "Karakter terminal membentuk donat tiga dimensi yang berputar mengikuti tempo. Lirik dan kode muncul di sekitar bentuk itu.", tags: "chiptune lo-fi techno coding beats retro" },
    { id: "polaroid-exif-frame", name: "EXIF Frame", group: "Lyrics", theme: "editorial-film", desc: "Darkroom matte frame pairing warm editorial serif lyrics with camera EXIF exposure telemetry, film frame counter, and poetic code strip.", indonesian: "Lirik dicetak dengan huruf serif pada bingkai foto 35 mm. Data kamera dan baris kode di tepinya memberi kesan lembar cetak dari kamar gelap.", tags: "acoustic folk ballad galau nostalgia" },
    { id: "drum-machine-sequencer", name: "Step Sequencer", group: "Music", theme: "lofi-cassette", desc: "Hardware drum machine grid with a 4x16 beat-synced step matrix, sweeping playhead, LCD lyric screen, and live code bar.", indonesian: "Empat baris tombol membagi pola drum menjadi 16 langkah. Penanda waktu menyapu tombol yang menyala sesuai irama.", tags: "hip-hop chillhop lo-fi trap electronic" },
    { id: "stock-ticker-bloomberg", name: "Stock Ticker", group: "Data", theme: "vscode-gruvbox", desc: "Financial quant dashboard with live energy/beat area sparkline chart, order-book tick feed, headline lyric, and code formula.", indonesian: "Lirik disajikan seperti kabar pasar di terminal bursa. Grafik harga, daftar pesanan, dan rumus berubah bersama musik.", tags: "phonk upbeat rap hype dev humor" },
    { id: "macos-notification-stack", name: "Notifications", group: "Messages", theme: "liquid-glass", desc: "Lockscreen clock header with stacked frosted-glass notification cards expanding the active lyric and embedded syntax-highlighted code.", indonesian: "Notifikasi bertumpuk di bawah jam layar kunci. Salah satu kartu kaca buram membuka lebih lebar untuk menampilkan kode.", tags: "R&B dream pop modern pop late-night reels" },
    { id: "github-pr-checks", name: "PR Checks", group: "Editors", theme: "vscode-neon-tokyo", desc: "Pull Request merge card tracking 4 live CI status checks, active lyric PR title, typing implementation snippet, and merge readiness badge.", indonesian: "Empat pemeriksaan berjalan di kartu pull request GitHub. Statusnya berubah hingga tombol penggabungan kode siap digunakan.", tags: "indie rock upbeat pop dev reels storytelling" },
    { id: "gameboy-pixel-hud", name: "Pixel RPG", group: "Retro", theme: "vscode-gruvbox", desc: "Handheld RPG battle HUD with HP/MP energy bars, classic dialogue box featuring word-highlighted lyrics, and an [EQUIP CODE] panel.", indonesian: "Lirik muncul di kotak dialog permainan 8-bit. Bilah nyawa dan energi mendampingi pilihan untuk memasang kode sebagai perlengkapan.", tags: "chiptune indie pop retro gaming lo-fi" },
    { id: "ssh-server-motd", name: "SSH Login", group: "Retro", theme: "vscode-nord-frost", desc: "Clean remote SSH login banner with system MOTD telemetry strip, featured lyric quote card, and live typing shell prompt.", indonesian: "Terminal menyambut pengguna yang baru masuk melalui SSH. Di sela informasi sistem dan baris perintah, lirik tampil sebagai pesan pembuka.", tags: "chill ambient focus beats indie folk lo-fi" },
    { id: "piano-roll-midi", name: "Piano Roll", group: "Music", theme: "vaporwave-crt", desc: "Digital audio workstation piano roll scrolling deterministic MIDI notes across a glowing playhead paired with bold lyrics and live code.", indonesian: "Balok nada MIDI bergeser melewati garis penunjuk yang menyala. Posisi tiap balok memperlihatkan tinggi nada seperti di editor musik.", tags: "synthwave city pop electronic EDM pop" },
    { id: "qr-matrix-badge", name: "Matrix Pass", group: "Retro", theme: "vscode-monokai-pro", desc: "Futuristic digital pass card featuring a deterministic 11x11 data-matrix grid hashed from each lyric line alongside code barcode telemetry.", indonesian: "Baris lagu menjadi kartu akses dengan pola kotak 11 × 11. Teks yang sama selalu menghasilkan pola yang sama.", tags: "hyperpop cyberpunk phonk upbeat electronic" },
    { id: "browser-console-repl", name: "Console REPL", group: "Retro", theme: "vscode-dracula", desc: "Live browser console REPL alternating evaluated code inputs and lyric string outputs with energy diagnostic badges.", indonesian: "Konsol peramban memperlihatkan percakapan singkat antara kode dan lagu. Satu perintah masuk, lalu lirik muncul sebagai nilai yang dikembalikan.", tags: "indie pop dev humor lo-fi coding synth pop" },
    { id: "zen-typewriter-minimal", name: "Zen Type", group: "Lyrics", theme: "editorial-film", desc: "Generous-whitespace editorial Swiss layout with thin timestamp header, centered word-highlighted lyric, hairline progress, and quiet code line.", indonesian: "Ruang kosong yang luas dan garis tipis mengarahkan mata ke kata yang sedang diketik. Kode hadir dalam ukuran kecil agar lirik tetap menonjol.", tags: "acoustic ambient ballad study vibes indie" },
    { id: "wireshark-packet-trace", name: "Packet Trace", group: "Data", theme: "vscode-solarized-osaka", desc: "Live network protocol dissector table with color-coded frame rows, hex/ASCII payload pane, and streaming lyric TCP segments.", indonesian: "Tabel bergaya Wireshark mencatat paket yang lewat. Panel di bawahnya mengurai lirik menjadi angka heksadesimal dan karakter ASCII.", tags: "electronic cyberpunk tech reels techno synth pop" },
    { id: "grafana-metrics-panel", name: "Metrics", group: "Data", theme: "vscode-ayu-mirage", desc: "Dark observability dashboard with live latency/BPM stat cards, beat-reactive time-series area graph, and PromQL lyric annotations.", indonesian: "Musik dipantau lewat panel bergaya Grafana. Kartu angka, grafik berwarna, dan kueri PromQL berbagi tempat dengan lirik.", tags: "synthwave dev memes indie pop deep house upbeat" },
    { id: "win95-desktop-dialog", name: "Windows 95", group: "Retro", theme: "vscode-synthwave-84", desc: "Nostalgic beveled pixel OS dialog box over teal desktop grid featuring classic title bar, warning/lyric message, and live code textbox.", indonesian: "Lirik menjadi pesan peringatan di jendela bergaya Windows 95. Bingkai timbul, sudut piksel, dan bilah kode melengkapi tampilannya.", tags: "vaporwave chiptune retro lo-fi city pop" },
    { id: "cinema-letterbox-sub", name: "Letterbox", group: "Lyrics", theme: "vscode-vesper-amber", desc: "2.39:1 matte letterbox film stage with subtle vignette grain, serif widescreen subtitles, camera timecode, and minimalist bottom code bar.", indonesian: "Bidang gambar lebar 2,39 banding 1 diapit dua bilah hitam. Lirik muncul sebagai takarir berhuruf serif, dengan kode di bagian bawah.", tags: "ballad editorial indie folk acoustic film score" },
    { id: "leetcode-judge-pass", name: "Online Judge", group: "Editors", theme: "vscode-one-dark-pro", desc: "Competitive programming judge UI executing syntax-highlighted lyric solutions against beat testcases with glowing Accepted (0ms) verdict pills.", indonesian: "Kode ditampilkan sebagai jawaban untuk soal pemrograman. Saat pengujian selesai, tanda Accepted muncul bersama waktu eksekusi.", tags: "dev humor coding beats upbeat pop synth pop lo-fi" },
    { id: "raytracing-wireframe-cube", name: "Wireframe Cube", group: "Music", theme: "arctic-aurora-borealis", desc: "Real-time 3D perspective wireframe cube rotating smoothly to BPM and beat energy inside a sci-fi viewport with kinetic lyrics and code.", indonesian: "Kubus transparan dari garis perspektif berputar mengikuti tempo. Lirik dan kode berada di lapisan depan agar tetap terbaca.", tags: "EDM synthwave cyberpunk electronic hyperpop" },
    { id: "vinyl-record-turntable", name: "Turntable", group: "Music", theme: "sunset-miami-drive", desc: "Realistic rotating vinyl platter with concentric grooves, angled tonearm tracking progress, word-synced lyrics, and compact code tag.", indonesian: "Piringan hitam beralur berputar di bawah lengan pemutar. Lirik berganti mengikuti posisi lagu.", tags: "lo-fi jazzhop R&B city pop soul" },
    { id: "git-merge-conflict", name: "Merge Conflict", group: "Editors", theme: "vscode-github-dark", desc: "Interactive merge conflict block contrasting <<<<<<< HEAD emotion with >>>>>>> main lyric resolution and glowing Accept Both action strip.", indonesian: "Dua versi lirik bertemu dalam blok konflik Git. Penanda HEAD dan main memisahkan keduanya sebelum pilihan Accept Both muncul.", tags: "breakup alt rock emo move-on indie rock" },
    { id: "docker-compose-stack", name: "Compose Stack", group: "Data", theme: "vscode-kanagawa-wave", desc: "Multi-container orchestration feed streaming healthy service containers, live stdout lyric logs, and compose YAML snippets.", indonesian: "Daftar layanan Docker Compose menunjukkan kontainer yang sedang berjalan. Pesan dari tiap layanan bergulir di dekat cuplikan konfigurasi YAML.", tags: "tech reels electronic hip-hop focus beats" },
    { id: "neofetch-system-card", name: "Neofetch", group: "Retro", theme: "vscode-everforest", desc: "Classic terminal system summary with glowing ASCII art badge, key-value track/BPM stats, palette color blocks, and lyric shell prompt.", indonesian: "Logo dari karakter ASCII membuka kartu informasi ala Neofetch. Rincian lagu dan deretan contoh warna menggantikan informasi komputer.", tags: "lo-fi coding beats ambient indie folk chill" },
    { id: "notion-minimal-doc", name: "Notion", group: "Lyrics", theme: "vscode-rose-pine", desc: "Clean knowledge-base page card with cover accent bar, callout quote block for word-synced lyrics, and inline syntax-highlighted code block.", indonesian: "Halaman catatan bergaya Notion menempatkan lirik dalam kotak kutipan. Kode pendek menyatu dengan isi dokumen.", tags: "acoustic study vibes dream pop galau aesthetic" },
    { id: "cyber-radar-sonar", name: "Sonar", group: "Music", theme: "matrix-phosphor-green", desc: "Rotating green/cyan tactical radar sweep on canvas pinging deterministic beat targets alongside bold HUD lyrics and code telemetry.", indonesian: "Garis radar berputar menyapu layar. Titik-titik sasaran menyala mengikuti ketukan di sekitar panel lirik.", tags: "phonk techno EDM trap cyberpunk" },
    { id: "storybook-component-doc", name: "Storybook", group: "Editors", theme: "cherry-blossom-night", desc: "Frontend component workshop showcasing a live-rendered LyricCard preview canvas paired with interactive props table and JSX code snippet.", indonesian: "Lirik ditampilkan sebagai contoh komponen LyricCard di Storybook. Tabel properti dan cuplikan JSX memperlihatkan bagaimana kartu itu disusun.", tags: "indie pop modern pop R&B UI design upbeat" },
    { id: "matrix-audio-equalizer", name: "LED Spectrum", group: "Music", theme: "vscode-synthwave-84", desc: "24-band segmented vintage LED graphic equalizer with falling peak-hold caps driving kinetic lyrics and live DSP code.", indonesian: "Dua puluh empat kolom lampu naik dan turun mengikuti rentang frekuensi musik. Titik tertinggi bertahan sejenak sebelum ikut turun.", tags: "EDM synthwave house hip-hop phonk" },
    { id: "cyber-receipt-thermal", name: "Receipt", group: "Lyrics", theme: "amber-crt-vintage", desc: "Stylized perforated digital receipt printing itemized lyric timestamps, beat subtotal, checksum barcode, and monospace code footer.", indonesian: "Setiap baris lirik tercetak bersama penanda waktunya seperti rincian belanja di struk kasir. Kode batang melengkapi bagian bawah kertas.", tags: "indie pop aesthetic reels R&B lo-fi modern pop" },
    { id: "iphone-imessage-typing", name: "iMessage", group: "Messages", theme: "imessage-midnight-blue", desc: "Authentic iOS midnight message thread with glowing outgoing bubbles, animated 3-dot typing indicator, Delivered timestamp, and bottom code reaction bar.", indonesian: "Percakapan tengah malam berlangsung dalam gelembung pesan ala iMessage. Tiga titik memberi jeda sebelum balasan berikutnya muncul.", tags: "R&B galau viral reels indie pop late-night" },
    { id: "instagram-notes-lyric", name: "Instagram Notes", group: "Messages", theme: "matcha-latte-zen", desc: "Floating frosted-glass thought bubble hovering above a glowing avatar ring with live equalizer bars, bold centered lyric, and subtle code footer.", indonesian: "Sepotong lirik muncul di atas avatar seperti catatan singkat di Instagram. Pengukur irama mungil bergerak di dekatnya.", tags: "TikTok IG Reels indie pop dream pop acoustic" },
    { id: "cursor-ai-composer", name: "AI Composer", group: "Editors", theme: "spotify-emerald-stage", desc: "Modern AI IDE Composer card pairing agent thought chips, glowing green diff patches, Accept All pill, and kinetic lyric headline.", indonesian: "Panel asisten kode menyorot usulan perubahan dengan warna hijau. Lirik tampil bersama pilihan Accept All untuk menerima seluruh perubahan.", tags: "dev memes coding beats synth pop upbeat tech reels" },
    { id: "lyrics-karaoke-glow", name: "Karaoke Glow", group: "Lyrics", theme: "crimson-velvet-noir", desc: "Oversized centered kinetic word-by-word typography highlighting each spoken word in a glowing accent pill with a quiet code bar below.", indonesian: "Setiap kata mendapat giliran disorot dengan bidang neon. Pergantian sorotan memandu pembaca bernyanyi mengikuti vokal.", tags: "TikTok phonk EDM pop chorus hooks" },
    { id: "iphone-notes-confession", name: "Notes", group: "Messages", theme: "editorial-film", desc: "Minimalist dark iOS Notes editor stamped Today at 02:17 AM typing raw midnight confessions with blinking yellow cursor and code comment strip.", indonesian: "Lirik terasa seperti pengakuan yang belum dikirim. Jam 02.17, kursor ketik, dan komentar kode melengkapi halaman catatan di ponsel.", tags: "acoustic ballad sad vibes folk storytelling" },
    { id: "macro-cursor-zoom-type", name: "Macro Cursor", group: "Editors", theme: "vscode-neon-tokyo", desc: "Macro 3D camera zooming 1.48x and panning left-to-right tracking every typed character and neon block caret before pulling back cleanly.", indonesian: "Kamera memperbesar teks hingga 1,48 kali lalu mengikuti ujung kursor. Penonton melihat huruf demi huruf terbentuk dari dekat.", tags: "viral reels TikTok indie pop coding beats synth pop" },
    { id: "google-search-zoom", name: "Search", group: "Editors", theme: "vscode-github-dark", desc: "Close-up panning across a glowing search bar typing out each lyric with live autocomplete suggestion chips and code query.", indonesian: "Kamera bergerak menyusuri kotak pencarian saat lirik diketik. Saran pencarian muncul di bawahnya mengikuti masukan terbaru.", tags: "TikTok dev humor pop upbeat viral edits" },
    { id: "typewriter-carriage-zoom", name: "Typewriter", group: "Lyrics", theme: "editorial-film", desc: "Warm editorial paper sheet gliding horizontally like a vintage mechanical typewriter carriage with ink-stamp bounce and monospace footnote.", indonesian: "Lembar kertas bergeser ke kiri setiap kali mesin tik mencetak huruf. Titik ketukan tetap mudah diikuti saat baris bertambah panjang.", tags: "acoustic folk ballad storytelling indie" },
    { id: "whatsapp-dark-chat", name: "WhatsApp", group: "Messages", theme: "spotify-emerald-stage", desc: "Dark WhatsApp conversation with mengetik indicator, beat-reactive voice-note waveform pill, outgoing green bubble with blue ticks, and code bar.", indonesian: "Lirik hadir sebagai pesan WhatsApp dalam mode gelap. Status mengetik, gelombang pesan suara, dan centang biru memberi jeda di antara balasan.", tags: "galau R&B viral reels Indonesian pop late-night" },
    { id: "capcut-3d-tilt-bounce", name: "Tilt & Bounce", group: "Lyrics", theme: "vscode-synthwave-84", desc: "Floating glossy 3D lyric card swinging through perspective rotateX/rotateY angles with beat-synced zoom punch and layered glow.", indonesian: "Kartu kaca berayun hingga sisi-sisinya terlihat dari sudut berbeda. Setiap ketukan membuat kartu mendekat sebentar lalu memantul kembali.", tags: "phonk EDM TikTok edits chorus hooks hyperpop" },
    { id: "tiktok-live-stream", name: "Live Stream", group: "Messages", theme: "crimson-velvet-noir", desc: "Vertical LIVE stream frame with viewer counter pill, scrolling translucent comments, zoomed pinned lyric box, and floating hearts.", indonesian: "Lirik tampil di tengah siaran langsung ala TikTok. Jumlah penonton berubah, komentar bergulir, dan ikon hati melayang ke atas.", tags: "TikTok IG Reels pop EDM live vibes" },
    { id: "arc-browser-url-zoom", name: "Address Bar", group: "Editors", theme: "cherry-blossom-night", desc: "Floating browser command bar zooming in and panning across https://lytune.dev/ slugs as lyrics type above a glass stage card.", indonesian: "Kamera mendekati bilah perintah peramban. Potongan lirik diketik seperti bagian alamat situs di atas teks utama lagu.", tags: "tech reels synth pop indie UI showcase" },
    { id: "handycam-rec-viewfinder", name: "Handycam", group: "Lyrics", theme: "amber-crt-vintage", desc: "Retro optical viewfinder with corner focus brackets, blinking red REC dot, battery HUD, dynamic 1.0x-2.4x zoom slider, and lyric subtitle.", indonesian: "Bingkai kamera video membatasi sudut gambar. Indikator REC, penghitung waktu, dan skala pembesaran bergerak selama pengambilan gambar.", tags: "lo-fi city pop nostalgia vaporwave indie rock" },
    { id: "instagram-close-friends", name: "Close Friends", group: "Messages", theme: "liquid-glass", desc: "Multi-segment IG Story progress bars, green Close Friends star badge, tilted frosted lyric sticker with word-pop, and code reply bar.", indonesian: "Penanda hijau Close Friends muncul di bawah garis durasi Story. Lirik ditempelkan agak miring seperti stiker.", tags: "IG Reels R&B indie pop dream pop galau" },
    { id: "spotify-wrapped-poster", name: "Wrapped Poster", group: "Wrapped", theme: "sunset-miami-drive", desc: "Vibrant dual-gradient aura orb backdrop with stacked bold poster typography, TOP 0.01% TRACK badge, and monospace code receipt strip.", indonesian: "Huruf besar bertumpuk di atas gradasi warna. Lencana persentase pendengar membuatnya tampak seperti poster rangkuman musik tahunan.", tags: "pop dance year-end TikTok upbeat" },
    { id: "discord-cyber-dm", name: "Discord DM", group: "Messages", theme: "vscode-one-dark-pro", desc: "Dark Discord channel pairing a live Listening to Track Rich Presence embed card with typing indicator and syntax-highlighted code block.", indonesian: "Pesan pribadi di Discord diselingi kartu Spotify yang menunjukkan lagu yang sedang diputar. Penanda mengetik muncul menjelang balasan.", tags: "gaming dev memes EDM phonk lo-fi" },
    { id: "sublime-minimap-zoom", name: "Minimap", group: "Editors", theme: "vscode-ayu-mirage", desc: "Close-up zoomed editor panning smoothly with the glowing caret alongside a live scrolling code minimap rail on the right.", indonesian: "Kamera mengikuti kursor dari dekat. Peta kecil di sisi kanan editor ikut bergulir agar posisi ketikan di seluruh dokumen tetap terlihat.", tags: "coding beats synthwave lo-fi ambient" },
    { id: "kinetic-crash-zoom", name: "Crash Zoom", group: "Lyrics", theme: "cyberpunk-glitch", desc: "High-impact chorus frame with rhythmic focal-length zoom punches, RAW 60FPS corner crop marks, and slammed bold lyric typography.", indonesian: "Saat ketukan masuk, kamera mendadak mendekati lirik tebal lalu menjauh lagi. Tanda batas gambar di sudut memberi kesan rekaman mentah.", tags: "phonk trap EDM rock chorus hype" },
    { id: "cinema-pause-overlay", name: "Paused Film", group: "Lyrics", theme: "vscode-vesper-amber", desc: "Darkened cinematic streaming pause overlay with S01:E07 title badge, warm yellow italic film subtitle, red scrub bar, and code line.", indonesian: "Tampilan pemutar film membeku seolah penonton baru menekan jeda. Takarir kuning tetap terlihat bersama nomor musim dan episode.", tags: "ballad editorial sad vibes soundtrack indie" },
    { id: "waveform-seekbar-zoom", name: "Waveform", group: "Music", theme: "arctic-aurora-borealis", desc: "Dense 36-bar interactive audio waveform lighting up cleanly across a center playhead above bold synced lyrics and live code.", indonesian: "Batang gelombang suara menyala saat melewati garis penunjuk di tengah. Lirik dan cuplikan kode terlihat di bawahnya.", tags: "house electronic rap hip-hop pop" },
    { id: "sniper-hud-reticle", name: "Reticle", group: "Retro", theme: "matrix-phosphor-green", desc: "Contracting tactical reticle brackets locking and zooming onto each new lyric line with live ZOOM 2.8x telemetry and coordinates.", indonesian: "Garis pembidik menyempit di sekitar lirik baru. Kamera memperbesar bagian itu hingga 2,8 kali sebelum berpindah ke baris berikutnya.", tags: "phonk cyberpunk techno trap gaming" },
    { id: "figma-infinite-canvas", name: "Infinite Canvas", group: "Editors", theme: "vscode-rose-pine", desc: "Dotted design canvas with 164% zoom badge smoothly panning onto an active selection artboard frame paired with JSX lyric code.", indonesian: "Bidang desain bergeser di atas latar bertitik. Angka pembesaran memperlihatkan seberapa dekat kamera melihat teks di kanvas.", tags: "UI design dream pop indie pop modern reels" },
    { id: "ai-slash-command-zoom", name: "Slash Command", group: "Editors", theme: "imessage-midnight-blue", desc: "Dark editor zooming closely onto a typed /lyrics slash command chip expanding an AI sparkle output card and syntax-highlighted code.", indonesian: "Kamera mendekati perintah /lyrics. Setelah perintah masuk, kilatan kecil mengawali kemunculan jawaban dan ketikan kode.", tags: "AI reels dev memes tech upbeat pop" },
    { id: "instant-polaroid-frame", name: "Instant Film", group: "Lyrics", theme: "matcha-latte-zen", desc: "Softly swaying instant-film frame featuring a developing gradient exposure window, bold handwritten-style lyric caption, and EXIF code stamp.", indonesian: "Bingkai foto instan berayun perlahan saat warna mulai muncul di bidang gambar. Lirik bergaya tulisan tangan dan data kamera mengisi tepinya.", tags: "nostalgia acoustic indie folk ballad memories" },
    { id: "spatial-vision-glass", name: "Spatial Glass", group: "Lyrics", theme: "vscode-kanagawa-wave", desc: "Frosted spatial glass window floating in 3D perspective above a glowing bottom grabber bar and angled background code terminal.", indonesian: "Jendela kaca melayang di depan terminal yang tampak kabur. Perbedaan ketajaman membuat lirik di depan terasa terpisah dari deretan kode.", tags: "dream pop future bass electronic aesthetic tech" },
    { id: "wrapped-aura-photo", name: "Top Song", group: "Wrapped", theme: "wrapped-acid-lime", desc: "Spotify Wrapped-inspired photo stage with #1 TOP SONG pill, neon aura photo frame, bold stacked kinetic lyrics, and listener percentile footer.", indonesian: "Foto sampul menempati posisi pertama di kartu lagu teratas. Lirik bertumpuk di dekat angka peringkat dan persentase pendengar.", tags: "viral reels pop wrapped photo edit R&B" },
    { id: "wrapped-artist-persona", name: "Sound Era", group: "Wrapped", theme: "wrapped-ultraviolet-aura", desc: "Vibrant personality card pairing a glowing circular aura portrait, SOUND ERA badge, word-pop synced lyrics, and 4-bar audio stats.", indonesian: "Potret bundar dikelilingi lingkaran cahaya di bawah judul Sound Era. Tiga kartu kecil merangkum karakter musiknya dalam angka.", tags: "wrapped indie pop tiktok storytelling" },
    { id: "ios-lockscreen-player", name: "Lock Screen", group: "Photography", theme: "imessage-midnight-blue", desc: "Authentic iOS lockscreen pairing a 02:17 clock over a custom portrait wallpaper, glowing lyric notification card, and frosted Now Playing dock.", indonesian: "Foto menjadi latar layar kunci ponsel dengan jam 02.17. Lirik tampil sebagai notifikasi di atas kontrol pemutar musik.", tags: "romantic R&B galau aesthetic reels pop" },
    { id: "apple-music-sing-cover", name: "Sing Cover", group: "Photography", theme: "crimson-velvet-noir", desc: "Lush blurred photo backdrop with floating square cover art, animated track bar, and oversized word-by-word glowing Apple Music Sing lyrics.", indonesian: "Foto yang sama tampil tajam sebagai sampul persegi dan samar sebagai latar. Setiap kata menyala bergantian mengikuti nyanyian.", tags: "karaoke pop ballad R&B mainstream" },
    { id: "vogue-magazine-cover", name: "Magazine", group: "Photography", theme: "vogue-ivory-noir", desc: "High-fashion magazine front cover (ISSUE 09) layering high-contrast serif headlines and synced lyrics over a framed portrait photo + barcode.", indonesian: "Potret memenuhi sampul majalah mode. Nomor edisi, judul besar, dan kode batang mengapit wajah seperti pada majalah cetak.", tags: "editorial fashion portrait indie hip-hop" },
    { id: "kpop-hologram-photocard", name: "Holo Card", group: "Photography", theme: "kpop-pastel-holo", desc: "Collectors rounded photocard tilting smoothly in 3D perspective with rainbow holographic foil shimmer sweep, star deco, and synced lyric badge.", indonesian: "Foto menjadi kartu koleksi yang berayun dalam ruang tiga dimensi. Kilau warna pelangi bergeser mengikuti sudut kartu.", tags: "K-pop idol pop fandom edit aesthetic" },
    { id: "y2k-cyber-digicam", name: "Digicam", group: "Photography", theme: "y2k-chrome-silver", desc: "Nostalgic 2000s digital camera LCD viewfinder with green AF focus brackets, FINE 5.0MP readout, orange date stamp over photo, and subtitle lyrics.", indonesian: "Foto terlihat melalui layar kamera digital era 2000-an. Kotak fokus hijau, informasi resolusi, dan cap tanggal mengelilingi gambar.", tags: "Y2K nostalgia city pop indie memories" },
    { id: "kodak-film-contact", name: "Film Strip", group: "Photography", theme: "kodak-portra-warm", desc: "Perforated analog film strip roll featuring dual photo exposures with frame numbers, light-leak glow, and warm cinema subtitle lyrics.", indonesian: "Dua cetakan foto tersusun dalam pita film berlubang di kedua sisi. Nomor bingkai dan semburat cahaya hangat menemani lirik seperti takarir film.", tags: "film indie folk acoustic nostalgia ballad" },
    { id: "scrapbook-ransom-collage", name: "Scrapbook", group: "Photography", theme: "polaroid-golden-hour", desc: "Tactile indie scrapbook collage pairing a masking-taped tilted photo print, cutout highlight lyric tiles, and inked artist stamp.", indonesian: "Foto miring direkatkan dengan selotip di atas beberapa lapis kertas. Setiap kata terlihat seperti potongan dari halaman majalah yang berbeda.", tags: "indie pop punk alt collage aesthetic" },
    { id: "newspaper-front-headline", name: "Front Page", group: "Photography", theme: "newspaper-ink-sepia", desc: "Editorial newspaper front page (THE MIDNIGHT CHRONICLE) displaying a framed feature photo, bold serif lyric headline, and edition metadata.", indonesian: "Lirik menjadi berita utama di halaman depan The Midnight Chronicle. Huruf serif besar dan foto berita membuatnya tampak seperti koran cetak.", tags: "storytelling acoustic indie rock editorial" },
    { id: "vinyl-gatefold-sleeve", name: "Vinyl Sleeve", group: "Photography", theme: "vinyl-warm-walnut", desc: "Square photo album sleeve with a grooved vinyl disc sliding halfway out and spinning smoothly to BPM above warm synced liner lyrics.", indonesian: "Piringan hitam menyembul dari sampul album bergambar foto. Alur di permukaannya terlihat saat piringan berputar mengikuti tempo.", tags: "vinyl lo-fi jazzhop soul classic" },
    { id: "museum-gallery-plaque", name: "Gallery", group: "Photography", theme: "editorial-film", desc: "Spotlighted gallery wall showcasing a matted museum photo frame above a crisp exhibition placard with serif synced lyrics and track provenance.", indonesian: "Sorot lampu mengarah ke foto berbingkai di dinding galeri. Lirik dicetak dengan huruf serif pada plakat keterangan karya.", tags: "classical ambient ballad fine art indie" },
    { id: "spotify-canvas-loop", name: "Canvas Loop", group: "Photography", theme: "spotify-emerald-stage", desc: "Full-bleed 9:16 photo Canvas with smooth Ken Burns zoom, deep vignette gradient, bold floating synced lyrics, and bottom scrub bar.", indonesian: "Foto memenuhi layar vertikal dan perlahan mendekat. Lirik tetap berada di bagian bawah agar bagian utama foto mudah dilihat.", tags: "reggaeton pop chill spotify canvas viral" },
    { id: "polaroid-clothesline-drop", name: "Hanging Print", group: "Photography", theme: "polaroid-golden-hour", desc: "Swaying instant-film photo clipped to a warm string line with handwritten-feel caption lyrics and golden-hour ambient glow.", indonesian: "Foto instan berayun di tali jemuran, ditahan oleh penjepit kecil. Lirik di tepi bingkai tampak seperti pesan yang ditulis setelah foto dicetak.", tags: "memories acoustic romantic folk galau" },
    { id: "couple-chat-wallpaper", name: "Chat Wallpaper", group: "Photography", theme: "cherry-blossom-night", desc: "Dimmed custom photo wallpaper behind frosted-glass midnight chat bubbles exchanging word-synced lyrics and live voice waveform.", indonesian: "Foto diredupkan agar teks percakapan menonjol. Gelembung pesan tembus pandang muncul bergantian dari dua sisi layar.", tags: "couple romantic R&B galau midnight" },
    { id: "festival-tour-poster", name: "Tour Poster", group: "Photography", theme: "wrapped-tangerine-pop", desc: "Bold Swiss music-festival poster framing the central photo with WORLD TOUR banner, oversized chorus headline lyrics, and ticket barcode.", indonesian: "Tulisan World Tour membingkai foto panggung bersama kode batang tiket. Bagian refrein dicetak sebesar judul utama poster konser.", tags: "rock EDM pop hype live tour" },
    { id: "vhs-camcorder-memory", name: "VHS Memory", group: "Photography", theme: "amber-crt-vintage", desc: "Retro VHS tape playback HUD (PLAY ▶, SLP, DEC 06 1998) with subtle tracking scanlines over your photo and classic yellow broadcast subtitles.", indonesian: "Foto terlihat seperti cuplikan kaset video dari tahun 1998. Tanda pemutaran dan takarir kuning meniru tampilan rekaman rumahan.", tags: "retro synthwave lo-fi 90s nostalgia" },
    { id: "cd-jewel-case-insert", name: "CD Booklet", group: "Photography", theme: "y2k-chrome-silver", desc: "Transparent polycarbonate CD jewel case with ridged left spine hinge framing cover photo, spinning mini disc badge, and liner-note lyrics.", indonesian: "Foto mengisi buklet di balik kotak CD bening. Engsel bergerigi dan punggung kotak tetap terlihat di sisi sampul.", tags: "Y2K alt rock pop punk R&B 2000s" },
    { id: "pinterest-moodboard-grid", name: "Moodboard", group: "Photography", theme: "matcha-latte-zen", desc: "Curated vertical bento moodboard pairing a tall portrait photo tile, palette swatch chip, BPM telemetry card, and bold lyric block.", indonesian: "Potret, contoh warna, dan angka tempo tersusun dalam kisi vertikal. Penonton bisa melihat palet foto dan karakter musik dalam satu tampilan.", tags: "aesthetic dream pop indie pinterest chill" },
    { id: "cinema-imax-poster", name: "Film Poster", group: "Photography", theme: "vogue-ivory-noir", desc: "IMAX theatrical film poster framing a dramatic portrait photo with top critic laurels, italic widescreen lyric tagline, and billing block.", indonesian: "Foto menjadi gambar utama poster film. Kutipan lirik dicetak miring di atas deretan kredit kecil di bagian bawah.", tags: "soundtrack cinematic orchestral ballad epic" },
    { id: "wrapped-orbit", name: "Orbit", group: "Wrapped", theme: "wrapped-ultraviolet-aura", desc: "A scalloped record sleeve with a rotating orbit, optional circular photo, and word-synced lyrics.", indonesian: "Dua lapis kelopak bergerigi berputar mengelilingi sampul bundar mengikuti ketukan. Di bawahnya, sorotan warna mengikuti kata yang sedang dinyanyikan.", tags: "dream pop R&B indie" },
    { id: "wrapped-tempo", name: "Tempo", group: "Wrapped", theme: "wrapped-tangerine-pop", desc: "Rippling bands change with the energy of the track. The central tempo pulses on each beat while the lyric highlights follow the vocal.", indonesian: "Angka tempo berdenyut di tengah pita bergelombang. Gerak pita berubah mengikuti energi musik, sedangkan sorotan lirik mengikuti vokal.", tags: "EDM house synth pop" },
    { id: "wrapped-echo", name: "Echo", group: "Wrapped", theme: "wrapped-acid-lime", desc: "A kinetic poster that repeats the current word in alternating outline and solid type.", indonesian: "Kata yang sedang dinyanyikan dicetak berulang dalam huruf tebal dan garis luar. Baris lirik lengkap tetap terlihat di bawahnya.", tags: "rap hooks hyperpop" },
    { id: "wrapped-triptych", name: "Triptych", group: "Wrapped", theme: "cherry-blossom-night", desc: "Three staggered crops of one cover move like a shutter above a closing lyric.", indonesian: "Satu foto dibagi menjadi tiga bidang. Tiap bidang bergeser seperti rana kamera, sementara kutipan lirik muncul di bawahnya.", tags: "nostalgia acoustic city pop" },
    { id: "wrapped-story", name: "Wrapped Story", group: "Wrapped", theme: "wrapped-acid-lime", desc: "Orbit opens on the cover. Tempo brings in the pulse, Echo follows the current word and Triptych closes on three slices of the same image.", indonesian: "Satu video berganti tampilan secara otomatis. Orbit membuka dengan sampul, Tempo menonjolkan ketukan, Echo mengulang kata aktif, lalu Triptych menutup dengan tiga potongan foto.", tags: "recap medley reels" },
  ];

  const THEMES = {
    "vscode-neon-tokyo": { bg: "#070b10", surface: "#0b1118", text: "#e2e8f0", muted: "#94a3b8", accent: "#38bdf8", accent2: "#f472b6", kw: "#f472b6", fn: "#4ade80", str: "#86efac" },
    "vscode-catppuccin": { bg: "#11111b", surface: "#1e1e2e", text: "#cdd6f4", muted: "#9399b2", accent: "#cba6f7", accent2: "#f5c2e7", kw: "#cba6f7", fn: "#89b4fa", str: "#a6e3a1" },
    "vscode-dracula": { bg: "#191a24", surface: "#282a36", text: "#f8f8f2", muted: "#6272a4", accent: "#ff79c6", accent2: "#8be9fd", kw: "#ff79c6", fn: "#50fa7b", str: "#f1fa8c" },
    "vscode-gruvbox": { bg: "#1d2021", surface: "#282828", text: "#ebdbb2", muted: "#928374", accent: "#fabd2f", accent2: "#fe8019", kw: "#fb4934", fn: "#b8bb26", str: "#b8bb26" },
    "vscode-nord-frost": { bg: "#1e2430", surface: "#2e3440", text: "#eceff4", muted: "#616e88", accent: "#88c0d0", accent2: "#81a1c1", kw: "#81a1c1", fn: "#88c0d0", str: "#a3be8c" },
    "vscode-monokai-pro": { bg: "#19181a", surface: "#2d2a2e", text: "#fcfcfa", muted: "#727072", accent: "#ffd866", accent2: "#ff6188", kw: "#ff6188", fn: "#a9dc76", str: "#ffd866" },
    "code-terminal": { bg: "#070b10", surface: "#0b1118", text: "#e2e8f0", muted: "#5c6f84", accent: "#38bdf8", accent2: "#f472b6", kw: "#f472b6", fn: "#4ade80", str: "#86efac" },
    "cyberpunk-glitch": { bg: "#05040d", surface: "#120a24", text: "#f8fafc", muted: "#8b5cf6", accent: "#00f5d4", accent2: "#ff2a85", kw: "#ff2a85", fn: "#00f5d4", str: "#9b5de5" },
    "editorial-film": { bg: "#141210", surface: "#1f1c18", text: "#f4efe6", muted: "#9c8f7d", accent: "#e0a96d", accent2: "#c87d55", kw: "#e0a96d", fn: "#d4c5b0", str: "#b9c4a2" },
    "liquid-glass": { bg: "#0b0e20", surface: "#171c3a", text: "#ffffff", muted: "#a5b4fc", accent: "#ff7eb6", accent2: "#60a5fa", kw: "#ff7eb6", fn: "#60a5fa", str: "#a7f3d0" },
    "vaporwave-crt": { bg: "#110624", surface: "#210e40", text: "#fff1ff", muted: "#c084fc", accent: "#ff71ce", accent2: "#01cdfe", kw: "#ff71ce", fn: "#01cdfe", str: "#b967ff" },
    "lofi-cassette": { bg: "#181311", surface: "#261e1a", text: "#f3e9dc", muted: "#a68a64", accent: "#f59e0b", accent2: "#fb923c", kw: "#f59e0b", fn: "#a3e635", str: "#bef264" },
    "vscode-rose-pine": { bg: "#191724", surface: "#1f1d2e", text: "#e0def4", muted: "#908caa", accent: "#ebbcba", accent2: "#c4a7e7", kw: "#31748f", fn: "#ebbcba", str: "#f6c177" },
    "vscode-kanagawa-wave": { bg: "#16161d", surface: "#1f1f28", text: "#dcd7ba", muted: "#727169", accent: "#7e9cd8", accent2: "#ffa066", kw: "#957fb8", fn: "#7e9cd8", str: "#98bb6c" },
    "vscode-github-dark": { bg: "#0d1117", surface: "#161b22", text: "#e6edf3", muted: "#8b949e", accent: "#58a6ff", accent2: "#f78166", kw: "#ff7b72", fn: "#d2a8ff", str: "#a5d6ff" },
    "vscode-one-dark-pro": { bg: "#1e222a", surface: "#282c34", text: "#dcdfe4", muted: "#7f848e", accent: "#61afef", accent2: "#c678dd", kw: "#c678dd", fn: "#61afef", str: "#98c379" },
    "vscode-ayu-mirage": { bg: "#171b24", surface: "#1f2430", text: "#e6e1cf", muted: "#707a8c", accent: "#ffcc66", accent2: "#73d0ff", kw: "#ffa759", fn: "#ffd580", str: "#bae67e" },
    "vscode-solarized-osaka": { bg: "#001419", surface: "#072731", text: "#eee8d5", muted: "#657b83", accent: "#2aa198", accent2: "#b58900", kw: "#859900", fn: "#268bd2", str: "#2aa198" },
    "vscode-everforest": { bg: "#1e2326", surface: "#272e33", text: "#ebe4d1", muted: "#859289", accent: "#a7c080", accent2: "#e69875", kw: "#e67e80", fn: "#a7c080", str: "#83c092" },
    "vscode-synthwave-84": { bg: "#171529", surface: "#241b35", text: "#fff5f6", muted: "#848bbd", accent: "#ff7edb", accent2: "#36f9f6", kw: "#fede5d", fn: "#36f9f6", str: "#ff8b39" },
    "vscode-vesper-amber": { bg: "#101010", surface: "#181818", text: "#f5f5f5", muted: "#7e7e7e", accent: "#ffc799", accent2: "#99ffe4", kw: "#a0a0a0", fn: "#ffc799", str: "#99ffe4" },
    "spotify-emerald-stage": { bg: "#080d0a", surface: "#121c16", text: "#f0fdf4", muted: "#749180", accent: "#1ed760", accent2: "#38bdf8", kw: "#1ed760", fn: "#4ade80", str: "#86efac" },
    "imessage-midnight-blue": { bg: "#050811", surface: "#111827", text: "#f8fafc", muted: "#8e8e93", accent: "#0a84ff", accent2: "#5e5ce6", kw: "#5e5ce6", fn: "#0a84ff", str: "#64d2ff" },
    "matcha-latte-zen": { bg: "#111713", surface: "#1b241e", text: "#edf5ee", muted: "#849a89", accent: "#86efac", accent2: "#fcd34d", kw: "#bef264", fn: "#86efac", str: "#bbf7d0" },
    "cherry-blossom-night": { bg: "#160c14", surface: "#241421", text: "#fdf2f8", muted: "#a67c94", accent: "#fb7185", accent2: "#f9a8d4", kw: "#fb7185", fn: "#f472b6", str: "#fde047" },
    "matrix-phosphor-green": { bg: "#030904", surface: "#08150b", text: "#dcffe4", muted: "#4d7c59", accent: "#22c55e", accent2: "#84cc16", kw: "#4ade80", fn: "#22c55e", str: "#bbf7d0" },
    "amber-crt-vintage": { bg: "#120b02", surface: "#1f1405", text: "#fef3c7", muted: "#9a7b3e", accent: "#ffb000", accent2: "#f97316", kw: "#fb923c", fn: "#ffb000", str: "#fcd34d" },
    "crimson-velvet-noir": { bg: "#120608", surface: "#210c11", text: "#ffe4e6", muted: "#9f7078", accent: "#f43f5e", accent2: "#fb923c", kw: "#f43f5e", fn: "#fb7185", str: "#fecdd3" },
    "arctic-aurora-borealis": { bg: "#06101a", surface: "#0d1d2c", text: "#ecfeff", muted: "#6e8ca0", accent: "#2dd4bf", accent2: "#a78bfa", kw: "#a78bfa", fn: "#2dd4bf", str: "#5eead4" },
    "sunset-miami-drive": { bg: "#14091d", surface: "#231130", text: "#fff7ed", muted: "#9d7bb0", accent: "#fb923c", accent2: "#ec4899", kw: "#ec4899", fn: "#fb923c", str: "#fdba74" },
    "wrapped-acid-lime": { bg: "#090a0f", surface: "#131620", text: "#f8fafc", muted: "#94a3b8", accent: "#b8ff01", accent2: "#ff3b9a", kw: "#ff3b9a", fn: "#b8ff01", str: "#d9f99d" },
    "wrapped-ultraviolet-aura": { bg: "#0e0718", surface: "#190e2b", text: "#f5f3ff", muted: "#a78bfa", accent: "#c084fc", accent2: "#fb7185", kw: "#fb7185", fn: "#c084fc", str: "#f5d0fe" },
    "wrapped-tangerine-pop": { bg: "#140b07", surface: "#22130c", text: "#fff7ed", muted: "#fdba74", accent: "#ff6b2c", accent2: "#facc15", kw: "#ff6b2c", fn: "#facc15", str: "#fde68a" },
    "vogue-ivory-noir": { bg: "#0c0c0e", surface: "#17171b", text: "#fafaf9", muted: "#a8a29e", accent: "#e5c185", accent2: "#d6d3d1", kw: "#e5c185", fn: "#fafaf9", str: "#fde68a" },
    "kodak-portra-warm": { bg: "#16110d", surface: "#241c15", text: "#fef3c7", muted: "#d6b88c", accent: "#f59e0b", accent2: "#fb923c", kw: "#f59e0b", fn: "#fbbf24", str: "#fde68a" },
    "kpop-pastel-holo": { bg: "#0d1021", surface: "#171c36", text: "#fdf2f8", muted: "#cbd5e1", accent: "#f9a8d4", accent2: "#7dd3fc", kw: "#f9a8d4", fn: "#7dd3fc", str: "#fbcfe8" },
    "y2k-chrome-silver": { bg: "#0b101b", surface: "#151e30", text: "#f8fafc", muted: "#94a3b8", accent: "#60a5fa", accent2: "#e2e8f0", kw: "#60a5fa", fn: "#38bdf8", str: "#bfdbfe" },
    "vinyl-warm-walnut": { bg: "#17100c", surface: "#261a14", text: "#fefce8", muted: "#d6bfa9", accent: "#eab308", accent2: "#f97316", kw: "#f97316", fn: "#eab308", str: "#fde68a" },
    "newspaper-ink-sepia": { bg: "#121110", surface: "#1e1c1a", text: "#f5f0e6", muted: "#a8a29e", accent: "#f59e0b", accent2: "#ef4444", kw: "#ef4444", fn: "#f59e0b", str: "#fde68a" },
    "polaroid-golden-hour": { bg: "#181014", surface: "#261920", text: "#fff1f2", muted: "#fda4af", accent: "#fb923c", accent2: "#f472b6", kw: "#f472b6", fn: "#fb923c", str: "#fed7aa" },
  };

  const ASPECTS = {
    "9:16": [720, 1280],
    "16:9": [1280, 720],
    "1:1": [1080, 1080],
  };

  const DEMO_LYRICS = [
    {"start": 0.625, "end": 4.375, "text": "Writing lines while the city sleeps", "code": "let lines = await writeWhile(\"city sleeps\");", "words": [{"text": "Writing", "start": 0.625, "end": 1.25, "emphasis": false}, {"text": "lines", "start": 1.25, "end": 1.875, "emphasis": true}, {"text": "while", "start": 1.875, "end": 2.35, "emphasis": false}, {"text": "the", "start": 2.35, "end": 2.65, "emphasis": false}, {"text": "city", "start": 2.65, "end": 3.4, "emphasis": false}, {"text": "sleeps", "start": 3.4, "end": 4.2, "emphasis": true}]},
    {"start": 4.375, "end": 8.75, "text": "Every beat turns to neon code", "code": "everyBeat.map(() => turnTo(\"neon code\"));", "words": [{"text": "Every", "start": 4.375, "end": 5.0, "emphasis": false}, {"text": "beat", "start": 5.0, "end": 5.75, "emphasis": true}, {"text": "turns", "start": 5.75, "end": 6.35, "emphasis": false}, {"text": "to", "start": 6.35, "end": 6.75, "emphasis": false}, {"text": "neon", "start": 6.75, "end": 7.65, "emphasis": true}, {"text": "code", "start": 7.65, "end": 8.5, "emphasis": true}]},
    {"start": 8.75, "end": 13.75, "text": "Promise me we won't crash tonight", "code": "return promise.noCrash(\"tonight\");", "words": [{"text": "Promise", "start": 8.75, "end": 9.5, "emphasis": true}, {"text": "me", "start": 9.5, "end": 9.95, "emphasis": false}, {"text": "we", "start": 9.95, "end": 10.35, "emphasis": false}, {"text": "won't", "start": 10.35, "end": 11.1, "emphasis": false}, {"text": "crash", "start": 11.1, "end": 12.1, "emphasis": true}, {"text": "tonight", "start": 12.1, "end": 13.4, "emphasis": false}]}
  ];

  let activeVariant = "wrapped-triptych";
  let selected = [activeVariant];
  let scenes = [activeVariant];
  let activeTheme = "cherry-blossom-night";
  let activeFx = "none";
  let activeAspect = "9:16";
  let demoTime = 7.1;
  let totalDur = 16;
  let isPlaying = false;
  let hasUploadedAudio = false;
  let rafId = 0;

  let audioCtx = null;
  let analyser = null;
  let freqData = null;
  let streamDest = null;
  let mediaRecorder = null;
  let recChunks = [];
  let isRecording = false;
  let objectUrl = null;
  let userPhotoImg = null;
  let userPhotoUrl = null;
  let coverRemoved = false;

  const canvas = document.getElementById("pg-canvas");
  const ctx = canvas.getContext("2d");
  const titleLabel = document.getElementById("pg-title");
  const selectVariant = document.getElementById("pg-variant-select");
  const prevVarBtn = document.getElementById("pg-prev-var");
  const nextVarBtn = document.getElementById("pg-next-var");
  const aspectSelect = document.getElementById("pg-aspect");
  const selectTheme = document.getElementById("pg-theme-select");
  const selectFx = document.getElementById("pg-fx-select");
  const swatchBar = document.getElementById("pg-swatches");
  const cmdEl = document.getElementById("pg-cmd");
  const copyCmdBtn = document.getElementById("pg-copy-cmd");
  const variantGrid = document.getElementById("variant-grid");

  const playBtn = document.getElementById("pg-play-btn");
  const scrubber = document.getElementById("pg-scrubber");
  const timecodeEl = document.getElementById("pg-timecode");
  const audioInput = document.getElementById("pg-audio-input");
  const audioBtn = document.getElementById("pg-audio-btn");
  const audioNameEl = document.getElementById("pg-audio-name");
  const audioClearBtn = document.getElementById("pg-audio-clear");
  const photoInput = document.getElementById("pg-photo-input");
  const photoBtn = document.getElementById("pg-photo-btn");
  const photoNameEl = document.getElementById("pg-photo-name");
  const photoClearBtn = document.getElementById("pg-photo-clear");
  const trackTitleEl = document.getElementById("pg-track-title");
  const trackArtistEl = document.getElementById("pg-track-artist");
  const lyricsInputEl = document.getElementById("pg-lyrics-input");
  const exportPngBtn = document.getElementById("pg-export-png");
  const recordBtn = document.getElementById("pg-record-video");
  const genStatusEl = document.getElementById("pg-gen-status");

  const overlayInputs = [...document.querySelectorAll("#pg-overlays input")];
  const overlays = new Set(overlayInputs.filter(el => el.checked).map(el => el.value));
  overlayInputs.forEach(el => el.addEventListener("change", () => {
    if (el.checked) overlays.add(el.value);
    else overlays.delete(el.value);
    renderStage();
  }));
  document.getElementById("pg-clean").addEventListener("click", () => {
    overlays.clear();
    overlayInputs.forEach(el => { el.checked = false; });
    renderStage();
  });

  const demoPeaks = [0.6,0.72,0.62,0.48,0.44,0.4,0.39,0.35,0.33,0.38,0.3,0.35,0.34,0.3,0.27,0.27,0.24,0.34,0.36,0.27,0.2,0.21,0.19,0.19,0.17,0.21,0.26,0.22,0.19,0.18,0.16,0.15,0.14,0.11,0.22,0.2,0.14,0.16,0.16,0.15,0.12,0.12,0.11,0.6,0.58,0.41,0.35,0.3,0.25,0.23,0.19,0.4,0.33,0.22,0.17,0.13,0.1,0.09,0.09,0.08,0.2,0.17,0.15,0.12,0.1,0.1,0.08,0.08,0.49,0.62,0.63,0.6,0.41,0.49,0.41,0.39,0.35,0.48,0.37,0.4,0.33,0.35,0.24,0.24,0.27,0.23,0.42,0.34,0.23,0.19,0.22,0.15,0.19,0.14,0.19,0.25,0.23,0.19,0.17,0.13,0.15,0.12,0.13,0.2,0.18,0.19,0.13,0.15,0.14,0.12,0.11,0.17,0.55,0.54,0.48,0.33,0.3,0.26,0.23,0.2,0.36,0.32,0.22,0.17,0.13,0.12,0.09,0.09,0.08,0.2,0.18,0.13,0.12,0.1,0.09,0.08,0.07,0.53,0.46,0.71,0.61,0.42,0.52,0.42,0.38,0.39,0.47,0.38,0.38,0.35,0.32,0.26,0.26,0.25,0.19,0.37,0.34,0.26,0.16,0.23,0.22,0.15,0.14,0.27,0.22,0.21,0.22,0.18,0.14,0.15,0.13,0.13,0.23,0.2,0.17,0.14,0.16,0.14,0.13,0.13,0.47,0.35,0.51,0.38,0.3,0.29,0.27,0.23,0.23,0.36,0.3,0.23,0.17,0.13,0.13,0.1,0.08,0.08,0.22,0.16,0.13,0.12,0.11,0.09,0.08,0.08,0.49,0.69,0.64,0.48,0.44,0.36,0.34,0.31,0.32,0.47,0.44,0.4,0.35,0.34,0.28,0.26,0.21,0.19,0.34,0.25,0.2,0.2,0.22,0.22,0.19,0.18,0.26,0.28,0.19,0.18,0.17,0.15,0.14,0.12,0.11,0.19,0.17,0.15,0.13,0.14,0.15,0.13,0.12,0.64,0.64,0.52,0.41,0.31,0.28,0.25,0.22,0.19,0.34,0.31,0.21,0.16,0.15,0.11,0.1,0.08,0.08,0.2,0.16,0.14,0.12,0.11,0.09,0.09,0.07,0.6,0.72,0.71,0.61,0.42,0.47,0.4,0.35,0.34,0.38,0.38,0.34,0.33,0.35,0.3,0.26,0.27,0.34,0.42,0.26,0.23,0.21,0.22,0.19,0.16,0.16,0.25,0.24,0.2,0.18,0.18,0.17,0.15,0.13,0.11,0.22,0.2,0.15,0.16,0.16,0.15,0.12,0.11,0.58,0.6,0.48,0.41,0.3,0.3,0.25,0.19,0.18,0.35,0.3,0.2,0.16,0.12,0.1,0.09,0.08,0.15,0.21,0.17,0.13,0.11,0.1,0.09,0.08,0.07,0.68,0.74,0.71,0.51,0.52,0.44,0.43,0.34,0.37,0.42,0.38,0.38,0.27,0.34,0.23,0.26,0.23,0.39,0.38,0.3,0.24,0.2,0.24,0.2,0.21,0.15,0.28,0.23,0.21,0.19,0.19,0.15,0.14,0.11,0.11,0.2,0.19,0.17,0.13,0.15,0.14,0.14,0.12,0.68,0.63,0.48,0.4,0.34,0.29,0.27,0.22,0.19,0.36,0.28,0.21,0.15,0.13,0.11,0.1,0.09,0.19,0.23,0.16,0.15,0.11,0.1,0.09,0.08,0.07,0.06,0.06,0.05,0.04,0.07,0.06,0.05,0.05,0.03,0.03,0.03,0.02,0.02,0.02,0.01,0.01,0.01,0.01,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0];
  const isFile = location.protocol === "file:";
  let demoAudio = "./media/midnight-compile.mp3";
  const audioEl = new Audio();
  audioEl.preload = "auto";
  audioEl.playsInline = true;
  if (isFile) {
    // Local media files would taint the canvas and silence Web Audio.
    const bundle = document.createElement("script");
    bundle.src = "./media/offline.js";
    bundle.onload = () => {
      demoAudio = window.LytuneDemo.audio;
      if (!hasUploadedAudio) audioEl.src = demoAudio;
      loadDemoCover(window.LytuneDemo.cover);
      delete window.LytuneDemo;
    };
    bundle.onerror = () => {
      genStatusEl.textContent = "Demo unavailable. Choose an audio file and cover to begin.";
    };
    document.head.append(bundle);
  } else {
    // A complete blob supports seeking on static hosts without HTTP range requests.
    fetch(demoAudio).then(response => {
      if (!response.ok) throw new Error("Demo unavailable");
      return response.blob();
    }).then(blob => {
      demoAudio = URL.createObjectURL(blob);
      if (!hasUploadedAudio) audioEl.src = demoAudio;
    }).catch(() => {
      if (!hasUploadedAudio) genStatusEl.textContent = "Choose an audio file to start playback.";
    });
  }

  const wave = document.getElementById("wave");
  const waveCtx = wave.getContext("2d");
  let peaks = demoPeaks;
  function drawWave() {
    const count = Math.floor(wave.clientWidth / 4);
    const width = wave.clientWidth * 2;
    if (width !== wave.width) {
      wave.width = width;
      wave.height = 76;
    }
    waveCtx.clearRect(0, 0, width, 76);
    for (let i = 0; i < count; i++) {
      const start = Math.floor(i / count * peaks.length);
      const end = Math.ceil((i + 1) / count * peaks.length);
      const peak = Math.max(0, ...peaks.slice(start, end));
      const height = Math.max(4, 68 * peak);
      waveCtx.fillStyle = i / count < demoTime / totalDur ? "#dc4924" : "#a4a49d";
      waveCtx.fillRect(i * 8, 38 - height / 2, 5, height);
    }
  }
  new ResizeObserver(drawWave).observe(wave);

  async function readWave(file) {
    peaks = [];
    if (!audioCtx || file.size > 32 * 1024 * 1024) return;
    try {
      const decoded = await audioCtx.decodeAudioData(await file.arrayBuffer());
      if (audioInput.files[0] !== file) return;
      const samples = decoded.getChannelData(0);
      const step = Math.max(1, Math.floor(samples.length / 512));
      const values = [];
      for (let i = 0; i < samples.length; i += step) {
        let max = 0;
        for (let j = i; j < Math.min(i + step, samples.length); j += 8) {
          max = Math.max(max, Math.abs(samples[j]));
        }
        values.push(max);
      }
      peaks = values;
      drawWave();
    } catch { /* Playback still works when the waveform decoder lacks a codec. */ }
  }

  function clamp01(v) { return Math.max(0, Math.min(1, v)); }

  function fmtTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  }

  function makeSlug(str) {
    return (str || "track").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "") || "track";
  }

  function buildCodeFromLyric(txt, idx) {
    const clean = txt.trim().replace(/"/g, '\\"');
    const words = txt.trim().split(/\s+/).filter(Boolean);
    const fnName = (words[0] || "emit").toLowerCase().replace(/[^a-z0-9]/g, "") || "emit";
    if (idx % 3 === 0) return `await ${fnName}("${clean}");`;
    if (idx % 3 === 1) return `const line_${idx + 1} = "${clean}";`;
    return `yield feel("${clean}");`;
  }

  function getLyricLines() {
    const raw = (lyricsInputEl && lyricsInputEl.value ? lyricsInputEl.value : "").trim();
    if (!raw) return DEMO_LYRICS;
    const rawLines = raw.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const lrcRe = /\[(\d{1,2}):(\d{2})(?:[.:](\d{1,3}))?\]/;
    const parsedLrc = [];
    for (const ln of rawLines) {
      const m = ln.match(lrcRe);
      if (m) {
        const min = parseInt(m[1], 10);
        const sec = parseInt(m[2], 10);
        const frac = m[3] ? parseInt(m[3].padEnd(3, "0").slice(0, 3), 10) / 1000 : 0;
        const st = min * 60 + sec + frac;
        const txt = ln.replace(/\[\d{1,2}:\d{2}(?:[.:]\d{1,3})?\]/g, "").trim();
        if (txt) parsedLrc.push({ start: st, text: txt });
      }
    }
    if (parsedLrc.length > 0) {
      parsedLrc.sort((a, b) => a.start - b.start);
      return parsedLrc.map((item, i) => ({
        start: item.start,
        end: i + 1 < parsedLrc.length ? Math.max(item.start + 0.4, parsedLrc[i + 1].start) : Math.max(item.start + 4, totalDur),
        text: item.text,
        code: buildCodeFromLyric(item.text, i),
      }));
    }
    const span = Math.max(1.5, totalDur / rawLines.length);
    return rawLines.map((txt, i) => ({
      start: i * span,
      end: (i + 1) * span,
      text: txt,
      code: buildCodeFromLyric(txt, i),
    }));
  }

  function getActiveTelemetry(t) {
    if (hasUploadedAudio && analyser && freqData && !audioEl.paused) {
      analyser.getByteFrequencyData(freqData);
      let sum = 0;
      let bass = 0;
      for (let i = 0; i < freqData.length; i++) {
        sum += freqData[i];
        if (i < 8) bass += freqData[i];
      }
      const energy = clamp01(sum / (freqData.length * 255) * 1.6);
      const pulse = clamp01(bass / (8 * 255) * 1.45);
      return { energy, pulse };
    }
    const beatPhase = (t * (96 / 60)) % 1;
    const pulse = Math.pow(1 - beatPhase, 2.4);
    const energy = clamp01(0.42 + 0.25 * Math.sin(t * 1.6) + pulse * 0.24);
    return { energy, pulse };
  }

  function rr(c, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + rad, y);
    c.arcTo(x + w, y, x + w, y + h, rad);
    c.arcTo(x + w, y + h, x, y + h, rad);
    c.arcTo(x, y + h, x, y, rad);
    c.arcTo(x, y, x + w, y, rad);
    c.closePath();
  }

  function wrapLines(c, text, maxW) {
    const words = String(text || "").split(/\s+/).filter(Boolean);
    const lines = [];
    let cur = "";
    for (const w of words) {
      const test = cur ? `${cur} ${w}` : w;
      if (c.measureText(test).width > maxW && cur) {
        lines.push(cur);
        cur = w;
      } else {
        cur = test;
      }
    }
    if (cur) lines.push(cur);
    return lines.length ? lines : [""];
  }

  function drawTopBar(c, w, pad, leftTxt, rightTxt, th) {
    rr(c, pad, pad, w - pad * 2, 46, 10);
    c.fillStyle = th.surface;
    c.fill();
    c.strokeStyle = "rgba(255,255,255,0.12)";
    c.lineWidth = 1.5;
    c.stroke();

    c.font = '600 18px "JetBrains Mono", monospace';
    c.fillStyle = th.text;
    c.textAlign = "left";
    c.textBaseline = "middle";
    c.fillText(leftTxt, pad + 16, pad + 23, w - pad * 2 - 140);

    c.fillStyle = th.accent;
    c.textAlign = "right";
    c.fillText(rightTxt, w - pad - 16, pad + 23);
    c.textAlign = "left";
  }

  function syncedCodeChars(codeTxt, lyricTxt, rawProg) {
    const code = String(codeTxt || "");
    if (!code.length) return 0;
    const p = clamp01(rawProg);
    const q = code.indexOf('"');
    const qPos = q >= 0 ? q + 1 : 0;
    if (qPos > 0 && qPos < code.length) {
      if (p <= 0.12) {
        return Math.max(1, Math.round(qPos * (p / 0.12)));
      }
      const bodyU = clamp01((p - 0.12) / 0.88);
      return Math.max(qPos, Math.round(qPos + (code.length - qPos) * bodyU));
    }
    return Math.max(1, Math.round(code.length * p));
  }

  function drawCodeBar(c, x, y, w, h, codeTxt, prog, th) {
    rr(c, x, y, w, h, 12);
    c.fillStyle = th.surface;
    c.fill();
    c.strokeStyle = `${th.accent}55`;
    c.lineWidth = 1.5;
    c.stroke();

    const typed = codeTxt.slice(0, syncedCodeChars(codeTxt, "", prog));
    c.font = '500 20px "JetBrains Mono", monospace';
    const lines = wrapLines(c, `${typed}_`, w - 32).slice(0, 2);
    c.fillStyle = th.fn;
    c.textBaseline = "middle";
    lines.forEach((ln, idx) => {
      c.fillText(ln, x + 16, y + (lines.length === 1 ? h / 2 : 24 + idx * 26), w - 32);
    });
  }

  function drawLyricCenter(c, cx, cy, maxW, lyricTxt, th, pulse, sizePx) {
    const fitted = LytuneRecap.fitWords(c, lyricTxt.trim().split(/\s+/), maxW, sizePx * 3.54,
      sizePx, '"Bricolage Grotesque", "Space Grotesk", sans-serif');
    const lines = fitted.lines;
    const lh = fitted.leading;
    const y0 = cy - ((lines.length - 1) * lh) / 2;
    c.textAlign = "left";
    c.textBaseline = "middle";
    lines.forEach((ln, i) => {
      c.shadowColor = `${th.accent}${Math.round((0.25 + pulse * 0.35) * 255).toString(16).padStart(2, "0")}`;
      c.shadowBlur = 18;
      c.fillStyle = i === lines.length - 1 ? th.accent : th.text;
      for (const part of ln.parts) c.fillText(part.str, cx - ln.width / 2 + part.x, y0 + i * lh);
      c.shadowBlur = 0;
    });
    c.textAlign = "left";
  }

  function drawPhotoCover(c, x, y, w, h, radius, th, pulse, artist) {
    c.save();
    rr(c, x, y, w, h, radius);
    c.clip();
    if (userPhotoImg && userPhotoImg.complete && userPhotoImg.naturalWidth > 0) {
      const iw = userPhotoImg.naturalWidth, ih = userPhotoImg.naturalHeight;
      const scale = Math.max(w / iw, h / ih);
      const dw = iw * scale, dh = ih * scale;
      c.drawImage(userPhotoImg, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
    } else {
      const ag = c.createLinearGradient(x, y, x + w, y + h);
      ag.addColorStop(0, `${th.accent}55`);
      ag.addColorStop(0.5, th.surface);
      ag.addColorStop(1, `${th.accent2}55`);
      c.fillStyle = ag;
      c.fillRect(x, y, w, h);
      const rg = c.createRadialGradient(x + w * 0.5, y + h * 0.45, 10, x + w * 0.5, y + h * 0.45, Math.max(w, h) * (0.45 + pulse * 0.1));
      rg.addColorStop(0, `${th.accent}88`);
      rg.addColorStop(1, "transparent");
      c.fillStyle = rg;
      c.fillRect(x, y, w, h);
      const init = (artist || "LY").trim().split(/\s+/).slice(0, 2).map((s) => s[0] || "").join("").toUpperCase() || "LY";
      c.fillStyle = th.text;
      c.font = `800 ${Math.max(28, Math.round(Math.min(w, h) * 0.24))}px "Bricolage Grotesque", sans-serif`;
      c.textAlign = "center"; c.textBaseline = "middle";
      c.fillText(init, x + w / 2, y + h / 2);
      c.textAlign = "left";
    }
    c.restore();
    rr(c, x, y, w, h, radius);
    c.strokeStyle = `${th.accent}88`; c.lineWidth = 2; c.stroke();
  }

  const INTRINSIC_CANVAS_ZOOM = new Set([
    "vscode-cinema",
    "git-diff-story",
    "macro-cursor-zoom-type",
    "sublime-minimap-zoom",
    "google-search-zoom",
    "arc-browser-url-zoom",
    "ai-slash-command-zoom",
    "typewriter-carriage-zoom",
  ]);

  function applyClampedCanvasZoom(c, w, h, cx, cy, z, aimXRatio = 0.56) {
    const scale = Math.max(1.0, z);
    const aimX = w * aimXRatio;
    const aimY = Math.max(h * 0.24, Math.min(h * 0.76, cy));
    const tx = Math.max(w * (1 - scale), Math.min(0, aimX - cx * scale));
    const ty = Math.max(h * (1 - scale), Math.min(0, aimY - cy * scale));
    c.translate(tx, ty);
    c.scale(scale, scale);
  }

  function estimateCanvasCursor(c, w, h, pad, cw, entry, prog, activeIdx, totalDur, t) {
    if (LytuneRecap.story.includes(activeVariant)) return { cx: w / 2, cy: h / 2 };
    const typedCode = entry.code.slice(0, Math.max(1, Math.round(entry.code.length * prog)));
    c.save();
    c.font = '500 20px "JetBrains Mono", monospace';
    const codeW = Math.min(cw - 40, c.measureText(typedCode).width);
    const lyricTyped = String(entry.text || "").slice(0, Math.max(1, Math.round(String(entry.text || "").length * clamp01(prog * 1.15))));
    c.font = '700 20px "Space Grotesk", sans-serif';
    const lyricW = Math.min(cw - 56, c.measureText(lyricTyped).width);
    c.restore();

    if (activeVariant === "cursor-ai-composer") {
      return { cx: pad + 32 + codeW, cy: pad + 44 + 163 };
    }
    if (activeVariant === "macro-cursor-zoom-type" || activeVariant === "sublime-minimap-zoom") {
      return { cx: pad + 44 + codeW, cy: Math.round(h * 0.22 + h * 0.28 * 0.56) };
    }
    if (activeVariant === "google-search-zoom" || activeVariant === "arc-browser-url-zoom" || activeVariant === "ai-slash-command-zoom") {
      return { cx: pad + 48 + lyricW, cy: Math.round(h * 0.30) + 34 };
    }
    if (activeVariant === "iphone-notes-confession" || activeVariant === "typewriter-carriage-zoom") {
      return { cx: pad + 28 + Math.min(cw - 60, lyricW * 0.85), cy: Math.round(h * 0.34) };
    }
    if (activeVariant === "win95-desktop-dialog") {
      const boxH = Math.min(460, Math.round(h * 0.56));
      return { cx: pad + 32 + codeW, cy: (h - boxH) / 2 + boxH - 110 };
    }
    if (activeVariant === "cyber-receipt-thermal") {
      return { cx: w * 0.14 + 34 + Math.min(w * 0.72 - 70, codeW), cy: h - pad - 154 };
    }
    if (activeVariant === "vscode-cinema" || activeVariant === "git-diff-story") {
      return { cx: pad + 62 + codeW, cy: Math.round(h * 0.42) };
    }
    const barVariants = new Set([
      "matrix-audio-equalizer", "raytracing-wireframe-cube", "cyber-radar-sonar", "shader-audio-orb",
      "vinyl-record-turntable", "spotify-code-card", "piano-roll-midi", "drum-machine-sequencer",
      "grafana-metrics-panel", "stock-ticker-bloomberg", "audio-oscilloscope-ide",
      "iphone-imessage-typing", "instagram-notes-lyric", "lyrics-karaoke-glow",
      "whatsapp-dark-chat", "tiktok-live-stream", "instagram-close-friends", "discord-cyber-dm",
      "capcut-3d-tilt-bounce", "kinetic-crash-zoom", "spotify-wrapped-poster", "spatial-vision-glass",
      "sniper-hud-reticle", "handycam-rec-viewfinder", "waveform-seekbar-zoom", "cinema-pause-overlay",
      "figma-infinite-canvas",
    ]);
    if (barVariants.has(activeVariant)) {
      return { cx: pad + 18 + Math.min(cw - 36, codeW), cy: h - pad - 37 };
    }
    if (activeVariant === "cinema-letterbox-sub") {
      return { cx: w * 0.5, cy: h - Math.round(h * 0.14) - 90 };
    }
    return { cx: pad + 56 + Math.min(cw - 72, codeW), cy: pad + 68 + 100 };
  }

  function applyCanvasCameraFx(c, w, h, t, prog, pulse, energy, pad, cw, entry, activeIdx, totalDur) {
    if (activeFx === "typing-zoom") {
      if (INTRINSIC_CANVAS_ZOOM.has(activeVariant)) return;
      const z = 1.18 + Math.sin(prog * Math.PI) * 0.18 + pulse * 0.025;
      const { cx, cy } = estimateCanvasCursor(c, w, h, pad, cw, entry, prog, activeIdx, totalDur, t);
      applyClampedCanvasZoom(c, w, h, cx, cy, z, 0.56);
    } else if (activeFx === "keystroke-shake") {
      const ch = Math.round(prog * 30);
      const z = 1.08 + pulse * 0.08;
      c.translate(w / 2 + Math.sin(ch * 3.7) * 5, h / 2 + Math.cos(ch * 5.1) * 4);
      c.scale(z, z);
      c.translate(-w / 2, -h / 2);
    } else if (activeFx === "beat-punch") {
      const z = 1.0 + Math.pow(pulse, 1.4) * 0.2;
      c.translate(w / 2, h / 2);
      c.rotate(Math.sin(t * 2.2) * pulse * 0.03);
      c.scale(z, z);
      c.translate(-w / 2, -h / 2);
    } else if (activeFx === "gimbal-3d") {
      const z = 0.96 + energy * 0.06;
      c.translate(w / 2 + Math.cos(t * 1.1) * 14, h / 2 + Math.sin(t * 1.3) * 10);
      c.rotate(Math.sin(t * 1.2) * 0.025);
      c.scale(z, z);
      c.translate(-w / 2, -h / 2);
    }
  }

  function drawCanvasFrameOverlay(c, w, h, t, energy, th) {
    if (activeFx === "rec-viewfinder") {
      const m = 22, len = 26;
      c.strokeStyle = "rgba(248,250,252,0.78)"; c.lineWidth = 3;
      c.beginPath();
      c.moveTo(m, m + len); c.lineTo(m, m); c.lineTo(m + len, m);
      c.moveTo(w - m - len, m); c.lineTo(w - m, m); c.lineTo(w - m, m + len);
      c.moveTo(m, h - m - len); c.lineTo(m, h - m); c.lineTo(m + len, h - m);
      c.moveTo(w - m - len, h - m); c.lineTo(w - m, h - m); c.lineTo(w - m, h - m - len);
      c.stroke();
      c.fillStyle = Math.floor(t * 2) % 2 === 0 ? "#ef4444" : "rgba(239,68,68,0.35)";
      c.beginPath(); c.arc(44, 46, 6, 0, Math.PI * 2); c.fill();
      c.fillStyle = "#f8fafc"; c.font = '700 15px "JetBrains Mono", monospace';
      c.fillText(`REC  ISO 800  ${(1.1 + energy * 0.8).toFixed(1)}x`, 58, 51);
      c.textAlign = "right"; c.fillText(fmtTime(t), w - 36, 51); c.textAlign = "left";
    } else if (activeFx === "iphone-frame") {
      rr(c, 8, 8, w - 16, h - 16, 36);
      c.strokeStyle = "rgba(255,255,255,0.28)"; c.lineWidth = 5; c.stroke();
      rr(c, w / 2 - 96, 18, 192, 30, 15);
      c.fillStyle = "#020617"; c.fill();
      c.strokeStyle = "rgba(255,255,255,0.16)"; c.lineWidth = 1.5; c.stroke();
      c.fillStyle = th.accent; c.beginPath(); c.arc(w / 2 - 74, 33, 4.5, 0, Math.PI * 2); c.fill();
      c.fillStyle = "#e2e8f0"; c.font = '600 12px "JetBrains Mono", monospace';
      c.fillText(`${overlays.has("watermark") ? "Lytune " : ""}Audio · ${fmtTime(t)}`, w / 2 - 60, 37);
      rr(c, w / 2 - 58, h - 24, 116, 4, 2);
      c.fillStyle = "rgba(255,255,255,0.5)"; c.fill();
    } else if (activeFx === "cinema-239") {
      const matte = Math.round(h * 0.11);
      c.fillStyle = "#000000"; c.fillRect(0, 0, w, matte); c.fillRect(0, h - matte, w, matte);
      c.fillStyle = "#94a3b8"; c.font = '600 13px "JetBrains Mono", monospace';
      c.fillText("2.39:1 ANAMORPHIC", 26, matte / 2 + 4);
      c.textAlign = "right"; c.fillText(`${fmtTime(t)}:00`, w - 26, matte / 2 + 4); c.textAlign = "left";
    }
  }

  function drawStudioFrame(t) {
    activeVariant = LytuneRecap.sceneAt(scenes, t, totalDur);
    const w = canvas.width;
    const h = canvas.height;
    const th = THEMES[activeTheme] || THEMES["vscode-neon-tokyo"];
    const lines = getLyricLines();
    let activeIdx = 0;
    for (let i = 0; i < lines.length; i++) {
      if (t >= lines[i].start) activeIdx = i;
    }
    const entry = lines[activeIdx] || DEMO_LYRICS[0];
    const span = Math.max(0.4, (entry.end || entry.start + 3) - entry.start);
    const wordCount = Math.max(1, String(entry.text || "").trim().split(/\s+/).filter(Boolean).length);
    const speakSpan = Math.min(span * 0.90, Math.max(0.9, wordCount * 0.42 + 0.30));
    const prog = clamp01((t - entry.start) / Math.max(0.35, speakSpan));
    const { energy, pulse } = getActiveTelemetry(t);
    const title = (trackTitleEl && trackTitleEl.value.trim()) || "Midnight Compile";
    const artist = (trackArtistEl && trackArtistEl.value.trim()) || "LoFi Syntax";
    const slug = makeSlug(title);
    const pad = Math.round(Math.min(w, h) * 0.055);
    const cw = w - pad * 2;
    const heroSize = Math.round(Math.min(w, h) * 0.054);

    ctx.fillStyle = th.bg;
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    applyCanvasCameraFx(ctx, w, h, t, prog, pulse, energy, pad, cw, entry, activeIdx, totalDur);
    drawVariantContent(t, w, h, th, lines, activeIdx, entry, prog, energy, pulse, title, artist, slug, pad, cw, heroSize);
    ctx.restore();
    drawCanvasFrameOverlay(ctx, w, h, t, energy, th);
  }

  function drawVariantContent(t, w, h, th, lines, activeIdx, entry, prog, energy, pulse, title, artist, slug, pad, cw, heroSize) {
    if (LytuneRecap.story.includes(activeVariant)) {
      LytuneRecap.draw(ctx, {
        id: activeVariant, t, overlays, palette: th, title, artist, photo: userPhotoImg,
        bpm: hasUploadedAudio ? null : 96, pulse, energy, entry, progress: prog,
      });
      return;
    }
    const watermark = overlays.has("watermark");
    // Background ambient glow + dust particles
    const g = ctx.createRadialGradient(w * 0.5, h * 0.42, 10, w * 0.5, h * 0.42, Math.max(w, h) * 0.7);
    g.addColorStop(0, `${th.accent}${Math.round((0.10 + pulse * 0.10) * 255).toString(16).padStart(2, "0")}`);
    g.addColorStop(0.55, `${th.accent2}0d`);
    g.addColorStop(1, "transparent");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = `${th.text}33`;
    for (let d = 0; d < 26; d++) {
      const dx = ((d * 137 + t * (12 + (d % 5) * 4)) % w + w) % w;
      const dy = ((d * 251 - t * (9 + (d % 4) * 3)) % h + h) % h;
      ctx.beginPath();
      ctx.arc(dx, dy, 1.3 + (d % 2), 0, Math.PI * 2);
      ctx.fill();
    }

    // Specialized visual layouts across variants
    if (activeVariant === "matrix-audio-equalizer") {
      drawTopBar(ctx, w, pad, `DSP // ${title.toUpperCase()}`, `96 BPM`, th);
      const topY = pad + 68;
      const eqH = Math.round(h * 0.44);
      rr(ctx, pad, topY, cw, eqH, 14);
      ctx.fillStyle = th.surface; ctx.fill();
      const bands = 20, rows = 14, gap = 6;
      const bw = (cw - gap * (bands + 1)) / bands;
      const bh = (eqH - gap * (rows + 1)) / rows;
      for (let b = 0; b < bands; b++) {
        const val = clamp01(0.22 + energy * 0.52 + pulse * 0.25 + 0.22 * Math.sin(t * 7 + b * 0.5));
        const lit = Math.max(1, Math.round(val * rows));
        for (let r = 0; r < rows; r++) {
          ctx.fillStyle = r < lit ? (r >= rows - 2 ? th.accent2 : th.accent) : "rgba(255,255,255,0.06)";
          ctx.fillRect(pad + gap + b * (bw + gap), topY + eqH - gap - (r + 1) * (bh + gap) + gap, Math.max(3, bw), Math.max(3, bh));
        }
      }
      drawLyricCenter(ctx, w / 2, topY + eqH + (h - pad - 88 - (topY + eqH)) / 2, cw - 20, entry.text, th, pulse, heroSize);
      drawCodeBar(ctx, pad, h - pad - 74, cw, 74, entry.code, prog, th);
      return;
    }

    if (activeVariant === "raytracing-wireframe-cube") {
      drawTopBar(ctx, w, pad, `MESH.3D // ${slug.toUpperCase()}`, `${fmtTime(t)}`, th);
      const cy = h * 0.37;
      const scale = Math.min(w, h) * (0.16 + pulse * 0.03);
      const ax = t * 0.9, ay = t * 1.35, az = t * 0.4;
      const verts = [[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]];
      const edges = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
      const pts = verts.map(([x,y,z]) => {
        const y1 = y * Math.cos(ax) - z * Math.sin(ax), z1 = y * Math.sin(ax) + z * Math.cos(ax);
        const x2 = x * Math.cos(ay) + z1 * Math.sin(ay), z2 = -x * Math.sin(ay) + z1 * Math.cos(ay);
        const x3 = x2 * Math.cos(az) - y1 * Math.sin(az), y3 = x2 * Math.sin(az) + y1 * Math.cos(az);
        const f = 3.2 / (3.2 - z2 * 0.55);
        return [w / 2 + x3 * scale * f, cy + y3 * scale * f];
      });
      ctx.strokeStyle = th.accent; ctx.lineWidth = 3 + pulse * 1.5;
      ctx.shadowColor = th.accent; ctx.shadowBlur = 16;
      ctx.beginPath();
      edges.forEach(([a,b]) => { ctx.moveTo(pts[a][0], pts[a][1]); ctx.lineTo(pts[b][0], pts[b][1]); });
      ctx.stroke(); ctx.shadowBlur = 0;
      pts.forEach(([px, py]) => { ctx.fillStyle = th.accent2; ctx.beginPath(); ctx.arc(px, py, 5, 0, Math.PI * 2); ctx.fill(); });
      drawLyricCenter(ctx, w / 2, h * 0.69, cw - 20, entry.text, th, pulse, heroSize);
      drawCodeBar(ctx, pad, h - pad - 74, cw, 74, entry.code, prog, th);
      return;
    }

    if (activeVariant === "cyber-radar-sonar" || activeVariant === "shader-audio-orb") {
      drawTopBar(ctx, w, pad, activeVariant === "cyber-radar-sonar" ? `SONAR // ${slug.toUpperCase()}` : `ORB // ${artist.toUpperCase()}`, `96 BPM`, th);
      const cx = w / 2, cy = h * 0.38, rMax = Math.min(w, h) * 0.22;
      if (activeVariant === "cyber-radar-sonar") {
        ctx.strokeStyle = `${th.accent}55`; ctx.lineWidth = 1.5;
        [0.33, 0.66, 1].forEach((f) => { ctx.beginPath(); ctx.arc(cx, cy, rMax * f, 0, Math.PI * 2); ctx.stroke(); });
        ctx.beginPath(); ctx.moveTo(cx - rMax, cy); ctx.lineTo(cx + rMax, cy); ctx.moveTo(cx, cy - rMax); ctx.lineTo(cx, cy + rMax); ctx.stroke();
        const sw = (t * 2.1) % (Math.PI * 2);
        ctx.fillStyle = `${th.accent}2e`; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, rMax, sw - 0.55, sw); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = th.accent; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(sw) * rMax, cy + Math.sin(sw) * rMax); ctx.stroke();
        for (let b = 0; b < 5; b++) {
          const ang = b * 1.2 + 0.5, dst = rMax * (0.3 + ((b * 37) % 55) / 100);
          ctx.fillStyle = b % 2 ? th.accent2 : th.accent;
          ctx.beginPath(); ctx.arc(cx + Math.cos(ang) * dst, cy + Math.sin(ang) * dst, 4 + pulse * 4, 0, Math.PI * 2); ctx.fill();
        }
      } else {
        for (let ring = 0; ring < 3; ring++) {
          ctx.beginPath();
          for (let a = 0; a <= 64; a++) {
            const ang = (a / 64) * Math.PI * 2;
            const r = rMax * (0.58 + ring * 0.18) + Math.sin(ang * 5 + t * (3 + ring)) * (12 + pulse * 18);
            const px = cx + Math.cos(ang) * r, py = cy + Math.sin(ang) * r;
            if (a === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.strokeStyle = ring % 2 === 0 ? th.accent : th.accent2;
          ctx.lineWidth = 2.5;
          ctx.stroke();
        }
      }
      drawLyricCenter(ctx, w / 2, h * 0.69, cw - 20, entry.text, th, pulse, heroSize);
      drawCodeBar(ctx, pad, h - pad - 74, cw, 74, entry.code, prog, th);
      return;
    }

    if (activeVariant === "vinyl-record-turntable" || activeVariant === "spotify-code-card") {
      drawTopBar(ctx, w, pad, `${title} — ${artist}`, fmtTime(t), th);
      const cx = w / 2, cy = h * 0.36, R = Math.min(w, h) * 0.19;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate((t * 1.4) % (Math.PI * 2));
      ctx.fillStyle = "#090d14"; ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = `${th.accent}88`; ctx.lineWidth = 3; ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,0.14)"; ctx.lineWidth = 1;
      for (let r = R * 0.48; r < R * 0.9; r += 12) { ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke(); }
      ctx.fillStyle = th.accent; ctx.beginPath(); ctx.arc(0, 0, R * 0.34, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = th.bg; ctx.beginPath(); ctx.arc(0, 0, 8, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      // Tonearm
      ctx.save();
      ctx.translate(cx + R * 0.92, cy - R * 0.88);
      ctx.rotate(0.28 + clamp01(t / Math.max(1, totalDur)) * 0.25);
      ctx.fillStyle = "#e2e8f0"; ctx.fillRect(-4, 0, 8, R * 1.05);
      ctx.restore();
      drawLyricCenter(ctx, w / 2, h * 0.68, cw - 20, entry.text, th, pulse, heroSize);
      drawCodeBar(ctx, pad, h - pad - 74, cw, 74, entry.code, prog, th);
      return;
    }

    if (activeVariant === "piano-roll-midi" || activeVariant === "drum-machine-sequencer") {
      drawTopBar(ctx, w, pad, activeVariant === "piano-roll-midi" ? `DAW // ${title.toUpperCase()}` : `TR-808 // ${slug.toUpperCase()}`, `96 BPM`, th);
      const topY = pad + 68, boxH = Math.round(h * 0.42);
      rr(ctx, pad, topY, cw, boxH, 14);
      ctx.fillStyle = th.surface; ctx.fill();
      if (activeVariant === "piano-roll-midi") {
        const lanes = 10, lh = boxH / lanes, playX = pad + cw * 0.35;
        for (let l = 0; l < lanes; l++) {
          ctx.fillStyle = l % 2 === 0 ? "rgba(255,255,255,0.03)" : "transparent";
          ctx.fillRect(pad, topY + l * lh, cw, lh);
        }
        for (let n = 0; n < 20; n++) {
          const nx = pad + (((n * 95 - t * 140) % (cw + 120) + (cw + 120)) % (cw + 120)) - 60;
          const lane = (n * 3 + Math.floor(energy * 5)) % lanes;
          const hit = nx <= playX && nx + 64 >= playX;
          ctx.fillStyle = hit ? th.accent : `${th.accent2}aa`;
          ctx.fillRect(nx, topY + lane * lh + 5, 64, Math.max(6, lh - 10));
        }
        ctx.strokeStyle = th.accent; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(playX, topY); ctx.lineTo(playX, topY + boxH); ctx.stroke();
      } else {
        const cols = 16, rows = 4, gap = 6;
        const stepW = (cw - gap * (cols + 1)) / cols;
        const stepH = (boxH - gap * (rows + 1)) / rows;
        const activeCol = Math.floor(t * (96 / 15)) % cols;
        for (let r = 0; r < rows; r++) {
          for (let col = 0; col < cols; col++) {
            const on = (col + r * 3) % (r + 2) === 0;
            const cur = col === activeCol;
            ctx.fillStyle = cur ? th.accent : on ? `${th.accent2}cc` : "rgba(255,255,255,0.08)";
            rr(ctx, pad + gap + col * (stepW + gap), topY + gap + r * (stepH + gap), stepW, stepH, 4);
            ctx.fill();
          }
        }
      }
      drawLyricCenter(ctx, w / 2, topY + boxH + (h - pad - 88 - (topY + boxH)) / 2, cw - 20, entry.text, th, pulse, heroSize);
      drawCodeBar(ctx, pad, h - pad - 74, cw, 74, entry.code, prog, th);
      return;
    }

    if (activeVariant === "win95-desktop-dialog") {
      const boxH = Math.min(460, Math.round(h * 0.56));
      const bx = pad, by = (h - boxH) / 2;
      ctx.fillStyle = "#c0c0c0"; ctx.fillRect(bx, by, cw, boxH);
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 3;
      ctx.strokeRect(bx + 1, by + 1, cw - 2, boxH - 2);
      const tg = ctx.createLinearGradient(bx, 0, bx + cw, 0);
      tg.addColorStop(0, "#000080"); tg.addColorStop(1, th.accent);
      ctx.fillStyle = tg; ctx.fillRect(bx + 6, by + 6, cw - 12, 38);
      ctx.fillStyle = "#ffffff"; ctx.font = '700 17px "JetBrains Mono", monospace';
      ctx.fillText(`${slug}.exe — ${watermark ? "Lytune " : ""}OS 95`, bx + 16, by + 26);
      ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(bx + 46, by + 112, 24, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#111"; ctx.font = '900 28px sans-serif'; ctx.textAlign = "center";
      ctx.fillText("!", bx + 46, by + 114); ctx.textAlign = "left";
      ctx.font = `700 ${Math.round(heroSize * 0.72)}px "Bricolage Grotesque", sans-serif`;
      const mLines = wrapLines(ctx, entry.text, cw - 110).slice(0, 3);
      mLines.forEach((ln, i) => ctx.fillText(ln, bx + 86, by + 95 + i * 34, cw - 104));
      rr(ctx, bx + 18, by + boxH - 150, cw - 36, 78, 4);
      ctx.fillStyle = "#0f172a"; ctx.fill();
      ctx.fillStyle = th.fn; ctx.font = '500 18px "JetBrains Mono", monospace';
      ctx.fillText(entry.code.slice(0, Math.max(1, Math.round(entry.code.length * prog))), bx + 30, by + boxH - 110, cw - 60);
      ctx.fillStyle = "#c0c0c0"; ctx.fillRect(bx + cw - 116, by + boxH - 54, 96, 34);
      ctx.strokeStyle = "#404040"; ctx.strokeRect(bx + cw - 116, by + boxH - 54, 96, 34);
      ctx.fillStyle = "#111"; ctx.font = '700 16px sans-serif'; ctx.textAlign = "center";
      ctx.fillText("OK", bx + cw - 68, by + boxH - 36); ctx.textAlign = "left";
      return;
    }

    if (activeVariant === "cyber-receipt-thermal") {
      const rx = w * 0.14, rw = w * 0.72, ry = pad + 20, rh = h - (pad + 20) * 2;
      rr(ctx, rx, ry, rw, rh, 12);
      ctx.fillStyle = "#f8fafc"; ctx.fill();
      ctx.fillStyle = "#020617"; ctx.font = '800 20px "JetBrains Mono", monospace'; ctx.textAlign = "center";
      ctx.fillText(`${watermark ? "LYTUNE // " : ""}${title.toUpperCase()}`, w / 2, ry + 48);
      ctx.textAlign = "left"; ctx.font = '500 16px "JetBrains Mono", monospace';
      const slice = lines.slice(Math.max(0, activeIdx - 2), activeIdx + 2);
      slice.forEach((it, idx) => {
        const yPos = ry + 115 + idx * 54;
        ctx.fillStyle = it === entry ? "#020617" : "#94a3b8";
        ctx.font = it === entry ? '700 19px "JetBrains Mono", monospace' : '400 16px "JetBrains Mono", monospace';
        ctx.fillText(`${fmtTime(it.start)}  ${it.text.slice(0, 26)}`, rx + 24, yPos, rw - 48);
      });
      rr(ctx, rx + 22, ry + rh - 170, rw - 44, 72, 8);
      ctx.fillStyle = "#0f172a"; ctx.fill();
      ctx.fillStyle = "#38bdf8"; ctx.font = '500 16px "JetBrains Mono", monospace';
      ctx.fillText(entry.code.slice(0, Math.max(1, Math.round(entry.code.length * prog))), rx + 34, ry + rh - 134, rw - 68);
      ctx.fillStyle = "#020617";
      for (let b = 0; b < 32; b++) {
        ctx.fillRect(w / 2 - 120 + b * 7.5, ry + rh - 68, b % 3 === 0 ? 4 : 2, 34);
      }
      return;
    }

    if (activeVariant === "grafana-metrics-panel" || activeVariant === "stock-ticker-bloomberg" || activeVariant === "audio-oscilloscope-ide") {
      drawTopBar(ctx, w, pad, `${activeVariant.split("-")[0].toUpperCase()} // ${title}`, `${Math.round(energy * 100)}% · 96 BPM`, th);
      const topY = pad + 68, gh = Math.round(h * 0.36);
      rr(ctx, pad, topY, cw, gh, 14);
      ctx.fillStyle = th.surface; ctx.fill();
      ctx.beginPath();
      for (let i = 0; i <= 48; i++) {
        const px = pad + (i / 48) * cw;
        const val = clamp01(0.25 + energy * 0.45 + 0.22 * Math.sin(i * 0.42 - t * 4.4) + pulse * 0.18 * Math.cos(i * 0.8 + t * 5));
        const py = topY + gh - (val * gh * 0.78 + gh * 0.1);
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = th.accent; ctx.lineWidth = 3.5; ctx.stroke();
      ctx.lineTo(pad + cw, topY + gh); ctx.lineTo(pad, topY + gh); ctx.closePath();
      const ag = ctx.createLinearGradient(0, topY, 0, topY + gh);
      ag.addColorStop(0, `${th.accent}44`); ag.addColorStop(1, "transparent");
      ctx.fillStyle = ag; ctx.fill();
      drawLyricCenter(ctx, w / 2, topY + gh + (h - pad - 88 - (topY + gh)) / 2, cw - 20, entry.text, th, pulse, heroSize);
      drawCodeBar(ctx, pad, h - pad - 74, cw, 74, entry.code, prog, th);
      return;
    }

    if (activeVariant === "cinema-letterbox-sub") {
      const matte = Math.round(h * 0.14);
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, w, matte);
      ctx.fillRect(0, h - matte, w, matte);
      ctx.fillStyle = "#94a3b8"; ctx.font = '500 16px "JetBrains Mono", monospace';
      ctx.fillText(`2.39:1 ANAMORPHIC · ${artist.toUpperCase()}`, pad, matte / 2 + 6);
      ctx.textAlign = "right"; ctx.fillStyle = th.accent;
      ctx.fillText(`${fmtTime(t)}:00`, w - pad, matte / 2 + 6); ctx.textAlign = "left";
      drawLyricCenter(ctx, w / 2, h - matte - 90, cw - 20, entry.text, th, pulse, Math.round(heroSize * 0.92));
      ctx.fillStyle = th.fn; ctx.font = '500 18px "JetBrains Mono", monospace';
      ctx.fillText(entry.code, pad, h - matte / 2 + 6, cw);
      return;
    }

    if (activeVariant === "iphone-imessage-typing") {
      drawTopBar(ctx, w, pad, `${artist} · iMessage`, `${title} · 96 BPM`, th);
      const prevTxt = activeIdx > 0 ? lines[activeIdx - 1].text : `${title} — ${artist}`;
      const inY = pad + 92;
      rr(ctx, pad, inY, Math.round(cw * 0.78), 78, 22);
      ctx.fillStyle = th.surface; ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.14)"; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = th.muted; ctx.font = '600 20px "Space Grotesk", sans-serif';
      ctx.textBaseline = "middle";
      ctx.fillText(prevTxt.slice(0, 44), pad + 20, inY + 39, cw * 0.78 - 36);

      const outW = Math.round(cw * 0.84), outX = w - pad - outW, outY = Math.round(h * 0.42);
      rr(ctx, outX, outY, outW, 134, 24);
      ctx.fillStyle = th.accent; ctx.fill();
      ctx.fillStyle = th.bg; ctx.font = `800 ${Math.round(heroSize * 0.76)}px "Bricolage Grotesque", sans-serif`;
      const outLines = wrapLines(ctx, entry.text, outW - 36).slice(0, 2);
      outLines.forEach((ln, i) => ctx.fillText(ln, outX + 18, outY + (outLines.length === 1 ? 67 : 44 + i * 44), outW - 36));

      const dotY = outY + 158;
      rr(ctx, pad, dotY, 74, 34, 17);
      ctx.fillStyle = th.surface; ctx.fill();
      for (let d = 0; d < 3; d++) {
        ctx.fillStyle = th.accent;
        ctx.beginPath(); ctx.arc(pad + 20 + d * 17, dotY + 17 + Math.sin(t * 7 + d) * 2.5, 4, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = th.muted; ctx.textAlign = "right"; ctx.font = '500 15px "JetBrains Mono", monospace';
      ctx.fillText(`Delivered · ${fmtTime(t)}`, w - pad, dotY + 18); ctx.textAlign = "left";
      drawCodeBar(ctx, pad, h - pad - 74, cw, 74, entry.code, prog, th);
      return;
    }

    if (activeVariant === "instagram-notes-lyric") {
      drawTopBar(ctx, w, pad, `@${slug}`, `♫ 96 BPM`, th);
      const bx = pad + Math.round(cw * 0.08), bw = Math.round(cw * 0.84), by = Math.round(h * 0.21), bh = 148;
      rr(ctx, bx, by, bw, bh, 26);
      ctx.fillStyle = th.surface; ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.16)"; ctx.lineWidth = 1.5; ctx.stroke();
      drawLyricCenter(ctx, w / 2, by + bh / 2, bw - 32, entry.text, th, pulse, Math.round(heroSize * 0.72));
      ctx.fillStyle = th.surface;
      ctx.beginPath(); ctx.arc(w / 2, by + bh + 22, 12, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(w / 2, by + bh + 46, 7, 0, Math.PI * 2); ctx.fill();

      const ay = Math.round(h * 0.56), ar = Math.round(Math.min(w, h) * 0.11);
      ctx.beginPath(); ctx.arc(w / 2, ay, ar + 7, 0, Math.PI * 2);
      ctx.fillStyle = th.accent; ctx.fill();
      ctx.beginPath(); ctx.arc(w / 2, ay, ar, 0, Math.PI * 2);
      ctx.fillStyle = th.bg; ctx.fill();
      ctx.fillStyle = th.text; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.font = `800 ${Math.round(ar * 0.7)}px "Bricolage Grotesque", sans-serif`;
      const ini = (artist.split(/\s+/).slice(0, 2).map((s) => s[0] || "").join("") || "LY").toUpperCase();
      ctx.fillText(ini, w / 2, ay); ctx.textAlign = "left";
      drawCodeBar(ctx, pad, h - pad - 74, cw, 74, entry.code, prog, th);
      return;
    }

    if (activeVariant === "cursor-ai-composer") {
      const cy = pad + 44, ch = Math.round(h * 0.36);
      rr(ctx, pad, cy, cw, ch, 16);
      ctx.fillStyle = th.surface; ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.14)"; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = th.text; ctx.font = '700 17px "JetBrains Mono", monospace';
      ctx.textBaseline = "middle";
      ctx.fillText(`Composer · ${slug}.ts`, pad + 18, cy + 28);
      rr(ctx, w - pad - 156, cy + 12, 140, 32, 16);
      ctx.fillStyle = "#22c55e"; ctx.fill();
      ctx.fillStyle = "#052e16"; ctx.font = '800 14px "Space Grotesk", sans-serif'; ctx.textAlign = "center";
      ctx.fillText("Accept All ⌘⏎", w - pad - 86, cy + 28); ctx.textAlign = "left";

      rr(ctx, pad + 16, cy + 64, cw - 32, 48, 10);
      ctx.fillStyle = "rgba(239,68,68,0.16)"; ctx.fill();
      ctx.fillStyle = "#fca5a5"; ctx.font = '500 17px "JetBrains Mono", monospace';
      ctx.fillText(`- // previous_beat("${slug}")`, pad + 28, cy + 88, cw - 56);

      rr(ctx, pad + 16, cy + 126, cw - 32, 74, 10);
      ctx.fillStyle = "rgba(34,197,94,0.18)"; ctx.fill();
      ctx.strokeStyle = "rgba(74,222,128,0.4)"; ctx.stroke();
      ctx.fillStyle = th.fn;
      ctx.fillText(`+ ${entry.code.slice(0, Math.max(1, Math.round(entry.code.length * prog)))}_`, pad + 28, cy + 163, cw - 56);

      drawLyricCenter(ctx, w / 2, cy + ch + (h - pad - (cy + ch)) * 0.48, cw - 20, entry.text, th, pulse, heroSize);
      return;
    }

    if (activeVariant === "lyrics-karaoke-glow") {
      drawTopBar(ctx, w, pad, `${title.toUpperCase()} · VOCAL SYNC`, `${fmtTime(t)} / ${fmtTime(totalDur)}`, th);
      const words = String(entry.text || "").split(/\s+/).filter(Boolean);
      const activeWord = Math.min(words.length - 1, Math.floor(prog * words.length * 1.1));
      const wordSz = Math.round(heroSize * 0.92);
      ctx.font = `800 ${wordSz}px "Bricolage Grotesque", sans-serif`;
      ctx.textBaseline = "middle";
      const rowsW = [[]];
      let rowCurW = 0;
      const maxRowW = cw - 40;
      words.forEach((wd) => {
        const ww = ctx.measureText(wd).width + 32;
        if (rowCurW + ww > maxRowW && rowsW[rowsW.length - 1].length) {
          rowsW.push([wd]);
          rowCurW = ww;
        } else {
          rowsW[rowsW.length - 1].push(wd);
          rowCurW += ww + 10;
        }
      });
      const lh = wordSz * 1.48;
      const startY = h * 0.44 - ((rowsW.length - 1) * lh) / 2;
      let flatIdx = 0;
      rowsW.forEach((rowArr, rIdx) => {
        const widths = rowArr.map((wd) => ctx.measureText(wd).width + 26);
        const totalRowW = widths.reduce((a, b) => a + b, 0) + (rowArr.length - 1) * 10;
        let rx = w / 2 - totalRowW / 2;
        const ry = startY + rIdx * lh;
        rowArr.forEach((wd, cIdx) => {
          const boxW = widths[cIdx];
          if (flatIdx === activeWord) {
            rr(ctx, rx, ry - wordSz * 0.62, boxW, wordSz * 1.24, 14);
            ctx.fillStyle = th.accent; ctx.fill();
            ctx.fillStyle = th.bg;
          } else {
            ctx.fillStyle = flatIdx < activeWord ? th.text : `${th.text}55`;
          }
          ctx.textAlign = "center";
          ctx.fillText(wd, rx + boxW / 2, ry);
          rx += boxW + 10;
          flatIdx += 1;
        });
      });
      ctx.textAlign = "left";
      drawCodeBar(ctx, pad, h - pad - 74, cw, 74, entry.code, prog, th);
      return;
    }

    if (activeVariant === "iphone-notes-confession") {
      const cardY = Math.round(h * 0.16), cardH = Math.round(h * 0.68);
      rr(ctx, pad, cardY, cw, cardH, 18);
      ctx.fillStyle = "#1c1917"; ctx.fill();
      ctx.strokeStyle = "rgba(251,191,36,0.3)"; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = "#fbbf24"; ctx.font = '700 18px "Space Grotesk", sans-serif';
      ctx.textBaseline = "middle";
      ctx.fillText("‹ Notes", pad + 22, cardY + 32);
      ctx.textAlign = "right"; ctx.fillText("Done", w - pad - 22, cardY + 32);
      ctx.textAlign = "center"; ctx.fillStyle = "#a8a29e"; ctx.font = '500 15px "Space Grotesk", sans-serif';
      ctx.fillText(`Today at 02:17 AM · ${title}`, w / 2, cardY + 66);
      ctx.textAlign = "left";

      if (activeIdx > 0) {
        ctx.fillStyle = "#a8a29e"; ctx.font = '600 22px "Bricolage Grotesque", sans-serif';
        ctx.fillText(lines[activeIdx - 1].text, pad + 24, cardY + 132, cw - 48);
      }
      const typedLyric = entry.text.slice(0, Math.max(1, Math.round(entry.text.length * prog)));
      ctx.fillStyle = "#fffbeb"; ctx.font = `700 ${Math.round(heroSize * 0.85)}px "Bricolage Grotesque", sans-serif`;
      const wrapped = wrapLines(ctx, typedLyric + "|", cw - 48).slice(0, 3);
      wrapped.forEach((ln, i) => ctx.fillText(ln, pad + 24, cardY + 198 + i * 48, cw - 48));

      rr(ctx, pad + 20, cardY + cardH - 88, cw - 40, 62, 10);
      ctx.fillStyle = "rgba(0,0,0,0.4)"; ctx.fill();
      ctx.fillStyle = "#fbbf24"; ctx.font = '500 16px "JetBrains Mono", monospace';
      ctx.fillText(`// ${entry.code.slice(0, Math.max(1, Math.round(entry.code.length * prog)))}`, pad + 34, cardY + cardH - 57, cw - 68);
      return;
    }

    if (activeVariant === "macro-cursor-zoom-type" || activeVariant === "sublime-minimap-zoom") {
      const z = (1.22 + Math.sin(prog * Math.PI) * 0.18 + pulse * 0.03) * (activeFx === "typing-zoom" ? 1.08 : 1);
      const boxY = Math.round(h * 0.22), boxH = Math.round(h * 0.28);
      const typed = entry.code.slice(0, Math.max(1, Math.round(entry.code.length * prog)));
      const prefix = `${activeIdx + 1}  ${typed}`;
      ctx.font = '700 20px "JetBrains Mono", monospace';
      const curX = pad + 18 + Math.min(cw - 40, ctx.measureText(prefix).width);
      const curY = boxY + boxH * 0.56;
      ctx.save();
      applyClampedCanvasZoom(ctx, w, h, curX, curY, z, 0.58);
      rr(ctx, pad, boxY, cw, boxH, 16);
      ctx.fillStyle = th.surface; ctx.fill();
      ctx.strokeStyle = th.accent; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = th.muted; ctx.font = '600 14px "JetBrains Mono", monospace';
      ctx.fillText(`${slug}.ts   ZOOM ${z.toFixed(2)}x`, pad + 18, boxY + 28);
      ctx.fillStyle = th.fn; ctx.font = '700 20px "JetBrains Mono", monospace';
      ctx.fillText(`${prefix}▌`, pad + 18, curY, cw - 36);
      if (activeVariant === "sublime-minimap-zoom") {
        for (let i = 0; i < 8; i++) {
          ctx.fillStyle = i === 3 ? th.accent : "rgba(255,255,255,0.22)";
          ctx.fillRect(w - pad - 54, boxY + 42 + i * 16, 22 + ((i * 7) % 18), 5);
        }
      }
      drawLyricCenter(ctx, w / 2, boxY + boxH + 110, cw - 20, entry.text, th, pulse, Math.round(heroSize * 0.9));
      ctx.restore();
      return;
    }

    if (activeVariant === "google-search-zoom" || activeVariant === "arc-browser-url-zoom" || activeVariant === "ai-slash-command-zoom") {
      const z = (1.16 + Math.sin(prog * Math.PI) * 0.16) * (activeFx === "typing-zoom" ? 1.08 : 1);
      const by = Math.round(h * 0.30);
      const prefix = activeVariant === "arc-browser-url-zoom" ? (watermark ? "⌘T  https://lytune.dev/" : "⌘T  https://music.local/") : activeVariant === "ai-slash-command-zoom" ? "/lyrics  " : "⌕  ";
      const typed = entry.text.slice(0, Math.max(1, Math.round(entry.text.length * Math.min(1, prog * 1.15))));
      ctx.font = '700 20px "Space Grotesk", sans-serif';
      const curX = pad + 24 + Math.min(cw - 52, ctx.measureText(`${prefix}${typed}`).width);
      const curY = by + 34;
      ctx.save();
      applyClampedCanvasZoom(ctx, w, h, curX, curY, z, 0.56);
      rr(ctx, pad, by, cw, 68, 34);
      ctx.fillStyle = th.surface; ctx.fill();
      ctx.strokeStyle = th.accent; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = th.text; ctx.font = '700 20px "Space Grotesk", sans-serif';
      ctx.textBaseline = "middle";
      ctx.fillText(`${prefix}${typed}|`, pad + 24, curY, cw - 48);
      rr(ctx, pad, by + 84, cw, 128, 16);
      ctx.fillStyle = th.surface; ctx.fill();
      ctx.fillStyle = th.accent; ctx.font = '700 24px "Bricolage Grotesque", sans-serif';
      ctx.fillText(entry.text, pad + 22, by + 132, cw - 44);
      ctx.fillStyle = th.fn; ctx.font = '500 16px "JetBrains Mono", monospace';
      ctx.fillText(entry.code, pad + 22, by + 178, cw - 44);
      ctx.restore();
      return;
    }

    if (activeVariant === "typewriter-carriage-zoom" || activeVariant === "instant-polaroid-frame") {
      const carriageX = activeVariant === "typewriter-carriage-zoom" ? (0.28 - prog * 0.56) * 56 : 0;
      ctx.save();
      ctx.translate(w / 2 + carriageX, h / 2);
      if (activeVariant === "instant-polaroid-frame") ctx.rotate(Math.sin(t * 1.4) * 0.04);
      ctx.translate(-w / 2, -h / 2);
      const ry = Math.round(h * 0.18), rh = Math.round(h * 0.64);
      rr(ctx, pad, ry, cw, rh, 14);
      ctx.fillStyle = "#f5efe6"; ctx.fill();
      if (activeVariant === "instant-polaroid-frame") {
        rr(ctx, pad + 20, ry + 20, cw - 40, Math.round(rh * 0.56), 8);
        ctx.fillStyle = th.bg; ctx.fill();
        drawLyricCenter(ctx, w / 2, ry + 20 + Math.round(rh * 0.28), cw - 70, entry.text, th, pulse, Math.round(heroSize * 0.85));
        ctx.fillStyle = "#334155"; ctx.font = '700 16px "JetBrains Mono", monospace';
        ctx.fillText(`${artist} · ${title}`, pad + 24, ry + rh - 96, cw - 48);
        ctx.fillText(entry.code, pad + 24, ry + rh - 56, cw - 48);
      } else {
        const typed = entry.text.slice(0, Math.max(1, Math.round(entry.text.length * Math.min(1, prog * 1.1))));
        ctx.fillStyle = "#1c1917"; ctx.font = `700 ${Math.round(heroSize * 0.85)}px "JetBrains Mono", monospace`;
        wrapLines(ctx, `${typed}|`, cw - 48).slice(0, 3).forEach((ln, i) => ctx.fillText(ln, pad + 24, ry + 110 + i * 48, cw - 48));
        ctx.fillStyle = "#57534e"; ctx.font = '500 16px "JetBrains Mono", monospace';
        ctx.fillText(entry.code, pad + 24, ry + rh - 60, cw - 48);
      }
      ctx.restore();
      return;
    }

    if (activeVariant === "whatsapp-dark-chat" || activeVariant === "tiktok-live-stream" || activeVariant === "instagram-close-friends" || activeVariant === "discord-cyber-dm") {
      drawTopBar(ctx, w, pad, activeVariant === "tiktok-live-stream" ? `@${slug}  ● LIVE` : activeVariant === "instagram-close-friends" ? "★ Close Friends" : `${artist} · online`, fmtTime(t), th);
      const midY = Math.round(h * 0.42);
      rr(ctx, pad + 12, midY - 70, cw - 24, 150, 22);
      ctx.fillStyle = activeVariant === "whatsapp-dark-chat" ? "#005c4b" : th.surface; ctx.fill();
      ctx.strokeStyle = activeVariant === "instagram-close-friends" ? "#22c55e" : th.accent; ctx.lineWidth = 2; ctx.stroke();
      drawLyricCenter(ctx, w / 2, midY + 4, cw - 60, entry.text, th, pulse, Math.round(heroSize * 0.85));
      if (activeVariant === "whatsapp-dark-chat") {
        ctx.fillStyle = "#53bdeb"; ctx.font = '700 13px "JetBrains Mono", monospace'; ctx.textAlign = "right";
        ctx.fillText(`${fmtTime(t)} ✓✓`, w - pad - 28, midY + 62); ctx.textAlign = "left";
      }
      drawCodeBar(ctx, pad, h - pad - 74, cw, 74, entry.code, prog, th);
      return;
    }

    if (activeVariant === "capcut-3d-tilt-bounce" || activeVariant === "kinetic-crash-zoom" || activeVariant === "spotify-wrapped-poster" || activeVariant === "spatial-vision-glass" || activeVariant === "sniper-hud-reticle" || activeVariant === "handycam-rec-viewfinder") {
      const z = 0.96 + Math.pow(pulse, 1.3) * 0.16;
      ctx.save();
      ctx.translate(w / 2, h / 2);
      if (activeVariant === "capcut-3d-tilt-bounce" || activeVariant === "spatial-vision-glass") ctx.rotate(Math.sin(t * 2.1) * 0.06);
      ctx.scale(z, z);
      ctx.translate(-w / 2, -h / 2);
      drawTopBar(ctx, w, pad, activeVariant === "handycam-rec-viewfinder" ? "● REC  ZOOM 1.8x" : activeVariant === "sniper-hud-reticle" ? "LOCKED · 2.8x" : `${title.toUpperCase()}`, fmtTime(t), th);
      rr(ctx, pad + 8, Math.round(h * 0.25), cw - 16, Math.round(h * 0.42), 24);
      ctx.fillStyle = `${th.surface}dd`; ctx.fill();
      ctx.strokeStyle = th.accent; ctx.lineWidth = 2.5; ctx.stroke();
      drawLyricCenter(ctx, w / 2, Math.round(h * 0.46), cw - 52, entry.text, th, pulse, Math.round(heroSize * 0.98));
      drawCodeBar(ctx, pad, h - pad - 74, cw, 74, entry.code, prog, th);
      ctx.restore();
      return;
    }

    if (activeVariant === "waveform-seekbar-zoom" || activeVariant === "cinema-pause-overlay" || activeVariant === "figma-infinite-canvas") {
      drawTopBar(ctx, w, pad, activeVariant === "cinema-pause-overlay" ? "PAUSED · S01:E07" : activeVariant === "figma-infinite-canvas" ? "Artboard · 164%" : `WAVEFORM · ${title}`, fmtTime(t), th);
      const midY = Math.round(h * 0.34);
      for (let i = 0; i < 28; i++) {
        const bh = 20 + Math.round((0.25 + energy * 0.45 + Math.abs(Math.sin(i * 0.55 + t * 5)) * 0.45) * 90);
        const bx = pad + (i / 28) * cw;
        ctx.fillStyle = (i / 28) <= clamp01(t / Math.max(1, totalDur)) ? th.accent : "rgba(255,255,255,0.2)";
        ctx.fillRect(bx, midY - bh / 2, Math.max(4, cw / 36), bh);
      }
      drawLyricCenter(ctx, w / 2, Math.round(h * 0.60), cw - 20, entry.text, th, pulse, heroSize);
      drawCodeBar(ctx, pad, h - pad - 74, cw, 74, entry.code, prog, th);
      return;
    }

    const PHOTO_VARIANTS = new Set([
      "wrapped-aura-photo", "wrapped-artist-persona", "ios-lockscreen-player", "apple-music-sing-cover",
      "vogue-magazine-cover", "kpop-hologram-photocard", "y2k-cyber-digicam", "kodak-film-contact",
      "scrapbook-ransom-collage", "newspaper-front-headline", "vinyl-gatefold-sleeve", "museum-gallery-plaque",
      "spotify-canvas-loop", "polaroid-clothesline-drop", "couple-chat-wallpaper", "festival-tour-poster",
      "vhs-camcorder-memory", "cd-jewel-case-insert", "pinterest-moodboard-grid", "cinema-imax-poster",
    ]);
    if (PHOTO_VARIANTS.has(activeVariant)) {
      const fullBleed = activeVariant === "ios-lockscreen-player" || activeVariant === "spotify-canvas-loop" || activeVariant === "vhs-camcorder-memory" || activeVariant === "couple-chat-wallpaper" || activeVariant === "apple-music-sing-cover";
      if (fullBleed) {
        drawPhotoCover(ctx, 0, 0, w, h, 0, th, pulse, artist);
        const sc = ctx.createLinearGradient(0, 0, 0, h);
        sc.addColorStop(0, "rgba(2,6,23,0.48)"); sc.addColorStop(0.5, "rgba(2,6,23,0.25)"); sc.addColorStop(1, "rgba(2,6,23,0.88)");
        ctx.fillStyle = sc; ctx.fillRect(0, 0, w, h);
        if (activeVariant === "ios-lockscreen-player") {
          ctx.fillStyle = "#f8fafc"; ctx.textAlign = "center";
          ctx.font = `800 ${Math.round(w * 0.14)}px "Bricolage Grotesque", sans-serif`;
          ctx.fillText("02:17", w / 2, pad + Math.round(h * 0.12)); ctx.textAlign = "left";
        } else if (activeVariant === "vhs-camcorder-memory") {
          ctx.fillStyle = "#f8fafc"; ctx.font = '800 20px "JetBrains Mono", monospace';
          ctx.fillText(`PLAY ▶   ${fmtTime(t)}:00`, pad, pad + 32);
        }
        drawLyricCenter(ctx, w / 2, Math.round(h * (activeVariant === "ios-lockscreen-player" ? 0.58 : 0.72)), cw - 36, entry.text, th, pulse, Math.round(heroSize * 0.96));
        drawTopBar(ctx, w, pad, `${artist} · ${title}`, fmtTime(t), th);
      } else {
        const badge = activeVariant === "wrapped-aura-photo" ? "#1 TOP SONG" : activeVariant === "vogue-magazine-cover" ? (watermark ? "LYTUNE ISSUE 09" : "ISSUE 09") : activeVariant === "y2k-cyber-digicam" ? "FINE 5.0MP · '26 12 06" : activeVariant === "newspaper-front-headline" ? "THE MIDNIGHT CHRONICLE" : `${title.toUpperCase()}`;
        drawTopBar(ctx, w, pad, badge, fmtTime(t), th);
        const py = pad + 72, ph = Math.round(h * 0.44);
        drawPhotoCover(ctx, pad + 18, py, cw - 36, ph, activeVariant === "wrapped-artist-persona" ? Math.round((cw - 36) / 2) : 20, th, pulse, artist);
        drawLyricCenter(ctx, w / 2, py + ph + Math.round((h - pad - (py + ph)) * 0.48), cw - 24, entry.text, th, pulse, Math.round(heroSize * 0.94));
      }
      return;
    }

    if (activeVariant === "vscode-cinema" || activeVariant === "git-diff-story") {
      const isDiff = activeVariant === "git-diff-story";
      const winX = pad, winY = Math.round(h * 0.14), winW = cw, winH = Math.round(h * 0.66);
      const winStart = Math.max(0, activeIdx - 2);
      const slice = lines.slice(winStart, Math.min(lines.length, winStart + 5));
      const curRowIdx = Math.max(0, slice.indexOf(entry));
      const rowY = winY + 116 + curRowIdx * 62;
      const typedStr = (isDiff ? "+ " : "") + entry.code.slice(0, syncedCodeChars(entry.code, entry.text, prog));
      ctx.font = '600 19px "JetBrains Mono", monospace';
      const curX = winX + 64 + Math.min(winW - 92, ctx.measureText(typedStr).width);
      const z = (activeFx === "typing-zoom" ? 1.32 : 1.18) + Math.sin(prog * Math.PI) * 0.08 + pulse * 0.02;

      ctx.save();
      applyClampedCanvasZoom(ctx, w, h, curX, rowY, z, 0.56);
      rr(ctx, winX, winY, winW, winH, 16);
      ctx.fillStyle = th.surface; ctx.fill();
      ctx.strokeStyle = `${th.accent}55`; ctx.lineWidth = 2; ctx.stroke();

      // Title bar + traffic lights
      rr(ctx, winX, winY, winW, 44, 16);
      ctx.fillStyle = th.bg; ctx.fill();
      ["#ff5f56", "#ffbd2e", "#27c93f"].forEach((col, i) => {
        ctx.fillStyle = col; ctx.beginPath(); ctx.arc(winX + 24 + i * 18, winY + 22, 5.5, 0, Math.PI * 2); ctx.fill();
      });
      ctx.fillStyle = th.muted; ctx.font = '600 14px "JetBrains Mono", monospace'; ctx.textBaseline = "middle";
      ctx.fillText(isDiff ? `git diff · ${slug}.ts` : `${slug}.ts${watermark ? " — Lytune Studio" : ""}`, winX + 86, winY + 22, winW - 180);
      ctx.textAlign = "right"; ctx.fillStyle = th.accent;
      ctx.fillText(fmtTime(t), winX + winW - 18, winY + 22); ctx.textAlign = "left";

      // Code rows
      slice.forEach((ln, idx) => {
        const y = winY + 116 + idx * 62;
        const isCur = ln === entry;
        const isFuture = lines.indexOf(ln) > activeIdx;
        if (isCur) {
          ctx.fillStyle = isDiff ? "rgba(34, 197, 94, 0.16)" : `${th.accent}24`;
          ctx.fillRect(winX + 8, y - 24, winW - 16, 48);
          ctx.fillStyle = isDiff ? "#22c55e" : th.accent;
          ctx.fillRect(winX + 8, y - 24, 4, 48);
        }
        ctx.font = '500 14px "JetBrains Mono", monospace';
        ctx.fillStyle = th.muted;
        ctx.fillText(String(winStart + idx + 1).padStart(2, "0"), winX + 24, y);
        ctx.font = isCur ? '600 19px "JetBrains Mono", monospace' : '500 18px "JetBrains Mono", monospace';
        if (isFuture) {
          ctx.fillStyle = `${th.muted}66`;
          ctx.fillText(`// ${ln.text}`, winX + 64, y, winW - 84);
        } else {
          const txtShown = isCur ? `${typedStr}▌` : (isDiff ? `- ${ln.code}` : ln.code);
          ctx.fillStyle = isCur ? th.fn : (isDiff ? "#fca5a5" : th.text);
          ctx.fillText(txtShown, winX + 64, y, winW - 84);
        }
      });

      // Bottom terminal panel inside window
      const termY = winY + winH - 122;
      ctx.fillStyle = th.bg;
      ctx.fillRect(winX + 2, termY, winW - 4, 118);
      ctx.fillStyle = "#4ade80"; ctx.font = '600 14px "JetBrains Mono", monospace';
      ctx.fillText(`${watermark ? "dev@lytune $ lytune" : "dev@music $ audio"} play --line=${activeIdx + 1}`, winX + 20, termY + 34, winW - 40);
      ctx.fillStyle = th.accent; ctx.font = '700 20px "Bricolage Grotesque", sans-serif';
      ctx.fillText(`▶ "${entry.text}"`, winX + 20, termY + 76, winW - 40);
      ctx.restore();
      return;
    }

    // Default adaptable studio blueprint for code-IDE / diff / terminal / pipeline / dashboard variants
    drawTopBar(ctx, w, pad, `${activeVariant} · ${slug}.ts`, `${fmtTime(t)} / ${fmtTime(totalDur)}`, th);
    const bodyY = pad + 68;
    const codeBoxH = Math.round(h * 0.30);
    rr(ctx, pad, bodyY, cw, codeBoxH, 14);
    ctx.fillStyle = th.surface; ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.12)"; ctx.lineWidth = 1.5; ctx.stroke();

    // Multi-line code preview highlighting active line
    const slice = lines.slice(Math.max(0, activeIdx - 1), activeIdx + 2);
    ctx.font = '500 19px "JetBrains Mono", monospace';
    slice.forEach((ln, idx) => {
      const rowY = bodyY + 46 + idx * 54;
      const isCur = ln === entry;
      if (isCur) {
        ctx.fillStyle = activeVariant.includes("conflict") || activeVariant.includes("diff") ? `${th.accent2}26` : `${th.accent}22`;
        ctx.fillRect(pad + 6, rowY - 22, cw - 12, 42);
      }
      const prefix = activeVariant.includes("diff") ? (isCur ? "+ " : "- ") : activeVariant.includes("terminal") || activeVariant.includes("cli") || activeVariant.includes("ssh") ? "$ " : `${String(lines.indexOf(ln) + 1).padStart(2, "0")} `;
      const txtShown = isCur ? ln.code.slice(0, Math.max(1, Math.round(ln.code.length * prog))) + "_" : ln.code;
      ctx.fillStyle = isCur ? th.fn : th.muted;
      ctx.fillText(prefix + txtShown, pad + 18, rowY, cw - 36);
    });

    // Main vocal-synced lyric hero stage
    const midY = bodyY + codeBoxH + (h - pad - 88 - (bodyY + codeBoxH)) / 2;
    drawLyricCenter(ctx, w / 2, midY, cw - 20, entry.text, th, pulse, heroSize);

    // Progress + artist footer
    const footY = h - pad - 44;
    rr(ctx, pad, footY, cw, 6, 3);
    ctx.fillStyle = "rgba(255,255,255,0.12)"; ctx.fill();
    rr(ctx, pad, footY, cw * clamp01(t / Math.max(1, totalDur)), 6, 3);
    ctx.fillStyle = th.accent; ctx.fill();
    ctx.fillStyle = th.muted; ctx.font = '500 15px "JetBrains Mono", monospace';
    ctx.fillText(`${artist} — ${title} · ${activeVariant}`, pad, footY + 26, cw);
  }

  let currentTile;
  function renderStage() {
    drawStudioFrame(demoTime);
    const activeId = selected.length === 1 ? selected[0] : activeVariant;
    const tile = tileById.get(activeId);
    if (tile !== currentTile) {
      currentTile?.classList.remove("active");
      currentTile?.setAttribute("aria-pressed", "false");
      currentTile = tile;
      currentTile.classList.add("active");
      currentTile.setAttribute("aria-pressed", "true");
    }
    const name = byId.get(activeVariant).name;
    if (titleLabel.textContent !== name) titleLabel.textContent = name;
    drawWave();
    const layout = selected.length === 1 ? "--variant " + selected[0] : '--sequence "' + selected.join(",") + '"';
    const timing = document.getElementById("pg-timing");
    const duration = (totalDur / scenes.length).toFixed(2);
    timing.textContent = scenes.length > 1 ? scenes.length + " scenes · " + duration + "s each" : "1 scene · " + duration + "s";
    if (cmdEl) {
      const files = hasUploadedAudio
        ? " --manifest work/song_manifest.json --audio work/media/audio.mp3 --out work/mix.mp4 "
        : " --manifest examples/sample-manifest-code-lofi.json --audio docs/media/midnight-compile.mp3 --out mix.mp4 ";
      const cover = userPhotoImg && !userPhotoUrl ? " --photo docs/media/night-train.png" : "";
      cmdEl.textContent = "python scripts/render_html_to_mp4.py --studio-dir assets/templates/html-studio" +
        cover + files +
        layout + " --theme " + activeTheme + " --width " + canvas.width + " --height " + canvas.height +
        " --fx " + activeFx + " --max-duration 0" + (overlays.size ? ' --overlays "' + [...overlays].join(",") + '"' : " --clean");
    }
    if (scrubber) {
      scrubber.max = String(totalDur);
      scrubber.value = String(demoTime.toFixed(2));
    }
    if (timecodeEl) timecodeEl.textContent = `${fmtTime(demoTime)} / ${fmtTime(totalDur)}`;
  }

  function tick() {
    if (!isPlaying) return;
    demoTime = audioEl.currentTime || 0;
    renderStage();
    if (isRecording && streamDest) {
      genStatusEl.textContent = "Recording " + fmtTime(demoTime) + " of " + fmtTime(totalDur);
    }
    rafId = requestAnimationFrame(tick);
  }

  function startPlayback() {
    if (audioCtx?.state === "suspended") audioCtx.resume();
    if (demoTime >= totalDur || audioEl.ended) demoTime = 0;
    audioEl.currentTime = demoTime;
    isPlaying = true;
    playBtn.setAttribute("aria-pressed", "true");
    audioEl.play().catch(() => {
      if (!isPlaying) return;
      stopPlayback();
      if (isRecording) stopRecording();
      genStatusEl.textContent = "Could not play this audio. Choose a playable file and try again.";
    });
    cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(tick);
  }

  function stopPlayback() {
    isPlaying = false;
    playBtn.setAttribute("aria-pressed", "false");
    audioEl.pause();
    cancelAnimationFrame(rafId);
  }

  audioEl.addEventListener("ended", () => {
    demoTime = totalDur;
    renderStage();
    stopPlayback();
    if (isRecording) stopRecording();
  });

  function ensureAudioGraph() {
    if (audioCtx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    audioCtx = new AC();
    const src = audioCtx.createMediaElementSource(audioEl);
    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 128;
    freqData = new Uint8Array(analyser.frequencyBinCount);
    streamDest = audioCtx.createMediaStreamDestination();
    src.connect(analyser);
    analyser.connect(audioCtx.destination);
    analyser.connect(streamDest);
  }

  function triggerDownload(blob, filename) {
    const u = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = u;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 2000);
  }

  function startRecording() {
    if (typeof MediaRecorder === "undefined" || !canvas.captureStream) {
      if (genStatusEl) genStatusEl.textContent = "MediaRecorder unsupported in this browser; PNG export still works.";
      return;
    }
    ensureAudioGraph();
    const cStream = canvas.captureStream(30);
    const tracks = [...cStream.getVideoTracks()];
    if (streamDest) {
      tracks.push(...streamDest.stream.getAudioTracks());
    } else {
      genStatusEl.textContent = "Recording without audio. Select an audio file or open the hosted studio for sound.";
    }
    const mixed = new MediaStream(tracks);
    const mimes = [
      "video/mp4;codecs=avc1,mp4a.40.2",
      "video/mp4",
      "video/webm;codecs=vp9,opus",
      "video/webm;codecs=vp8,opus",
      "video/webm",
    ];
    let mime = "";
    for (const m of mimes) {
      if (MediaRecorder.isTypeSupported(m)) { mime = m; break; }
    }
    recChunks = [];
    try {
      mediaRecorder = mime ? new MediaRecorder(mixed, { mimeType: mime, videoBitsPerSecond: 6000000 }) : new MediaRecorder(mixed);
    } catch (_) {
      mediaRecorder = new MediaRecorder(mixed);
    }
    mediaRecorder.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) recChunks.push(ev.data);
    };
    mediaRecorder.onstop = () => {
      const usedMime = (mediaRecorder && mediaRecorder.mimeType) || mime || "video/webm";
      const ext = usedMime.includes("mp4") ? "mp4" : "webm";
      const blob = new Blob(recChunks, { type: usedMime });
      const fname = "lytune_" + (selected.length > 1 ? "mix" : selected[0]) + "_" + activeTheme + "." + ext;
      triggerDownload(blob, fname);
      if (genStatusEl) genStatusEl.textContent = `Saved ${fname} (${(blob.size / 1048576).toFixed(2)} MB)`;
    };

    audioEl.currentTime = 0;
    demoTime = 0;
    renderStage();
    mediaRecorder.start(250);
    isRecording = true;
    playBtn.disabled = scrubber.disabled = audioBtn.disabled = audioClearBtn.disabled = aspectSelect.disabled = true;
    if (recordBtn) {
      recordBtn.textContent = "Stop & save";
      recordBtn.classList.add("recording");
    }
    startPlayback();
  }

  function stopRecording() {
    stopPlayback();
    playBtn.disabled = scrubber.disabled = audioBtn.disabled = audioClearBtn.disabled = aspectSelect.disabled = false;
    isRecording = false;
    if (recordBtn) {
      recordBtn.textContent = "Record video";
      recordBtn.classList.remove("recording");
    }
    if (mediaRecorder && mediaRecorder.state !== "inactive") {
      mediaRecorder.stop();
    }
  }

  const category = document.getElementById("category");
  const searchInput = document.getElementById("variant-search");
  const countBadge = document.getElementById("variant-count");
  const emptyState = document.getElementById("empty");
  const byId = new Map(VARIANTS.map(v => [v.id, v]));
  const tileById = new Map();
  const featured = ["wrapped-triptych", "vscode-cinema", "vinyl-gatefold-sleeve", "wrapped-echo",
    "ios-lockscreen-player", "cinema-imax-poster", "matrix-audio-equalizer", "wrapped-orbit",
    "y2k-cyber-digicam", "iphone-imessage-typing", "newspaper-front-headline", "piano-roll-midi"];
  const ordered = [...new Set([...featured, ...byId.keys()])];
  for (const group of new Set(ordered.map(id => byId.get(id).group))) {
    category.add(new Option(group, group));
  }
  for (const v of VARIANTS) selectVariant.add(new Option(v.name, v.id));
  selectVariant.value = selected[0];
  for (const id of ordered) {
    const v = byId.get(id);
    const card = document.createElement("button");
    card.type = "button";
    card.className = "variant-tile";
    card.dataset.variant = id;
    card.dataset.search = [id, v.name, v.group, v.tags, v.desc, v.indonesian].join(" ").toLowerCase();
    card.title = v.name + " · " + v.group;
    const thumbnail = new Image();
    thumbnail.loading = "lazy";
    thumbnail.decoding = "async";
    thumbnail.alt = "";
    thumbnail.src = "./previews/" + id + ".jpg";
    const label = document.createElement("span");
    label.textContent = v.name;
    card.append(thumbnail, label);
    variantGrid.append(card);
    tileById.set(id, card);
  }

  function filterGallery() {
    const terms = searchInput.value.toLowerCase().trim().split(/\s+/);
    let count = 0;
    for (const [id, card] of tileById) {
      card.hidden = (category.value && byId.get(id).group !== category.value)
        || !terms.every(word => card.dataset.search.includes(word));
      if (!card.hidden) count++;
    }
    countBadge.textContent = count === ordered.length ? count + " styles" : count + " / " + ordered.length;
    emptyState.hidden = count !== 0;
    variantGrid.scrollTo(0, 0);
  }
  searchInput.addEventListener("input", filterGallery);
  category.addEventListener("change", filterGallery);
  document.getElementById("clear-filters").addEventListener("click", () => {
    searchInput.value = category.value = "";
    filterGallery();
    searchInput.focus();
  });
  filterGallery();

  const guide = document.getElementById("style-notes");
  document.getElementById("notes-btn").addEventListener("click", () => {
    const v = byId.get(selected.length === 1 ? selected[0] : activeVariant);
    document.getElementById("note-name").textContent = v.name;
    document.getElementById("note-meta").textContent = v.id + " / " + v.theme;
    document.getElementById("note-en").textContent = v.desc;
    document.getElementById("note-id").textContent = v.indonesian;
    const base = isFile ? "../STYLES/" : "https://github.com/josskixg/lytune/blob/main/STYLES/";
    document.getElementById("note-guide").href = base + v.id + ".md";
    const shots = ["-verse", "", "-outro"];
    if (v.id === "vscode-cinema") shots.push("-push");
    if (v.id === "wrapped-story") shots.splice(2, 0, "-echo");
    document.getElementById("note-images").replaceChildren(...shots.map((suffix, i) => {
      const link = document.createElement("a");
      const image = new Image();
      image.alt = v.name + ", frame " + (i + 1);
      link.href = image.src = "./previews/" + v.id + suffix + ".jpg";
      link.target = "_blank";
      link.appendChild(image);
      return link;
    }));
    guide.showModal();
    guide.scrollTop = 0;
  });

  const help = document.getElementById("help");
  document.getElementById("help-btn").addEventListener("click", () => {
    refreshSnippet();
    help.showModal();
    help.scrollTop = 0;
  });
  if (["#workflow", "#brand", "#quickstart"].includes(location.hash)) help.showModal();

  const sceneList = document.getElementById("pg-scenes");

  function updateScenes() {
    scenes = LytuneRecap.expand(selected);
    renderStage();
  }

  function setVariant(vid) {
    selected[0] = vid;
    selectVariant.value = vid;
    scenes = LytuneRecap.expand(selected);
    if (selected.length > 1) {
      audioEl.currentTime = demoTime = 0;
    }
    if (selected.length === 1) setTheme(byId.get(vid).theme);
    else renderStage();
  }

  function rebuildSceneList() {
    sceneList.replaceChildren();
    selected.slice(1).forEach((vid, index) => {
      const row = document.createElement("div");
      row.className = "pg-select-row";
      const picker = selectVariant.cloneNode(true);
      picker.removeAttribute("id");
      picker.setAttribute("aria-label", "Style " + (index + 2));
      picker.value = vid;
      picker.addEventListener("change", () => {
        selected[index + 1] = picker.value;
        scenes = LytuneRecap.expand(selected);
        const slot = LytuneRecap.expand(selected.slice(0, index + 1)).length;
        audioEl.currentTime = demoTime = totalDur * (slot + 0.01) / scenes.length;
        renderStage();
      });
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "pg-step-btn";
      remove.textContent = "×";
      remove.setAttribute("aria-label", "Remove style " + (index + 2));
      remove.addEventListener("click", () => {
        selected.splice(index + 1, 1);
        rebuildSceneList();
        (sceneList.querySelectorAll("select")[index] || document.getElementById("pg-add-scene")).focus();
      });
      row.append(picker, remove);
      sceneList.appendChild(row);
    });
    updateScenes();
  }

  document.getElementById("pg-add-scene").addEventListener("click", () => {
    selected.push(selected.at(-1) === "wrapped-orbit" ? "wrapped-echo" : "wrapped-orbit");
    rebuildSceneList();
    sceneList.lastElementChild.querySelector("select").focus();
  });
  document.getElementById("pg-story").addEventListener("click", () => {
    selected = [...LytuneRecap.story];
    audioEl.currentTime = demoTime = 0;
    selectVariant.value = selected[0];
    rebuildSceneList();
  });

  variantGrid.addEventListener("click", (e) => {
    const card = e.target.closest(".variant-tile");
    if (!card) return;
    setVariant(card.dataset.variant);
    if (matchMedia("(max-width: 1020px)").matches) {
      document.getElementById("pg-stage").scrollIntoView({ block: "start" });
    }
  });

  function stepVariant(direction) {
    const visible = ordered.filter(id => !tileById.get(id).hidden);
    if (!visible.length) return;
    const i = visible.indexOf(selected[0]);
    const next = i < 0 ? (direction > 0 ? 0 : visible.length - 1) : (i + direction + visible.length) % visible.length;
    setVariant(visible[next]);
    tileById.get(visible[next]).scrollIntoView({ block: "nearest", inline: "nearest" });
  }
  prevVarBtn.addEventListener("click", () => stepVariant(-1));
  nextVarBtn.addEventListener("click", () => stepVariant(1));

  const themeOptFrag = document.createDocumentFragment();
  const swatchFrag = document.createDocumentFragment();
  Object.entries(THEMES).forEach(([id, t]) => {
    if (selectTheme) {
      const opt = document.createElement("option");
      opt.value = id;
      opt.textContent = id.replace(/^vscode-/, "VS Code · ").replace(/-/g, " ").replace(/\b[a-z]/g, c => c.toUpperCase());
      themeOptFrag.appendChild(opt);
    }
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "swatch-dot" + (id === activeTheme ? " active" : "");
    btn.dataset.theme = id;
    btn.title = id;
    btn.setAttribute("aria-label", `Theme ${id}`);
    btn.style.background = `linear-gradient(135deg, ${t.accent} 50%, ${t.accent2} 50%)`;
    swatchFrag.appendChild(btn);
  });
  if (selectTheme) {
    selectTheme.appendChild(themeOptFrag);
    selectTheme.value = activeTheme;
  }
  swatchBar.appendChild(swatchFrag);

  function setTheme(tid) {
    if (!THEMES[tid]) return;
    activeTheme = tid;
    if (selectTheme) selectTheme.value = tid;
    swatchBar.querySelectorAll(".swatch-dot").forEach((d) => d.classList.toggle("active", d.dataset.theme === tid));
    renderStage();
  }

  swatchBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".swatch-dot");
    if (!btn) return;
    setTheme(btn.dataset.theme);
  });
  if (selectTheme) {
    selectTheme.addEventListener("change", () => setTheme(selectTheme.value));
  }
  if (selectFx) {
    selectFx.addEventListener("change", () => {
      activeFx = selectFx.value || "none";
      renderStage();
    });
  }

  selectVariant.addEventListener("change", () => setVariant(selectVariant.value));

  if (aspectSelect) {
    aspectSelect.addEventListener("change", () => {
      activeAspect = aspectSelect.value;
      const [cw, ch] = ASPECTS[activeAspect] || [720, 1280];
      canvas.width = cw;
      canvas.height = ch;
      canvas.parentElement.style.setProperty("--ratio", cw / ch);
      renderStage();
    });
  }

  if (playBtn) {
    playBtn.addEventListener("click", () => (isPlaying ? stopPlayback() : startPlayback()));
  }

  if (scrubber) {
    scrubber.addEventListener("input", () => {
      demoTime = parseFloat(scrubber.value) || 0;
      audioEl.currentTime = demoTime;
      renderStage();
    });
  }

  if (audioBtn && audioInput) {
    audioBtn.addEventListener("click", () => audioInput.click());
    audioInput.addEventListener("change", () => {
      const f = audioInput.files && audioInput.files[0];
      if (!f) return;
      stopPlayback();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      objectUrl = URL.createObjectURL(f);
      audioEl.src = objectUrl;
      hasUploadedAudio = true;
      ensureAudioGraph();
      readWave(f);
      if (audioNameEl) audioNameEl.textContent = f.name;
      if (audioClearBtn) audioClearBtn.hidden = false;

      const base = f.name.replace(/\.[^/.]+$/, "");
      if (base.includes(" - ")) {
        const parts = base.split(" - ", 2);
        if (trackArtistEl) trackArtistEl.value = parts[0].trim();
        if (trackTitleEl) trackTitleEl.value = parts[1].trim();
      } else if (trackTitleEl) {
        trackTitleEl.value = base;
      }

      audioEl.onloadedmetadata = () => {
        totalDur = Number.isFinite(audioEl.duration) && audioEl.duration > 0 ? audioEl.duration : 30;
        demoTime = 0;
        renderStage();
        if (genStatusEl) genStatusEl.textContent = `Loaded ${f.name} (${fmtTime(totalDur)}) · ready to export or record`;
      };
    });
  }

  if (audioClearBtn) {
    audioClearBtn.addEventListener("click", () => {
      stopPlayback();
      hasUploadedAudio = false;
      audioEl.onloadedmetadata = null;
      audioEl.src = demoAudio;
      trackTitleEl.value = "Midnight Compile";
      trackArtistEl.value = "LoFi Syntax";
      peaks = demoPeaks;
      if (objectUrl) { URL.revokeObjectURL(objectUrl); objectUrl = null; }
      if (audioInput) audioInput.value = "";
      if (audioNameEl) audioNameEl.textContent = "Midnight Compile.mp3";
      audioClearBtn.hidden = true;
      totalDur = 16;
      demoTime = 7.1;
      renderStage();
      if (genStatusEl) genStatusEl.textContent = "Your audio and photos stay on this device.";
    });
  }

  if (photoBtn && photoInput) {
    photoBtn.addEventListener("click", () => photoInput.click());
    photoInput.addEventListener("change", () => {
      const f = photoInput.files && photoInput.files[0];
      if (!f) return;
      if (userPhotoUrl) URL.revokeObjectURL(userPhotoUrl);
      userPhotoUrl = URL.createObjectURL(f);
      const img = new Image();
      img.onload = () => {
        if (img.src !== userPhotoUrl) return;
        coverRemoved = false;
        userPhotoImg = img;
        if (photoNameEl) photoNameEl.textContent = f.name;
        if (photoClearBtn) photoClearBtn.hidden = false;
        renderStage();
      };
      img.src = userPhotoUrl;
    });
  }

  if (photoClearBtn) {
    photoClearBtn.addEventListener("click", () => {
      coverRemoved = true;
      userPhotoImg = null;
      if (userPhotoUrl) { URL.revokeObjectURL(userPhotoUrl); userPhotoUrl = null; }
      if (photoInput) photoInput.value = "";
      if (photoNameEl) photoNameEl.textContent = "No cover";
      photoClearBtn.hidden = true;
      renderStage();
    });
  }

  [trackTitleEl, trackArtistEl, lyricsInputEl].forEach((el) => {
    if (el) el.addEventListener("input", () => renderStage());
  });

  if (exportPngBtn) {
    exportPngBtn.addEventListener("click", () => {
      renderStage();
      canvas.toBlob((blob) => {
        if (!blob) return;
        const fname = `lytune_${activeVariant}_${activeTheme}.png`;
        triggerDownload(blob, fname);
        if (genStatusEl) genStatusEl.textContent = `Exported frame ${fname} (${canvas.width}x${canvas.height})`;
      }, "image/png");
    });
  }

  if (recordBtn) {
    recordBtn.addEventListener("click", () => (isRecording ? stopRecording() : startRecording()));
  }

  copyCmdBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(cmdEl.textContent);
      copyCmdBtn.textContent = "Copied";
      setTimeout(() => (copyCmdBtn.textContent = "Copy"), 1400);
    } catch (_) {}
  });

  const snippets = {
    colab: `# 1. Open Google Colab (T4 GPU recommended):\nhttps://colab.research.google.com/github/josskixg/lytune/blob/main/lytune_colab.ipynb\n\n# 2. Run Step 1 to clone https://github.com/josskixg/lytune.git automatically\n# 3. Pick your song or upload an MP3, choose clip duration, variant, and theme, then render MP4`,
    cli: `# Install dependencies\npip install numpy jsonschema playwright faster-whisper yt-dlp\nplaywright install chromium\n\n# Run a 30-second vocal-synced render\npython scripts/acquire_audio.py --query "Hindia - Evaluasi" --out ./work/media\npython scripts/parse_lrc.py --lrc ./work/media/lyrics.lrc --out ./work/lyrics_tokens.json\npython scripts/analyze_audio.py --audio ./work/media/audio.mp3 --lyrics ./work/lyrics_tokens.json --title "Evaluasi" --artist "Hindia" --clip-duration 30 --out ./work/song_manifest.json\npython scripts/sync_lyrics.py ./work/song_manifest.json --whisper-align --audio ./work/media/audio.mp3 --repace --audit\npython scripts/render_variants.py --studio-dir ./assets/templates/html-studio --manifest ./work/song_manifest.json --audio ./work/media/audio.mp3 --out-dir ./work/variants_30s --fps 30 --max-duration 30`,
  };

  const tabPre = document.getElementById("qs-code");
  const copyTabBtn = document.getElementById("qs-copy");
  const agentApp = document.getElementById("agent-app");
  const agentPreview = document.getElementById("agent-preview");
  document.getElementById("agent-guide").href = isFile
    ? "../COMMANDS.md" : "https://github.com/josskixg/lytune/blob/main/COMMANDS.md";

  function agentPrompt() {
    const args = [
      agentApp.value + "lytune-studio",
      hasUploadedAudio ? "audio=" + JSON.stringify(audioNameEl.textContent) : "demo",
      selected.length === 1 ? "style=" + selected[0] : "mix=" + selected.join(","),
      "theme=" + activeTheme, "fx=" + activeFx, "aspect=" + activeAspect,
      overlays.size ? "overlays=" + [...overlays].join(",") : "clean"
    ];
    if (hasUploadedAudio) args.push("duration=full");
    if (userPhotoUrl) args.push("photo=" + JSON.stringify(photoNameEl.textContent));
    else if (coverRemoved) args.push("photo=none");
    else if (hasUploadedAudio) args.push('photo="docs/media/night-train.png"');
    for (const [key, field] of [["title", trackTitleEl], ["artist", trackArtistEl]]) {
      if (field.value.trim() && field.value !== field.defaultValue) args.push(key + "=" + JSON.stringify(field.value));
    }
    const lyrics = lyricsInputEl.value.trim();
    if (lyrics) args.push(/\[\d+:\d+/.test(lyrics) ? 'lyrics="lyrics.lrc"' : 'lyrics="lyrics.txt"');
    if (agentPreview.checked) args.push("preview");
    return args.join(" ");
  }

  function refreshSnippet() {
    const tab = document.querySelector(".tab-btn.active").dataset.tab;
    document.getElementById("agent-options").hidden = tab !== "skill";
    document.getElementById("agent-tip").hidden = tab !== "skill";
    tabPre.textContent = tab === "skill" ? agentPrompt() : snippets[tab];
    copyTabBtn.textContent = "Copy";
  }
  agentApp.addEventListener("change", refreshSnippet);
  agentPreview.addEventListener("change", refreshSnippet);
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      refreshSnippet();
    });
  });

  copyTabBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(tabPre.textContent);
      copyTabBtn.textContent = "Copied";
      setTimeout(() => (copyTabBtn.textContent = "Copy"), 1400);
    } catch (_) {
      window.getSelection().selectAllChildren(tabPre);
      copyTabBtn.textContent = "Copy manually";
    }
  });

  function loadDemoCover(src) {
    const cover = new Image();
    cover.onload = () => {
      if (userPhotoUrl || coverRemoved) return;
      userPhotoImg = cover;
      photoNameEl.textContent = "Night Train";
      photoClearBtn.hidden = false;
      renderStage();
    };
    cover.src = src;
  }
  if (!isFile) loadDemoCover("./media/night-train.png");

  const params = new URLSearchParams(location.search);
  const initialVariant = params.get("variant");
  if (VARIANTS.some(v => v.id === initialVariant)) setVariant(initialVariant);
  if (Object.hasOwn(THEMES, params.get("theme"))) setTheme(params.get("theme"));
  refreshSnippet();
  if (location.hash === "#variants") document.getElementById("variants").scrollIntoView();
  renderStage();
})();
