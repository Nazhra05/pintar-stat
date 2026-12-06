# Bank Studi Kasus OPD: *Kompromin*, *Survei*, Big Data, & Audit `EPSS` (`MOD-00` sampai `MOD-06`)

Kode Berkas: `CASE-BANK-08` (`PHASES/PHASE_08_STANDALONE_MATERIALS/`)  
Pendekatan Pedagogis: Perancah Bertahap `4C/ID` (*Worked Example* -> *Completion Problem* -> *Independent Audit Case*)  
Sumber Fakta & Regulasi: `KNOWLEDGE_BASE/` (`SRC-EPSS-01`..`05`), `Perpres 39/2019`, `PerBPS 3/2022`, `PerBPS 4/2020`, `PerBPS 5/2020`, `PerBPS 10/2023`, `PP 51/1999`, `PP 18/2016`, `Permenkominfo 1/2023`, `Permendagri 5/2024`, `UU 16/1997`, `UU 27/2022`, `GSBPM v5.1/v5.2`.

---

## Panduan Penggunaan Bank Kasus (Luring / Lokakarya / Belajar Mandiri)

Bank kasus ini menyajikan **6 kasus nyata lintas Organisasi Perangkat Daerah (OPD)** dengan tingkat dukungan (*scaffolding*) yang diturunkan secara bertahap agar pengelola data tidak sekadar menghafal istilah:
1. **Kasus 1 (`Dukungan Penuh / Contoh Kerja Lengkap`):** Memperlihatkan seluruh keputusan bersih dari Tahap 1 hingga Tahap 4 SDI plus Siklus Reviu Tahunan (*Worked Example*).
2. **Kasus 2 & Kasus 3 (`Dukungan Menengah / Masalah Pelengkapan`):** Menyediakan dokumen OPD yang baru terisi `30%` dengan `5` cacat tersembunyi untuk Anda lengkapi bersama Alat Bantu Kerja (`JA-01`..`JA-07`), lalu cocokkan dengan kunci `FT/FP/FR` (*Completion Problem*).
3. **Kasus 4, Kasus 5, & Kasus 6 (`Dukungan Rendah / Audit Mandiri Penuh`):** Menyajikan berkas mentah bermasalah untuk diaudit secara utuh dalam peran sebagai **Walidata Pendukung**, **Walidata Diskominfo**, atau **Tim Penilai Internal (`TPI`)** tanpa petunjuk awal (*Independent Audit Case*).

---

## KASUS 1 (Contoh Kerja Lengkap): Dinas Pendidikan & Kebudayaan (*Kompromin* Data Putus Sekolah & Kondisi Ruang Kelas SD/SMP)

**Tingkat Perancah:** Contoh Kerja Lengkap (*Full Worked Example*, `4C/ID` Kelas Tugas 1)  
**Cakupan Indikator:** `1.1.1`, `1.2.1`, `1.3.1`, `1.4.1`, `2.1.1`, `2.2.1`, `2.3.1`, `2.3.2`, `2.4.1`, `2.4.3`, `2.5.1`, `3.1.1`..`3.4.1`, `4.1.4`, `5.2.1`, `5.3.2`  
**Miskonsepsi yang Ditangkal:** `M-01`, `M-02`, `M-03`, `M-04`, `M-06`, `M-07`, `M-08`, `M-09`, `M-10`, `M-11`, `M-13`, `M-14`

### 1.1 Profil Situasi Awal di Lapangan
*Bidang Pembinaan Pendidikan Dasar Dinas Pendidikan Kabupaten X* setiap semester menerima rekap laporan dari `12` koordinator wilayah (*Korwil*) kecamatan dan operator sekolah (*Dapodik* lokal). Selama ini, rekap dikirim lewat grup *WhatsApp* berupa berkas `Excel` warna-warni dengan sel digabung (*merged cells*), tanpa definisi tertulis apakah "Putus Sekolah" mencakup siswa pindah ke madrasah (*Kemenag*) atau tidak, dan data `2` kecamatan terpencil yang terlambat dikirim selalu dibiarkan `0` pada rekap akhir tahun untuk `LPPD` dan `RKPD`.

### 1.2 Langkah Penyelesaian Terpandu (`SDI Tahap 1` sampai `Tahap 4` + Siklus Tahunan)

1. **Tahap 1: Perencanaan & Desain (`MOD-01`, `JA-01`..`JA-03`)**
   - **Cek `Daftar Data` & `INDAH` (`3.1.1`, `3.1.5`):** Staf Bidang Dikdas mengajukan usulan dalam rapat *Forum SDI* (`Bappeda + Diskominfo`, Oktober `T-1`) dan mengecek `indah.bps.go.id` serta `SIPD-RI e-Walidata` (`Permendagri 5/2024`) untuk memastikan tidak terjadi duplikasi dengan publikasi BPS (*Statistik Pendidikan Dasar*).
   - **Klasifikasi Cara Pengumpulan & Keputusan `ROMANTIK` (`5.2.1`, `M-03`, `M-04`):** Kegiatan ditetapkan sebagai **Kompilasi Produk Administrasi (*Kompromin*)** dari registrasi sekolah (`Dapodik` + berita acara kecamatan), bukan survei sampel. Secara hukum `PP 51/1999 Ps. 26(2)`, rekomendasi tidak wajib seperti survei (`SRC-EPSS-03 L586`), **namun** karena ini indikator kinerja strategis daerah (`PP 18/2016`), Dinas tetap mengajukan rekomendasi **`ROMANTIK`** lebih awal agar meraih manfaat pembinaan metode dan poin **EPSS `5.2.1` (`3.96%` IPS)**.
   - **Standar Data Statistik `5` Komponen (`1.1.1`, `PerBPS 4/2020`, merujuk `SDSN PerBPS 10/2023`):**
     - *Konsep:* Anak Putus Sekolah Jenjang SD.
     - *Definisi:* Peserta didik yang sebelumnya terdaftar aktif pada satuan pendidikan jenjang SD/sederajat di wilayah Kabupaten X pada awal tahun ajaran `t-1/t`, kemudian berhenti mengikuti pembelajaran tanpa surat pindah resmi ke satuan pendidikan lain (termasuk madrasah `MI` di bawah Kemenag) dan belum menamatkan kelas `VI` pada akhir tahun ajaran `t`.
     - *Klasifikasi:* Jenis Kelamin (`Laki-laki / Perempuan`), Status Satuan Pendidikan (`Negeri / Swasta`), Wilayah Administrasi (`Kode Kemendagri Kecamatan`).
     - *Ukuran:* Persentase (`Angka Putus Sekolah`) dan Jumlah (`Anak`).
     - *Satuan:* Persen (`%`) dan Orang.
   - **Draf `MS-Keg / MS-Var / MS-Ind` di Awal Desain (`1.2.1`, `GSBPM 3.2.3`, `M-09`):** Mengisi draf `9` atribut `MS-Keg`, `12` atribut `MS-Var` (rumus eksplisit: `(Jumlah Siswa SD Putus Sekolah pada Tahun Ajaran t / Jumlah Siswa Terdaftar Awal Tahun Ajaran t) x 100%`), dan `14` atribut `MS-Ind` sebelum pengumpulan dimulai.
   - **Konfigurasi `Quality Gate 1` (*Pra-Pengumpulan*, versi bersih bebas salah cetak `Modul 2 L507`, `M-14`):**
     - *Lampu Hijau:* `100%` Korwil mengonfirmasi kalender setor & menerima templat tabel rapi `XLSX`; surat rekomendasi `ROMANTIK` terbit.
     - *Lampu Kuning:* `1` atau `2` Korwil meminta perpanjangan paling lambat `3` hari kerja; dicatat di log risiko dan dipantau *Walidata Pendukung*.
     - *Lampu Merah (Diperbaiki dari Modul 2):* Format templat belum disepakati dengan `2+` Korwil atau kode kecamatan tidak seragam sehingga berisiko gagal gabung. **Tindakan wajib:** tunda penerimaan berkas dan eskalasi ke Kepala Bidang (`Sign-off Person`) untuk penyelarasan dalam `2` hari kerja.

