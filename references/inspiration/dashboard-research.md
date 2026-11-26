# Riset Referensi & Cetak Biru Design System PINTAR-STAT (`U-02-research`)

Dokumen ini mengunci arah tipografi, kalibrasi palet warna 1-aksen, sistem permukaan taktil 3D, katalog vektor Statistik/Data custom, pemetaan aset maskot `<Mascot />`, dan cetak biru lengkap dashboard interaktif 4 menu untuk PINTAR-STAT berdasarkan riset live browser (Microsoft Edge `1440x900`), pola arsitektur open-source GitHub, audit aset Canva `REF-05`, dan data domain lokal `src/infrastructure/db/seed-data.ts`.

---

## 1. Sintesis Referensi GitHub & Studi Live Browser

### 1.1 Pola Arsitektur Open-Source GitHub
Hasil riset repositori open-source berbasis Next.js App Router + Tailwind CSS + Motion (`toprak1919/pathlearn`, `code-with-antonio/nextjs-duolingo-clone`, `nabarvn/lingo`, serta contoh resmi `motion/react`) dan pola *non-punitive habit tracker* untuk pembelajar dewasa menghasilkan 4 keputusan implementasi:

1. **Winding Path dengan Posisi Deterministik + `<motion.path>`:**
   - Setiap node konsep pada unit tidak diposisikan secara acak dengan koordinat absolut rapuh, melainkan memakai pola sinus/alternating alignment (`center`, `right`, `center`, `left`) di dalam container berlebar tetap (`max-width: 620px`) agar proporsional di desktop (`1440x900`) maupun mobile (`390x844`).
   - Jalur penghubung antar-node dirender lewat SVG `<path>` halus di belakang node dengan `stroke-dasharray` atau `<motion.path pathLength>` untuk menandai segmen yang sudah ditempuh (aksen halus `#BAE6FD`) vs segmen mendatang (`#E5E7EB`).
2. **Tactile 3D Stepping-Stone & Depress Physics:**
   - Tombol node dan CTA primer memakai gaya taktil 3D dengan lip bawah solid (`4px` sampai `6px` berwarna `--accent-deep` atau `--border-strong`) yang turun secara fisik (`translateY(3px)` / `translateY(5px)`) saat ditekan.
   - Node aktif mendapat indikator ring lembut + label mengambang singkat (`MULAI` / `LANJUT`) tanpa ikon api/nyawa arcade.
3. **Node Popover / Bottom Sheet Sebelum Masuk `S2`:**
   - Klik pada node tidak langsung melempar pengguna yang sibuk ke layar penuh secara mengejutkan. Popover kontekstual (atau bottom sheet pada mobile `390x844`) menampilkan **Cuplikan 1 Menit** manfaat nyata di meja kerja OPD dan satu CTA utama (`Mulai 4 Menit`).
4. **Ritme Belajar *Non-Punitive* untuk ASN Dewasa:**
   - Menghindari mekanik hukuman (nyawa/hati yang habis, reset streak ke nol dengan warna merah mencolok, atau maskot marah).
   - Mengganti api streak rapuh dengan **Ritme Gelombang Mingguan** (target fleksibel `3` atau `5` hari aktif per minggu, akumulasi hari aktif tetap tersimpan meskipun ada jeda dinas luar/rapat pimpinan, serta pesan sambutan hangat saat kembali).

### 1.2 Audit 4 Tangkapan Layar Live Browser (`1440x900`, Microsoft Edge)

