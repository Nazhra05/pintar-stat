# MODUL 01: Tahap 1 SDI (Perencanaan Data & Desain Kepatuhan: *Daftar Data, Standar Data, Metadata Awal, `ROMANTIK`, & `Quality Gate 1`*)

Estimasi Beban Belajar: **`1.0 JP`** (`~45-50 menit`)  
Sasaran Peran: **`Tier 1` (Agen Statistik/Pengelola Data OPD), `Tier 2` (Walidata Pendukung), `Tier 3` (Diskominfo, jika belum lulus diagnostik), `Tier 4` (ringkas)**  
Tujuan Pembelajaran: **`LO-03`, `LO-04`, `LO-05`** (`PHASE_07`) | Miskonsepsi yang Diluruskan: **`M-01`, `M-02`, `M-04`, `M-09`, `M-14`**  
Indikator EPSS Terkait: **`1.1.1` (`7.00%` IPS)**, **`1.2.1` (`7.00%` IPS)**, **`3.1.1`**, **`3.1.2`**, **`3.1.3`**, **`4.3.2`**, **`5.2.1` (`3.96%` IPS)**  
Alat Bantu Kerja: **`JA-01`**, **`JA-02`**, **`JA-03`**, **`JA-05`**  
Rujukan `KNOWLEDGE_BASE/`: `domain_01_satu_data_indonesia.md`, `domain_02_kualitas_data_and_quality_gates.md`, `domain_03_proses_bisnis_statistik.md`, `domain_05_sistem_statistik_nasional.md`.

---

## Bagian A: Masalah Nyata di Meja Kerja OPD (*Activate*)

> **Vignette Lapangan: Kekacauan Mendadak Pak Dani di Dinas Sosial**  
> Setiap Desember, Pak Dani (*Subbag Perencanaan Dinas Sosial*) menerima surat mendadak untuk menyerahkan indikator *"Persentase Penyandang Disabilitas Terlantar yang Menerima Bantuan Sosial"*. Karena tidak direncanakan sejak awal tahun:
> 1. **Dua bidang membuat angka berbeda:** Bidang Rehabilitasi Sosial hanya menghitung penyandang disabilitas berat di panti, sementara Bidang Perlindungan Sosial memasukkan seluruh penerima bantuan keluarga di desa.
> 2. **Tidak mengecek data eksisting:** Ternyata data dasar disabilitas sudah dikumpulkan BPS dan Dinas Kesehatan di `INDAH`.
> 3. **Bingung soal `ROMANTIK` & `Metadata`:** Pak Dani mengira karena datanya berupa rekap administrasi (*kompromin*), ia tidak perlu mengisi metadata maupun memikirkan rekomendasi BPS sampai akhir tahun. Akibatnya, saat EPSS dinilai, dinasnya gagal membuktikan proses perencanaan `3.1.1-3.1.3`, tidak punya bukti `1.1.1` (`7%` IPS) dan `1.2.1` (`7%` IPS), dan nilainya tertahan di Level 1-2.

---

## Bagian B: Peta Konsep & Aturan Wajib (*Supportive Information*)

