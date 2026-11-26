# DESIGN.md: UI dan design system untuk PINTAR-STAT

Terakhir diperbarui: 2026-11-26. Status: **Baseline Active (`prefix-A` acuan awal -> disempurnakan bertahap ke identitas khas PINTAR-STAT pada `U-02` s.d. `U-04`, D-13)**.
Setiap ticket UI wajib mematuhi aturan anti-slop, disiplin 1 warna aksen, dan *Laws of UX* di `.agents/skills/ui-design/SKILL.md`. Begitu token dan *component* pondasi pada `U-02` disepakati pemilik, bagian 3 dan 4 dikunci (`Locked`) untuk seluruh ticket berikutnya.

## 1. Archetype produk dan arah khas PINTAR-STAT
- **Kategori produk:** Aplikasi web mandiri (PWA) *fun learning* pembinaan statistik sektoral Kabupaten Solok Selatan dan Coach Dashboard analitik.
- **Arah khas yang dibangun bertahap (D-13):** Berangkat dari acuan **Opsi A (`prefix-A` / Jalur Taktil)** yang tenang, taktil, dan fokus 1 langkah utama, lalu diberi identitas khas PINTAR-STAT:
  - **Logo PINTAR-STAT (`D-02`, aktif saat ini: `V3-4 Simpul Gelombang Data`, `D-15`):** simbol non-huruf tiga pita terpahat bertaut membentuk gelombang naik dalam warna resmi BPS (`#68B92E`, `#0093DD`, `#EB891B`), simpel, universal, dan tajam dari `16px` hingga `512px`. Paket resmi terpasang di `public/brand/{logo-pintar-stat.svg, logo-pintar-stat-wordmark.svg, logo-pintar-stat-wordmark-dark.svg}`, `src/app/icon.svg`, dan `public/icons/{favicon-32,apple-touch-icon,icon-192,icon-512,icon-maskable-512}.png`.
  - **Pustaka vektor bertema "Statistik" / "Data":** memadukan ilustrasi vektor buatan sendiri (`inline SVG`) dan aset vektor eksternal berlisensi terbuka bermotif data, grafik, tabel, metadata, serta elemen khas BPS agar nuansa pembinaan statistiknya kuat namun tetap bersih dari AI slop.
  - **Animasi & maskot hidup:** animasi *spring* yang responsif (`Motion`), pemanfaatan pose + video referensi resmi dari Canva (`REF-05`), dan peran aktif trio maskot resmi BPS Kabupaten Solok Selatan (**Pandu**, **Jojo**, **Susi**) tanpa elemen arcade/koin/spin-wheel.
- **Viewport utama:** Responsif ganda `desktop 1440x900` dan `mobile 390x844` (terverifikasi `0` horizontal overflow di browser nyata).
- **Mode tema:** Light mode sebagai default.
- **Palet brand & disiplin 1 aksen (D-10 + `ui-design`):**
  - Warna logo resmi BPS terverifikasi: **BPS Blue `#0093DD`**, **BPS Orange `#EB891B`**, **BPS Green `#68B92E`**.
  - **Aturan 1 aksen pada UI:** 90% sampai 95% permukaan memakai netral terkalibrasi (`#FFFFFF`, `#F3F5F7`, `#E5E7EB`) dan tinta gelap (`#1E293B`, `#64748B`), dengan **1 aksen primer BPS Blue (`#0093DD`, lip taktil `#0070AD`, tint `#E8F5FD`)**. Hijau dan oranye hanya hidup di logo, karakter, atau umpan balik semantik singkat (jawaban benar / petunjuk), tidak disemprot bersamaan ke topbar/chrome statis.
- **Trio Maskot Resmi BPS Solok Selatan (D-13):**
  - **Pandu (Biru):** pemandu utama jalur belajar dan sapaan harian.
  - **Jojo (Hijau, berkacamata; nama resmi menggantikan Tani):** mentor analitis saat petunjuk, koreksi, dan jangkar dokumentasi.
  - **Susi (Oren, membawa buku STATISTIK):** pemandu selebrasi selesai sesi, capaian OPD, dan cerita dampak data.
  - Diimplementasikan lewat 1 *component* `<Mascot character="pandu|jojo|susi" mood="..." />` (tahap awal pose PNG/SVG + `Motion`, siap upgrade ke `.riv` Rive tanpa ubah pemanggil).