| Studi | Situs Referensi | Hal yang Diambil untuk PINTAR-STAT | Hal yang Dibuang (Anti-Slop & Konteks ASN) |
|---|---|---|---|
| `dashboard-study-1.png` | `roadmap.sh/data-analyst` | Alur bercabang yang terstruktur rapi per kelompok topik, garis konektor jelas antar tahapan dasar hingga lanjutan, dan hierarki judul topik yang cepat dipindai. | Kotak persegi padat berwarna kuning mencolok, kepadatan sub-kotak terlalu tinggi dalam satu viewport, banner iklan mitra di pojok, dan bar melayang AI Tutor yang menutupi konten. |
| `dashboard-study-2.png` | `brilliant.org` | Latar putih gading/netral hangat (`#F7F7F5`), tombol CTA 3D ber-lip taktil dengan kontras jelas, ruang kosong lega di sekeliling judul, dan pratinjau kartu konsep interaktif berbasis visual data/geometri sederhana. | Banner promo diskon hitam di paling atas dan sudut kartu miring ekstrem yang kurang efisien untuk alur kerja harian pengelola data OPD. |
| `dashboard-study-3.png` | `ourworldindata.org` | Otoritas data yang tenang dan kredibel, angka ringkas bertabular (`14,037 charts`, `126 topic pages`), penataan kartu editorial dengan whitespace lega dan pemisah tonal lembut tanpa garis kotak tebal bersarang. | Header biru tua masif bergradasi peta dan deretan pill navigasi topik horizontal yang terlalu banyak untuk aplikasi microlearning fokus 1 aksi. |
| `dashboard-study-4.png` | `observablehq.com` | Topbar super ringkas, kontras tipografi display yang tegas namun bersih, dan penyajian cuplikan visualisasi data sebagai objek nyata yang bisa dieksplorasi tanpa hiasan dekoratif berlebih. | Panel kode/SQL mentah di beranda utama (tidak cocok bagi staf OPD non-teknis yang baru membangun kesadaran data). |

**Integrasi dengan Baseline `prefix-A` (`references/mockups/option-1-desktop.png`):**
Struktur spasial `option-1-desktop.png` dipertahankan (left navigation rail `232px` + panggung jalur vertikal tengah terbuka + panel kanan hening maks 2 blok), lalu diperkaya dengan: (a) tipografi dewasa yang lebih hangat dan berwibawa, (b) Unit 1 *Awareness-first* sebelum materi teknis, (c) popover "Cuplikan 1 Menit" saat node diklik, dan (d) vektor Statistik/Data custom yang serasi dengan logo resmi V3-4.

---

## 2. Keputusan Final Tipografi

### 2.1 Perbandingan Kandidat Pairing
1. **`Nunito` (Display) + `Plus Jakarta Sans` (Body)** *(baseline awal `spec-a.md`)*:
   - Kelebihan: sangat ramah dan bulat.
   - Kekurangan: terminal bulat penuh pada `Nunito` cenderung memberi kesan aplikasi anak sekolah/K-12 ketika berdiri pada ukuran display besar, kurang pas bagi ASN dewasa (staf perencana Bappeda, Dinas Kesehatan, Diskominfo).
2. **`Outfit` (Display) + `Plus Jakarta Sans` (Body)**:
   - Kelebihan: geometris presisi dan rapi.
   - Kekurangan: terasa agak dingin dan generik seperti dashboard SaaS B2B pada umumnya, kurang memancarkan kehangatan pendampingan *Fun Theory*.
3. **`Bricolage Grotesque` (Display) + `Plus Jakarta Sans` (Body)** *(**TERPILIH**)*:
   - Alasan pemilihan: `Bricolage Grotesque` memiliki karakter humanis modern yang ekspresif namun tetap bermartabat dewasa, dengan proporsi organik yang selaras dengan lekukan pita dinamis logo **V3-4 Simpul Gelombang Data**. Dipadukan dengan `Plus Jakarta Sans` untuk body UI, label, tabel peringkat OPD, dan materi bacaan `Concept Lab` yang tajam pada ukuran `15px` sampai `17px` serta mendukung `font-variant-numeric: tabular-nums` secara native.

### 2.2 Konfigurasi Font & Skala Modular (`>= 1.25`)

- **Google Fonts (`next/font/google`):**
  - `--font-display`: `Bricolage_Grotesque` (weights: `600`, `700`, `800`, subsets: `latin`)
  - `--font-body`: `Plus_Jakarta_Sans` (weights: `400`, `500`, `600`, `700`, subsets: `latin`)
- **Aturan Angka Wajib:** Seluruh persentase capaian OPD, skor, durasi (`4 mnt`), jumlah hari aktif, dan nomor peringkat memakai kelas utilitas `.tabular-nums` (`font-variant-numeric: tabular-nums;`) agar angka tidak bergeser saat state berubah.

