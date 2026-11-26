# Blueprint Pengalaman Interaktif PINTAR-STAT v2 (R-04)

Terakhir diperbarui: 2026-11-26. Status: **Terverifikasi di Microsoft Edge (`1440x900` & `390x844`), siap menjadi cetak biru terkunci sebelum implementasi `R-05` sampai `R-07`**.
Prototipe hidup: [`index.html`](./index.html)

---

## 1. Ringkasan Arah Desain (Non-Duolingo & Anti-MCQ)

Prototipe `v2-experience` menyatukan tiga fondasi resmi yang sudah berada di `main`:
1. **Logo `V4-D Lapisan Jernih`** (`public/brand/logo-pintar-stat.svg` dan `logo-pintar-stat-wordmark.svg`).
2. **Sistem Warna OKLCH 3 Lapis Highland Daylight Modernism** (`references/brand/design-system-v2/tokens-v2.css`), dengan kanvas sky-mist (`#F5F9FD`), tinta Midnight Navy (`#0B2545`), 5 permukaan domain pastel setara lightness (`L = 0.965..0.978`), bisikan siluet gonjong `7%`, dan garis songket geometris emas eksklusif untuk Kredensial serta Apresiasi OPD.
3. **Trio Maskot Bersih v2** (`public/mascots/{pandu,jojo,susi}-*.png`, 16 pose `420x560` tanpa face drift dan tanpa halo) dengan animasi napas lembut (`mascotBreathe`), spring pop saat pergantian pose (`mascotPop`), serta preload 0ms untuk pergantian ekspresi instan.

Prototipe ini meninggalkan dua kelemahan iterasi lama secara menyeluruh:
- **Bukan klon jalur bulatan vertikal Duolingo:** layar `S1` memakai arsitektur **Spacious Studio Hub** asimetris `68/32` di desktop `1440x900` sehingga ruang terisi proporsional, nama konsep langsung terbaca dalam `< 2 detik`, dan wibawa pembinaan statistik BPS tetap terjaga bagi ASN usia 28-55 tahun.
- **Nol soal pilihan ganda (MCQ) di dalam Concept Lab `S2`:** seluruh sesi 3-5 menit berjalan melalui 4 ketukan visual-interaktif yang bereaksi langsung (`< 150ms`) saat disentuh atau digeser, ditutup oleh momen *Shine* bersama Susi (`^ ^`) yang langsung membuka alat bantu meja kerja nyata di Reward Vault.

---

## 2. Arsitektur Layar `S1` (Studio Hub & 4 Menu Progressive Disclosure)

### 2.1 Shell Responsif
- **Desktop (`1440x900`):** Left navigation rail tenang (`236px`, latar putih `--surface`, border kanan halus `--border-subtle`) berisi wordmark `V4-D`, 4 menu (`Beranda`, `Peringkat OPD`, `Pencapaian`, `Utilitas`), profil ASN ringkas (`Rina Sari · Dinas Kesehatan`), dan tombol pengingat lembut (`FR-08`, membuka modal pilihan kanal `WhatsApp / Email / Nonaktif`). Kanvas utama memiliki lebar maksimal `1120px` di atas `--canvas` (`#F5F9FD`).
- **Mobile (`390x844`):** Topbar sticky `56px` (ikon simbol `V4-D`, nama `PINTAR-STAT`, indikator ritme mingguan `2 / 3 hari`), konten vertikal tanpa overflow horizontal, serta fixed bottom tab bar `66px` dengan 4 tab bertarget sentuh `>= 48px`.

