# Spesifikasi Sistem Desain v2: Highland Daylight Modernism (PINTAR-STAT)

Terakhir diperbarui: 2026-11-26. Status: **Proposed (`R-02`, siap review pemilik sebelum mengunci `DESIGN.md`)**.
Artefak terkait: [`tokens-v2.css`](./tokens-v2.css) · [`specimen.html`](./specimen.html) · [`specimen-desktop.png`](./specimen-desktop.png) · [`specimen-mobile.png`](./specimen-mobile.png).

---

## 1. Arah Visual: Highland Daylight Modernism

Sistem visual v2 merombak total nuansa putih-abu steril dari iterasi 1 menjadi atmosfer **cerah, modern, ceria, lapang, dan berwibawa bagi ASN dewasa (28-55 tahun)** di Kabupaten Solok Selatan. Bahasa visual ini menyatukan tiga jangkar resmi proyek:

1. **Atmosfer `banner.jpeg`:** sapuan langit pagi dataran tinggi (`#F0F9FF` ke `#D6EEFF`), tinta Midnight Navy bertint langit (`#0B2545`), dan bisikan siluet atap gonjong tipis di belakang Pandu.
2. **Logo `V4-D Lapisan Jernih` (`public/brand/logo-pintar-stat.svg`):** tiga bidang geometris tegas dalam triad resmi BPS (`#0093DD`, `#EB891B`, `#68B92E`) yang dipasangkan dengan wordmark `Bricolage Grotesque` + `Plus Jakarta Sans`.
3. **Harmoni Multi-Hue Terkalibrasi OKLCH:** mematahkan kemonotonan monokrom dengan 5 permukaan domain pastel ber-lightness perseptual setara (`L = 0.965-0.978`), sehingga beberapa domain dapat tampil berdampingan dengan bobot visual seimbang seperti aplikasi belajar modern.

---

## 2. Arsitektur Warna 3 Lapis OKLCH

Seluruh token tersedia dalam [`tokens-v2.css`](./tokens-v2.css) dengan fallback hex presisi di `:root` dan peningkatan progresif `oklch(...)` di dalam `@supports (color: oklch(0 0 0))`.

### Proporsi Luas Layar
- **Lapis 1 (70-75% luas layar):** Kanvas cerah bertint sky-mist (`--canvas: #F5F9FD`), area inset (`--canvas-subtle: #EDF4FB`), permukaan fokus putih (`--surface: #FFFFFF`), sapuan langit hero (`--hero-gradient`), dan skala tinta Midnight Navy (`#0B2545`, `#2D435E`, `#475D78`).
- **Lapis 2 (15-20% luas layar):** 5 permukaan domain pastel setara lightness (`L = 0.965-0.978`, `C = 0.018-0.030`), masing-masing dipasangkan dengan tinta gelap se-hue lulus WCAG AAA (`>= 7,13:1`) dan varian solid untuk ikon squircle/badge lulus WCAG AA (`>= 4,73:1`).
- **Lapis 3 (5-10% luas layar):** Triad mentah BPS (`#0093DD`, `#68B92E`, `#EB891B`) khusus untuk logo, grafik, dan bar progres, serta 1 aksen CTA primer terkalibrasi (`#0079BA`) per zona viewport agar prinsip *Hick's Law* tetap terjaga.

### Tabel Verifikasi Kontras WCAG 2.1 (Terhitung Matematis)

Seluruh pasangan di bawah telah diverifikasi melalui rumus luminansi relatif WCAG 2.1 (sRGB -> linear -> rasio kontras) dan juga dihitung langsung secara live di [`specimen.html`](./specimen.html).

#### A. Lapis 1: Kanvas, Hero Sky Wash & Skala Tinta Midnight Navy