| Peran Tipografi | Token / Kelas | Ukuran | Weight | Line-Height | Letter-Spacing | Catatan |
|---|---|---|---|---|---|---|
| Display Hero / Unit Title | `--text-display` | `24px` (mobile `20px`) | `700` (`Bricolage Grotesque`) | `1.20` | `-0.025em` | Maks 2 baris pada banner Unit |
| Section Heading | `--text-h2` | `20px` | `700` (`Bricolage Grotesque`) | `1.25` | `-0.02em` | Judul halaman `Peringkat OPD`, `Pencapaian`, `Utilitas` |
| Card / Node / Popover Title | `--text-h3` | `17px` | `700` (`Plus Jakarta Sans`) | `1.35` | `-0.01em` | Judul node dan panel ringkas |
| Body Bacaan & Concept Lab | `--text-body` | `16px` | `400` / `500` (`Plus Jakarta Sans`) | `1.60` | `0em` | Lebar bacaan `max-width: 62ch`, kontras `>= 7:1` |
| UI Control / Nav / CTA | `--text-ui` | `15px` | `600` / `700` (`Plus Jakarta Sans`) | `1.30` | `0em` | Target sentuh `>= 44px` di mobile |
| Label Sekunder / Metadata | `--text-caption` | `13px` | `500` / `600` (`Plus Jakarta Sans`) | `1.40` | `0.01em` | Tanpa dot berwarna atau uppercase berderet |

---

## 3. Color Palette & Tactile Surface System Final

### 3.1 Disiplin 1-Aksen & Keserasian dengan Logo V3-4 + Maskot `REF-05`
Logo **V3-4 Simpul Gelombang Data** membawa 3 warna resmi BPS (`#68B92E`, `#0093DD`, `#EB891B`) dan trio maskot Minang mengenakan rompi hitam dengan kemeja biru (Pandu), hijau (Jojo), dan oranye (Susi) serta deta/tikuluak merah marun-emas. Agar layar tidak penuh warna bertabrakan:
- **92% permukaan** menggunakan netral hangat-bersih (`#FFFFFF`, `#F7F8FA`, `#F1F5F9`) dengan tinta slate gelap (`#0F172A`, `#475569`).
- **1 aksen primer aktif:** **BPS Blue** (`#0093DD`, lip taktil `#0070AD`, tint `#E8F5FD`).
- **BPS Green & BPS Orange** hanya hadir di logo V3-4, ilustrasi maskot, dan momen semantik singkat (centang selesai/jawaban benar memakai `--correct`, petunjuk belajar memakai `--hint`).

### 3.2 CSS Variables Exact (`tokens.css`)

```css
:root {
  /* Surfaces (92%+ neutral calm workspace) */
  --bg: #FFFFFF;
  --bg-subtle: #F7F8FA;
  --surface: #FFFFFF;
  --surface-muted: #F1F5F9;

  /* Borders & Tactile Neutral Lip */
  --border: #E2E8F0;
  --border-strong: #CBD5E1;

  /* Ink & Contrast (WCAG AAA for body) */
  --ink: #0F172A;          /* 17.4:1 on #FFFFFF */
  --ink-secondary: #334155; /* 10.3:1 on #FFFFFF */
  --muted: #475569;        /* 7.5:1 on #FFFFFF (memenuhi >= 7:1) */

  /* Primary Accent: BPS Blue */
  --accent: #0093DD;
  --accent-hover: #0082C4;
  --accent-deep: #0070AD;
  --accent-ink-on-tint: #005A8D; /* 7.1:1 on #E8F5FD */
  --accent-tint: #E8F5FD;
  --accent-tint-strong: #D0ECFA;

  /* Semantic Feedback Only (selaras BPS Green & BPS Orange) */
  --correct: #2E9E47;
  --correct-deep: #227B36;
  --correct-tint: #EAF7ED;
  --hint: #D97706;
  --hint-deep: #B45309;
  --hint-tint: #FEF3C7;

  /* Spacing & Radius Scale */
  --radius-sm: 10px;
  --radius-md: 14px;
  --radius-lg: 18px;
  --radius-xl: 22px;
  --radius-pill: 9999px;

  /* Tactile Depths */
  --lip-sm: 3px;
  --lip-md: 4px;
  --lip-node: 6px;
}
```