### 1. Perencanaan Data Daerah: *Daftar Data* & *Data Prioritas* (`3.1.1`, `4.3.2`)
Berdasarkan `Perpres 39/2019`, `Juklak Bappenas 7/2022` (*Daftar Data*), dan `Juklak Bappenas 8/2022` (*Data Prioritas*) (`SRC-EPSS-01 Bab 5`, `Hal. 39-51`):
- **Mengapa Dimulai Tahun Sebelumnya (`T-1`)?** Penyusunan *Daftar Data* oleh OPD dimulai **Oktober `T-1` hingga minggu pertama Januari `T`**, dibahas dalam **Forum SDI Daerah** (dipimpin Bappeda bersama Walidata & Pembina Data), dan ditetapkan lewat **Keputusan Kepala Daerah** (di tingkat pusat oleh SK Menteri/Kepala Lembaga paling lambat minggu ke-2 Januari; *Data Prioritas* ditetapkan oleh Menteri PPN/Bappenas paling lambat akhir Januari).
- **`5` Atribut Wajib *Daftar Data* (`Modul 1 Tabel 4`, `Hal. 43`):** (1) *Nama Data*, (2) *Produsen Data* (unit OPD penghasil), (3) *Jadwal Pemutakhiran* (bulanan/triwulanan/tahunan), (4) *Jadwal Rilis*, dan (5) *Tagging Referensi Arsitektur Data dan Informasi SPBE*. *(Untuk *Data Prioritas*, ditambahkan `3` atribut tagging: `RPJMN/RKP`, `TPB/SDGs`, dan `Kebutuhan Mendesak`; catatan audit `Modul 1 Hal. 44`: teks modul keliru menunjuk `Tabel 6` sebagai contoh Daftar Data daerah, padahal `Tabel 6` adalah Format Data Prioritas).*
- **Langkah Anti-Duplikasi Pertama (`GSBPM 3.1.5` di `Modul 3 L542-548`):** Sebelum merancang pengumpulan baru, cek ketersediaan data di **Indonesia Data Hub (`https://indah.bps.go.id`)** serta katalog *Portal SDI Daerah*. Jika data sudah tersedia dan memenuhi syarat kebutuhan pengguna, lakukan **kompilasi/pemanfaatan data eksisting** alih-alih menggelar pengumpulan berulang!

### 2. `5` Komponen Standar Data Statistik (`1.1.1` = `7.00%` IPS)
Setiap indikator atau variabel sektoral wajib merujuk pada satu standar bahasa bersama (`PerBPS 4/2020`, `SRC-EPSS-01 L337-366`, `L787-812`) yang terdiri atas **5 komponen wajib**:
1. **Konsep:** Ide dasar dan tujuan data diproduksi (misal: *Penyandang Disabilitas*).
2. **Definisi:** Batasan makna yang membedakan secara tegas objek data ini dari objek lain agar petugas lapangan dan sistem punya tafsir tunggal (misal: mengacu kriteria keterbatasan fungsi fisik/intelektual/mental/sensorik jangka panjang sesuai peraturan yang berlaku).
3. **Klasifikasi:** Pengelompokan sistematis ke dalam kategori baku (misal: *Disabilitas Fisik, Intelektual, Mental, Sensorik*; atau kode `KBLI/KBJI`).
4. **Ukuran:** Unit pengukuran jumlah, kadar, atau cakupan (misal: *Jumlah, Persentase, Rasio*).
5. **Satuan:** Besaran standar pengukuran (misal: *Orang, Persen (%), Unit*).

**Aturan Hirarki Standar (`PerBPS 10/2023` yang mencabut `PerBPS 4/2021`):**
- Selalu periksa dulu katalog **Standar Data Statistik Nasional (SDSN)** di `https://indah.bps.go.id/standar-data-statistik-nasional` (`Modul 1 L809`; catat pembaruan regulasi pasca-2023 melalui `PerBPS 10/2023` & `Kepka BPS 846/2024` / `996/2025`, `SRC-REG-06`).
- Jika standar lintas instansi belum ada, OPD mengusulkan standar baru lewat **Formulir `KUC-USDS`** secara berjenjang (`Produsen Kab/Kota -> Walidata Kab/Kota -> Walidata Prov -> Walidata Pusat -> Pembina Data Pusat/BPS`) (`Modul 3 L672`, `L684`). Jika hanya bersifat khusus internal sektor tertentu (*tidak lintas instansi*), OPD berkonsultasi dengan Pembina Data daerah dan mengusulkannya melalui **Kementerian/Lembaga Pusat terkait** (`Modul 3 L678`, catatan koreksi: teks modul keliru mengetik "lintas instansi" saat merujuk `Gambar 5 Tidak Lintas Instansi`).