2. **Tahap 2: Akuisisi & Audit Kelengkapan Unit (`MOD-02`, `JA-04`, `JA-05`)**
   - **Hukum Tabel Rapi (`1.3.1`, `Permenkominfo 1/2023`, `M-07`):** Mengganti berkas *merged cells* dengan satu baris header tunggal tanpa kolom kosong, tanpa baris subtotal di tengah data, dan tanggal baku `YYYY-MM-DD`.
   - **Kode Referensi Seragam (`1.4.1`, `M-08`):** Menggunakan **NPSN** (*Nomor Pokok Sekolah Nasional*) sebagai kunci unik sekolah serta **Kode Wilayah Kemendagri** (disandingkan jembatan *Wilkerstat* di `sig.bps.go.id`) untuk kecamatan dan desa. Seluruh Bidang di Dinas Pendidikan wajib memakai kode yang sama (`Level 3` `1.4.1`).
   - **Audit Kelengkapan Unit `4.4` / `Quality Gate 2` (`2.3.1`, `3.2.1`, `M-06`):** Daftar unit target = `12` Kecamatan (`214` SD). Pada batas waktu, `10` Kecamatan lengkap (`198` SD), sedangkan `Kecamatan Rantau Jaya` (`9` SD) dan `Kecamatan Lembah Selatan` (`7` SD) terlambat akibat gangguan jaringan.
     - *Keputusan Tepat:* Nilai agregat Kabupaten **TIDAK BOLEH** dihitung dengan menganggap `16` SD tersebut bernilai `0` putus sekolah. Kolom `status_kelengkapan_unit` diisi `"SUSULAN_TERTUNDA"`, pengumpulan diperpanjang `5` hari kerja sesuai *SLA* `2.3.1`, dan seluruh `214` unit baru ditutup setelah `100%` sekolah mengunggah statusnya (termasuk bukti nihil `0` yang benar-benar diverifikasi).

3. **Tahap 3: Pengolahan, Pemeriksaan Kewajaran, Konsistensi, & Privasi (`MOD-03`, `JA-05`, `JA-06`)**
   - **Deduplikasi & Konsistensi (`5.1`, `2.2.1`, `2.5.2`):** Pemeriksaan lintas sumber menemukan `14` anak di Kecamatan Hulu tercatat "Putus Sekolah" di SD karena orang tua lupa meminta surat mutasi, padahal anak tersebut tercatat aktif di *Madrasah Ibtidaiyah (MI)* saat dilakukan rekonsiliasi dengan Kantor Kemenag Kabupaten (`2.5.2` konsistensi eksternal!). Setelah diverifikasi memakai `NIK` secara internal (*hanya di ruang kerja terbatas*), `14` anak dikeluarkan dari kategori putus sekolah sehingga angka benar-benar mencerminkan anak tidak bersekolah.
   - **Catatan Perubahan Seri Waktu (`2.5.1`, `M-11`):** Untuk indikator `Persentase Ruang Kelas SD Kondisi Rusak Berat`, terdapat perubahan kriteria teknis dari `Permendikbud` tahun berjalan (ambang kerusakan struktur dari `>50%` menjadi `>45%`). Dinas menulis catatan kaki metodologis resmi `3` baris pada tabel rilis agar lonjakan `2,4%` tidak disalahtafsirkan Bupati/DPRD sebagai kelalaian pemeliharaan fisik murni.
   - **Kontrol Kerahasiaan `6.4 Disclosure Control` (`3.3.2`, `4.1.4`, `M-10`, `UU 16/1997 Ps. 21`, `UU 27/2022`):** Berkas kerja internal memuat `NIK`, nama siswa putus sekolah, dan alasan ekonomi/kesehatan keluarga. Sebelum dikirim ke `Portal SDI`:
     - Kolom `NIK` dan nama siswa dihapus total dari file rilis.
     - Tabel putus sekolah per desa memiliki `4` desa dengan hanya `n = 1` kasus putus sekolah akibat kondisi kesehatan/disabilitas spesifik, yang sangat mudah ditebak warga desa (*identifikasi tidak langsung*). Sel-sel `n = 1` dan `n = 2` bersama sel komplementernya ditekan (*secondary suppression*) menjadi agregat **tingkat Kecamatan** pada berkas publik (`Open`), sementara rincian mikro ber-`NIK` disimpan di brankas terenkripsi (`Closed`) khusus tim pendampingan anak kembali bersekolah sesuai *SOP Penjaminan Konfidensialitas* (`4.1.4`).

4. **Tahap 4: Rilis Multi-Format, Sinkronisasi Metadata, `ARC`, & Reviu Tahunan (`MOD-04`, `JA-03`, `JA-06`, `JA-07`)**
   - **Verifikasi Walidata (`Modul 1 Gambar 5`):** *Walidata Pendukung* di Sekretariat Dinas Pendidikan menguji `4` prinsip SDI + kualitas `Gate 3`, lalu mengirim ke *Walidata Diskominfo* bersama `MS-Keg/Var/Ind` final yang sudah disinkronkan (`6.1.1`) serta tautan rekomendasi `ROMANTIK`.
   - **Rilis Portal Tunggal (`5.3.2`, `2.4.1`..`2.4.3`):** Dipublikasikan pada tanggal tepat sesuai **Advanced Release Calendar (`ARC`)** di `Portal SDI` daerah dalam format terbuka `CSV`, `XLSX`, `API/JSON` terhubung `INDAH`, serta infografis ringkas `PDF`, dilengkapi deskripsi unit layanan pengguna (`Helpdesk Data Pendidikan`) dan daftar arsip resmi (`2.4.1`).
   - **Siklus `Reviu, Evaluasi, & Pemutakhiran` Tahunan (`Level 4 & Level 5`, `M-13`):** Pada bulan Desember, Dinas Pendidikan bersama *Walidata Diskominfo* dan *BPS Pembina Data* menggelar rapat evaluasi tahunan (`Berita Acara + Notulen + Daftar Hadir + Matriks Evaluasi`) memenuhi syarat wajib Domain 2 **`minimal 1 (satu) kali dalam setahun`** (`Level 4`), lalu menerbitkan `SK Revisi SOP & Pemutakhiran Kode` bulan Januari tahun berikutnya sebagai tindak lanjut kendala keterlambatan Korwil (`Level 5`).