| Pasangan Foreground / Background | Token & Hex | Koordinat OKLCH (FG) | Rasio Kontras | Status WCAG |
|---|---|---|---|---|
| Primary Ink di atas Surface | `--ink-primary` `#0B2545` / `#FFFFFF` | `oklch(0.264 0.068 255.3)` | `15,39:1` | Lulus AAA |
| Primary Ink di atas Canvas | `--ink-primary` `#0B2545` / `#F5F9FD` | `oklch(0.264 0.068 255.3)` | `14,55:1` | Lulus AAA |
| Primary Ink di atas Canvas Subtle | `--ink-primary` `#0B2545` / `#EDF4FB` | `oklch(0.264 0.068 255.3)` | `13,87:1` | Lulus AAA |
| Primary Ink di atas Hero Sky End | `--ink-primary` `#0B2545` / `#D6EEFF` | `oklch(0.264 0.068 255.3)` | `12,85:1` | Lulus AAA |
| Body Ink di atas Surface | `--ink-body` `#2D435E` / `#FFFFFF` | `oklch(0.377 0.054 254.1)` | `10,12:1` | Lulus AAA |
| Body Ink di atas Canvas | `--ink-body` `#2D435E` / `#F5F9FD` | `oklch(0.377 0.054 254.1)` | `9,56:1` | Lulus AAA |
| Body Ink di atas Hero Sky End | `--ink-body` `#2D435E` / `#D6EEFF` | `oklch(0.377 0.054 254.1)` | `8,45:1` | Lulus AAA |
| Muted Ink di atas Surface | `--ink-muted` `#475D78` / `#FFFFFF` | `oklch(0.472 0.052 253.9)` | `6,76:1` | Lulus AA+ |
| Muted Ink di atas Canvas | `--ink-muted` `#475D78` / `#F5F9FD` | `oklch(0.472 0.052 253.9)` | `6,39:1` | Lulus AA+ |
| Muted Ink di atas Canvas Subtle | `--ink-muted` `#475D78` / `#EDF4FB` | `oklch(0.472 0.052 253.9)` | `6,10:1` | Lulus AA+ |
| Muted Ink di atas Hero Sky End | `--ink-muted` `#475D78` / `#D6EEFF` | `oklch(0.472 0.052 253.9)` | `5,65:1` | Lulus AA |
| Link Ink di atas Surface | `--link-ink` `#005485` / `#FFFFFF` | `oklch(0.430 0.106 244.0)` | `8,04:1` | Lulus AAA |
| Link Ink di atas Canvas | `--link-ink` `#005485` / `#F5F9FD` | `oklch(0.430 0.106 244.0)` | `7,60:1` | Lulus AAA |
| Link Ink di atas Hero Sky End | `--link-ink` `#005485` / `#D6EEFF` | `oklch(0.430 0.106 244.0)` | `6,73:1` | Lulus AA+ |
| Teks Putih di atas Midnight Navy | `--ink-inverse` `#FFFFFF` / `#0B2545` | `oklch(1.000 0.000 0)` | `15,39:1` | Lulus AAA |
| Teks Sekunder di atas Midnight Navy | `--ink-on-navy-muted` `#B8D2EC` / `#0B2545` | `oklch(0.853 0.046 248.4)` | `9,87:1` | Lulus AAA |

#### B. Lapis 2: 5 Permukaan Domain Pastel Setara Lightness & Semantik

| Domain | Surface Pastel (OKLCH) | Tinta Se-Hue / Hover | Rasio Normal / Hover | Solid (vs `#FFFFFF`) | Rasio Solid |
|---|---|---|---|---|---|
| **Sky** (Sadar Data) | `#E8F6FE` (`L 0.965 C 0.018 H 232.5`) | `#005485` / `#DBF0FC` | `7,31:1` AAA / `6,86:1` | `#0079BA` | `4,73:1` AA |
| **Meadow** (Metadata) | `#ECF9E5` (`L 0.967 C 0.030 H 134.4`) | `#235E15` / `#DFF3D4` | `7,17:1` AAA / `6,67:1` | `#2E7D20` | `5,16:1` AA |
| **Saffron** (Kualitas) | `#FFF4E5` (`L 0.972 C 0.023 H 75.9`) | `#853F02` / `#FDE9CE` | `7,13:1` AAA / `6,54:1` | `#B45800` | `4,84:1` AA |
| **Songket Gold** (OPD) | `#FEF8E2` (`L 0.978 C 0.029 H 94.3`) | `#704B00` / `#FCF0C8` | `7,32:1` AAA / `6,84:1` | `#8D6200` | `5,41:1` AA |
| **Mint Teal** (Utilitas) | `#E6F8F5` (`L 0.965 C 0.019 H 184.9`) | `#0A5C54` / `#D5F1EC` | `7,15:1` AAA / `6,60:1` | `#0B7E73` | `4,95:1` AA |
| **Caution** (Error/Coach) | `#FDECEC` (`L 0.957 C 0.018 H 17.5`) | `#981B26` | `7,30:1` AAA | `#C42332` | `5,78:1` AA |