## 2. Standar kualitas & anti-slop wajib (`.agents/skills/ui-design/SKILL.md`)
- **Nol AI slop:** dilarang titik status berwarna (`•` / `●`), banjir `pill badge`, `border-left` side-stripe, kotak bersarang (*Cardocalypse*), deret 3 KPI donut seragam, gradient ungu AI, dan jargon teknis/PRD pada microcopy pengguna.
- **Skala spacing:** `4, 8, 12, 16, 24, 32, 48, 64px`; batas kiri-kanan seimbang; target sentuh mobile minimal `44px`.
- **Tipografi & keterbacaan:** teks bacaan utama `>= 16px` (`line-height: 1.55` sampai `1.65`, lebar bacaan `<= 65ch`, kontras `>= 7:1`), semua angka/persentase/durasi memakai `font-variant-numeric: tabular-nums`.
- **UX (*Laws of UX*):** fokus 1 aksi utama di layar beranda (*Hick's Law*), fitur sekunder dibuka bertahap lewat navigasi (*Progressive Disclosure*), dan bahasa Indonesia manusiawi yang hangat.

## 3. Design tokens baseline (acuan awal `prefix-A`, disempurnakan di `U-02`)
| Peran | Token Baseline | Nilai Acuan Awal |
|---|---|---|
| Canvas & Surface | `--bg`, `--surface-subtle` | `#FFFFFF`, `#F3F5F7` |
| Border taktil | `--border`, `--border-strong` | `#E5E7EB`, `#CBD5E1` |
| Ink | `--ink`, `--muted` | `#1E293B`, `#64748B` |
| Primary Accent | `--accent`, `--accent-deep`, `--accent-tint` | `#0093DD`, `#0070AD`, `#E8F5FD` |
| Semantic Feedback | `--correct`, `--hint` | `#2E9E47`, `#D97706` |
| Tipografi acuan | `--font-display`, `--font-body` | `Nunito` (700/800) + `Plus Jakarta Sans` (400-700) *(bisa dipoles di `U-02`)* |

## 4. Layout shell & base components (dibangun bertahap di `U-02` s.d. `U-04`)
- **Desktop (`1440x900`):** Left navigation rail ramping (`232px`) + panggung tengah terbuka + panel kanan hening (maks 2 blok ringkas).
- **Mobile (`390x844`):** Topbar ringkas + bottom tab bar (`44px+` tap target) untuk `Belajar`, `Peringkat OPD`, `Pencapaian`, `Utilitas`.
- **Mode Belajar (`S2` / Concept Lab):** Layar fokus bebas distraksi (navigasi utama disembunyikan, tersisa tombol tutup + progress bar atas).

## 5. Inventaris referensi dan mockup (`references/`)

| ID | Path | Jenis | Keterangan |
|---|---|---|---|
| REF-01 | `references/brand/Logo BPS-no bg.png`, `Logo BPS Horizontal-no bg.png` | brand | Logo resmi BPS; hex terverifikasi `#0093DD`, `#EB891B`, `#68B92E` |
| REF-02 | `references/brand/Karakter BPS (Maskot)/{Biru/Pandu0..5.png, Hijau/Tani_Sheet.png, Oren/Susi_Sheet.png}` | brand | Aset sumber resmi maskot BPS (Pandu, Jojo [nama file sumber lama `Tani_Sheet.png`], Susi) |
| REF-03 | `references/brand/generated/{pandu-a-*,tani-*,susi-c-*}.png` | brand | 8 pose karakter BPS transparan bersih (tanpa badge lama SP2020 pada Pandu) |
| REF-04 | `references/inspiration/{ref.jfif..ref5.jfif, Splash CRM Gamification.jfif, web-study-1..4.png}` | inspiration | 6 referensi lokal + 4 studi web nyata (`Duolingo Design`, `Brilliant`, `Our World in Data`) |
| REF-05 | `references/brand/canva-karakter/{portrait-DAHb5IQU0sI/*, landscape-DAHb5MBh474/*}` | brand (Canva MCP) | Ekspor lokal dari folder Canva `Karakter BPS`: 10 PNG transparan `1080x1350` Pandu/Susi/Jojo berpakaian adat Minangkabau (*deta*/*tikuluak tanduak*) & rompi BPS Solok Selatan, 10 slide `1920x1080` turnaround & adegan, plus 2 video animasi MP4 (`karakter-bps-portrait.mp4` & `karakter-bps-landscape.mp4`) |
| LOGO-01 | `references/brand/logo-candidates/{logo-1-tangga-data.svg, logo-2-lensa-data.svg, logo-3-monogram-p.svg, index.html, logo-candidates-{desktop,mobile}.png}` | logo candidates (`D-02` Stage 1) | 3 kandidat awal logo vektor simple bertema Statistik/Data khas BPS (`#0093DD`, `#68B92E`, `#EB891B`) terverifikasi di Microsoft Edge `1440x900` & `390x844` (overflow=0) |
| LOGO-02 | `references/brand/logo-candidates/{logo-1a-pilar-kilau.svg, logo-1b-pita-statistik.svg, logo-1c-modular-pintar.svg, v2.html, logo-v2-{desktop,mobile}.png}` | logo candidates (`D-02-v2` penyempurnaan Pilihan 1) | 3 variasi berbasis huruf P (**1A Pilar Kilau Data**, **1B Pita Statistik**, **1C Modular Pintar-Stat**) + wordmark terancang `PINTAR / STAT`, lolos cek visual Edge `1440x900` & `390x844` (overflow=0) |
| LOGO-03 | `references/brand/logo-candidates/{logo-v3-1-gonjong-data.svg, logo-v3-2-melek-data.svg, logo-v3-3-ikon-minang.svg, logo-v3-4-kurva-data.svg, logo-v3-5-hybrid-gonjong-melek.svg, v3.html, logo-v3-{desktop,mobile}.png}` | logo candidates (`D-02-v3`, **V3-4 Terpilih**) | 5 kandidat logo murni non-huruf (**V3-1 Gonjong Data**, **V3-2 Melek Data**, **V3-3 Ikon Karakter Minang**, **V3-4 Simpul Gelombang Data** [terpilih aktif untuk saat ini, diekspor ke `public/brand/` & `public/icons/` pada `abce21e`], **V3-5 Perpaduan Gonjong & Melek Data**), terverifikasi Edge `1440x900` & `390x844` (overflow=0) |
| MOCK-01 | `references/mockups/option-1.html` (`option-1-{desktop,player-desktop,mobile}.png`, `spec-a.md`) | mockup (v2 - **Acuan Baseline**) | Opsi A "Jalur Taktil": jalur stepping-stone vertikal 3D terbuka, Pandu di ruang putih, 1-accent BPS Blue, anti-slop, overflow=0 |
| MOCK-02 | `references/mockups/option-2.html` (`option-2-{desktop,player-desktop,mobile}.png`, `spec-b.md`) | mockup (v2) | Opsi B "Ruang Tenang Editorial": paper alabaster, top nav, `Newsreader`, Jojo tenang, anti-slop, overflow=0 |
| MOCK-03 | `references/mockups/option-3.html` (`option-3-{desktop,player-desktop,mobile}.png`, `spec-c.md`) | mockup (v2) | Opsi C "Studio Belajar Modern": floating segmented nav, kartu soft-shadow, `Bricolage Grotesque`, Susi spotlight, anti-slop, overflow=0 |
| DOC-01 | `references/mockups/design-review.md`, `references/mockups/research-brief.md` | review | Perbandingan 3 opsi v2 anti-slop dan riset visual awal |