---

## KASUS 2 (Masalah Pelengkapan / *Completion Problem*): Dinas Kesehatan (*Kompromin* Register Kunjungan Hipertensi & Stunting per Puskesmas)

**Tingkat Perancah:** Dukungan Menengah (*Completion Problem*, `4C/ID` Kelas Tugas 2)  
**Target Peserta:** `Tier 1` (*Pelaksana/Pengelola Data*), `Tier 2` (*Walidata Pendukung Dinkes*)  
**Petunjuk:** Baca berkas draf `30%` milik Dinas Kesehatan di bawah ini, **temukan `5` cacat tersembunyi**, lalu lengkapi **Lembar Kerja Peserta** sebelum membuka **Kunci Penyelesaian Lengkap**.

### 2.1 Skenario & Kutipan Berkas Draf Dinas Kesehatan

Dinas Kesehatan Kabupaten Y menerbitkan rekap semester I dari `15` Puskesmas dengan judul berkas **`Data_Hipertensi_dan_Stunting_KabY_Sem1.xlsx`** yang diunggah langsung di situs pribadi Dinas Kesehatan (`tanpa lewat Portal SDI`) dengan deskripsi berikut:
1. **Judul Indikator di Laporan:** *"Persentase Masyarakat Penderita Hipertensi dan Daftar Nama Balita Stunting Berat Kabupaten Y"*. Pada pengantar laporan tertulis: *"Berdasarkan rekap kunjungan pasien ke Puskesmas selama 6 bulan, jumlah kasus hipertensi di Kabupaten Y tercatat `4.210` orang dari total penduduk dewasa `210.000` jiwa (`2,0%`), menunjukkan prevalensi hipertensi masyarakat sangat rendah."*
2. **Cuplikan Tabel Mentah (Sheet `"Publik_Siap_Unduh"`):**

| No | Nama Wilayah Puskesmas | Kode Unit (Internal Dinkes) | Jumlah Kunjungan Hipertensi | Balita Stunting Berat (`n`) | Daftar `NIK` & Alamat Balita Rujukan |
|---|---|---|---|---|---|
| 1 | Puskesmas Melati | `PKM-01` | `640` | `8` | `320104xxxxxxxx01 (Budi, RT 02 Desa A)...` |
| 2 | Puskesmas Anggrek | `PKM-02` | `0` | `0` | *Puskesmas Anggrek belum kirim laporan sampai tutup buku* |
| 3 | Puskesmas Kenanga | `PKM-03` | `312` | `1` *(Kelainan Jantung Bawaan)* | `320107xxxxxxxx09 (Sari, Dusun Barat Desa C)` |

3. **Riwayat Koreksi:** Bulan lalu, tim Dinkes menemukan kesalahan rumus penjumlahan di *Sheet* `PKM-01` sehingga angka sebelumnya terlalu besar `120` kunjungan. File di situs web langsung ditimpa diam-diam tanpa pengumuman apa pun agar tidak memalukan pimpinan.

### 2.2 Lembar Kerja Peserta (Lengkapi Sebelum Melihat Kunci)

| Aspek Audit | Cacat yang Ditemukan (Tulis Kode EPSS & Miskonsepsi) | Perbaikan Teknis yang Harus Dilakukan (`JA-02`..`JA-06`) |
|---|---|---|
| 1. Definisi & Interpretasi Cakupan (`6.3`) | ... | ... |
| 2. Kelengkapan Unit `4.4` (`Gate 2`) | ... | ... |
| 3. Kode Referensi `1.4.1` & Kanal Rilis (`5.3.2`) | ... | ... |
| 4. Kontrol Kerahasiaan `6.4` & `4.1.4` | ... | ... |
| 5. Perbaikan Data Terbit (`SOP Revisi`) | ... | ... |

### 2.3 Kunci Penyelesaian & Ulasan `FT / FP / FR`

1. **Cacat 1 (`M-05`, EPSS `1.1.1`, `2.5.2`, `3.3.2` / GSBPM `6.3`):**
   - **Temuan:** Laporan menyamakan **jumlah kunjungan berobat pasien hipertensi di Puskesmas** dengan **prevalensi hipertensi seluruh populasi masyarakat (`2,0%`)**. Data administrasi kesehatan hanya merekam warga yang datang dan terdiagnosis di fasilitas pemerintah, tidak menangkap penderita yang berobat ke klinik swasta/RS atau yang belum pernah memeriksakan tekanan darah (*undercoverage* struktural).
   - **Perbaikan:** Ubah konsep di `SDS` & `MS-Var` (`JA-02`, `JA-03`) menjadi *"Jumlah Kunjungan Pasien Terdiagnosis Hipertensi di Puskesmas"* (bukan prevalensi masyarakat), dan cantumkan keterbatasan cakupan fasilitas publik pada kolom interpretasi catatan teknis (`6.3`), serta bandingkan silang dengan survei dasar seperti `SKB/Riskesdas/BPS` (`2.5.2`).
2. **Cacat 2 (`M-06`, EPSS `2.2.1`, `2.3.1`, `3.2.1` / GSBPM `4.4`):**
   - **Temuan:** *Puskesmas Anggrek (`PKM-02`)* belum mengirim laporan, namun sel diisi angka **`0`**. Ini mencampuradukkan *laporan nihil resmi* dengan *unit belum melapor*.
   - **Perbaikan (`JA-05 Gate 2`):** Pisahkan kolom status unit. Tandai `PKM-02` sebagai `NA / BELUM_LAPOR` di berkas kerja, kejar penyerahan berdasarkan *SLA* internal (`2.3.1`), atau cantumkan catatan kaki cakupan sementara (`"Data sementara dari 14 dari 15 Puskesmas"`) jika belum lengkap `100%`.