### 3. Mengisi `3` Jenis Metadata Sejak Tahap Desain (`1.2.1` = `7.00%` IPS, `M-09`)
Kesalahan paling umum di OPD ialah menunda pengisian metadata hingga akhir tahun sebelum rilis (`M-09`). Padahal menurut `PerBPS 5/2020` (`SRC-EPSS-01 L387-406`, `Modul 3 L730-840`), draf metadata dibangun bersama desain instrumen agar: (i) definisi tidak bergeser saat data dikumpulkan, dan (ii) **jika staf penanggung jawab terkena *mutasi/rotasi*, penggantinya dapat langsung memahami asal-usul angka secara cepat (`Modul 1 Hal. 57 L825`)**:
1. **Metadata Kegiatan Statistik (`9` Atribut Baku, `Tabel 1 Modul 1`):** Nama kegiatan, Identifikasi penyelenggara, Tujuan pelaksanaan, Periode pelaksanaan, Cakupan wilayah, Rancangan pengumpulan data/metodologi, Rancangan pengolahan data, Level estimasi, Analisis.
2. **Metadata Variabel Statistik (`12` Atribut Baku, `Tabel 2 Modul 1` & `Form MS-Var Tabel 4 Modul 3`):** Kode kegiatan, Nama variabel, Alias, Konsep, Definisi, Referensi pemilihan, Referensi waktu, Tipe data, *Domain value*/Klasifikasi isian, Aturan validasi, Kalimat pertanyaan (atau sumber isian administrasi untuk *kompromin*), Apakah variabel dapat diakses umum.
3. **Metadata Indikator Statistik (`14` Atribut Baku `PerBPS 5/2020`, `Tabel 3 Modul 1`):** Nama indikator, Konsep, Definisi, Interpretasi, Metode/Rumus penghitungan, Ukuran, Satuan, Klasifikasi, Publikasi ketersediaan indikator pembangun, Nama indikator pembangun, Kode kegiatan penghasil variabel pembangun, Nama variabel pembangun, Level estimasi, Apakah indikator dapat diakses umum. *(Catatan Audit `PHASE_04`: `Modul 3 Tabel 5` menampilkan `16` baris karena menambahkan kolom `Apakah Indikator Komposit?`, memisahkan nama vs kode kegiatan penghasil, dan salah menomori `#14` dua kali.)*

### 4. Aturan Jernih Pengajuan Rekomendasi Kegiatan Statistik / `ROMANTIK` (`5.2.1` = `3.96%` IPS, `M-04`, `DEC-012`)
Modul 3 (`L586`) dan Modul 5 (`L341, L449`) sempat menimbulkan kerancuan di OPD soal apakah *Kompromin* wajib `ROMANTIK` atau tidak (`M-04`). Penjelasan resmi yang jujur dan utuh ialah:
- **Kewajiban Hukum Ketat (`PP 51/1999 Ps. 26` & `Modul 3 L586`):** Kewajiban hukum pelaporan rancangan sebelum kegiatan (*Formulir `FS3`*) berlaku tegas untuk **Survei Statistik Sektoral** (`"kegiatan statistik yang dilakukan dengan cara survei wajib mengajukan rekomendasi kegiatan statistik ke BPS, sedangkan kegiatan statistik yang dilakukan dengan kompromin tidak wajib"`).
- **Praktik Tata Kelola & Evaluasi (`PP 18/2016` & EPSS `5.2.1` di `Modul 5 L341, L443-457`):** Indikator beban kerja urusan statistik daerah pada `PP 18/2016` secara eksplisit menghitung *persentase kegiatan statistik (**survei dan kompilasi produk administrasi**) yang dilaksanakan berdasarkan rekomendasi BPS*, dan indikator EPSS `5.2.1` menilai kepatuhan rekomendasi BPS untuk kegiatan statistik sektoral yang didaftarkan (termasuk via portal `romantik.web.bps.go.id` / `pst.bps.go.id` yang mengecek `6` kriteria anti-duplikasi: wilayah, periode, variabel, tujuan, responden, metode).
- **Kaidah Keputusan Praktis untuk OPD (`DEC-012`):**
  1. Jika OPD melakukan **Survei** -> **WAJIB hukum** ajukan `ROMANTIK` sebelum turun lapangan (rujukan: cakupan `1` kab/kota ke BPS Kab/Kota; lintas kab/kota dalam `1` prov ke BPS Provinsi; lintas provinsi atau instansi vertikal pusat di daerah ke BPS Pusat, `Modul 5 L367-375`).
  2. Jika OPD melakukan **Kompromin** utama yang akan dijadikan unggulan EPSS atau dipublikasikan luas -> **Sangat dianjurkan mendaftarkan `ROMANTIK` secara terencana** guna memperoleh nomor rekomendasi resmi, jaminan bebas duplikasi, asistensi standar/metadata BPS, dan bukti dukung aman untuk **`5.2.1`** (`3.96%` IPS)!

