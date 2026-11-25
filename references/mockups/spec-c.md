# Spec Opsi C: Studio Belajar Modern

Arah visual modern, terang, dan visual-first yang terinspirasi dari Brilliant.org dan Apple Consumer Web. Fokus utama ada pada permukaan putih bersih tanpa dinding border `1px`, tipografi geometris yang tegas, dan integrasi organik maskot Susi di ruang terbuka.

## 1. Jiwa Visual dan Prinsip Anti-Slop

- **Permukaan melayang tanpa border keras:** kanvas netral terang `#F4F6FA` dipadukan dengan permukaan putih `#FFFFFF` dan bayangan ambient halus (`0 1px 2px rgba(15,23,42,0.04), 0 12px 32px -10px rgba(15,23,42,0.07)`).
- **Disiplin 1 aksen:** 90% lebih ruang menggunakan netral dan tinta gelap `#111827` / `#5A6577`, dengan satu aksen primer Biru BPS (`#0093DD`, hover `#0076B4`, tint lembut `#EAF6FD`). Warna oranye BPS dan merah-emas Minangkabau hidup alami di dalam ilustrasi Susi. Warna hijau semantik (`#0F7B4D` / `#ECFDF5`) hanya muncul pada momen umpan balik jawaban benar dan konfirmasi unduh template.
- **Kepatuhan Ban List:** nol titik status berwarna, nol banjir pill/badge, nol `border-left` side-stripe, nol nested bordered card, nol speech bubble di atas maskot, dan nol jargon teknis/PRD pada microcopy pengguna.

## 2. Token Desain (`:root`)

| Kelompok | Token | Nilai |
|---|---|---|
| Canvas & Surface | `--bg`, `--surface`, `--surface-subtle` | `#F4F6FA`, `#FFFFFF`, `#EEF2F7` |
| Ink | `--ink`, `--ink-body`, `--muted` | `#111827`, `#2D3748`, `#5A6577` |
| Primary Accent | `--accent`, `--accent-deep`, `--accent-tint` | `#0093DD`, `#0076B4`, `#EAF6FD` |
| Semantic Success | `--success-bg`, `--success-ink`, `--success-accent` | `#ECFDF5`, `#065F46`, `#0F7B4D` |
| Elevation | `--shadow-surface` | `0 1px 2px rgba(15,23,42,0.04), 0 12px 32px -10px rgba(15,23,42,0.07)` |
| Radius | `--radius-hero`, `--radius-card`, `--radius-control` | `24px`, `20px`, `14px` |
| Typography | `--font-display`, `--font-body` | `Bricolage Grotesque` (600, 700), `DM Sans` (400, 500, 600) |

Semua angka, persentase, durasi, peringkat, dan waktu video menggunakan `font-variant-numeric: tabular-nums`.

## 3. Arsitektur Layout dan Progressive Disclosure

- **Floating Top Bar (`max-width: 1120px`, tinggi `72px`):** tanpa sidebar berat. Kiri: logo `../brand/Logo BPS-no bg.png` (28px) dan wordmark `PINTAR-STAT`. Tengah: segmented navigation (`Beranda`, `Peringkat OPD`, `Pencapaian`) yang benar-benar mengganti view. Kanan: statistik tenang `4 hari aktif` dengan ikon garis halus dan avatar `RM`.
- **View `Beranda` (2 zona utama, gap `28px`):**
  1. **Top Hero Spotlight (`58% / 42%`, `border-radius: 24px`):** sisi kiri memuat label kontekstual kalimat normal (`Sedang dipelajari · 4 menit`), judul geometris `36px` (`Standar Metadata Variabel & Indikator`), 1 kalimat manfaat untuk Dinas Kesehatan, progress bar minimal `65% selesai`, dan 1 primary CTA `Lanjut Belajar`. Sisi kanan menempatkan `../brand/generated/susi-c-hero.png` secara organik di tepi kanan-bawah di atas gradien cahaya langit lembut tanpa bingkai.
  2. **Lower Rhythm (`62% / 38%`):** kiri menampilkan blok `Sesi Berikutnya` (3 baris tanpa border dengan ikon geometris SVG khusus, durasi, dan panah hover). Kanan menampilkan `Ritme Minggu Ini` (7 batang vertikal `Sen` sampai `Min`, `4 dari 5 hari aktif`) dengan divider halus ke ringkasan `Dinas Kesehatan · #1 di Solok Selatan` dan tombol `Lihat Peringkat` menuju view `Peringkat OPD`.
- **View `Peringkat OPD`:** kartu sasaran IPS Solok Selatan (`2,49` menuju `> 2,60`) dan daftar bar horizontal 6 OPD (`Dinas Kesehatan 88%` disorot `#0093DD`, 5 OPD lain netral `#CBD5E1`).
- **View `Pencapaian`:** grid terbuka 4 keahlian statistik (tercapai dan mendatang) serta 2 kartu perangkat (`Template Excel Validasi MS-Var` dengan umpan balik unduh inline, dan `Klinik Konsultasi BPS` dengan progres `3 / 4 modul`).

## 4. S2 Microlearning Player

- **Studio Sheet terpusat (`max-width: 720px`)** di atas kanvas `#F4F6FA` tanpa distraksi topbar utama.
- **Player Top Bar:** tombol `Beranda`, progress bar tipis yang bergerak mengikuti tab, dan durasi `4 menit`.
- **3 Tab Aktif:**
  - `Materi`: teks baca `16px` (`line-height: 1.65`, `max-width: 60ch`), 2 poin kunci di permukaan tonal `#F4F6FA`, dan tabel contoh metadata variabel tanpa border luar (otomatis menumpuk rapi pada mobile `390px`).
  - `Video 3 mnt`: pemutar interaktif (`01:12 / 03:15`) dengan play/pause berjalan, scrubber aktif, dan akordeon `Transkrip Teks`.
  - `Latihan`: 2 skenario nyata OPD dengan kartu pilihan elevated serta umpan balik kontekstual bersama `../brand/generated/susi-c-celebrate.png` (benar) atau `../brand/generated/susi-c-hint.png` (koreksi + tombol `Coba Lagi`). Menyelesaikan sesi memperbarui progres modul di `Beranda` menjadi `100% selesai`.

## 5. Responsivitas (`1440x900` dan `390x844`)

- Desktop `1440x900`: seluruh zona utama `Beranda` tampil lega dalam wadah `1120px` tanpa kepadatan berlebih.
- Mobile `390x844`: segmented nav merentang penuh dengan tinggi tap target `44px`, hero menumpuk bersih dengan Susi di bagian bawah, tabel metadata beralih ke tampilan vertikal, dan nol horizontal overflow.