3. **Cacat 3 (`M-08`, `M-02`, EPSS `1.4.1`, `5.3.2`):**
   - **Temuan:** Menggunakan kode internal buatan sendiri (`PKM-01`..`03`) alih-alih kode **Registrasi Fasyankes Kemenkes** dan **Kode Wilayah Kemendagri**, serta merilis langsung di web dinas tanpa melalui gerbang tunggal **Portal SDI (*Diskominfo Walidata*)**.
   - **Perbaikan (`JA-04`, `JA-06`):** Ganti kode unit dengan kode resmi `Fasyankes` + kode kecamatan Kemendagri (`sig.bps.go.id`), dan salurkan lewat verifikasi *Walidata* ke `Portal SDI`.
4. **Cacat 4 (`M-10`, EPSS `3.3.2` / `6.4`, `4.1.4`, `UU 16/1997 Ps. 21`, `UU 27/2022`):**
   - **Temuan:** Pelanggaran privasi berat ganda! Mengunggah kolom `NIK`, nama lengkap, dan alamat di lembar publik **DAN** menampilkan kasus langka `n = 1` (*kelainan jantung bawaan*) per dusun/desa yang membuat anak dapat langsung dikenali warga sekitar (*identifikasi tidak langsung*).
   - **Perbaikan (`JA-06`):** Hapus kolom `NIK`, nama, dan alamat; tetapkan berkas individu tersebut pada kategori **Tertutup (`Closed`)** hanya untuk penanganan medis internal. Pada berkas **Terbuka (`Open`)**, agregasikan data ke tingkat **Kecamatan** atau tutup sel `n = 1`..`2` (termasuk sel pasangannya) agar identitas balita tidak terbongkar.
5. **Cacat 5 (`M-15`, EPSS `2.2.1`, `2.3.2`):**
   - **Temuan:** Mengubah angka terbit secara diam-diam tanpa catatan ralat.
   - **Perbaikan (`JA-05` Templat `SOP Revisi Data`):** Terapkan `SOP Revisi Data` resmi yang mengumumkan tanggal revisi, versi tabel, baris yang berubah, dan alasan teknis perbaikan koreksi rumus kepada *Walidata* dan publik.

- **Umpan Balik `FT + FP + FR` untuk Peserta:**
  - **`FT` (Koreksi Tugas):** Pemasukan angka `0` untuk *PKM-02* serta pencantuman `NIK` dan baris `n = 1` pada *Sheet* publik melanggar aturan keutuhan cakupan unit (`2.2.1`, `GSBPM 4.4`) sekaligus larangan identifikasi langsung/tidak langsung (`UU 16/1997 Ps. 21`, `4.1.4`).
  - **`FP` (Panduan Proses):** Biasakan menjalankan urutan `JA-04 -> JA-05 (Gate 2) -> JA-06 (Uji Kerahasiaan)` sebelum memindahkan angka apa pun dari lembar kerja internal ke folder siap rilis *Walidata*.
  - **`FR` (Refleksi Diri):** Buka satu berkas *Excel* rekap dinas Anda minggu ini: adakah sel `0` yang sebenarnya berasal dari UPTD/bidang yang belum melapor, dan adakah kolom identitas individu yang belum terpisah dari sheet publik?

---

## KASUS 3 (Masalah Pelengkapan Jalur Hibrida): Dinas Pertanian & Ketahanan Pangan (*Kompromin Kios Pupuk vs Survei Sampel Produktivitas Padi*)

**Tingkat Perancah:** Dukungan Menengah-Mandiri (*Completion Problem*, `4C/ID` Kelas Tugas 2)  
**Target Peserta:** `Tier 1`, `Tier 2` (khusus OPD yang sesekali menjalankan survei lapangan)  
**Cakupan Indikator:** `1.3.1`, `2.2.1`, `3.1.2`, `3.1.3`, `3.2.1`, `3.3.1`, `5.2.1` (`MOD-02` + `MOD-05`)  
**Miskonsepsi yang Ditangkal:** `M-03`, `M-04`, `M-07`, `M-12`

### 3.1 Skenario Kasus Ganda
Dinas Pertanian menjalankan dua kegiatan statistik sekaligus pada triwulan III:
- **Kegiatan A (*Kompromin*):** Kompilasi realisasi penyaluran pupuk bersubsidi per bulan dari `42` kios resmi. Berkas *Excel* dari kios dikumpulkan ke *Bidang Sarana* dengan judul `Penyaluran Pupuk` yang memakai **2 baris header digabung (`merge cells`)** (*Header Baris 1: Jenis Pupuk -> Baris 2: Urea | NPK*) dan menyelipkan baris *"Subtotal Kecamatan"* berwarna kuning setiap `5` kios.
- **Kegiatan B (*Survei*):** Karena ingin tahu produktivitas gabah kering panen (GKP) di tingkat petani sawah tadah hujan (`populasi N = 3.800 rumah tangga tani`), Bidang Tanaman Pangan menurunkan penyuluh ke `160` petani yang lokasinya paling dekat dengan jalan raya utama (*convenience sampling*). Penyuluh tidak mendaftarkan kegiatan ke **`ROMANTIK`** karena menganggap *"ini cuma survei kecil internal dinas pakai APBD daerah, bukan proyek BPS"*. Saat mengolah di *Excel*, staf langsung merata-ratakan `160` angka panen tanpa **penimbang (`weights`)**, tanpa membandingkan dengan **Kerangka Sampel Area / KSA BPS**, dan tanpa menghitung **Standard Error (`SE`)** atau **Relative Standard Error (`RSE`)**.

### 3.2 Tugas Pelengkapan Peserta
1. **Pisahkan kewajiban hukum `ROMANTIK` (`5.2.1`)** antara Kegiatan A (*Kompromin*) dan Kegiatan B (*Survei*) merujuk `PP 51/1999 Ps. 26(2)` vs `PP 18/2016` (`DEC-012`).
2. **Bersihkan struktur Kegiatan A** menjadi format tabel rapi (`JA-04`) agar dapat dibaca mesin `Portal SDI`.
3. **Diagnosis `4` kecacatan metodologi pada Kegiatan B** dan susun rencana perbaikan menggunakan kaidah `MOD-05`.

### 3.3 Kunci Penyelesaian & Ulasan `FT / FP / FR`

1. **Pemilahan `ROMANTIK` (`M-04`, `5.2.1`):**
   - **Kegiatan B (*Survei* `160` petani) WAJIB mutlak** didaftarkan ke **`ROMANTIK`** sebelum pengumpulan data dimulai berdasarkan **`PP 51/1999 Ps. 26(2)`** dan `UU 16/1997 Ps. 17` (`SRC-EPSS-05 Hal. 21-25`). Survei internal APBD tetap masuk kategori *Statistik Sektoral* yang wajib mendapat rekomendasi BPS agar tidak duplikat dengan KSA/Survei Ubinan BPS dan sah secara metodologis.
   - **Kegiatan A (*Kompromin* `42` kios):** Secara hukum `PP 51/1999` bukan objek wajib rekomendasi survei (`Modul 3 L586`), **tetapi** tetap sangat dianjurkan didaftarkan ke `ROMANTIK` untuk pembinaan metode sekaligus memperoleh nilai penuh **`5.2.1` (`3.96%` IPS)** dan validitas kinerja dinas (`PP 18/2016`, `Modul 5 L341`).