### 3.3 Kalibrasi Kontras WCAG
- Teks isi utama memakai `--ink` (`#0F172A`, `17.4:1` di atas `#FFFFFF`) dan keterangan sekunder memakai `--muted` (`#475569`, `7.5:1` di atas `#FFFFFF`), menggantikan `#64748B` yang hanya `4.7:1` agar seluruh teks bacaan nyaman memenuhi standar `>= 7:1`.
- Teks kecil di atas `--accent-tint` (`#E8F5FD`) wajib memakai `--accent-ink-on-tint` (`#005A8D`, `7.1:1`) agar sangat tajam pada layar ponsel staf OPD di ruangan terang.
- Teks putih (`#FFFFFF`) di atas `--accent` (`#0093DD`) hanya dipakai pada komponen besar/tebal (`>= 16px` bold `700` pada Unit Banner dan tombol CTA 3D, atau ditingkatkan dengan gradien/lip `#0070AD` pada area kecil) agar tetap terbaca nyaman.

### 3.4 Tombol Taktil 3D, Radius & Kurva Spring `Motion`
- **Tombol CTA & Node Taktil:**
  - Border keliling `2px solid`, lip bawah solid (`box-shadow: 0 4px 0 var(--accent-deep)` untuk CTA dan `0 6px 0` untuk node jalur `74px x 66px`).
  - Saat `:active` atau tap: `transform: translateY(3px)` (atau `5px` pada node) dan `box-shadow` menyusut ke `0 1px 0`, memberi sensasi tombol fisik yang memuaskan tanpa efek neon.
- **Konfigurasi `Motion` (`src/ui/motion/presets.ts`):**
  - `tactilePress`: `{ type: "spring", stiffness: 520, damping: 30, mass: 0.8 }`
  - `popoverReveal`: `{ type: "spring", stiffness: 380, damping: 28 }`
  - `nodePulse`: ring scale `1 -> 1.08 -> 1`, durasi `2.4s`, `ease: "easeInOut"` (berhenti otomatis jika `prefers-reduced-motion: reduce`).
  - `mascotIdle`: translasi vertikal lembut `0px -> -4px -> 0px`, durasi `3.6s` (hanya pada pose berdiri bebas di jalur belajar).

---

## 4. Katalog 18 Vektor Statistik & Data Custom (`src/ui/vectors/stat-vectors.tsx`)

Seluruh vektor dibangun sebagai React component inline SVG yang seragam (`viewBox="0 0 48 48"`, `strokeWidth="2.25"`, `strokeLinecap="round"`, `strokeLinejoin="round"`, sudut membulat serasi dengan pita terpahat logo **V3-4**). Secara default memakai `--ink-secondary` (`#334155`) + sorotan duotone `--accent` (`#0093DD`) / `--accent-tint` (`#E8F5FD`), dan hanya menggunakan aksen hijau/oranye ketika merepresentasikan status selesai atau petunjuk.

| # | Nama Komponen | Kategori | Konsep Visual | Dipakai di Mana |
|---|---|---|---|---|
| 1 | `DeskDataIcon` | Unit 1 (Awareness) | Meja kerja rapi dengan tabel ringkas & grafik mini | Node 1.1 "Data di Meja Kerja Harian" |
| 2 | `DecisionCompassIcon` | Unit 1 (Awareness) | Kompas arah menunjuk titik data tervalidasi | Node 1.2 "Siapa Pemakai Data OPD Anda" |
| 3 | `MetricLensIcon` | Unit 1 (Awareness) | Kaca pembesar membedah angka & satuan tabel | Node 1.3 "Satu Angka, Dua Tafsir" |
| 4 | `MetadataTagIcon` | Unit 2 (Metadata) | Label metadata terikat pada kartu tabel indikator | Node 2.1 "Metadata Statistik Sektoral" |
| 5 | `GsbpmFlowIcon` | Unit 2 (Dokumentasi) | Tiga simpul alur proses berurutan dengan panah | Node 2.2 "Dokumentasi Proses Bisnis GSBPM" |
| 6 | `RomantikSealIcon` | Unit 2 (Kelembagaan) | Dokumen formulir dengan stempel rekomendasi | Node 2.3 "Sistem Statistik Nasional & ROMANTIK" |
| 7 | `SdiBridgeIcon` | Unit 3 (Standar) | Dua blok kode wilayah saling mengunci presisi | Node 3.1 "Standar Data & Kode Referensi" |
| 8 | `QualityGateIcon` | Unit 3 (Kualitas) | Gerbang saringan memisahkan data valid vs anomali | Node 3.2 "Penjaminan Kualitas & Quality Gates" |
| 9 | `PeriodSliderIcon` | Unit 3 (Kualitas) | Grafik garis dengan penanda periode waktu & cakupan | Node 3.3 "Sensitivitas Cakupan & Periode Rujukan" |
| 10 | `WalidataSyncIcon` | Unit 3 (Tata Kelola) | Dua simpul OPD terhubung ke simpul Walidata pusat | Node 3.4 "Peran Produsen Data & Walidata" |
| 11 | `NavPathIcon` | Navigasi Rail/Tab | Jalur melengkung dengan 3 titik langkah | Menu `Belajar` |
| 12 | `NavRankingIcon` | Navigasi Rail/Tab | Tiga batang grafik peringkat membulat | Menu `Peringkat OPD` |
| 13 | `NavBadgeIcon` | Navigasi Rail/Tab | Pita medali data dengan simpul gelombang | Menu `Pencapaian` |
| 14 | `NavToolboxIcon` | Navigasi Rail/Tab | Tas kerja utilitas berisi dokumen & penggaris | Menu `Utilitas` |
| 15 | `WeeklyRhythmWaveIcon` | Habit Tracker | Gelombang ritme 5 puncak lembut (non-punitive) | Blok `Ritme Minggu Ini` |
| 16 | `ChecklistAuditIcon` | Utilitas / Reward Vault | Papan ceklis review triwulanan/tahunan | Ceklis Dokumentasi OPD |
| 17 | `SpreadsheetCleanIcon` | Utilitas / Reward Vault | Lembar kerja Excel terstruktur tanpa sel gabung | Template Excel Siap Pakai |
| 18 | `ClinicTicketIcon` | Utilitas / Reward Vault | Kartu tiket konsultasi dengan ikon dialog pembina | Tiket Klinik Konsultasi BPS |