### 5. Merancang *Dummy Table* *Kompromin* & `Quality Gate 1` Terkoreksi (`M-14`)
Pada *Kompromin*, instrumen pengumpulan bukanlah kuesioner wawancara melainkan ***Dummy Table* (Tabel Rancangan Kosong) / Lembar Kerja Berstruktur** (`Modul 3 L708, L970`). Sebelum lembaran kerja ini disebarkan ke unit teknis (*Bidang/UPTD*), pasang **`Quality Gate 1` (*Pra-Pengumpulan / Kesiapan Instrumen & Aplikasi*)** secara ringan (`Perka BPS 117/2023` disederhanakan, `SRC-EPSS-02`):

> [!CAUTION]
> **Peringatan Erratum Modul 2 (`L505-507`, PDF hal. 51):** Di dokumen asli *Modul 2 Kualitas Data (Jan 2024)*, definisi *Lampu Merah* pada contoh Gate 1 secara tidak sengaja menyalin kalimat positif *Lampu Hijau* (*"berjalan dengan baik, tidak ada error..."*). Jangan menyalin kalimat keliru tersebut! Gunakan toleransi **Lampu Merah yang benar** di bawah ini (`DEC-012`).

| Lampu `Gate 1` (*Kesiapan Template/Aplikasi Pengumpulan*) | Kriteria Toleransi yang Benar (Terkoreksi) | Aksi Wajib (`Sign-off` oleh Walidata Pendukung) |
|---|---|---|
| **Lampu Hijau** | Templat *dummy table* / sistem input bebas error rumus, kolom kode referensi valid, definisi variabel & batas waktu terisi lengkap. | **Lanjut** ke pengiriman/pembukaan pengumpulan data (`MOD-02`). |
| **Lampu Kuning** | Ada kekurangan minor non-blokir (misal label catatan kaki kurang rinci atau 1 contoh kode wilayah perlu diperjelas), inti struktur aman. | **Perbaiki cepat** catatan panduan sebelum hari H pengumpulan dimulai. |
| **Lampu Merah** | **Templat/aplikasi mengalami error rumus, kolom tidak sesuai `SDSN`/metadata, tidak ada identitas unit pelapor (`kode kecamatan/UPTD`), atau aturan privasi terlanggar.** | **TAHAN pengumpulan!** Perbaiki struktur instrumen bersama *Walidata Pendukung* dan dapatkan persetujuan ulang sebelum diedarkan. |

---

## Bagian C: Contoh Kerja Terpandu (Merancang 1 Indikator *Kompromin* Dinas Sosial) (*Demonstrate*)

Pak Dani kini memperbaiki proses perencanaannya menggunakan **Langkah Kerja Tahap 1**:

### Langkah 1: Cek `INDAH` & Tetapkan Status di *Daftar Data*
- Pak Dani mengecek `indah.bps.go.id` -> BPS memiliki data populasi umum, namun **data penerima bantuan daerah per kabupaten berbasis APBD belum tersedia** -> Sah diproduksi Dinsos sebagai *Statistik Sektoral* (`Kompromin`).
- Bersama Bappeda/Diskominfo di Forum SDI, masuk **Daftar Data Daerah**: `Nama: Jumlah Penyandang Disabilitas Penerima Bantuan Sosial Daerah` | `Produsen: Dinas Sosial` | `Pemutakhiran: Semesteran` | `Rilis: Juli & Januari` | `Tagging SPBE: Kesejahteraan Sosial`.