2. **Perbaikan Struktur Tabel Kegiatan A (`1.3.1`, `M-07`, `JA-04`):**
   - Hilangkan seluruh **sel yang digabung (`merge cells`)**, pisahkan kolom *Kecamatan* tersendiri, ubah 2-baris header menjadi format rapi (*long/tidy format*: `bulan | kode_kecamatan_kemendagri | id_kios | jenis_pupuk | realisasi_ton | status_laporan_kios`), dan hapus seluruh baris *subtotal* berwarna dari tabel data mentah.
3. **Perbaikan Desain Survei Kegiatan B (`MOD-05`, `3.1.2`, `3.2.1`, `3.3.1`, `2.2.1`):**
   - **Kerangka & Teknik Penarikan Sampel (`3.1.2`):** Hentikan *convenience sampling* di pinggir jalan raya karena menimbulkan **bias seleksi** (petani dekat jalan memiliki akses irigasi dan pupuk lebih baik daripada sawah terpencil). Bangun **Kerangka Sampel Daftar (`List Frame`)** dari daftar kelompok tani (`RDKK/Simluhtan`) atau lakukan koordinasi dengan BPS terkait hasil Ubinan KSA (`3.1.1`), lalu gunakan sampel probabilistik (misalnya **Stratified Systematic Sampling** berdasarkan irigasi teknis vs tadah hujan).
   - **Uji Instrumen & Pelatihan Petugas (`3.1.3`, `4.2`):** Pastikan seluruh penyuluh menyamakan ukuran konversi *gabah kering panen (GKP)* vs *gabah kering giling (GKG)* melalui buku pedoman dan pelatihan terstandar (`daftar hadir + catatan role-play`).
   - **Penimbang & Presisi (`5.6`, `2.2.1`):** Hitung bobot sampel ($w_i = 1 / \pi_i$ sesuai peluang pemilihan di tiap strata), hitung rata-rata tertimbang, serta laporkan **Standard Error (`SE`)**, **Margin of Error (`MoE`)**, **Confidence Interval (`CI`)**, dan **Relative Standard Error (`RSE`)** di dalam metadata `MS-Keg` sebagai keterbukaan akurasi `sampling error` (`2.2.1`).

- **Umpan Balik `FT + FP + FR` untuk Peserta:**
  - **`FT` (Koreksi Tugas):** Survei `160` petani dengan APBD daerah tetap wajib mendapat Surat Rekomendasi Statistik (`ROMANTIK`) sesuai `PP 51/1999 Ps. 26(2)`, sedangkan penarikan sampel di pinggir jalan membatalkan kemampuan estimasi rata-rata kabupaten yang sah (`bias seleksi`).
  - **`FP` (Panduan Proses):** Sebelum survei lapangan berjalan, periksa terlebih dahulu apakah datanya sebenarnya sudah dikumpulkan BPS (`Ubinan/KSA`) lewat portal **`INDAH`** (`3.1.1`) menggunakan `JA-01`; jika tetap perlu survei mandiri, lengkapi seluruh kotak rancangan sampel di `MOD-05` dan ajukan `ROMANTIK` minimal `30` hari sebelum turun lapangan.
  - **`FR` (Refleksi Diri):** Apakah dinas Anda merencanakan survei kepuasan layanan atau survei sektoral tahun ini? Sudahkah staf memeriksa ketercukupan kerangka sampel dan mengajukan `ROMANTIK` sebelum kuesioner dibagikan?

---

## KASUS 4 (Audit Mandiri Penuh): Dinas PUPR & Perkim (*Surat Pengembalian Verifikasi Walidata untuk Data `RTLH` & Akses Air Minum Layak*)

**Tingkat Perancah:** Dukungan Rendah (*Independent Audit Case*, `4C/ID` Kelas Tugas 3)  
**Peran Pembelajar:** *Walidata Pendukung PUPR* & *Walidata Diskominfo* (`Tier 2` dan `Tier 3`)  
**Cakupan Indikator:** `1.1.1`, `1.2.1`, `1.3.1`, `1.4.1`, `2.2.1`, `2.3.2`, `2.4.1`, `2.5.1`, `3.4.1`, `4.3.4`  
**Miskonsepsi yang Ditangkal:** `M-01`, `M-02`, `M-07`, `M-08`, `M-09`, `M-11`

### 4.1 Berkas Ajuan Dinas PUPR ke *Walidata Diskominfo* (Simulasi Audit)
Tanggal `15 Maret`, Bidang Perumahan Dinas PUPR mengunggah satu berkas ke folder bersama Diskominfo untuk dipublikasikan di `Portal SDI`:
- **Lampiran 1:** Berkas **`Rekap_RTLH_AirMinum_2025.pdf`** (`hanya format PDF hasil scan tanda tangan Kepala Dinas`, tanpa file `CSV/XLSX`, tanpa `MS-Keg/Var/Ind`).
- **Lampiran 2 (Tabel PDF yang disalin ke sistem lokal):**
  - Kolom 1: `Wilayah`: tertulis `"Kecamatan Baru Pemekaran"` (dimekarkan 2 tahun lalu dari Kecamatan Induk Lama), memakai kode buatan lokal `"KEC-PEM-09"` tanpa menyesuaikan kode Kemendagri terbaru.
  - Kolom 2: `Persentase Rumah Tidak Layak Huni (RTLH)`: angka melompat drastis dari `8,1%` (tahun lalu) menjadi `14,6%` (tahun ini). Saat ditanya lewat telepon, staf PUPR berkata: *"Oh iya, tahun lalu kami hitung hanya komponen atap-lantai-dinding sesuai aturan lama; tahun ini ditambah indikator akses sanitasi aman sesuai surat edaran baru pusat. Tapi tidak usah dicatat di tabel, nanti bikin bingung pembaca. Pembilang dan penyebutnya juga baru mau saya susun di `MS-Var` bulan November nanti sekalian buat laporan akhir tahun."*
  - Tidak ada **Advanced Release Calendar (`ARC`)**; data dikirim mendadak setelah diminta Sekda.

### 4.2 Penugasan Audit Mandiri
Dalam peran sebagai **Tim Verifikasi *Walidata Diskominfo*** (`4.3.4`, `Modul 1 Gambar 5`), susun **Nota Pengembalian Verifikasi Resmi** (*Verification Return Note*) yang merinci: (a) minimal `6` alasan penolakan teknis dengan kode EPSS, dan (b) langkah wajib perbaikan oleh *Produsen Data PUPR* sebelum rilis ulang.