---

## 5. Pemetaan Aset `<Mascot character="pandu|jojo|susi" mood="..." />`

Semua aset diambil dari folder terverifikasi `references/brand/canva-karakter/portrait-DAHb5IQU0sI/` dan `references/brand/generated/` lalu dinormalisasi ke `public/mascots/` sebagai PNG transparan (siap diganti Rive `.riv` di masa depan tanpa mengubah props pemanggil). Maskot selalu berdiri bebas di ruang putih atau di atas drawer tanpa kotak kurungan.

| Karakter | Mood (`props.mood`) | File Sumber Terverifikasi | Target `public/mascots/` | Deskripsi Pose Nyata | Penempatan & Perilaku `Motion` |
|---|---|---|---|---|---|
| `pandu` | `greeting` | `references/brand/generated/pandu-a-hero.png` | `public/mascots/pandu-greeting.png` | Senyum ramah, tangan kanan terbuka mempersilakan, tangan kiri memegang tablet | Beranda `S1` berdiri bebas di sisi jalur belajar (`mascotIdle` naik-turun `4px` halus) |
| `pandu` | `welcome` | `references/brand/canva-karakter/portrait-DAHb5IQU0sI/page-01.png` | `public/mascots/pandu-welcome.png` | Setengah badan ramah tanpa tablet, dua tangan memberi arah | Empty state / pembuka Unit 1 "Sadar Data di Meja Kerja" |
| `pandu` | `celebrate` | `references/brand/generated/pandu-a-celebrate.png` | `public/mascots/pandu-celebrate.png` | Senyum lebar mengacungkan jempol kanan | Drawer umpan balik saat pengguna menyelesaikan langkah atau materi (`popConfirm`) |
| `pandu` | `hint` | `references/brand/generated/pandu-a-hint.png` | `public/mascots/pandu-hint.png` | Tersenyum hangat sambil jari menyentuh dagu berpikir | Drawer petunjuk ketika jawaban belum tepat (`nodHint` lembut) |
| `pandu` | `point` | `references/brand/canva-karakter/portrait-DAHb5IQU0sI/page-05.png` | `public/mascots/pandu-point.png` | Memegang tablet, telunjuk kanan menunjuk ke atas ("Ingat poin ini") | Callout tips singkat 1 kalimat di popover node atau cuplikan 1 menit |
| `pandu` | `check` | `references/brand/canva-karakter/portrait-DAHb5IQU0sI/page-02.png` | `public/mascots/pandu-check.png` | Ekspresi serius memeriksa, telapak tangan kanan menahan ("Cek dulu") | Skenario validasi/anomali pada Concept Lab kualitas data |
| `pandu` | `work` | `references/brand/canva-karakter/portrait-DAHb5IQU0sI/page-04.png` | `public/mascots/pandu-work.png` | Tersenyum memegang laptop terbuka | Konteks Unit 1 "Sadar Data di Meja Kerja" dan menu `Utilitas` |
| `jojo` | `guidance` | `references/brand/generated/tani-calm-guidance.png` | `public/mascots/jojo-guidance.png` | Berkacamata, saluak Minang, memegang tablet & tangan kiri membimbing | Mentor analitis di `Concept Lab` (`S2`) saat tahap `Observe` & `Understand` |
| `jojo` | `calm` | `references/brand/generated/tani-editorial-welcome.png` | `public/mascots/jojo-calm.png` | Potret dada tenang dan fokus | Panel panduan dokumentasi / pratinjau `Panduan` Unit |
| `susi` | `present` | `references/brand/generated/susi-c-hero.png` | `public/mascots/susi-present.png` | Tikuluak tanduak, membawa buku `STATISTIK`, tangan kanan mempersilakan | Halaman `Peringkat OPD` & ringkasan dampak data daerah |
| `susi` | `celebrate` | `references/brand/generated/susi-c-celebrate.png` | `public/mascots/susi-celebrate.png` | Mengacungkan jempol ceria sambil memeluk buku `STATISTIK` | Halaman `Pencapaian` & layar selesai sesi (`Peak-End Rule`) |
| `susi` | `hint` | `references/brand/generated/susi-c-hint.png` | `public/mascots/susi-hint.png` | Jari di pipi tersenyum mengajak berpikir | Transfer refleksi akhir di `Concept Lab` (`Transfer`) |
| `susi` | `point` | `references/brand/canva-karakter/portrait-DAHb5IQU0sI/page-07.png` | `public/mascots/susi-point.png` | Full-body ceria menunjuk ke atas dengan buku `STATISTIK` | Banner apresiasi capaian unit atau pengumuman klinik konsultasi |