### Langkah 2: Susun `5` Komponen Standar Data (`SDS`, Merujuk `JA-02`)
1. **Konsep:** *Penyandang Disabilitas Penerima Bantuan Sosial*.
2. **Definisi:** *Setiap orang yang mengalami keterbatasan fisik, intelektual, mental, dan/atau sensorik dalam jangka waktu lama sesuai ketetapan asesmen Dinas Sosial yang tercatat aktif menerima program bantuan sosial bersumber dari APBD pada periode referensi berjalan.*
3. **Klasifikasi:** Ragam disabilitas (`Fisik, Intelektual, Mental, Sensorik, Ganda`) dan Wilayah Administrasi (`Kode Wilayah Kemendagri-BPS Kab/Kec/Desa`).
4. **Ukuran:** *Jumlah* (untuk cacah orang) dan *Persentase* (bila dibanding total penyandang disabilitas terdaftar).
5. **Satuan:** *Orang* (atau *Persen*).

### Langkah 3: Isi Draf Ringkas `3` Jenis Metadata (`JA-03`)
- **Cuplikan `MS-Kegiatan` (`9` komponen):** Nama = *Kompilasi Data Penyandang Disabilitas Penerima Bansos Kab. X Tahun 2026*; Penyelenggara = *Dinas Sosial Kab. X*; Cara Pengumpulan = *Kompilasi Produk Administrasi (Kompromin)*; Level Estimasi = *Kecamatan* (bukan *Desa* untuk tabel terbuka guna menjaga privasi bila sel kecil!).
- **Cuplikan `MS-Variabel` (`12` komponen):** Variabel = `ragam_disabilitas` | Tipe = `Karakter/Kategorik` | Domain Value = `{1: Fisik, 2: Intelektual, 3: Mental, 4: Sensorik, 5: Ganda}` | Aturan Validasi = *Wajib terisi 1-5; tidak boleh kosong; terhubung ke ID unik penerima terenkripsi di internal*.
- **Cuplikan `MS-Indikator` (`14` komponen):** Nama = *Persentase Penyandang Disabilitas Terdaftar yang Menerima Bansos APBD* | Rumus = `(Jumlah penyandang disabilitas penerima bansos APBD / Total penyandang disabilitas terdaftar di dinas) x 100` | Diakses Umum? = `Ya` (pada level agregat kecamatan, **bukan daftar nama individu**!).

### Langkah 4: Rancang *Dummy Table* Rapi (Bukan Excel Berantakan) & Luluskan `Gate 1`
Contoh header tabel pengumpulan bersih ke 12 kecamatan (hanya `1` baris header, tanpa `merge cells`):
`| kode_kecamatan | nama_kecamatan | ragam_disabilitas | jumlah_penerima_bansos | satuan | status_laporan_unit |`

---

## Bagian D: Latihan Terbimbing & Cek Cepat (*Apply + Retrieval*)

### Latihan 1: Menemukan Cacat Standar Data
Seorang staf mengisi kolom `Standar Data` untuk indikator *Panjang Jalan Kondisi Baik* sebagai berikut:
- `Konsep`: Jalan | `Definisi`: Jalan yang bagus | `Ukuran`: Panjang | `Satuan`: Baik/Sedang/Rusak.
Apa **tiga kesalahan fatal** pada rancangan SDS di atas?

### Latihan 2: Kasus Keputusan `ROMANTIK`
Dinas Kependudukan ingin mengetahui persepsi kepuasan masyarakat dengan menyebarkan kuesioner kepada `400` warga yang datang mengurus KTP selama dua minggu. Kepala Bidang berkata: *"Tidak usah lapor ke BPS via ROMANTIK karena ini urusan internal dinas kita sendiri."* Benarkah pernyataan tersebut?

### Latihan 3: Diagnosa `Gate 1`
Sebelum dikirim ke 20 sekolah, staf menemukan bahwa *dummy table* Excel belum memiliki kolom `npsn_sekolah` sebagai kode referensi unik dan baris header kolom masih memakai 2 baris yang di-`merge`. Lampu apa yang menyala pada `Gate 1`, dan apa aksinya?

---

### Kunci Jawaban & Umpan Balik (`FT + FP + FR`)