### 2.2 Pemetaan 4 Menu & Core Gamification Loop White Hat
1. **Beranda (Studio Hub):**
   - **Zona Kiri (68%):** Sunlit Hero (`--hero-gradient`, siluet gonjong `7%`, Pandu berakar di tepi bawah kanan) dengan tepat **1 CTA primer** (`Lanjutkan · 4 mnt →`) dan bar progres awal (`42%`, *Endowed Progress Effect*). Di bawahnya tersusun grid 2x2 **Studio Konsep Statistik** memakai 4 pastel domain setara lightness (Sky, Meadow, Saffron, Mint Teal) tanpa teks abu netral di atas pastel.
   - **Zona Kanan (32%, maksimal 2 blok tenang sesuai *Miller's Law*):**
     - **Ritme Minggu Ini:** target ringan 3 sesi per pekan (Sen-Jum interaktif), hari aktif memakai Meadow (`#ECF9E5` / `#235E15`), hari kosong tetap tenang tanpa warna merah hukuman, disertai penguat *Goal-Gradient* (`1 sesi lagi membuka Template Metadata.xlsx.`).
     - **OPD Solok Selatan & Pintasan Mutasi:** pratinjau Top 3 OPD ternormalisasi, catatan target IPS daerah (`2,49 -> > 2,60`), dan kartu akses cepat **Onboarding Mutasi** (`Mint Teal`) bagi pegawai pindahan (`P3`).
2. **Peringkat OPD (Kolektif & Ternormalisasi):**
   - Banner Songket Gold dengan Susi (`susi-present.png`) dan switch periode interaktif (`Pekan Ini` vs `Triwulan II`).
   - Menampilkan 7 OPD Solok Selatan berdasarkan proporsi ASN aktif dan penguasaan domain (adil antara OPD kecil dan besar, tanpa mempermalukan nama individu).
3. **Pencapaian (Dompet Kredensial bersongket):**
   - Banner Songket Gold dengan garis tenun songket geometris tipis emas di tepi atas, status sinkronisasi manusiawi (`Tersambung ke Warkop BPS · 1,2 dari 2 JP tercatat otomatis`), Peta 5 Domain IPS berwarna OKLCH, dan 3 **Badge Kompetensi Formal** berdeskripsi skill kerja nyata.
   - Saat pengguna menuntaskan `S2`, progres Domain Metadata melonjak `65% -> 100%` dan badge `Kurator Metadata Variabel` langsung menyala terbuka.
4. **Utilitas (Reward Vault + Jalur Onboarding Mutasi):**
   - Banner Mint Teal bersama Jojo (`jojo-calm.png`), daftar 3 utilitas kerja nol biaya (`Ceklis Review Tabel Pra-Walidata`, `Template Ringkas MS-Keg & MS-Var.xlsx`, `Tiket Klinik Konsultasi 15 Mnt BPS`), serta ceklis interaktif **Jalur Onboarding Mutasi** dengan kredit awal otomatis (`33%`).
   - Menuntaskan `S2` langsung mengubah status `Template Ringkas MS-Keg & MS-Var.xlsx` dari terkunci menjadi **Terbuka (`Unduh .xlsx`)**.

---

## 3. Arsitektur `S2` Concept Lab (4 Ketukan Visual, Lulus Uji Litmus Anti-MCQ)

Saat pengguna menekan CTA utama atau kartu modul, shell navigasi menghilang sepenuhnya (**Focus Mode**), menyisakan header `60px` (`← Beranda`, 4 segmen bar progres tanpa jargon bahasa Inggris, dan tombol `Petunjuk` opsional bagi pegawai mutasi).

- **Desktop (`1440x900`):** Layout 2 kolom asimetris `36% / 64%` (`max-width: 1160px`, pas 100% di dalam `900px` tanpa scroll vertikal). Kolom kanan menampung panggung visual interaktif putih (`--surface`, `--shadow-card`), kolom kiri menampung judul ringkas, karakter pendamping hidup, dan tombol `Lanjut`.
- **Mobile (`390x844`):** Menggunakan `display: contents` pada kolom panduan agar urutan alami menjadi **Judul + 1 Kalimat Aksi -> Panggung Visual Interaktif Above-The-Fold -> Maskot + Dialog -> CTA Lanjut**.

### Rangkaian 4 Ketukan + Selebrasi (Modul: Metadata Statistik Sektoral)

| Ketukan | Primitif Visual | Interaksi Nyata & Mutasi Visual (`< 150ms`) | Karakter & Reaksi Pose | Uji Litmus Anti-MCQ |
|---|---|---|---|---|
| **1 · Trigger** | *Live X-Ray Lens* | Kartu angka ambigu `1.420` + grafik kabur. Mengetuk lensa `Satuan`, `Periode`, dan `Sumber` mengangkat blur, menampilkan satuan `orang`, memecah grafik menjadi 3 bulan (`Jan 440`, `Feb 465`, `Mar 515`), dan menyalakan stempel sumber 7 Puskesmas. | **Pandu** (`curious -> point`) | Lulus: visual grafik bermutasi langsung; tanpa melihat grafik, efek lensa tak bermakna. |
| **2 · Explore + Observe** | *Parameter Slider & Live Chart* | Grafik batang SVG **7 Kecamatan Solok Selatan** (`Sangir`, `S. Jujuan`, `S. B. Hari`, `S. B. Janggo`, `Sungai Pagu`, `Pauh Duo`, `KPGD`) membandingkan data Dinkes vs Acuan Bappeda. Menggeser slider `Batas Tanggal` (`25/28/31 Mar`) serta toggle `Cakupan Wilayah` & `Hitungan Pasien` langsung mengubah tinggi ke-7 batang dan angka `Selisih` hingga `0 · Sejajar!`. | **Jojo** (`focus -> guidance -> celebrate`) | Lulus: manipulasi 3 parameter langsung menggerakkan 7 batang SVG secara real-time. |
| **3 · Understand** | *Inline Concept Annotation* | Artefak Dinkes yang baru sejajar tetap berada di panggung dengan 3 pin interaktif (`+ MS-Keg`, `+ MS-Var`, `+ MS-Ind`) menempel di bagian relevan. Mengetuk pin membuka penjelasan ringkas 1 kalimat langsung di bawah elemen terkait (bukan halaman buku teks). | **Susi** (`present -> welcome`) | Lulus: istilah formal melekat pada bagian artefak yang baru dialami. |
| **4 · Transfer** | *Direct Artifact Red-Pen Audit* | Miniatur tabel kerja nyata **Kondisi Jalan Kabupaten · Dinas PUPR** (konteks berbeda dari Dinkes). Pengguna mengetuk langsung 3 titik cacat (`Periode belum diisi`, `14.500 m`, `KPGD (singkatan)`) untuk memperbaikinya inline menjadi hijau valid, sementara mengetuk sel yang sudah rapi mendapat konfirmasi lembut. | **Jojo** (`guidance -> calm -> celebrate`) & **Pandu** (`alert` saat satuan campur) | Lulus: transfer lintas konteks OPD dengan perbaikan langsung pada sel spreadsheet. |
| **Penutup · Shine** | *Celebration & Utility Handoff* | Layar cerah bergonjong tipis dengan **Susi `susi-celebrate.png` (`^ ^`)**, kenaikan Domain Metadata `65% -> 100%`, pemberitahuan terbukanya `Template MS-Keg & MS-Var.xlsx`, dan 2 tombol aksi (`Ambil Template di Utilitas →` / `Kembali ke Beranda`). | **Susi** (`celebrate` `^ ^`) | Mengunci *Core Gamification Loop* langsung ke manfaat meja kerja. |

---

## 4. Audit Anggaran Kata Terukur (Minimal Text)

Seluruh teks pada prototipe diaudit terhadap standar `layout-02-ux-writing-minimal-text.md`:

| Slot UI | Batas Target | Implementasi Aktual di `index.html` | Jumlah Kata | Status |
|---|---|---|---|---|
| Sapaan Hero | `3-5 kata` | `Halo, Rina · Dinas Kesehatan` | `4 kata` | Lulus |
| Judul Hero Beranda | `5-7 kata` | `Lanjutkan 4 menit hari ini` | `5 kata` | Lulus |
| Subcopy Hero | `<= 12 kata` | `Metadata Variabel agar tabel OPD langsung rapi tanpa revisi.` | `9 kata` | Lulus |
| Tombol CTA Primer | `2-3 kata + waktu` | `Lanjutkan · 4 mnt` | `3 kata` | Lulus |
| Judul Kartu Modul | `3-5 kata` | `Sadar Data & SDI` / `Metadata Statistik Sektoral` / `Audit Kualitas Tabel` / `Alur Kerja Tahan Mutasi` | `3-4 kata` | Lulus |
| Deskripsi Kartu Modul | `<= 9 kata` | `Satu definisi, bebas beda tafsir di rapat.` (dan setara) | `6-7 kata` | Lulus |
| Judul Ketukan `S2` | `<= 8 kata` | `Angka siapa yang benar?` .. `Audit cepat tabel Kondisi Jalan` | `4-6 kata` | Lulus |
| Instruksi Ketukan `S2` | `<= 18 kata` | `Geser batas tanggal dan kriteria agar grafik Dinkes sejajar dengan Bappeda.` | `10-12 kata` | Lulus |
| Dialog Maskot `S2` | `<= 18 kata` | Seluruh variasi dialog Pandu, Jojo, dan Susi berada pada rentang `11-16 kata` | `<= 16 kata` | Lulus |
| Jargon PRD / Inggris Pedagogi | `0` | Nol kemunculan `LTI 1.3`, `non-punitive`, `cohort`, `Trigger/Explore/Observe/Understand/Transfer` | `0` | Lulus |

---

## 5. Verifikasi Browser Nyata (Microsoft Edge) & Inventaris Screenshot

Seluruh state diuji secara otomatis pada Microsoft Edge headless dengan verifikasi ukuran viewport, overflow horizontal, pemuatan seluruh `<img>` (`naturalWidth > 0`), serta inspeksi visual langsung via `read_file`:

| Berkas Screenshot | Viewport | `scrollWidth / clientWidth` | Gambar Rusak | Catatan Audit Visual |
|---|---|---|---|---|
| [`s1-home-desktop.png`](./s1-home-desktop.png) | `1440x900` | `1440 / 1440` (`0` overflow) | `0` | Komposisi 68/32 seimbang, Hero cerah + gonjong 7% + Pandu berakar, 4 kartu pastel setara, 2 blok kanan hening. |
| [`s1-home-mobile.png`](./s1-home-mobile.png) | `390x844` | `390 / 390` (`0` overflow) | `0` | CTA `Lanjutkan · 4 mnt →` dan progres rapi 1 baris, bottom bar 4 tab lega, kartu pertama langsung terlihat. |
| [`s1-tabs-desktop.png`](./s1-tabs-desktop.png) | `1440x900` | `1440 / 1440` (`0` overflow) | `0` | Banner Songket Gold seimbang bersama Susi, tabel 7 OPD ternormalisasi dengan toggle `Pekan Ini / Triwulan II`. |
| [`s1-pencapaian-desktop.png`](./s1-pencapaian-desktop.png) | `1440x900` | `1440 / 1440` (`0` overflow) | `0` | Dompet Kredensial bersongket emas tipis, 5 ubin Domain IPS setara lightness, 3 kartu Badge Kompetensi Formal. |
| [`s1-utilitas-desktop.png`](./s1-utilitas-desktop.png) | `1440x900` | `1440 / 1440` (`0` overflow) | `0` | Banner Mint Teal bersama Jojo, 3 item Reward Vault dengan tombol 1 baris, panel Onboarding Mutasi berprogres awal. |
| [`s2-lab-xray-desktop.png`](./s2-lab-xray-desktop.png) | `1440x900` | `1440 / 1440` (`0` overflow) | `0` | Ketukan 1 *Live X-Ray Lens*: angka `1.420 kunjungan balita (orang)`, grafik 3 bulan tajam, Pandu `point` aktif. |
| [`s2-lab-explore-desktop.png`](./s2-lab-explore-desktop.png) | `1440x900` | `1440 / 1440` (`0` overflow) | `0` | Ketukan 2 *Parameter Slider & Live Chart*: 7 kecamatan Solok Selatan, selisih live `+139 orang`, Jojo `guidance`. |
| [`s2-lab-annotate-desktop.png`](./s2-lab-annotate-desktop.png) | `1440x900` | `1440 / 1440` (`0` overflow) | `0` | Ketukan 3 *Inline Concept Annotation*: pin `MS-Keg`, `MS-Var`, `MS-Ind` rapi sejajar kanan, Susi `present`. |
| [`s2-lab-audit-mobile.png`](./s2-lab-audit-mobile.png) | `390x844` | `390 / 390` (`0` overflow) | `0` | Ketukan 4 *Red-Pen Audit* mobile: panah kembali terlihat, tabel Kondisi Jalan PUPR + perbaikan inline berada penuh di atas fold. |
| [`s2-lab-celebrate-desktop.png`](./s2-lab-celebrate-desktop.png) | `1440x900` | `1440 / 1440` (`0` overflow) | `0` | Selebrasi Susi `^ ^` cerah, lonjakan `65% -> 100%`, unlock Reward Vault terverifikasi nyata (`3 dari 3 terbuka`). |

---

## 6. Panduan Implementasi untuk Ticket `R-05` sampai `R-07`

1. **`R-05` (Integrasi Design System v2 & Brand Shell di Next.js):**
   - Pindahkan seluruh variabel OKLCH + fallback hex dari `references/brand/design-system-v2/tokens-v2.css` ke `src/app/globals.css`, dengan font `Bricolage Grotesque` (`700`, `800`) dan `Plus Jakarta Sans` (`400..700`) lewat `next/font/google`.
   - Bangun komponen shell `AppShell` persis mengikuti proporsi `236px` left rail desktop + `56px`/`66px` mobile nav, serta komponen `LivingMascot` yang mendukung preload pose, animasi napas CSS/Motion ringan (`transform-origin: bottom center`), dan penghormatan `prefers-reduced-motion`.
   - Gunakan helper motif budaya terisolasi (`GonjongWhisper` dengan opasitas tetap `0.07` dan `SongketHairline` khusus Kredensial/Apresiasi OPD) agar mudah direplikasi lintas BPS kabupaten/kota lain.
2. **`R-06` (Implementasi `S1` Studio Hub & 4 Menu):**
   - Hapus total komponen jalur bulatan vertikal Duolingo lama (`learning-path` lama) dan gantikan dengan `StudioHubView` (grid `68/32`, Sunlit Hero + 4 kartu domain pastel + 2 panel aside tenang).
   - Hubungkan `Peringkat OPD` (skor ternormalisasi per OPD), `Pencapaian` (Dompet Kredensial bersongket + 5 Domain IPS), dan `Utilitas` (Reward Vault deterministik + Onboarding Mutasi) ke sumber data domain & state Drizzle yang ada.
3. **`R-07` (Implementasi `S2` Concept Lab Visual Engine 4 Ketukan):**
   - Rancang `ConceptLabStage` sebagai *Focus Mode* murni (menyembunyikan shell navigasi utama, `height: 100vh` bersih di desktop, urutan `Prompt -> Visual Stage -> Companion -> CTA` di mobile via `display: contents` / flex order).
   - Implementasikan 3 primitif inti Gelombang 1 sebagai komponen React/SVG berbasis data (*data-driven*): `LiveXRayLensStage`, `ParameterSliderChartStage` (SVG 7 kecamatan Solok Selatan), `InlineAnnotationStage`, dan `DirectRedPenAuditStage`, diikuti layar `ShineCelebrationStage` yang memicu pembaruan state progres, ritme mingguan, badge kredensial, dan unlock Reward Vault secara atomik.