---

## 6. Cetak Biru Lengkap Dashboard Interaktif & *Awareness-first* Journey

### 6.1 Kerangka Navigasi 4 Menu (`U-03`)
- **Desktop (`1440x900`):**
  - **Left Rail (`232px`, tetap di kiri, `border-right: 1px solid var(--border)`):**
    - Atas: Logo V3-4 (`public/brand/logo-pintar-stat.svg`) + wordmark `PINTAR-STAT` (`Bricolage Grotesque 800`, 1 baris rapi).
    - Tengah: 4 tombol navigasi taktil (`min-height: 46px`, ikon custom `stat-vectors.tsx` + label): `Belajar`, `Peringkat OPD`, `Pencapaian`, `Utilitas`. Item aktif memakai background `--accent-tint`, teks `--accent-ink-on-tint`, dan border `2px solid var(--accent-tint-strong)` (tanpa `border-left` side-stripe).
    - Bawah: Profil ringkas pengguna dari DB (contoh `seed-data.ts`: `Rani Puspita` / `Diskominfo`, avatar inisial `RP` netral tanpa titik status).
- **Mobile (`390x844`):**
  - **Topbar Ringkas (`56px`):** Logo V3-4 + judul view aktif di kiri, metrik tenang (`2 hari` ritme, `170 poin`) di kanan dalam format teks bersih `tabular-nums` tanpa pill/titik berwarna.
  - **Bottom Tab Bar (`64px`, fixed bottom, `env(safe-area-inset-bottom)`):** 4 tab sejajar (`Belajar`, `Peringkat`, `Capaian`, `Utilitas`), tinggi hit area setiap tab `>= 48px`, `0` horizontal overflow.

### 6.2 Struktur Unit *Awareness-first* (`D-15`) & Pemetaan `seed-data.ts`
Alur belajar dirancang khusus untuk pegawai OPD Solok Selatan yang sibuk merangkap banyak tugas non-statistik: **mengajak sadar data dari masalah nyata di meja kerja terlebih dahulu**, baru mengalir ke standar teknis dari `CORE_CONCEPTS` di `src/infrastructure/db/seed-data.ts`:

