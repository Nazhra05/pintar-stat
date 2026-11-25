# Opsi B: Ruang Tenang Editorial

Spesifikasi desain untuk [option-2.html](file:///c:/Z_Hamdan/BPS/Pintar-Stat/references/mockups/option-2.html).

## 1. Arah Visual & Karakter
Pendekatan quiet luxury workspace bergaya Linear, Notion, dan Readwise: tenang, hangat seperti kertas editorial, fokus tinggi untuk membaca di desktop kantor maupun layar ponsel. Tanpa sidebar gelap yang berat, tanpa dinding card bertumpuk, dan tanpa kebisingan visual dashboard administratif.

## 2. Token Warna (Disiplin 1 Aksen)
90-95% permukaan memakai netral hangat berkalibrasi; satu warna aksen tunggal digunakan secara disiplin untuk aksi utama dan fokus aktif. Warna logo BPS hanya hidup di logo dan ilustrasi maskot, tidak disebar ke chrome statis.

| Token | Nilai | Fungsi |
|---|---|---|
| `--bg` | `#FAF9F6` | Ground utama paper-alabaster |
| `--surface` | `#FFFFFF` | Fokus aktif (baris modul aktif, pilihan kuis, kartu kompetensi tercapai) |
| `--surface-stone` | `#F2EFEA` | Tonal surface lembut (backdrop organik Tani, catatan bacaan, panel feedback netral) |
| `--surface-stone-deep` | `#EAE6DF` | Monogram identitas pengguna |
| `--ink` | `#14181F` | Teks utama (kontras > 16:1 pada `#FAF9F6`) |
| `--ink-secondary` | `#3C434F` | Teks pendukung dan daftar modul mendatang |
| `--muted` | `#5E6673` | Metadata durasi, status tenang, label sekunder |
| `--hairline` | `rgba(15, 23, 42, 0.08)` | Garis pemisah tipis antarseksi dan antarbaris |
| `--accent` | `#0B4F7A` | Aksen tunggal Deep BPS Navy-Blue (CTA utama, indikator tab aktif, progress fill) |
| `--accent-hover` | `#083C5E` | State hover CTA utama |
| `--accent-tint` | `#EDF5FA` | Latar lembut tombol sekunder, sorotan OPD pengguna, feedback positif |

## 3. Tipografi
- **Display & Heading:** `Newsreader` (optical size, weight `500`/`600`), hero `40px` desktop / `32px` mobile, tracking `-0.02em`, `line-height: 1.15`, maksimal 2 baris.
- **Body & UI:** `Plus Jakarta Sans` (`400`, `500`, `600`).
- **Reading Room (S2 Bacaan):** `17px`, `line-height: 1.72`, measure `<= 62ch`.
- **Angka & Durasi:** `font-variant-numeric: tabular-nums` di seluruh durasi, persentase, peringkat, dan timer video.

## 4. Arsitektur Layout & Progressive Disclosure
- **Top Navigation Bar minimal (`64px` desktop):** Menyatu ke `#FAF9F6` dengan bottom hairline tunggal. Kiri: logo BPS (`26px`) + wordmark `PINTAR-STAT`. Tengah: 3 view aktif (`Belajar`, `Peringkat OPD`, `Pencapaian`) dengan garis bawah aktif `2px`. Kanan: identitas tenang `Rina Marlina` + monogram `RM` tanpa status dot. Di mobile (`<= 768px`), navigasi turun rapi ke baris kedua dengan tap target minimal `44px` dan nol horizontal overflow.
- **Canvas Terpusat (`max-width: 960px`):** Padding horizontal `32px` desktop / `16px` mobile.
  - **S1 Hero Asimetris (`62% / 38%`, tanpa kotak luar):** Sapaan personal, 1 kalimat ajakan manusiawi, 1 primary CTA (`Lanjutkan: Metadata Variabel`, `46px`), dan 1 baris status tipografi tenang (`4 hari aktif minggu ini / 2 dari 5 modul selesai`). Di kanan, Tani (`tani-editorial-welcome.png`) tampil lega di atas bentuk organik warm-stone tanpa bingkai keras.
  - **Jalur Kompetensi tanpa dinding card:** 5 baris horizontal dipisah hairline `1px`. Hanya modul aktif (`Metadata Variabel & Indikator`) yang terangkat lembut di `#FFFFFF` (`box-shadow: 0 2px 14px rgba(15, 23, 42, 0.05)`) dengan inline progress bar `65%` dan tombol `Lanjutkan`.
  - **Footer Strip tenang:** 1 baris `Onboarding Mutasi: Serah Terima Aset Data OPD · 3 sesi ringkas` yang membuka sub-view khusus tanpa memenuhi layar utama.
- **View Sekunder Aktif:**
  - `Peringkat OPD`: Tabel editorial 6 OPD Solok Selatan (`88%` sampai `58%`) dengan progress bar satu nada, sorotan tonal lembut pada `Dinas Kesehatan`, serta catatan konteks IPS `2,49` menuju `> 2,60`.
  - `Pencapaian`: Grid kompetensi tercapai dan daftar perangkat bantu (`Template Excel Validasi MS-Var` dengan aksi unduh interaktif + `Klinik Konsultasi BPS` dengan progres `3/4 modul`).
- **S2 Microlearning Player (`max-width: 680px`):** Ruang baca bebas distraksi dengan top bar lengket, progress bar `3px` di tepi atas, dan 3 underline tab (`Bacaan`, `Video 3 mnt` dengan play/pause & transkrip expandable, serta `Kuis Singkat` berisi 2 skenario OPD dengan panel feedback tonal lembut bersama `tani-calm-guidance.png`).

## 5. Kepatuhan Anti-Slop
- Nol status dot berwarna, nol banjir pill/badge, nol box nomor `01/02`, nol uppercase dotted eyebrow.
- Nol kartu `border-left: 4px` (panel catatan bacaan dan feedback kuis memakai tonal fill lembut).
- Nol 3-KPI-donut card dan nol kotak bersarang.
- Nol jargon teknis/PRD pada microcopy; seluruh teks memakai Bahasa Indonesia yang tenang, dewasa, dan jelas.