### 4.3 Kunci Audit Mandiri (`FT / FP / FR`)

1. **Penolakan Format & Interoperabilitas (`1.3.1`, `2.4.3`, `M-01`, `M-07`):** Berkas `PDF` hasil *scan* bersifat tidak terbaca mesin (*non-machine-readable*) dan melanggar `Permenkominfo 1/2023`. Wajib melampirkan file `CSV`/`XLSX` tabel rapi (*tidy table*) yang siap ditarik ke `Portal SDI` dan `API` tanpa sel digabung.
2. **Penolakan Ketiadaan Metadata & Sinkronisasi Rilis (`1.2.1`, `3.4.1` / `6.1.1`, `M-09`):** Menunda pengisian `MS-Keg/Var/Ind` hingga bulan November melanggar prinsip *GSBPM Overarching Metadata* (`3.2.3`) dan kewajiban sinkronisasi data-metadata sebelum diseminasi (`6.1.1`, `2.4.1`). Penyebut indikator (`jumlah seluruh rumah tangga` vs `jumlah bangunan rumah`) wajib jelas di `MS-Var` **sebelum** angka disebarluaskan.
3. **Penolakan Kode Referensi Tidak Baku (`1.4.1`, `M-08`):** Kode buatan `"KEC-PEM-09"` wajib diganti dengan **Kode Wilayah Kemendagri** resmi kecamatan pemekaran (dan dipetakan kesepadanan historisnya terhadap Kecamatan Induk Lama merujuk jembatan *Wilkerstat* di `sig.bps.go.id`).
4. **Penolakan Ketiadaan Catatan Perubahan Seri (`2.5.1`, `4.1.1`, `M-11`):** Kenaikan `8,1% -> 14,6%` akibat perubahan definisi (penambahan syarat sanitasi aman) bukan semata-mata kemiskinan fisik, melainkan **break in series**. Menyembunyikannya justru merusak netralitas dan keterbandingan informasi (`4.1.2`, `2.5.1`). Wajib melampirkan catatan metodologis `3` baris dan menyandingkan definisi lama vs baru bila memungkinkan.
5. **Penolakan Ketidakpatuhan Perencanaan `ARC` & Pembakuan Standar Data (`1.1.1`, `2.3.2`):** Dinas PUPR wajib menetapkan jadwal publikasi pada **ARC tahunan** dan merujuk definisi baku `RTLH` dan `Air Minum Layak` dari `SDSN` (`PerBPS 10/2023`) di `INDAH`.
6. **Penetapan Peran (`4.3.4`, `M-02`):** *Diskominfo Walidata* **tidak memperbaiki angka PUPR sendiri**. *Walidata* mengembalikan berkas beserta daftar periksa perbaikan kepada *Walidata Pendukung PUPR* dan *Bidang Perumahan* (*Produsen Data*), serta menawarkan sesi `Coaching Clinic 30 menit` (`4.3.4` tugas membina Produsen Data).

- **Umpan Balik `FT + FP + FR`:**
  - **`FT`:** Mengirim data `PDF scan` tanpa `MS-Var` dan menyembunyikan perubahan definisi menyebabkan pelanggaran serentak pada `1.2.1` (`7%`), `1.3.1` (`7%`), `1.4.1` (`7%`), `2.5.1`, dan `3.4.1`.
  - **`FP`:** Gunakan `Modul 1 Gambar 5` + `JA-03`, `JA-04`, dan `JA-06` sebagai gerbang masuk *Walidata*: tolak rilis seketika bila `3` syarat inti (`CSV Rapi + Metadata Lengkap + Kode Wilayah Sah`) belum lengkap.
  - **`FR`:** Apakah *Portal SDI* atau arsip dinas Anda saat ini masih memiliki data tahunan yang dirilis hanya sebagai `PDF scan` atau mengalami lonjakan angka akibat perubahan aturan tanpa catatan kaki?

---

## KASUS 5 (Audit Mandiri Lintas OPD): Dinas Sosial & Dukcapil (*Integrasi Data Kemiskinan Ekstrem, Ego Sektoral, & Pelanggaran Privasi*)

**Tingkat Perancah:** Dukungan Rendah (*Independent Audit Case*, `4C/ID` Kelas Tugas 3)  
**Peran Pembelajar:** *Produsen Data Dinsos/Dukcapil*, *Walidata*, & *Forum SDI / Bappeda* (`Tier 1`, `Tier 3`, `Tier 4`)  
**Cakupan Indikator:** `1.4.1`, `2.4.2`, `3.3.1`, `3.3.2`, `4.1.4`, `4.3.2`, `5.1.2`, `5.3.2`  
**Miskonsepsi yang Ditangkal:** `M-02`, `M-08`, `M-10`, `M-12`

### 5.1 Skenario Konflik Lintas OPD
Dalam rapat penyusunan program pengentasan kemiskinan ekstrem (`5.1.2`), Kepala Daerah meminta gabungan data keluarga penerima bantuan sosial (*Dinas Sosial*), kepemilikan akta/KTP (*Dukcapil*), dan kepemilikan BPJS PBI (*Dinkes*). Masalah yang meledak di lapangan:
1. **Kegagalan Integrasi (`GSBPM 5.1`, `1.4.1`, `M-08`):** Dinsos memakai nomor ID lokal penerima `"KSM-2025-001"`, Dinkes memakai nomor kartu JKN, dan hanya Dukcapil yang memakai `NIK 16 digit`. Akibatnya, `38%` nama warga gagal dipadankan (*record linkage* macet) karena ejaan nama berbeda (*"Muhamad" vs "Muhammad"*).
2. **Kebuntuan *Ego Sektoral* (`M-02`, `4.3.2`):** Dinsos menuduh Dukcapil "pelit data", sedangkan Dukcapil menolak menyerahkan salinan mentah SIAK secara terbuka karena melanggar kerahasiaan kependudukan (`UU Adminduk` & `UU 27/2022 PDP`). Bappeda dan Diskominfo diam karena belum pernah menggunakan mekanisme **Forum SDI**.
3. **Salah Kaprah "Transparansi Dana Desa/Bansos" (`M-10`, `4.1.4`, `5.3.2`):** Untuk membuktikan tidak ada penerima fiktif, salah satu staf mengunggah tabel Excel penerima bantuan beserta **`NIK lengkap`**, **nama ibu kandung**, dan **titik alamat rumah** ke situs web dinas berlabel `"Data Terbuka Kemiskinan Kabupaten Z"`.

### 5.2 Kunci Audit & Rancangan Penyelesaian Lintas OPD (`FT / FP / FR`)