1. **Unit 1: Sadar Data di Meja Kerja** *(Jembatan Awareness-first, 3 node ringan 3 menit)*
   - `1.1 Data di Meja Kerja Harian` (`DeskDataIcon`): Mengapa satu kolom tanpa satuan membuat rapat pimpinan di OPD tertunda.
   - `1.2 Siapa Pemakai Data OPD Anda` (`DecisionCompassIcon`): Melihat alur nyata dari meja staf OPD hingga perencanaan Bappeda & publikasi daerah.
   - `1.3 Satu Angka, Dua Tafsir` (`MetricLensIcon`): Simulasi singkat salah tafsir definisi sebelum menyusun laporan tahunan.
2. **Unit 2: Metadata & Dokumentasi** *(Selaras `seed-data.ts`, 3 node inti)*
   - `2.1 Metadata Statistik Sektoral` (`slug: metadata-statistik`, `4 mnt`, `reveal`, `MetadataTagIcon`)
   - `2.2 Dokumentasi Proses Bisnis GSBPM` (`slug: dokumentasi-proses-data`, `4 mnt`, `diagnose`, `GsbpmFlowIcon`)
   - `2.3 Sistem Statistik Nasional dan ROMANTIK` (`slug: rekomendasi-romantik`, `4 mnt`, `compare`, `RomantikSealIcon`)
3. **Unit 3: Standar, Kualitas & Kolaborasi Data** *(Selaras `seed-data.ts`, 4 node inti)*
   - `3.1 Standar Data dan Kode Referensi` (`slug: standar-data-sdi`, `4 mnt`, `construct`, `SdiBridgeIcon`)
   - `3.2 Penjaminan Kualitas dan Quality Gates` (`slug: validasi-kualitas-data`, `4 mnt`, `compare`, `QualityGateIcon`)
   - `3.3 Sensitivitas Cakupan dan Periode Rujukan` (`slug: sensitivitas-cakupan-periode`, `5 mnt`, `manipulate`, `PeriodSliderIcon`)
   - `3.4 Peran Produsen Data dan Walidata` (`slug: tata-kelola-walidata`, `4 mnt`, `predict`, `WalidataSyncIcon`)

### 6.3 Anatomi View `Belajar` (`S1`) & Interaksi Klik Node + Cuplikan 1 Menit
- **Kolom Tengah Terbuka (`max-width: 620px`):**
  - **Unit Switcher & Sticky Banner:** Dropdown/tab switcher ringkas (`Unit 1` / `Unit 2` / `Unit 3`) + banner biru solid `--accent` (`border-bottom: 4px solid var(--accent-deep)`, `border-radius: 18px`) berisi label unit (`UNIT 1 · FONDASI`), judul unit (`Sadar Data di Meja Kerja`), dan tombol sekunder `Panduan` (membuka ringkasan tujuan unit bersama `Jojo`).
  - **Jalur Stepping-Stone Berkelok:** Node bulat taktil `74px x 66px` berjajar vertikal dalam kurva S (`center -> right -> center -> left`) dihubungkan jalur SVG halus.
    - State `completed`: permukaan `--correct-tint`, border `--correct`, ikon centang hijau.
    - State `in_progress` / `current`: permukaan `--accent`, lip `--accent-deep`, ring denyut lembut, label mengambang `LANJUT` / `MULAI`, dan `<Mascot character="pandu" mood="greeting" />` berdiri bebas di ruang kosong di samping node aktif.
    - State `upcoming`: permukaan `--surface-muted`, lip `--border-strong`, ikon vektor topik terkait (`stat-vectors.tsx`) agar pengguna tetap bisa melihat topik mendatang dengan tenang (tidak dikunci agresif dengan ikon gembok menakutkan).
- **Interaksi Klik Node (Popover Desktop / Bottom Sheet Mobile):**
  - Saat node diklik, muncul popover taktil (`max-width: 340px`) berjarak `12px` dari node tanpa backdrop gelap berlebihan:
    1. Judul konsep + durasi (`4 menit`).
    2. **Cuplikan 1 Menit:** 2 kalimat ringan tentang manfaat nyata di meja kerja OPD (contoh untuk `metadata-statistik`: *"Tanpa keterangan satuan dan tahun rujukan, angka puskesmas atau sekolah bisa keliru dibaca saat rapat evaluasi. Pahami 3 unsur metadata inti agar tabel OPD Anda langsung dipercaya."*).
    3. Status singkat (jika sudah dikerjakan: `Selesai · Skor terbaik 100%`) dan **1 tombol 3D utama** (`Mulai Belajar` / `Lanjutkan` / `Ulangi Latihan`) yang membuka panggung fokus `S2` Concept Lab.
