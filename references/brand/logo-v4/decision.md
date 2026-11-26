# Keputusan Desain Logo PINTAR-STAT v4 (R-01)

Tanggal: 2026-11-26  
Status: **Terpilih & Diekspor (`V4-D · Lapisan Jernih`)**  
Bukti render visual Microsoft Edge: `references/brand/logo-v4/logo-v4-comparison.png` & `references/brand/logo-v4/logo-v4-assets-verify.png`

## 1. Ringkasan Perombakan dari Nol
Logo lama `V3-4 Simpul Gelombang Data` diganti total karena gagal pada *5-Second Doodle Test* (terpilin seperti pita/angka 8 generik), kusut di `16px`, dan memakai pemisah wordmark `PINTAR / STAT` yang kaku. Pada iterasi `v4`, dirancang 4 konsep baru yang benar-benar berbeda siluetnya dengan disiplin tepat **3 primitif geometris datar** (`viewBox="0 0 64 64"`, ketebalan bidang `>= 15%`, kanal negatif `>= 7.5%`), nol klise bintang AI, nol potongan huruf P, dan nol wajah kartun.

## 2. Evaluasi Objektif 4 Uji Keras (Paul Rand & Sagi Haviv)

| Kandidat | 1. Monochrome-First (`#0B2545` / `#FFFFFF`) | 2. 5-Second Doodle Test | 3. 16px-512px Optical Scaling | 4. Slap-On Versatility & Brand Fit | Total |
|---|---|---|---|---|---|
| **V4-A · Pelita Data** (`v4-a-pelita-data.svg`) | **9.0/10** - Kanal cahaya `Y` terbaca tajam; sedikit mirip ikon kristal/bunga generik di 1 warna. | **8.5/10** - Belah ketupat + 2 sayap bawah; perlu akurasi simetri saat digambar. | **8.5/10** - Celah tetap terbuka di `16px`, namun siluet belah ketupat terasa lebih kecil di favicon. | **8.5/10** - Cerah dan berwibawa, tetapi tidak membawa arah gerak naik kiri-ke-kanan. | **34.5/40** |
| **V4-B · Puncak Cahaya** (`v4-b-puncak-cahaya.svg`) | **8.0/10** - Bersih, namun di 1 warna cenderung terbaca seperti kurva pariwisata/senyum dibanding statistik. | **9.5/10** - 2 lengkungan naik + 1 lingkaran, mudah digambar dalam ~2 detik. | **7.5/10** - Di `16px` dua sapuan kurva tampak lebih tipis dan jaraknya mulai rapat di tab browser. | **8.0/10** - Hangat dan menyiratkan gonjong halus, tetapi kurang kokoh untuk stempel PDF dan Coach Dashboard. | **33.0/40** |
| **V4-C · Tangga Sinar BPS** (`v4-c-tangga-sinar.svg`) | **9.0/10** - Kinetis dan tegas; di 1 warna berpotensi mirip sinyal/bar jika terlepas dari warna BPS. | **9.5/10** - 3 bilah miring naik, sangat cepat diingat dan digambar ulang. | **8.5/10** - Tetap terpisah jelas di `16px`, namun massa piksel tiga bilah sempit sedikit ringan. | **9.0/10** - Sangat dekat dengan DNA kemiringan Logo Resmi BPS; runner-up terkuat. | **36.0/40** |
| **V4-D · Lapisan Jernih** (`v4-d-lapisan-jernih.svg`) | **10/10** - Siluet squircle arsitektural dibelah sinar diagonal 45 derajat ke modul puncak tetap kuat dan tak tertukar tanpa warna. | **9.5/10** - Persegi membulat terbelah diagonal mengarah ke kotak puncak kanan-atas; mudah digambar dalam 3 detik. | **10/10** - Pemenang mutlak di `16px` sampai `512px`: seluruh bidang tebal (`>= 17px`), kanal negatif tepat `5.0px` (`7.8%`), paling mudah ditemukan di tab browser & layar HP. | **10/10** - Menyatukan kecerahan modern untuk P1 dan kewibawaan institusi statistik untuk P2; bekerja sempurna di latar putih, Sky Wash `banner.jpeg`, Navy `#0B2545`, dan stempel monokrom. | **39.5/40** |

## 3. Pemenang Terpilih: `V4-D · Lapisan Jernih`
### Makna & Konstruksi Geometri Presisi
- **Tiga modul resmi BPS (`#0093DD`, `#68B92E`, `#EB891B`):**
  1. **Sayap Kiri-Atas Biru (`#0093DD`)** sebagai struktur data & tata kelola yang jernih.
  2. **Teras Kanan-Bawah Hijau (`#68B92E`)** sebagai cermin matematis persis terhadap sumbu diagonal `x + y = 64` (fondasi pertumbuhan kompetensi & metadata).
  3. **Modul Puncak Oranye (`#EB891B`)** berukuran `17x17px` di kuadran kanan-atas (`39..56, 8..25`) sebagai titik pencerahan (*insight*) dan sasaran kenaikan Indeks Pembangunan Statistik (IPS).
- **Kanal Negatif Seragam `5.0px`:** Sumbu cahaya diagonal 45 derajat (`x + y = 60.5 .. 67.5`, lebar tegak lurus `4.95px`) berpadu dengan celah vertikal `5.0px` dan horizontal `5.0px` di sekitar modul Oranye, dengan seluruh sudut memakai busur lingkaran tangen sejati (`A r r 0 0 1`, outer `r = 10px`, inner `r = 3.5px`, ujung diagonal `r = 2.8px`).

### Aturan Lockup Wordmark & Clear Space
- **Wordmark resmi:** `PINTAR-STAT` (tanpa garis miring `/`), menggunakan `Bricolage Grotesque 800` / `Plus Jakarta Sans 800`, tracking `-0.025em`.
  - **Mode Terang:** `PINTAR` `#0B2545` + `-STAT` `#0079BA` (`4.73:1` WCAG AA) + subjudul `BPS Kabupaten Solok Selatan` `#475D78`.
  - **Mode Gelap (di atas `#0B2545`):** `PINTAR` `#FFFFFF` + `-STAT` `#67C9FF` + subjudul `#A6C6E4`.
- **Clear space minimum:** `0.5x` tinggi simbol di keempat sisi.
- **PWA Maskable Icon (`512x512`):** Latar penuh `#EEF8FF` (sky tint `banner.jpeg`) dengan simbol berada di diameter optik `66.8%` (aman di dalam lingkaran *safe zone* `80%`).

## 4. Paket Aset Final yang Diekspor
- `public/brand/logo-pintar-stat.svg` (mark utama warna BPS)
- `public/brand/logo-pintar-stat-mono.svg` (mark monokrom `currentColor`)
- `public/brand/logo-pintar-stat-wordmark.svg` (lockup terang)
- `public/brand/logo-pintar-stat-wordmark-dark.svg` (lockup gelap)
- `src/app/icon.svg` (ikon vektor Next.js App Router)
- `public/icons/favicon-32.png` (`32x32`)
- `public/icons/apple-touch-icon.png` (`180x180`, latar opaque `#F4FAFF`)
- `public/icons/icon-192.png` (`192x192`)
- `public/icons/icon-512.png` (`512x512`)
- `public/icons/icon-maskable-512.png` (`512x512`, *safe zone* `80%` di atas `#EEF8FF`)