1. **Penertiban Pelanggaran Privasi Darurat (`M-10`, `4.1.4`, `3.3.2`, `5.3.2`):**
   - **Tindakan Segera:** Turunkan (*take down*) tabel Excel berisi `NIK` dan nama lengkap dari situs publik seketika! Keterbukaan informasi publik bukan berarti mempublikasikan data pribadi sensitif secara terbuka. Data mikro ber-`NIK` masuk kategori akses **Tertutup (`Closed`)** atau **Terbatas (`Restricted`)** sesuai `5.3.2` dan dilindungi oleh `UU 16/1997 Ps. 21` serta `UU 27/2022 PDP`.
   - **Solusi Teknis Statistik (`6.4 Disclosure Control`):** Yang dirilis untuk **Terbuka (`Open`)** di `Portal SDI` adalah tabel agregasi jumlah penerima berdasarkan desil/kriteria dan kecamatan/desa (dengan penekanan sel `n = 1`..`2` bila menyingkap kondisi rentan spesifik seperti ODGJ/penyakit menular). Untuk verifikasi lapangan *by name by address*, akses diberikan secara **Terbatas (`Restricted`)** lewat *Musyawarah Desa / Portal Terautentikasi* dengan `SK/NDA` petugas verifikasi dan pelengkapan catatan log audit akses (`4.1.4`).
2. **Penyelesaian Integrasi & Standar Kunci Gabung (`1.4.1`, `5.1`, `M-08`):**
   - Sesuai **`1.4.1`**, seluruh OPD wajib memakai satu **Kode Referensi / Data Induk** seragam yakni **`NIK`** sebagai kunci internal pertukaran antar-sistem dan **Kode Wilayah Kemendagri** sebagai kunci wilayah. Dinsos dan Dinkes harus menambahkan kolom `NIK` yang sudah dipadankan secara aman (*matching*) sebelum dikirim ke ruang integrasi terbatas, alih-alih mencocokkan nama secara manual.
3. **Mekanisme Penyelesaian *Ego Sektoral* Lewat *Forum SDI* (`4.3.2`, `5.1.2`):**
   - Bappeda (Koordinator Forum SDI) + Diskominfo (*Walidata*) mengundang Dinsos, Dukcapil, dan Dinkes ke rapat resmi **Forum SDI** untuk menerbitkan **Berita Acara Kesepakatan Berbagi Pakai Data Terbatas (`PKS/Berita Acara Forum SDI`)** yang mengatur tujuan penggunaan, kolom variabel minimum yang dipertukarkan (*data minimization*), masa simpan, dan penanggung jawab keamanan (`4.1.4`, `4.3.2`).

- **Umpan Balik `FT + FP + FR`:**
  - **`FT`:** Mempublikasikan `NIK` warga miskin ke web publik bukan transparansi SDI melainkan pelanggaran hukum perlindungan data dan kaidah `4.1.4` + `6.4`; sementara kegagalan penggabungan `38%` terjadi karena melanggar kesepakatan kode induk `1.4.1`.
  - **`FP`:** Pisahkan **data operasional verifikasi terbatas (`Restricted/Closed` ber-PKS)** dari **data statistik agregat terbuka (`Open` lolos `JA-06`)**, dan bawa perselisihan akses antar-OPD ke meja **Forum SDI** dengan bukti teknis `4.3.2`.
  - **`FR`:** Periksa dokumen atau portal pembagian bantuan/kependudukan di lingkungan Pemda Anda saat ini: adakah daftar penerima ber-`NIK` penuh yang masih bisa diunduh sembarang orang dari internet?

---

## KASUS 6 (Audit Mandiri `TPI` & *Walidata*): Simulasi Penilaian `SIMBATIK`, Kurasi Kegiatan `N-2`, & Proposal Big Data (`Domain 4 & 5`)

**Tingkat Perancah:** Dukungan Rendah (*Independent Audit Case*, `4C/ID` Kelas Tugas 3)  
**Peran Pembelajar:** *Tim Penilai Internal (`TPI`)*, *Walidata Diskominfo (`Tier 3`)*, & *Forum SDI (`Tier 4`)*  
**Cakupan Indikator:** `2.2.1`, `3.1.2`, `4.2.1`, `4.3.1`..`4.3.4`, `5.2.1`, `5.3.1`, `5.3.3` + Aturan Kegiatan `N-2` (`PerBPS 3/2022`)  
**Miskonsepsi yang Ditangkal:** `M-03`, `M-12`, `M-13`

### 6.1 Skenario Pra-Penilaian `TPB` BPS (`SIMBATIK`)
Pemerintah Kabupaten Q tahun lalu meraih **IPS `2,18` (`Cukup`)**. Tahun ini, *Tim Penilai Internal (`TPI`)* ingin mendorong nilai menjadi `Baik (>= 2,60)` dalam pengisian mandiri `SIMBATIK`. Saat Anda melakukan audit internal sebelum wawancara **Tim Penilai Badan (`TPB`) BPS**, Anda menemukan **5 klaim bermasalah** berikut:

1. **Klaim Pemilihan 2 Kegiatan Statistik (`N-2`, `PerBPS 3/2022`):** Untuk penilaian tahun `t`, *TPI* ingin mendaftarkan:
   - *Kegiatan 1:* Survei Kepuasan Masyarakat yang masih berlangsung bulan ini (`tahun t`, belum selesai diseminasi).
   - *Kegiatan 2:* Kompilasi Data Stunting Dinas Kesehatan (`tahun t-2` yang sudah lengkap rilisnya).
2. **Klaim Indikator `2.2.1` (*Akurasi*) = `Level 4`:** *TPI* melampirkan *SOP Validasi Data* tingkat kabupaten serta laporan hasil pengecekan error dari `1` kegiatan tahun `t-2`. Ketika Anda tanya apakah ada rapat evaluasi tahunan akurasi data, *TPI* menjawab: *"Di modul kan tidak wajib tiap tahun, yang penting tahun lalu pernah dibahas sambil lalu di rapat koordinasi umum."*
3. **Klaim Indikator `4.2.1` (*SDM Statistik*) = `Level 4`:** Pemda melampirkan sertifikat *Bimtek SDI* untuk `12` pegawai OPD dari tahun `t-3`. Namun, hasil cek kepegawaian menunjukkan **`8` dari `12` pegawai tersebut sudah mutasi** ke kecamatan dan kelurahan, formasi `JF Statistisi` kosong (`0` orang), dan belum pernah ada pemetaan kebutuhan pelatihan atau pelacakan dampak mutasi pegawai.
4. **Klaim Indikator `5.2.1` (*Rekomendasi Kegiatan*) = `Level 3`:** Dinas Koperasi pernah mengisi formulir awal di aplikasi `ROMANTIK` `2` tahun lalu, tetapi belum pernah mengunduh *Surat Rekomendasi Statistik* resmi dan tidak menyantumkan kode rekomendasi maupun menyerahkan hasil publikasinya kembali ke BPS.
5. **Klaim Indikator `5.3.3` (*Big Data*) = `Level 3`:** Diskominfo membuat *dashboard web scraping* harga cabai dan beras dari satu situs pasar daring selama `3` bulan terakhir oleh `1` tenaga kontrak IT. Belum ada SK kebijakan Big Data Pemda, belum ada SOP metodologi/kalibrasi bias platform, belum ada laporan evaluasi kualitas, dan *dashboard* masih hanya dipakai internal Kepala Diskominfo (*belum didiseminasikan ke publik*).