- **Panel Kanan Hening (`300px`, hanya desktop, di mobile ringkas di atas/dalam sheet):**
  - Baris atas tanpa kotak: angka ritme (`2 hari aktif`) + capaian (`170 poin`) memakai `tabular-nums`.
  - **Blok 1 (`Ritme Minggu Ini`):** Progress bar target mingguan lembut (`2 dari 3 hari aktif` atau sesuai `weeklyTargetMinutes: 15` milik user di `seed-data.ts`), pesan suportif non-punitive (*"Cukup 1 sesi 4 menit lagi untuk memenuhi ritme minggu ini."*), ikon `WeeklyRhythmWaveIcon`.
  - **Blok 2 (`OPD Solok Selatan`):** Pratinjau 3 besar OPD aktif Solok Selatan dari data agregat DB (`1. Diskominfo`, `2. Bappeda`, `3. Dinkes`) + tautan `Lihat semua` yang berpindah mulus ke tab `Peringkat OPD`.

### 6.4 Desain Interaktif 3 Menu Sekunder (Berbasis 6 OPD Nyata `seed-data.ts`)

1. **Menu `Peringkat OPD` (`FR-04`):**
   - Header tenang bersama `<Mascot character="susi" mood="present" />` yang menjelaskan kontribusi kolektif tanpa memajang peringkat individu atau menyalahkan OPD yang belum aktif.
   - Toggle periode sederhana (`Minggu Ini` | `Semua Waktu`).
   - Daftar 6 OPD Kabupaten Solok Selatan dari `SOLSEL_OPDS` (`Diskominfo`, `Bappeda`, `Dinkes`, `Disdik`, `Disparbud`, `BPS Solsel` sebagai pembina/referensi) dengan bar progres horizontal bersih, jumlah pengelola aktif, dan persentase rata-rata penguasaan konsep (`tabular-nums`). OPD yang belum memulai sesi (`0%`) tampil netral lembut (`Belum mulai minggu ini`) tanpa label merah.
2. **Menu `Pencapaian` (`FR-09` Dompet Kredensial):**
   - Header berisi ringkasan kompetensi domain (`SDI`, `Kualitas Data`, `Proses Bisnis`, `Kelembagaan`, `Statistik Nasional`) dan badge aktif milik user dari tabel `credentials` (contoh nyata `seed-data.ts`: `Praktisi Metadata Statistik Sektoral` / `sdi-metadata-practitioner`).
   - Setiap badge menampilkan ikon vektor custom, deskripsi keterampilan praktis, tanggal diraih, dan status sinkronisasi ke **Warkop** (`Tersinkron ke Warkop` atau `Siap disinkronkan saat login Warkop`).
   - Kartu pencapaian yang belum terbuka tampil netral dengan syarat langkah konkret (*"Selesaikan 2 konsep Kualitas Data untuk membuka badge Penjaga Kualitas Tabel"*).
3. **Menu `Utilitas` (`FR-10` Reward Vault Zero-Budget):**
   - Dirancang sebagai "Kotak Alat Meja Kerja" pengelola data OPD yang langsung membantu pekerjaan hari ini, didampingi `<Mascot character="pandu" mood="work" />`:
     - **Tab/Bagian 1 - Ceklis Review Data Triwulanan & Tahunan:** Ceklis interaktif (status tersimpan lokal/DB) berisi butir pemeriksaan cepat sebelum mengirim tabel ke Walidata/BPS (cek satuan, kode wilayah kecamatan Solok Selatan, periode rujukan, definisi operasional, dan pengajuan ROMANTIK).
     - **Tab/Bagian 2 - Template Excel Rapi OPD:** Kartu unduhan langsung template Excel siap pakai (struktur kolom datar tanpa merge cell, kolom metadata terpisah) untuk kebutuhan OPD.
     - **Tab/Bagian 3 - Tiket Klinik Konsultasi BPS Solok Selatan:** Reward fungsional tanpa anggaran ekstra berupa voucher prioritas jadwal konsultasi 15 menit bersama Pembina Statistik BPS Kabupaten Solok Selatan (`bps-solsel`), terbuka otomatis setelah user menyelesaikan Unit 1 & minimal 2 konsep inti.
