# DESIGN.md: UI dan design system v2 untuk PINTAR-STAT

Terakhir diperbarui: 2026-11-27. Status: **Locked (v2.1 Course Journey & True Character Motion, berbasis `D-16` & `D-17`, `C:\Z_Hamdan\Agent Vault\INDEX.md`, Logo `V4-D` `R-01`, Sistem Warna OKLCH 3 Lapis `R-02`, dan Aset Resmi `REF-05` + `.mp4` `R-03`)**.
Seluruh ticket implementasi UI (`R-05`, `R-06`, `R-07`, `R-08`, `P-02c`, `P-03`, `P-05`, `P-07`) wajib mematuhi spesifikasi pada dokumen ini secara bertahap dan merujuk catatan atomik terkait di `C:\Z_Hamdan\Agent Vault\INDEX.md`.

## 1. Archetype produk, filosofi & identitas khas PINTAR-STAT v2
- **Kategori produk:** Aplikasi web mandiri (PWA) *fun learning* pembinaan statistik sektoral Kabupaten Solok Selatan dan Coach Dashboard analitik terintegrasi LMS Warkop BPS.
- **Bahasa visual (`Highland Daylight Modernism`):** Cerah, modern, ceria, lapang, dan berwibawa dewasa bagi ASN usia 28-55 tahun (P1 Milenial, P2 Senior Gen-X, P3 Pegawai Mutasi). Menggantikan total bahasa desain v1 (klon Duolingo + putih-abu steril 1 aksen).
- **Logo resmi (`R-01`, aktif: `V4-D · Lapisan Jernih`):**
  - Squircle modular 3 bidang resmi BPS (`#0093DD`, `#68B92E`, `#EB891B`) dibelah kanal sinar negatif diagonal 45 derajat `5.0px` menuju modul puncak Oranye kanan-atas.
  - Lulus 4 uji keras (*Monochrome-First*, *5-Second Doodle Test*, *16px-512px Optical Scaling*, *Slap-On*).
  - Paket resmi: `public/brand/{logo-pintar-stat.svg, logo-pintar-stat-mono.svg, logo-pintar-stat-wordmark.svg, logo-pintar-stat-wordmark-dark.svg}`, `src/app/icon.svg`, dan `public/icons/{favicon-32,apple-touch-icon,icon-192,icon-512,icon-maskable-512}.png`. Wordmark resmi: `PINTAR-STAT` (tanpa `/`).
- **Bisikan budaya Solok Selatan (siap replikasi lintas kabupaten):**
  - Siluet tipis atap gonjong (`--motif-gonjong-opacity: 0.07`, rentang ketat `6%-8%`) eksklusif pada Hero Beranda, layar Login Warkop, dan layar Selebrasi Selesai Modul.
  - Garis tenun songket geometris emas tipis (`10px`, opasitas `24%-34%`) eksklusif di tepi atas Dompet Kredensial dan banner Apresiasi Peringkat OPD.
  - Terisolasi dalam 3 slot konfigurasi daerah (`GonjongWhisper`, `public/mascots/`, konfigurasi OPD/IPS).
- **Viewport utama:** Responsif ganda desktop `1440x900` dan mobile `390x844` (terverifikasi `0` horizontal overflow di Microsoft Edge). Light mode sebagai default.

## 2. Sistem Warna OKLCH 3 Lapis (`R-02`, Terverifikasi WCAG 2.1 AA/AAA)
Sumber token lengkap: `references/brand/design-system-v2/tokens-v2.css` & `design-spec-v2.md`.
- **Lapis 1 (70-75% luas layar) - Kanvas Cerah Bertint & Midnight Navy:**
  - `--canvas: #F5F9FD` (`oklch(0.980 0.007 247.9)`) · `--canvas-subtle: #EDF4FB` · `--surface: #FFFFFF`
  - Hero sky wash (adaptasi `banner.jpeg`): `--hero-sky-start: #F0F9FF` -> `--hero-sky-end: #D6EEFF` (maksimal 1 per viewport)
  - Skala tinta bertint langit: `--ink-primary: #0B2545` (`15,39:1` AAA) · `--ink-body: #2D435E` (`10,12:1` AAA) · `--ink-muted: #475D78` (`6,76:1` AA+) · `--link-ink: #005485` (`8,04:1` AAA)
