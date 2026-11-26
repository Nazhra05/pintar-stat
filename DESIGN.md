# DESIGN.md: UI dan design system untuk PINTAR-STAT

Terakhir diperbarui: 2026-11-26. Status: **Redesigning v2 (`D-16`, Riset Agent Vault selesai 26 catatan atomik; merombak total dari awal: `R-01` Logo -> `R-02` Sistem Warna OKLCH cerah-lapang berbasis `banner.jpeg` -> `R-03` Aset & Rig Hidup Pandu/Jojo/Susi dari `REF-05` -> `R-04` Arsitektur Pengalaman Non-Duolingo `S1`/`S2`)**.
Catatan: spesifikasi v1 di bawah ini adalah arsip sementara yang sedang digantikan secara bertahap oleh `R-01` sampai `R-04`; sumber kebenaran riset v2 berada di `C:\Z_Hamdan\Agent Vault\INDEX.md`.

## 1. Archetype produk dan identitas khas PINTAR-STAT
- **Kategori produk:** Aplikasi web mandiri (PWA) *fun learning* pembinaan statistik sektoral Kabupaten Solok Selatan dan Coach Dashboard analitik.
- **Misi pengalaman (`D-15`):** Mengajak agen statistik sektoral OPD yang sibuk merangkap banyak tugas lain agar **sadar data (*awareness*) dulu** dari kejadian nyata meja kerja OPD, lalu mengalir meningkatkan kompetensi (metadata, dokumentasi, kualitas data) lewat sesi ringan 3-5 menit.
- **Identitas visual khas (`D-13`, `D-15`):**
  - **Logo PINTAR-STAT (`D-02`, aktif: `V3-4 Simpul Gelombang Data`):** simbol non-huruf tiga pita terpahat bertaut membentuk gelombang naik dalam warna resmi BPS (`#68B92E`, `#0093DD`, `#EB891B`), simpel, modern, dan universal dari `16px` sampai `512px`. Paket resmi terpasang di `public/brand/{logo-pintar-stat.svg, logo-pintar-stat-wordmark.svg, logo-pintar-stat-wordmark-dark.svg}`, `src/app/icon.svg`, dan `public/icons/{favicon-32,apple-touch-icon,icon-192,icon-512,icon-maskable-512}.png`.
  - **Pustaka vektor Statistik/Data (`src/components/ui/stat-vectors.tsx`):** 18 React inline SVG custom (`viewBox="0 0 48 48"`, `strokeWidth="2.25"`, sudut membulat serasi dengan pita terpahat logo V3-4) bertema meja kerja data, kompas keputusan, lensa metrik, tag metadata, alur GSBPM, stempel ROMANTIK, standar kode wilayah, gerbang kualitas, grafik periode, sinkronisasi Walidata, 4 ikon navigasi, gelombang ritme mingguan, ceklis audit, tabel Excel bersih, dan tiket klinik konsultasi.
  - **Animasi & trio maskot hidup (`src/components/ui/mascot.tsx`):** animasi *spring* terkalibrasi (`Motion`, mendukung `prefers-reduced-motion`) dan trio maskot resmi BPS Solok Selatan berpakaian adat Minangkabau (`REF-05` & `REF-03`, diekspor ringan ke `public/mascots/*.png`, siap upgrade ke `.riv` Rive tanpa mengubah pemanggil):
    - **Pandu (Biru, deta Minang):** pemandu utama jalur belajar `S1`, cuplikan 1 menit, dan kotak alat `Utilitas` (`greeting`, `work`, `point`, `celebrate`).
    - **Jojo (Hijau, berkacamata, saluak Minang):** mentor analitis panduan unit, dokumentasi, dan kompetensi domain (`guidance`, `calm`).
    - **Susi (Oranye, tikuluak tanduak, buku STATISTIK):** pemandu `Peringkat OPD`, `Pencapaian`, dan apresiasi capaian (`present`, `celebrate`).