*Catatan tambahan:* `--ink-primary` (`#0B2545`) untuk judul kartu di atas kelima pastel domain menghasilkan rasio `13,95:1` sampai `14,46:1` (AAA).

#### C. Lapis 3: Kalibrasi CTA & Audit Batas Pemakaian Hex Mentah BPS

| Warna | Hex | OKLCH | Kontras vs `#FFFFFF` | Kontras vs `#0B2545` | Aturan Pemakaian Wajib |
|---|---|---|---|---|---|
| **CTA Primary (Rest)** | `#0079BA` | `oklch(0.554 0.134 243.1)` | `4,73:1` (Lulus AA) | `3,25:1` | Tombol utama teks putih & squircle Sky. Bukan untuk teks paragraf di atas kanvas (`4,47:1`); pakai `--link-ink` `#005485` untuk tautan teks. |
| **CTA Primary (Hover)** | `#0067A0` | `oklch(0.494 0.120 243.4)` | `6,09:1` (Lulus AA+) | `2,53:1` | Status hover tombol primer. |
| **CTA Primary (Active)** | `#00578A` | `oklch(0.440 0.109 244.3)` | `7,69:1` (Lulus AAA) | `2,00:1` | Status tekan aktif tombol primer. |
| **BPS Blue Mentah** | `#0093DD` | `oklch(0.635 0.151 241.9)` | `3,38:1` (Gagal teks AA) | `4,56:1` (Lulus AA) | **Dilarang untuk tombol teks putih.** Khusus logo `V4-D`, bar progres, focus ring, dan grafik (`>= 3:1` non-text). |
| **BPS Green Mentah** | `#68B92E` | `oklch(0.707 0.187 135.3)` | `2,45:1` (Gagal teks AA) | `6,28:1` (Lulus AA+) | **Dilarang untuk tombol teks putih.** Khusus logo `V4-D`, ilustrasi, dan seri grafik; untuk teks/badge padat pakai `#2E7D20`. |
| **BPS Orange Mentah** | `#EB891B` | `oklch(0.720 0.160 60.9)` | `2,58:1` (Gagal teks AA) | `5,95:1` (Lulus AA+) | **Dilarang untuk tombol teks putih.** Khusus logo `V4-D`, ilustrasi, dan seri grafik; untuk teks/badge padat pakai `#B45800`. |

---

## 3. Aturan Pemakaian 5 Warna Domain EPSS & Unit

1. **Satu Warna = Satu Makna Konsisten:**
   - **Sky (`#E8F6FE` / `#005485`):** Unit 1 Sadar Data, Prinsip Satu Data Indonesia, navigasi aktif, dan aksi belajar utama.
   - **Meadow (`#ECF9E5` / `#235E15`):** Unit 2 Metadata & Dokumentasi (MS-Keg, MS-Var, GSBPM), status selesai, dan ritme hari aktif.
   - **Saffron (`#FFF4E5` / `#853F02`):** Unit 3 Kualitas Data, validasi anomali tabel, standar EPSS, dan petunjuk hangat.
   - **Songket Gold (`#FEF8E2` / `#704B00`):** Peringkat OPD (leaderboard), apresiasi OPD Teraktif, dan Dompet Kredensial / badge.
   - **Mint Teal (`#E6F8F5` / `#0A5C54`):** Utilitas kerja harian (ceklis Excel bersih, panduan ROMANTIK) dan jalur Onboarding Mutasi pegawai baru.