- **Lapis 2 (15-20% luas layar) - 5 Permukaan Domain Pastel Setara Lightness (`L = 0.965..0.978`):**
  - **Sky** (Sadar Data / SDI / Aksi Utama): surface `#E8F6FE`, ink `#005485` (`7,31:1` AAA), solid `#0079BA` (`4,73:1` AA)
  - **Meadow** (Metadata & Dokumentasi / Selesai / Ritme): surface `#ECF9E5`, ink `#235E15` (`7,17:1` AAA), solid `#2E7D20` (`5,16:1` AA)
  - **Saffron** (Kualitas Data / Petunjuk Hangat): surface `#FFF4E5`, ink `#853F02` (`7,13:1` AAA), solid `#B45800` (`4,84:1` AA)
  - **Songket Gold** (Peringkat OPD / Dompet Kredensial): surface `#FEF8E2`, ink `#704B00` (`7,32:1` AAA), solid `#8D6200` (`5,41:1` AA)
  - **Mint Teal** (Utilitas Kerja / Onboarding Mutasi): surface `#E6F8F5`, ink `#0A5C54` (`7,15:1` AAA), solid `#0B7E73` (`4,95:1` AA)
  - **Aturan keras:** dilarang menaruh teks abu netral di atas permukaan pastel (pakai `--ink-primary` untuk judul dan tinta se-hue untuk deskripsi).
- **Lapis 3 (5-10% luas layar) - Triad Mentah BPS vs Varian CTA Solid:**
  - Triad mentah BPS (`#0093DD`, `#68B92E`, `#EB891B`) hanya untuk logo `V4-D`, grafik SVG, progress bar, dan ilustrasi (bukan latar tombol teks putih).
  - Tombol CTA primer teks putih memakai `--cta-primary: #0079BA` (`4,73:1` AA), hover `#0067A0`, active `#00578A`, dengan lip halus dewasa `2px` (`--cta-primary-lip: #005A8D`) dan ambient shadow biru lembut.
  - Dilarang hue ungu/magenta AI (`H = 270..330`).

## 3. Tipografi, Elevation & Guardrail Anti-Slop
- **Pairing terkunci (`next/font/google`):**
  - `--font-display`: `Bricolage Grotesque` (`700`, `800`) khusus judul besar `>= 22px` (Hero `30px`/`24px`, Section `22px`/`20px`).
  - `--font-body`: `Plus Jakarta Sans` (`400`, `500`, `600`, `700`) untuk judul kartu (`17px`), bacaan utama (`16px`, `lh 1.60`, `max-width: 60ch`), UI/CTA (`15px`), caption (`13px`), dan semua angka wajib `.tabular-nums`.
- **Ambient Elevation tanpa Cardocalypse:** pisahkan kartu dengan kontras tonal `--canvas` (`#F5F9FD`) vs `--surface` (`#FFFFFF`) + bayangan navy halus (`0 4px 20px oklch(0.264 0.068 255.3 / 0.06)`), bukan dinding border `1px` bersarang. Radius: kontrol `12px`, CTA primer `9999px`, kartu `18px`, hero/kredensial `24px`. Target sentuh `>= 44px` (`>= 48px` di mobile bottom bar).
- **Anggaran kata ketat (`layout-02`):** Judul hero `5-7 kata`, subcopy hero `<= 12 kata`, deskripsi kartu `<= 9 kata`, dialog maskot `<= 18 kata`, `0` jargon PRD/Inggris pedagogi di layar pengguna.
- **Nol AI slop:** tanpa titik status berwarna (`•`/`●`), tanpa banjir pill badge, tanpa `border-left` side-stripe, tanpa kotak bersarang, tanpa deret 3 KPI donut seragam, dan tanpa hukuman merah/reset streak.