- **Viewport utama:** Responsif ganda `desktop 1440x900` dan `mobile 390x844` (terverifikasi `0` horizontal overflow di Microsoft Edge).
- **Mode tema:** Light mode sebagai default.

## 2. Standar kualitas & anti-slop wajib (`.agents/skills/ui-design/SKILL.md`)
- **Nol AI slop:** dilarang titik status berwarna (`•` / `●`), banjir `pill badge`, `border-left` side-stripe, kotak bersarang (*Cardocalypse*), deret 3 KPI donut seragam, gradient ungu AI, dan jargon teknis/PRD pada microcopy pengguna.
- **Disiplin 1 aksen warna:** 92% sampai 95% permukaan memakai netral terkalibrasi (`#FFFFFF`, `#F7F8FA`, `#F1F5F9`) dan tinta slate gelap (`#0F172A`, `#334155`, `#475569`), dengan **1 aksen primer BPS Blue (`#0093DD`, lip `#0070AD`, tint `#E8F5FD`, ink-on-tint `#005A8D`)**. Hijau (`--correct`) dan oranye (`--hint`) hanya hidup di logo V3-4, karakter, status selesai, dan umpan balik singkat.
- **Skala spacing & target sentuh:** `4, 8, 12, 16, 24, 32, 48, 64px`; batas kiri-kanan seimbang; target sentuh mobile minimal `44px` (`>= 48px` pada bottom tab bar).
- **Tipografi & keterbacaan:** teks bacaan utama `16px` (`line-height: 1.60`, `max-width: 62ch`, kontras `>= 7:1`), semua angka/persentase/durasi/peringkat memakai `.tabular-nums` (`font-variant-numeric: tabular-nums`).
- **UX (*Laws of UX*):** fokus 1 aksi utama di layar beranda (*Hick's Law*), fitur sekunder dibuka bertahap lewat navigasi (*Progressive Disclosure*), ritme belajar *non-punitive* (tanpa nyawa habis/reset hukuman merah), dan bahasa Indonesia manusiawi yang hangat bagi ASN dewasa.

## 3. Design tokens terkunci (`Locked` - `src/app/globals.css` & `src/app/layout.tsx`)

### 3.1 Tipografi terkunci (`next/font/google`)
- **Display (`--font-display`):** `Bricolage Grotesque` (weights: `600`, `700`, `800`) - humanis, modern, berwibawa dewasa (menggantikan `Nunito` agar tidak terkesan K-12 dan selaras lekuk logo V3-4).
- **Body & UI (`--font-body`):** `Plus Jakarta Sans` (weights: `400`, `500`, `600`, `700`) - tajam pada `15px`-`16px` dengan dukungan `tabular-nums` native.
- **Skala ukuran:** Display/Unit Title `24px` (mobile `20px`, `700`, `lh 1.20`, `-0.025em`) · Section Heading `20px` (`700`, `lh 1.25`) · Card/Node Title `17px` (`700`, `lh 1.35`) · Body `16px` (`400`/`500`, `lh 1.60`) · UI/Nav/CTA `15px` (`600`/`700`, `lh 1.30`) · Caption `13px` (`500`/`600`, `lh 1.40`).

### 3.2 Palet warna, kontras WCAG, radius & taktil terkunci
| Peran | Token CSS | Nilai Terkunci | Catatan Kontras & Pemakaian |
|---|---|---|---|
| Canvas & Surface | `--bg`, `--bg-subtle`, `--surface`, `--surface-muted` | `#FFFFFF`, `#F7F8FA`, `#FFFFFF`, `#F1F5F9` | >= 92% luas layar |
| Border taktil | `--border`, `--border-strong` | `#E2E8F0`, `#CBD5E1` | Garis `1px`/`2px` dan lip netral |
| Ink | `--ink`, `--ink-secondary`, `--muted` | `#0F172A`, `#334155`, `#475569` | `17.4:1`, `10.3:1`, `7.5:1` di `#FFFFFF` (WCAG AAA) |
| Primary Accent (BPS Blue) | `--accent`, `--accent-hover`, `--accent-deep`, `--accent-tint`, `--accent-tint-strong`, `--accent-ink-on-tint` | `#0093DD`, `#0082C4`, `#0070AD`, `#E8F5FD`, `#D0ECFA`, `#005A8D` | `--accent-ink-on-tint` `7.1:1` di `#E8F5FD` |
| Semantic Correct | `--correct`, `--correct-deep`, `--correct-tint` | `#2E9E47`, `#227B36`, `#EAF7ED` | Centang selesai & umpan balik benar |
| Semantic Hint | `--hint`, `--hint-deep`, `--hint-tint` | `#D97706`, `#B45309`, `#FEF3C7` | Petunjuk & status menunggu ringan |
| Radius | `--radius-sm`, `--radius-md`, `--radius-lg`, `--radius-xl` | `10px`, `14px`, `18px`, `22px` | Konsisten pada tombol, kartu, banner |
| Lip taktil 3D | `--lip-sm`, `--lip-md`, `--lip-node` | `3px`, `4px`, `6px` | Tekan fisik `translateY(3px)` / `translateY(5px)` |

### 3.3 Preset animasi `Motion` (`src/components/motion/presets.ts`)
- `tactilePress`: spring `{ stiffness: 520, damping: 30, mass: 0.8 }`
- `popoverReveal`: spring `{ stiffness: 380, damping: 28 }`
- `nodePulse`: ring lembut `1 -> 1.08 -> 1` (`2.4s`, mati saat `prefers-reduced-motion`)
- `mascotIdle`: apung lembut `0px -> -4px -> 0px` (`3.6s`, mati saat `prefers-reduced-motion`)

## 4. Layout shell & arsitektur dashboard terkunci (`U-03` & `U-04`)
- **Desktop (`1440x900`):** Left navigation rail tetap (`232px`, `border-right: 1px solid var(--border)`) berisi Logo V3-4 + `PINTAR-STAT`, 4 menu (`Belajar`, `Peringkat OPD`, `Pencapaian`, `Utilitas`) dengan item aktif `--accent-tint` + border `2px` `--accent-tint-strong`, dan profil ringkas pengguna di bawah + panggung tengah terbuka (`max-width: 620px` untuk jalur belajar) + panel kanan hening (`300px`, baris angka ritme/poin tanpa kotak + maksimal 2 blok: `Ritme Minggu Ini` non-punitive & `OPD Solok Selatan`).
- **Mobile (`390x844`):** Topbar ringkas (`56px`, logo + judul view + metrik tenang) + fixed bottom tab bar (`64px`, 4 tab hit area `>= 48px`).
- **Jalur Belajar `S1` (*Awareness-first*):** 3 Unit bertahap (**Unit 1: Sadar Data di Meja Kerja**, **Unit 2: Metadata & Dokumentasi**, **Unit 3: Standar, Kualitas & Kolaborasi Data**) dengan node stepping-stone 3D (`74px x 66px`) pada jalur SVG berkelok, **Pandu** berdiri bebas di samping node aktif, dan popover **Cuplikan 1 Menit** interaktif saat node diklik.
- **Mode Belajar (`S2` / Concept Lab):** Layar fokus bebas distraksi (navigasi utama disembunyikan, tersisa tombol tutup + progress bar atas).

## 5. Inventaris referensi dan mockup (`references/`)

| ID | Path | Jenis | Keterangan |
|---|---|---|---|
| REF-01 | `references/brand/Logo BPS-no bg.png`, `Logo BPS Horizontal-no bg.png` | brand | Logo resmi BPS; hex terverifikasi `#0093DD`, `#EB891B`, `#68B92E` |
| REF-02 | `references/brand/Karakter BPS (Maskot)/{Biru/Pandu0..5.png, Hijau/Tani_Sheet.png, Oren/Susi_Sheet.png}` | brand | Aset sumber resmi maskot BPS (Pandu, Jojo [nama file sumber lama `Tani_Sheet.png`], Susi) |
| REF-03 | `references/brand/generated/{pandu-a-*,tani-*,susi-c-*}.png` | brand | 8 pose karakter BPS transparan bersih (tanpa badge lama SP2020 pada Pandu) |
| REF-04 | `references/inspiration/{ref.jfif..ref5.jfif, Splash CRM Gamification.jfif, web-study-1..4.png}` | inspiration | 6 referensi lokal + 4 studi web awal (`Duolingo Design`, `Brilliant`, `Our World in Data`) |
| REF-05 | `references/brand/canva-karakter/{portrait-DAHb5IQU0sI/*, landscape-DAHb5MBh474/*}` | brand (Canva MCP) | Ekspor lokal dari folder Canva `Karakter BPS`: 10 PNG transparan `1080x1350` Pandu/Susi/Jojo berpakaian adat Minangkabau (*deta*/*tikuluak tanduak*) & rompi BPS Solok Selatan, 10 slide `1920x1080`, plus 2 video MP4 |
| REF-06 | `references/inspiration/{dashboard-research.md, dashboard-study-1..4.png}` | research (`U-02-research`) | Riset live Microsoft Edge (`roadmap.sh`, `brilliant.org`, `ourworldindata.org`, `observablehq.com`) + pola GitHub |
| REF-07 | `references/inspiration/banner.jpeg` | inspiration (v2 anchor) | Referensi warna cerah, modern, ceria, dan lapang pilihan pemilik (sky wash `#E9F3FC`..`#A1D6F6`, navy `#07294C`, siluet gonjong tipis, Pandu berakar) |
| LOGO-01 | `references/brand/logo-candidates/{logo-1..3*.svg, index.html, logo-candidates-{desktop,mobile}.png}` | logo candidates (`D-02` Stage 1) | 3 kandidat awal logo vektor simple bertema Statistik/Data khas BPS terverifikasi Edge |
| LOGO-02 | `references/brand/logo-candidates/{logo-1a..1c*.svg, v2.html, logo-v2-{desktop,mobile}.png}` | logo candidates (`D-02-v2`) | 3 variasi berbasis huruf P (`1A`, `1B`, `1C`) + wordmark `PINTAR / STAT` terverifikasi Edge |
| LOGO-03 | `references/brand/logo-candidates/{logo-v3-1..5*.svg, v3.html, logo-v3-{desktop,mobile}.png}` | logo candidates (`D-02-v3`, **V3-4 Terpilih**) | 5 kandidat logo non-huruf (**V3-4 Simpul Gelombang Data** terpilih aktif dan diekspor ke `public/brand/` & `public/icons/` pada `abce21e`) |
| MOCK-01 | `references/mockups/option-1.html` (`option-1-{desktop,player-desktop,mobile}.png`, `spec-a.md`) | mockup (v2 - **Acuan Baseline**) | Opsi A "Jalur Taktil": jalur stepping-stone vertikal 3D terbuka, Pandu di ruang putih, 1-accent BPS Blue, anti-slop, overflow=0 |
| MOCK-02 | `references/mockups/option-2.html` (`option-2-{desktop,player-desktop,mobile}.png`, `spec-b.md`) | mockup (v2) | Opsi B "Ruang Tenang Editorial": paper alabaster, top nav, `Newsreader`, Jojo tenang |
| MOCK-03 | `references/mockups/option-3.html` (`option-3-{desktop,player-desktop,mobile}.png`, `spec-c.md`) | mockup (v2) | Opsi C "Studio Belajar Modern": floating segmented nav, kartu soft-shadow, `Bricolage Grotesque`, Susi spotlight |
| DOC-01 | `references/mockups/design-review.md`, `references/mockups/research-brief.md` | review | Perbandingan 3 opsi v2 anti-slop dan riset visual awal |
