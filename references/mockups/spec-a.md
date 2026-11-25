# Spesifikasi Desain Opsi A: Jalur Taktil

Mockup: `references/mockups/option-1.html`
Target pengguna: Pengelola data OPD Kabupaten Solok Selatan (ASN dewasa)

## 1. Jiwa Visual & Diferensiasi
- **Konsep utama:** Adaptasi murni semangat *playful minimalism* dan fokus taktil ala Duolingo untuk konteks kerja ASN yang profesional. Tanpa koin, tanpa nyawa/hati, tanpa jargon teknis PRD, dan tanpa kepadatan kartu SaaS.
- **Disiplin 1-Accent:** 92% layar menggunakan kanvas putih bersih (`#FFFFFF`), permukaan netral lembut (`#F3F5F7`, `#E5E7EB`), dan tinta charcoal (`#1E293B`, `#64748B`). Satu aksen utama BPS Blue (`#0093DD`, lip taktil `#0070AD`, tint `#E8F5FD`). Hijau semantik (`#2E9E47`) muncul terbatas hanya pada ikon centang modul selesai dan umpan balik jawaban benar; kuning hangat (`#D97706`) terbatas pada petunjuk jawaban belum tepat.
- **Integrasi Maskot:** Pandu (`../brand/generated/pandu-a-hero.png`) berdiri bebas di ruang putih terbuka di samping jalur belajar tanpa kotak/bingkai. Variasi ekspresi (`pandu-a-celebrate.png`, `pandu-a-hint.png`) hadir langsung di bottom feedback drawer pada sesi latihan.

## 2. Token Utama

| Kategori | Token | Nilai | Penggunaan |
|---|---|---|---|
| Surface | `--bg` | `#FFFFFF` | Kanvas utama dan panggung jalur belajar |
| Surface | `--surface-subtle` | `#F3F5F7` | Track progress, blok konsep, transkrip |
| Border | `--border` / `--border-strong` | `#E5E7EB` / `#CBD5E1` | Garis 2px kontrol taktil dan lip tombol nonaktif |
| Ink | `--ink` / `--muted` | `#1E293B` / `#64748B` | Teks utama (`>= 7:1`) dan keterangan sekunder |
| Primary Accent | `--accent` / `--accent-deep` / `--accent-tint` | `#0093DD` / `#0070AD` / `#E8F5FD` | Unit banner, node aktif, nav aktif, CTA utama |
| Semantic Feedback | `--correct` / `--hint` | `#2E9E47` / `#D97706` | Centang selesai dan umpan balik kuis |
| Typography | `--font-display` | `Nunito` (700, 800) | Heading, label tombol taktil, navigasi |
| Typography | `--font-body` | `Plus Jakarta Sans` (400, 500, 600, 700) | Teks bacaan 15px-16px (`line-height: 1.65`, `<= 62ch`) |
| Numerals | `.tabular` | `font-variant-numeric: tabular-nums` | Semua angka durasi, poin, persentase, peringkat |

## 3. Arsitektur Layout & Progressive Disclosure
- **Desktop (`1440x900`):**
  - Left navigation rail `232px` (Logo BPS + wordmark `PINTAR-STAT`, 4 menu aktif dengan tint + border `2px`: `Belajar`, `Peringkat OPD`, `Pencapaian`, `Utilitas`, serta profil ringkas `Rina Marlina` / `Dinas Kesehatan` di bawah).
  - View `Belajar`: kolom tengah terbuka `max-width: 620px` berisi Unit Header Banner (`Unit 2: Standar Metadata Sektoral` + tombol `Panduan`) dan 5 node stepping-stone 3D (`74px x 66px`, lip bawah `6px`, efek tekan `translateY(5px)`) dalam kurva S vertikal bersama Pandu di sisi kanan.
  - Kolom kanan minimal `300px`: baris statistik tenang (`4 hari`, `420 poin` tanpa pill/dot) + tepat 2 blok taktil (`Target Minggu Ini` dan `OPD Solok Selatan` dengan tombol `Lihat semua`).
- **Mobile (`390x844`):**
  - Left rail bertransformasi menjadi bottom tab bar 4 menu (`44px+` tap target) + compact topbar dengan statistik tenang.
  - Jalur vertikal dan Pandu terskala proporsional tanpa overflow horizontal.

## 4. Interaksi & S2 Microlearning Player
- Klik node aktif (`Metadata Variabel & Indikator`, `data-view="player"`) membuka **S2 Microlearning Player** layar penuh bebas distraksi (navigasi utama disembunyikan, diganti tombol tutup `x` dan progress bar atas).
- Tiga mode materi interaktif:
  1. `Ringkasan`: skenario nyata OPD Dinas Kesehatan dengan tipografi bacaan nyaman.
  2. `Video 3 mnt`: player simulasi (`01:12 / 03:15`) dengan tombol play/pause aktif dan panel `Transkrip Teks` buka-tutup.
  3. `Latihan`: 2 skenario metadata OPD dengan kartu opsi 3D taktil dan bottom feedback drawer penuh berisi Pandu (`celebrate` / `hint`) beserta tombol `Lanjut` / `Coba Lagi`.

## 5. Kepatuhan Anti-Slop
- Nol colored status dots (`â€¢` / `â-`), nol banjir pill/badge, nol `border-left` side-stripe, nol nested bordered card, nol deret 3 KPI donut, nol teks jargon PRD mentah.