| Latihan | Kunci Diagnosis & Umpan Balik (`FT + FP + FR`) |
|---|---|
| **Latihan 1** | **`[FT]` Koreksi Tugas:** (1) *Definisi* `"Jalan yang bagus"` sangat subjektif dan tidak memberi batas teknis (misal sesuai standar Bina Marga/PU tentang permukaan aspal/kerikil tanpa kerusakan struktural); (2) *Klasifikasi* (tingkat kondisi jalan) tidak dipisah menjadi komponen ke-3; (3) *Satuan* diisi kategori kondisi `"Baik/Sedang/Rusak"`, padahal **Satuan** ukuran panjang seharusnya **`Kilometer (km)`** atau **`Meter (m)`**, sedangkan Baik/Sedang/Rusak masuk ke **Klasifikasi**! **`[FP]` Kaidah Proses:** Selalu cek pembedaan **`Ukuran`** (besaran/dimensi: *Panjang/Jumlah/Persen*) vs **`Satuan`** (*km/orang/%*) vs **`Klasifikasi`** (*kategori pengelompokan*) memakai templat `JA-02`. **`[FR]` Refleksi:** Cek satu tabel indikator OPD Anda: apakah `Satuan` dan `Klasifikasi` sudah berada di kolom yang benar? |
| **Latihan 2** | **`[FT]` Koreksi Tugas:** Pernyataan Kabid **SALAH**. Pengumpulan data dengan menyebarkan kuesioner ke 400 responden merupakan kegiatan **Survei Statistik Sektoral**. Berdasarkan **`PP 51/1999 Ps. 26`** dan `Modul 3 L586`, survei statistik sektoral **WAJIB** diberitahukan ke BPS (`ROMANTIK`, via `romantik.web.bps.go.id` / `pst.bps.go.id`) sebelum pengumpulan dimulai, khususnya jika hasilnya dipublikasikan. **`[FP]` Kaidah Proses:** Buka `JA-01`, ikuti cabang *Survei*, ajukan ke **BPS Kab/Kota** bila cakupan hanya 1 kab/kota, dan cantumkan ID rekomendasi pada kuesioner (`Modul 3 L578`). **`[FR]` Refleksi:** Apakah di OPD Anda pernah berlangsung survei kepuasan/kajian lapangan tanpa surat rekomendasi `ROMANTIK`? |
| **Latihan 3** | **`[FT]` Koreksi Tugas:** Menyala **Lampu Merah `Gate 1` (`Pre-Collection`)**. Tanpa `npsn_sekolah`, data rawan duplikasi saat digabung (`MOD-03`), sedangkan `merge cells` merusak pembacaan otomatis (`1.3.1`). **`[FP]` Kaidah Proses:** Jangan mengacu pada typo cetakan `Modul 2 L507`! Terapkan aturan `Gate 1` `JA-05`: tahan distribusi templat, ratakan header menjadi `1` baris kolom datar, wajibkan kolom kode referensi `NPSN`, dan minta persetujuan *Walidata Pendukung*. **`[FR]` Refleksi:** Apakah `dummy table` yang Anda siapkan di `MOD-00` sudah bebas `merge cells` dan memiliki kolom kode unik? |

---

## Bagian E: Tugas Tempat Kerja & Aksi *Coaching Clinic* (*Integrate*)

Ambil kembali **1 berkas data rutin OPD Anda dari `MOD-00`**, lalu selesaikan aksi nyata 15 menit berikut:
1. Lengkapi **Templat Standar Data 5 Komponen (`JA-02`)** dan **Draf Metadata Awal (`JA-03`)** untuk 1 indikator utama pada berkas tersebut.
2. Periksa alur **`JA-01`** untuk menentukan apakah kegiatan tersebut perlu diajukan ke **`ROMANTIK`** (wajib jika survei; dianjurkan jika *kompromin* unggulan EPSS `5.2.1`).
3. Simpan sebagai arsip digital rapi bertajuk `[NamaOPD]_01_Perencanaan_SDS_Metadata` agar siap ditunjukkan saat sesi pendampingan (*coaching clinic*) dengan *Walidata Pendukung* / *Diskominfo* / *BPS Pembina Data*.