## 4. Sistem Animasi Karakter Asli & Pustaka `Icon` Ilustrasi Hidup (`R-03` & `R-05`, `D-17`)
- **Larangan keras goyangan gambar tunggal:** Dilarang menjadikan 1 gambar PNG statis utuh yang digoyang `translateY`/`scaleY` sebagai animasi karakter.
- **Sumber aset resmi (`public/mascots/`, `src/domain/mascot/mascot-manifest.ts`):** 16 pose bersih `420x560` (`3:4`) + video animasi 2D asli `references/brand/canva-karakter/landscape-DAHb5MBh474/karakter-bps-landscape.mp4` (`Susi 00:00-09`, `Jojo 00:10-19`, `Pandu 00:20-29`) dengan logo rompi BPS Kabupaten Solok Selatan yang di-composite deterministik dalam safe-box kain hitam.
- **Arsitektur Animasi Karakter Nyata (`<LivingMascot>`):**
  - Mengekstrak dan membersihkan klip gerak 2D asli dari `karakter-bps-landscape.mp4` menjadi aset gerak transparan ringan (`.webm` VP9 alpha / multi-frame sprite WebP terkompresi di `public/mascots/loops/`) untuk status hidup (*idle berkedip*, *berbicara & mengangkat tangan*, *menunjuk*, *mata senyum `^ ^`*) **serta** fallback/layer artikulasi bagian tubuh terpisah (kelopak mata berkedip, ekspresi mulut bicara, kepala menoleh, gestur tangan) berbasis `mascot-manifest.ts` untuk pose khusus dan mode `prefers-reduced-motion`.
  - Karakter selalu berakar di tepi bawah bidang/kartu berwarna lembut, tidak pernah mengambang di ruang putih kosong.
- **Pustaka `Icon` Ilustrasi Berlapis (`<CourseIcon>`, `<FunIcon>`):**
  - Mengganti ikon garis tipis `1.5px` generik ala dashboard admin dengan sistem **ikon ilustrasi vektor berlapis (multi-tone / duotone + highlight + bayangan lembut + micro-motion saat hover/aktif)** yang mencerminkan topik statistik nyata (*Data Mentah vs Statistik*, *Satu Data Indonesia*, *Kualitas Data*, *Proses Bisnis GSBPM*, *Kelembagaan*, *Sistem Statistik Nasional*, *Target Mingguan*, *Piala OPD*, *Lencana Kompetensi*, *Template Kerja*).

## 5. Arsitektur Kurikulum `Course & Journey` serta Bahasa Jelas (`R-06`..`R-08`, `D-17`)
- **Bahasa sehari-hari yang wajar dan jernih:**
  - Dilarang memakai istilah abstrak karangan (*"Studio Konsep Statistik"*, *"Lensa X-Ray"*, *"Saringan Mutu"*, *"Ritme Minggu Ini"*).
  - Gunakan label sehari-hari yang langsung dimengerti semua ASN: **Belajar**, **Peringkat OPD**, **Pencapaian**, **Template Kerja**, **Pilih Modul**, **Bab 1**, **Mulai Belajar**, **Lanjut Belajar**, **Target Mingguan**.
- **Struktur `1 Modul = 1 Course` (`Journey` Bertahap dari `0%`, `R-06`):**
  - Mengacu langsung pada `docs/kurikulum/`: **Course 0: Mengenal Data & Statistik** (pondasi awal dari `0%`), **Course 1: Satu Data Indonesia**, **Course 2: Kualitas Data**, **Course 3: Proses Bisnis Statistik**, **Course 4: Kelembagaan Statistik**, dan **Course 5: Sistem Statistik Nasional**.
  - Halaman **Belajar** menampilkan: (1) sambutan/titik awal jelas bagi pengguna baru (`0%`, pilihan **Mulai dari Dasar** atau **Jalur Pegawai Baru Mutasi**), (2) pemilih `Course` aktif dengan progres jelas, dan (3) **Peta `Journey` berurutan per Bab & Sesi** (terlihat jelas awalannya di mana, sesi mana sudah selesai, sesi aktif yang sedang dipelajari bersama Pandu/Jojo/Susi, sesi berikutnya yang akan terbuka, serta hadiah template kerja di akhir bab), didampingi panel kanan ringkas (*Target Mingguan* & *Peringkat OPD*).