2. **Nol Teks Abu Netral di Atas Pastel:** Pada kartu berwarna pastel, gunakan `--ink-primary` (`#0B2545`) untuk judul dan `--domain-*-ink` se-hue untuk deskripsi atau metadata. Jangan menaruh abu slate di atas kartu pastel agar warna tidak tampak keruh.
3. **Maksimal 1 Sapuan Atmosferik per Viewport:** Hanya Hero atas (atau layar login Warkop) yang memakai `--hero-gradient`. Seluruh kartu di bawahnya memakai `--surface` putih solid atau pastel datar.
4. **Dilarang Hue Ungu/Magenta AI (`H = 270-330`):** Menjaga kohesi penuh dengan triad BPS dan alam dataran tinggi Solok Selatan.

---

## 4. Keputusan Final Pairing Tipografi

Keputusan final v2 menetapkan pairing **Expressive Warmth yang selaras penuh dengan Logo `V4-D`**:

- **Display (`--font-display`):** `Bricolage Grotesque` (hanya 2 bobot: `700` dan `800`, subset `latin`, `display: swap`), dipakai **khusus untuk judul besar `>= 22px`** (Hero Headline dan Section/Page Heading). Memberi karakter hangat, modern, dan dewasa tanpa ujung terlalu bulat ala aplikasi anak.
- **Body, UI & Angka (`--font-body`):** `Plus Jakarta Sans` (bobot `400`, `500`, `600`, `700`, subset `latin`, `display: swap`), dipakai untuk judul kartu (`17px`), bacaan utama (`16px`), kontrol navigasi/CTA (`15px`), caption (`13px`), dan seluruh angka statistik dengan `.tabular-nums`.
- **Pertimbangan Performa 4G Solok Selatan:** Hanya memuat 2 bobot ekstra untuk display (`700`, `800`) lewat `next/font/google` sehingga beban font tetap ramping dan target FCP `< 3 detik` aman terjaga.

### Skala Tipografi Modular

| Peran | Token CSS | Ukuran Desktop / Mobile | Weight | Line-Height | Tracking | Warna Default |
|---|---|---|---|---|---|---|
| Hero Headline | `--text-hero` | `30px` / `24px` (`clamp`) | `800` | `1.16` | `-0.03em` | `--ink-primary` `#0B2545` |
| Section / Page Title | `--text-h2` | `22px` / `20px` (`clamp`) | `700`-`800` | `1.24` | `-0.02em` | `--ink-primary` `#0B2545` |
| Card / Module Title | `--text-h3` | `17px` / `17px` | `700` | `1.32` | `-0.01em` | `--ink-primary` `#0B2545` |
| Body & Concept Lab | `--text-body` | `16px` / `16px` | `400`-`500` | `1.60` | `0em` | `--ink-body` `#2D435E` |
| UI Control / Nav / CTA | `--text-ui` | `15px` / `15px` | `600`-`700` | `1.25` | `0em` | `--ink-primary` / `#FFFFFF` |
| Metadata & Caption | `--text-caption` | `13px` / `13px` | `500`-`600` | `1.40` | `0.005em` | `--ink-muted` `#475D78` |

Aturan ergonomi wajib bagi ASN usia 28-55 tahun: panjang baris bacaan utama maksimal `60ch`, seluruh angka indeks IPS (`2,49 -> > 2,60`), durasi (`4 mnt`), persentase, dan tabel peringkat memakai `font-variant-numeric: tabular-nums`.

---

## 5. Ambient Elevation Tanpa Cardocalypse & Aturan Taktil

1. **Pemisahan Area Berbasis Tonal & Bayangan Ambien:**
   - Ganti dinding `border: 1px solid #E2E8F0` di setiap kartu dengan kombinasi kanvas `--canvas` (`#F5F9FD`) + kartu putih `--surface` (`#FFFFFF`) + bayangan navy halus `--shadow-card` (`0 4px 20px oklch(0.264 0.068 255.3 / 0.06)`).
   - Pada kartu domain pastel, jangan pasang border gelap maupun shadow berat; biarkan warna pastel menciptakan batas alami (*Law of Common Region*).
   - Dilarang keras membungkus kartu berborder di dalam kartu berborder (*Nested Box Syndrome*).
2. **Radius & Skala Spasi Ketat:**
   - Spacing kelipatan `4px`: `4, 8, 12, 16, 20, 24, 32, 48, 64px`.
   - Radius: tombol sekunder/input `12px`, CTA primer `9999px` (pill modern), kartu domain & panel `18px`, hero banner & kredensial `24px`.