### 6.2 Kunci Audit Mandiri (`Adjudikasi Level 1-5 & Strategi Perbaikan`)

| Item Audit | Nilai Klaim `TPI` | Penilaian Realistis ala `TPB` (`Level 1-5`) | Alasan Hukum & Metodologis (`KNOWLEDGE_BASE/`) | Aksi Perbaikan Cepat Sebelum Penilaian |
|---|---|---|---|---|
| **1. Pilihan `2` Kegiatan `N-2`** | Memilih `t` (berjalan) + `t-2` | **Kegiatan `t` DITOLAK (`Tidak Eligible`)** | Merujuk **`PerBPS 3/2022`**, kegiatan statistik yang dinilai adalah kegiatan yang telah selesai dilaksanakan maksimal `2` tahun sebelumnya (`N-2` = tahun `t-2` atau `t-1` yang sudah tuntas sampai diseminasi). Kegiatan berjalan (`tahun t`) tidak punya *eviden* Tahap 3-4/Diseminasi yang lengkap. Karena IPS tahun lalu `< 2,60`, kegiatan yang dipilih pun **boleh berasal dari Domain/OPD yang berbeda atau harus merujuk aturan pemilahan `<2,6` vs `>=2,6` (`MOD-06`)**. | Segera ganti Kegiatan 1 dengan kegiatan `tahun t-2` atau `t-1` yang **sudah tuntas 100%** dan memiliki berkas lengkap dari perencanaan hingga diseminasi. |
| **2. Indikator `2.2.1` (*Akurasi*)** | Klaim **Level 4** | **Turun ke Level 2 / Maks. Level 3** *(jika SOP berlaku di semua kegiatan)* | Salah besar mengira reviu tidak wajib setiap tahun! Seluruh `10` indikator Domain 2 mewajibkan **`reviu dan evaluasi minimal 1 (satu) kali dalam setahun`** (`SRC-EPSS-02 Bab 4`). Rapat umum sambil lalu tanpa *Berita Acara, Notulen, Daftar Hadir,* dan matriks evaluasi akurasi khusus tidak diakui sebagai `Level 4`. | Jika waktu masih cukup sebelum batas pengumpulan `SIMBATIK`, laksanakan rapat evaluasi tahunan akurasi data formal (`JA-07`) dan hasilkan *Berita Acara*; jika belum ada, turunkan klaim jujur ke **Level 3** agar kredibilitas `TPI` terjaga saat wawancara `TPB`. |
| **3. Indikator `4.2.1` (*SDM Statistik*)** | Klaim **Level 4** | **Turun ke Level 1 atau Level 2** | `Modul 4 5.2.1` (`L635`) secara eksplisit memeriksa apakah pemenuhan kompetensi SDM statistik **dipantau dan dimitigasi terhadap perputaran pegawai (*promosi, rotasi, mutasi*)** serta tersedianya `JF Statistisi` / pelatihan terstruktur. Sertifikat lama dari pegawai yang sudah pindah bukan *eviden* kapasitas aktif. | Terapkan **`JA-01` Serah Terima *Mutasi*** untuk mendata staf aktif saat ini, ajukan surat permohonan *ABK JF Statistisi* ke BKPSDM (`JA-08`), dan selenggarakan *Coaching Clinic* bagi pengelola data aktif (`sertifikat + daftar hasil karya nyata`). |
| **4. Indikator `5.2.1` (*ROMANTIK*)** | Klaim **Level 3** | **Turun ke Level 1 / Level 2** | Mengisi draf awal di `ROMANTIK` belum memenuhi `5.2.1`. `Level 3` menuntut tiga bukti berantai: (1) Pengajuan resmi hingga terbit **Surat Rekomendasi Statistik**, (2) **Penerapan/pencantuman kode rekomendasi** pada kuesioner/lembar kerja, dan (3) **Penyerahan hasil kegiatan** ke BPS (`SRC-EPSS-05 L443-457`). | Lengkapkan alur `ROMANTIK` sampai terbit surat rekomendasi resmi untuk kegiatan berikutnya, arsipkan kode pada berkas `MS-Keg` & instrumen, dan unggah bukti penyampaian laporan hasil ke BPS. |
| **5. Indikator `5.3.3` (*Big Data*)** | Klaim **Level 3** | **Maksimal Level 1 / Level 2** | `Modul 5 4.3.3` (`L473-490`) menetapkan **`5` syarat kumulatif** untuk kematangan Big Data: (1) kebijakan formal instansi, (2) SOP/pedoman baku, (3) tim/unit pengelola khusus, (4) laporan evaluasi & jaminan kualitas (`QA`), dan (5) diseminasi terbuka ke publik. Keempat syarat lainnya belum terpenuhi! | Fokuskan energi dan anggaran Pemda pada **prioritas `71%` (`D1-D3` *Kompromin*)** terlebih dahulu daripada mengejar skor Big Data prematur; atau sahkan kebijakan + SOP + tim + laporan `QA` + publikasi Portal SDI sebelum mengklaim `Level 3` pada `5.3.3`. |

- **Umpan Balik `FT + FP + FR` untuk Peserta (`TPI` & `Walidata`):**
  - **`FT`:** Mengklaim `Level 3-5` hanya bermodal sertifikat lama pegawai yang sudah pindah, draf `ROMANTIK` tanpa surat terbit, atau *dashboard* internal tanpa kebijakan/QA memicu penurunan skor sistematis oleh `TPB` (`SRC-EMP-10`, `M-13`).
  - **`FP`:** Lakukan pra-audit ketat memakai `JA-07` **4 minggu sebelum penutupan `SIMBATIK`**: verifikasi setiap klaim memakai uji 3-lapis (*Aturan Berlaku Luas -> Bukti Diterapkan pada 2 Kegiatan `N-2` -> Berita Acara Reviu Tahunan & Tindak Lanjut*).
  - **`FR`:** Dari `5` klaim bermasalah di atas, mana yang paling sering ditemukan di catatan penilaian mandiri `SIMBATIK` instansi Anda tahun lalu? Sudahkah jadwal rapat reviu tahunan Domain 2 tercatat di kalender tahun ini?