- **Alur Sesi Belajar Interaktif 3-5 Menit (`R-07`):**
  - Fokus menanamkan **1 konsep tunggal per sesi** melalui urutan yang masuk akal dan menyenangkan: (1) **Cerita masalah pembuka di OPD** bersama karakter beranimasi -> (2) **Eksperimen interaktif visual** di mana tindakan pengguna langsung mengubah data/kondisi kasus (termasuk konsekuensi bila keliru) -> (3) **Penjelasan visual singkat yang menamai konsep resminya** -> (4) **Tantangan kasus praktis + `feedback` bernarasi ramah (`FR-03`)** dan perayaan kelulusan sesi.

## 6. Inventaris referensi dan artefak desain (`references/`)

| ID | Path | Jenis | Keterangan |
|---|---|---|---|
| REF-01 | `references/brand/Logo BPS-no bg.png`, `Logo BPS Horizontal-no bg.png` | brand | Logo resmi BPS; hex terverifikasi `#0093DD`, `#EB891B`, `#68B92E` |
| REF-02 | `references/brand/Karakter BPS (Maskot)/{Biru/Pandu0..5.png, Hijau/Tani_Sheet.png, Oren/Susi_Sheet.png}` | brand | Aset sumber resmi maskot BPS |
| REF-04 | `references/inspiration/{ref.jfif..ref5.jfif, Splash CRM Gamification.jfif}` | inspiration | 6 referensi inspirasi lokal |
| REF-05 | `references/brand/canva-karakter/{portrait-DAHb5IQU0sI/*, landscape-DAHb5MBh474/*}` | brand (Canva MCP) | Sumber utama 100% bersih Pandu/Jojo/Susi (tanpa SP2020) + 30 detik video animasi 2D asli `.mp4` |
| REF-07 | `references/inspiration/banner.jpeg` | inspiration (v2 anchor) | Jangkar rasa cerah, modern, ceria, lapang (sky wash, navy `#0B2545`, gonjong tipis, Pandu berakar) |
| LOGO-04 | `references/brand/logo-v4/{v4-a..d*.svg, index.html, decision.md, logo-v4-comparison.png, logo-v4-assets-verify.png}` | logo v4 (`R-01`, **V4-D Aktif**) | 4 konsep baru lulus audit Edge & reviewer CLEAN; `V4-D Lapisan Jernih` terpasang di `public/brand/`, `public/icons/`, `src/app/icon.svg` |
| DS-02 | `references/brand/design-system-v2/{tokens-v2.css, design-spec-v2.md, specimen.html, specimen-desktop.png, specimen-mobile.png}` | design system (`R-02`) | Spesifikasi OKLCH 3 lapis + bukti live `17/17` WCAG AA/AAA & specimen visual Edge |
| MASCOT-02 | `references/brand/mascots-v2/contact-sheet.png`, `scripts/build-mascots-v2.mjs` | mascots (`R-03`) | Bukti 16 pose `420x560` bersih (0% face drift, 0% halo krem, 0% typo logo rompi) |
| MOCK-V2 | `references/mockups/v2-experience/{index.html, experience-blueprint.md, s1-*.png, s2-*.png}` | mockup v2 (**Cetak Biru Terkunci `R-04`**) | Prototipe interaktif penuh `S1` Studio Hub + 4 menu & `S2` Concept Lab 4 ketukan non-MCQ + 10 screenshot Edge (`0` overflow) |
| VAULT | `C:\Z_Hamdan\Agent Vault\INDEX.md` | knowledge base (`R-00`) | 26 catatan atomik riset pedagogi, gamifikasi, logo, OKLCH, karakter, dan rekayasa interaktif |