3. **Micro-Delight & Tombol Taktil-Elevated Dewasa:**
   - Tombol primer memakai lip bawah halus `2px` (`--cta-primary-lip: #005A8D`) ditambah ambient shadow biru lembut, bukan tombol plastik 3D tebal `6px` ala game anak. Saat ditekan (`:active`), tombol turun lembut `translateY(2px)` (`140ms`).
   - Seluruh kontrol interaktif memiliki tinggi/target sentuh minimal `44px` (`--tap-target-min`) dan focus ring aksesibel `3px` (`--focus-ring`).
   - Ritme belajar mingguan bersifat *non-punitive*: hari aktif menyala dengan Meadow (`#ECF9E5` / `#235E15`), hari kosong tetap tenang dengan `--canvas-subtle` (`#EDF4FB`), tanpa warna merah hukuman atau penghapusan progres.
   - Seluruh transisi tunduk pada `@media (prefers-reduced-motion: reduce)`.

---

## 6. Bahasa Visual Budaya Solok Selatan & Replikasi Daerah

1. **Bisikan Siluet Gonjong (`6%-8%` Opasitas):**
   - Siluet tipis atap gonjong *Saribu Rumah Gadang* (`--motif-gonjong-color: #0079BA`, `--motif-gonjong-opacity: 0.07`, rentang ketat `0.06-0.08`) hanya dipasang di sudut kanan-bawah **Hero Beranda**, layar **Login Warkop**, atau layar **Perayaan Selesai Modul** dengan kontras rendah (`delta L <= 0.03`).
   - **Dilarang** memasang motif gonjong atau ukiran di belakang paragraf bacaan, panggung interaktif Concept Lab, tabel Peringkat OPD, atau Coach Dashboard.
2. **Garis Songket Geometris Tipis pada Kredensial:**
   - Pola geometris belah ketupat tenun songket emas (`#8D6200` / `#D99B00`, tinggi `10px`, opasitas `24%-34%`) dipakai eksklusif sebagai aksen tepi atas kartu **Dompet Kredensial** dan **Apresiasi OPD Teraktif** di atas permukaan Songket Gold (`#FEF8E2`).
3. **Kohesi Karakter dengan Warna Domain:**
   - **Pandu (Biru, deta marun-emas):** berakar di tepi bawah Hero Sky Wash dan domain Utilitas/Onboarding (`Mint Teal`), memanfaatkan kontras alami deta marun-emas terhadap langit biru.
   - **Jojo (Hijau, saluak, kacamata):** berpasangan dengan domain Metadata (`Meadow`) dan panduan analitis.
   - **Susi (Oranye, tikuluak tanduak, buku STATISTIK):** berpasangan dengan Apresiasi Peringkat OPD & Dompet Kredensial (`Songket Gold` / `Saffron`).
4. **Siap Replikasi Lintas BPS Kabupaten/Kota:**
   - Pisahkan identitas lokal ke dalam 3 slot konfigurasi bersih: slot SVG horizon daerah (`hero-horizon-motif.svg`), paket karakter lokal (`public/mascots/`), dan konfigurasi nama daerah/target IPS/daftar OPD. Seluruh token warna, tipografi, dan komponen inti tetap 100% portabel.

---

## 7. Guardrail Anti-Slop Wajib

Setiap layar v2 yang dibangun dari spesifikasi ini wajib bebas dari:
- Titik status dekoratif berwarna (`•` / `●`) di header atau kartu KPI.
- Banjir pill badge warna-warni pada setiap baris daftar.
- Garis tepi tebal kiri (`border-left: 4px solid ...`) pada callout atau kartu aktif.
- Deretan 3 kartu KPI seragam penuh kotak border.
- Eyebrow kapital berjarak lebar berpemanis titik (`CATEGORY • SUBTITLE`) atau kotak nomor dekoratif `01 / 02 / 03`.
- Jargon PRD/teknis pada copy pengguna (gunakan Bahasa Indonesia hangat dan ringkas, hero `<= 15-18 kata`).
