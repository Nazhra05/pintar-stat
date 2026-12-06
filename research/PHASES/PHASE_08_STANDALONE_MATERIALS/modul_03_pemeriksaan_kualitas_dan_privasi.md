# MODUL 03: Tahap 3 SDI (Pemeriksaan, Pengolahan *Kompromin*, Kode Referensi, Revisi Data, & Kontrol Kerahasiaan `6.4`)

Estimasi Beban Belajar: **`1.25 JP`** (`~55-60 menit`)  
Sasaran Peran: **`Tier 1` (Agen Statistik OPD), `Tier 2` (Walidata Pendukung), `Tier 3` (Walidata Diskominfo)**  
Tujuan Pembelajaran: **`LO-08`, `LO-09`, `LO-10`** (`PHASE_07`) | Miskonsepsi yang Diluruskan: **`M-08`, `M-10`, `M-11`, `M-15`**  
Indikator EPSS Terkait: **`1.4.1` (`7.00%` IPS)**, **`2.2.1` (`3.84%` IPS)**, **`2.5.1`**, **`2.5.2`**, **`3.3.1`**, **`3.3.2`**, **`4.1.4`**, **`5.3.2`**  
Alat Bantu Kerja: **`JA-04`** (Kode Referensi), **`JA-05`** (`Quality Gate 3` & *SOP Revisi Data*), **`JA-06`** (*Daftar Periksa Privasi & Disclosure Control*)  
Rujukan `KNOWLEDGE_BASE/`: `domain_01_satu_data_indonesia.md`, `domain_02_kualitas_data_and_quality_gates.md`, `domain_03_proses_bisnis_statistik.md`, `domain_04_kelembagaan.md`, `domain_05_sistem_statistik_nasional.md`.

---

## Bagian A: Masalah Nyata di Meja Kerja OPD (*Activate*)

> **Vignette Lapangan: "NIK Ganda, Angka Ajaib, & Kebocoran Data" di Dinas Sosial + Dinkes**  
> Setelah seluruh laporan kecamatan terkumpul, staf OPD melakukan rekap cepat. Tiga masalah besar terjadi sekaligus tanpa disadari:
> 1. **Ganda & Salah Kode Wilayah (`5.1-5.2` & `1.4.1`):** Data penerima bantuan dari dua program berbeda digabung manual menurut nama orang (*bukan NIK*). Satu warga bernama `"M. Yusuf"` dan `"Muhamad Yusuf"` terhitung **dua kali**. Selain itu, Dinsos menulis `"Kec. Sungai Pagu"`, sedangkan Disdukcapil menulis `"Sungai Pagu Selatan"` tanpa kode wilayah baku sehingga gagal digabung oleh Diskominfo.
> 2. **Outlier Lolos & Ralat Diam-Diam (`2.2.1`, `M-15`):** Salah satu sel mencatat umur anak penerima gizi buruk `99 bulan` (salah ketik `9` bulan) dan langsung diterbitkan. Sebulan kemudian, staf diam-diam mengganti angka di situs tanpa catatan revisi, membuat angka di laporan `LPPD` berbeda dengan angka portal.
> 3. **Kebocoran Identitas (`6.4`, `4.1.4`, `M-10`):** Dengan alasan transparansi, tabel Excel berisi *Nama Desa + Inisial + NIK + Jenis Penyakit Langka* (`hanya 1 kasus di desa tersebut!`) diunggah ke portal terbuka, sehingga warga desa langsung tahu siapa pasien tersebut.

---

## Bagian B: Peta Konsep & Aturan Wajib (*Supportive Information*)

### 1. Pengolahan Data *Kompromin* (`GSBPM 5.1-5.8` Tanpa Penimbang `5.6`)
Pada jalur *Kompromin*, proses pemeriksaan berjalan **paralel dan berulang (*iteratif*)** (`Modul 3 L1094`): jika pada tahap ini ditemukan kejanggalan, Anda **berputar kembali** ke *UPTD/unit sumber* (`MOD-02`) untuk konfirmasi, bukan memaksakan angka kotor ke publik! Empat pekerjaan inti yang wajib dijalankan meliputi:

1. **Integrasi & Deduplikasi (`5.1`, `Modul 3 L1102-1104`):** Jika data berasal dari beberapa aplikasi/bidang (contoh di `Modul 3`: penggabungan hasil pencatatan TPI dengan daftar nelayan terdaftar KKP), gabungkan memakai **kunci unik identitas (`NIK / NPSN / ID Fasyankes`)**, lalu jalankan pemeriksaan baris ganda (*Remove Duplicates* pada `NIK` + `periode`) sebelum menjumlahkan.
2. **Penyeragaman Klasifikasi & Kode Referensi (`5.2` & `1.4.1` = `7.00%` IPS, `M-08`):**
   - **Syarat Tegas Level 3 (`Modul 1 Bab 6.4 L847`):** *"Pada kematangan level 3, **antar produsen data dalam satu instansi pemerintah sudah harus menerapkan satu kode referensi yang sama**."* Jangan biarkan Bidang A dan Bidang B di satu dinas memakai nama kecamatan atau kode kategori berbeda!
   - **Rujukan Kode Referensi Nasional yang Sudah Ditetapkan (`Modul 1 L431-435`, `L839-847`):**
     - **Penduduk:** **`NIK`** sebagai referensi tunggal (`UU 23/2006` + Forum SDI 2021).
     - **Kewilayahan:** Jembatan/relasi resmi antara **Kode Wilayah Administrasi Kemendagri** dan **Kode Wilayah Kerja Statistik (`Wilkerstat`) BPS** di **`https://sig.bps.go.id`**.
     - **Fasilitas Pelayanan Kesehatan (`Fasyankes`):** Standar pemaduan kode Kemenkes & BPJS Kesehatan pada **`Kepmenkes No. HK.01.07/MENKES/223/2022`**.
3. **Penyuntingan (*Editing, Coding*) & `Quality Gate 3` Kewajaran Data (`5.3-5.4`, `2.2.1` = `3.84%` IPS):**
   - Terapkan aturan validasi logis (`Modul 3 L758`): cek rentang wajar (misal umur balita `0-59` bulan, persentase `0-100%`, komponen tidak melebihi total). *(Catatan audit modul: sub-judul `5.1.2 Modul 3` memuat kata "Imputasi" tanpa uraian algoritmiknya; untuk kompromin OPD, nilai janggal atau hilang wajib dikonfirmasi ke unit sumber/diperbaiki terverifikasi, bukan ditebak asal-asalan!)*
   - **Terapkan `Quality Gate 3` (*Pasca-Olahan / Kewajaran & Anomali*, `Modul 2 L611-644`):**
     - *Lampu Hijau:* `0` nilai *outlier*/anomali yang tidak terjelaskan.
     - *Lampu Kuning:* Terdapat anomali minor namun **terjelaskan logis dan terkonfirmasi** secara tertulis oleh unit sumber (misal lonjakan pendaftar akibat pembukaan puskesmas baru).
     - *Lampu Merah:* Ada *outlier*/anomali yang tidak dapat dijelaskan (misal angka naik 10x lipat tanpa berita acara/sebab riil). **Aksi:** Tahan publikasi, konfirmasi ulang ke unit pengirim, dan catat perbaikannya!
4. **Kewajiban **`SOP Revisi Data`** (`2.2.1`, `Modul 2 L781`, `M-15`):**
   - Mengubah angka setelah rilis secara diam-diam merusak kredibilitas dan memicu ketidaksinkronan antar-portal. Indikator **`2.2.1`** secara eksplisit menuntut tersedianya **`SOP Revisi Data`** tertulis yang mengumumkan **kapan revisi dilakukan, apa alasannya, dan bagian mana yang berubah** (`JA-05`).

### 2. Penyahihan, Konsistensi Sumber Lain, & Catatan Seri Terputus (`2.5.1`, `2.5.2`, `M-11`)
Sebelum tabel dipublikasikan (`GSBPM 6.1-6.3`), periksa dua hal krusial dari **Domain 2 Aspek Keterbandingan & Konsistensi (`5.04%` IPS)**:
- **Konsistensi Statistik (`2.5.2`, `Modul 2 L849-858`):** Bandingkan hasil olahan dinas dengan sumber lain (misal jumlah rumah tangga miskin penerima bansos dinas vs profil kemiskinan/Susenas BPS atau data lintas dinas). Jika berbeda, **jangan saling menyalahkan atau menyembunyikan selisih**, melainkan jelaskan perbedaan cakupan/konsepnya secara terbuka kepada pengguna sesuai **SOP Pemeriksaan Konsistensi**.
- **Keterbandingan & *Break-in-Series* (`2.5.1`, `Modul 2 L845` & `4.1.1`, `M-11`):** Jika tahun ini terjadi perubahan konsep, definisi, batas umur, atau klasifikasi dibanding tahun lalu, **WAJIB cantumkan catatan kaki perubahan metodologi (*break-in-series*)** agar pembaca tidak keliru menafsirkan lonjakan angka administratif sebagai perubahan kondisi sosial nyata!

### 3. Perlindungan Privasi & **`Statistical Disclosure Control` (`6.4`, `4.1.4`, `5.3.2`, `M-10`)**
Berdasarkan **`UU Nomor 16 Tahun 1997 Pasal 21 & 24`**, **`Modul 4 Bab 2.4 / 5.1.4 (L299)`**, dan **`Modul 3 5.2.3 (L1228)`**:
> *"Suatu statistik dianggap sebagai rahasia ketika suatu unit statistik **dimungkinkan dapat diidentifikasi (baik secara langsung atau tidak langsung)** yang akan menyingkap informasi individu dari sumber data."*

Pelanggaran paling sering terjadi di OPD bukan karena niat jahat, melainkan karena ketidaktahuan akan **identifikasi tidak langsung (*small-cell risk*)**: meskipun kolom Nama dan NIK sudah dihapus, tabel kecamatan/desa dengan ciri khusus (misal *Desa Mawar, Perempuan, Usia 25-29, Jenis Penyakit Langka = `1` orang*) langsung membocorkan identitas korban di komunitas kecil!

**`3` Langkah Wajib Kontrol Kerahasiaan OPD (`JA-06`):**
1. **Lapis `1` (Hapus Pengenal Langsung):** Untuk tabel publikasi umum (`Terbuka`), **dilarang keras** memuat *Nama Lengkap, NIK, Nomor KK, Alamat Lengkap, Nomor Telepon, atau koordinat rumah individu*.
2. **Lapis `2` (Kendali Sel Kecil / Agregasi Wilayah):** Periksa setiap sel tabel silang (*crosstab*). Jika ada sel bernilai sangat kecil (`n = 1` atau `n = 2`) pada variabel sensitif (kesehatan, kemiskinan, kekerasan, disabilitas berat, pelanggaran hukum), **naikkan tingkat agregasi wilayah** (misal dari *Desa* ke *Kecamatan*), **gabungkan kategori**, atau **tekan/sembunyikan nilai sel sensitif (`*`)** beserta penjelasan metodologi.
3. **Lapis `3` (Klasifikasi Akses 3 Tingkat, `Modul 5 4.3.2 L471`):**
   - **Terbuka (*Open Data*):** Tabel agregat bersih bebas risiko identifikasi -> unggah ke *Portal SDI* & *e-Walidata*.
   - **Terbatas (*Restricted Data*):** Data rinci terpseudonimisasi/wilayah mikro yang hanya dapat diakses instansi berwenang lewat perjanjian kerahasiaan (*NDA / surat permohonan resmi*).
   - **Tertutup (*Closed Data*):** Mikrodata mentah ber-`NIK`/identitas individu -> **hanya untuk operasional internal terbatas dan wajib dilindungi kebijakan keamanan TI + audit sistem rutin (`4.1.4`)**.

---

## Bagian C: Contoh Kerja Terpandu (Audit & Pembersihan Data Stunting + Bansos) (*Demonstrate*)

Dinas Sosial + Dinas Kesehatan menggabung daftar balita penerima intervensi gizi berisiko rendah/tinggi sebelum diserahkan ke *Walidata Diskominfo*.

### Tabel Masuk Mentah (*Before*: Penuh Jebakan EPSS)

| No | Nama | NIK | Kecamatan | Umur (Bulan) | Status Gizi | Nominal Bantuan (Rp) |
|---|---|---|---|---|---|---|
| 1 | Siti Aminah | `1301015005230001` | Sungai Pagu | `24` | Gizi Buruk | `300.000` |
| 2 | S. Aminah | `1301015005230001` | Kec. Sungai Pagu | `24` | Gizi Buruk | `300.000` |
| 3 | Budi Santoso | `1301011202220004` | Pauh Duo | **`99`** | Gizi Kurang | `300.000` |
| 4 | Rina Wati | `1301026501240002` | Sangir *(Desa Lubuk Gadang, hanya 1 kasus penyakit bawaan langka)* | `14` | Kelainan Bawaan Langka | `500.000` |

### Proses Pemeriksaan & Output Bersih (*After*: Siap Masuk Tahap 4)
1. **Hasil `5.1` Deduplikasi:** Baris #1 dan #2 memiliki `NIK` identik (`1301015005230001`) meski nama ditulis berbeda (`"Siti Aminah"` vs `"S. Aminah"`) -> **Baris #2 dihapus** sebagai duplikasi; total riil berkurang dari 4 menjadi `3` anak.
2. **Hasil `5.2` Kode Referensi (`1.4.1`):** Nama bebas `"Kec. Sungai Pagu"` / `"Sungai Pagu"` dinormalkan memakai kode wilayah Kemendagri-Wilkerstat baku (`sig.bps.go.id`), misal `13.11.01` (*Kecamatan Sungai Pagu*).
3. **Hasil `5.3` & `Gate 3` Kewajaran:** Baris #3 (`Umur = 99 bulan` padahal kategori balita `0-59` bulan) memicu bendera **Lampu Merah `Gate 3`** -> dicek ke register Puskesmas Pauh Duo -> ternyata salah ketik dari `19` bulan -> diperbaiki dan dicatat pada **`Log Validasi & Revisi`**.
4. **Hasil `6.4` Kontrol Kerahasiaan (`JA-06`):**
   - Berkas asli ber-`NIK` & nama (`3` baris) disimpan di internal berstatus **`Tertutup` (`Closed`)**.
   - Untuk berkas publik **`Terbuka` (`Open`)**, kolom `Nama` & `NIK` **dihapus total**, data **diagregasi ke level Kecamatan** (tidak ke desa), dan diagnosis spesifik `"Kelainan Bawaan Langka"` (`n = 1` di Desa Lubuk Gadang) **digabung ke kategori umum `"Masalah Gizi / Kesehatan Khusus"`** sehingga Rina Wati mustahil dikenali warga desa!

**Cuplikan Tabel Publikasi Akhir (`Terbuka`):**

| kode_kecamatan_kemendagri | kode_bps_wilkerstat | nama_kecamatan | kategori_masalah_gizi | jumlah_balita_penerima | satuan |
|---|---|---|---|---|---|
| `13.11.01` | `1311010` | Sungai Pagu | Gizi Buruk | `1` | Orang |
| `13.11.02` | `1311020` | Pauh Duo | Gizi Kurang | `1` | Orang |
| `13.11.03` | `1311030` | Sangir | Masalah Gizi/Khusus *(digabung demi privasi `6.4`)* | `1` | Orang |

*Catatan Metodologi & Keterbandingan (`2.5.1`/`2.5.2`):* Cakupan penerima bantuan APBD 2026 kini mengacu pada verifikasi `NIK` tunggal; pada tahun sebelumnya (`2025`) pencatatan belum memakai deduplikasi `NIK` sehingga angka 2026 tidak dapat langsung dibandingkan mentah dengan total 2025 tanpa catatan penyelarasan (*break-in-series*).

---

## Bagian D: Latihan Terbimbing & Cek Cepat (*Apply + Retrieval*)

### Latihan 1: Penentuan Status Kode Referensi Level 3 (`1.4.1`)
Di satu Dinas Lingkungan Hidup, Bidang Pengendalian Pencemaran memakai kode kecamatan versi laporan kementerian (`K-01, K-02`), sedangkan Bidang Pengelolaan Sampah di dinas yang **sama** memakai singkatan huruf buatan sendiri (`SMG, PGD`). Mengapa kondisi ini membuat instansi **gagal meraih Level 3** pada indikator `1.4.1`?

### Latihan 2: Menemukan Risiko Identifikasi Tidak Langsung (`6.4` / `4.1.4`)
Seorang staf bangga karena sudah menghapus kolom `Nama` dan `NIK` pada tabel "Jumlah Kasus Kekerasan Terhadap Anak per Kelurahan dan Kelompok Umur & Jenis Pekerjaan Orang Tua". Pada tabel kelurahan terpencil, tertera baris: `Kelurahan X | Laki-laki | Usia 10-12 | Pekerjaan Ortu: Dokter Spesialis | Jumlah: 1`. Mengapa tabel ini tetap **melanggar kerahasiaan statistik (`6.4`)** meski tanpa Nama dan NIK?

### Latihan 3: Prosedur Ralat Angka Terlanjur Terbit (`2.2.1`, `M-15`)
Dua minggu setelah tabel jumlah guru honorer dipublikasikan di Portal Satu Data Daerah, Dinas Pendidikan menemukan 45 guru yang belum masuk karena keterlambatan input sekolah swasta. Kepala Subbag memerintahkan staf menimpa angka baru secara diam-diam di file portal supaya kesalahan tidak ketahuan Bappeda. Evaluasi perintah tersebut menurut `Modul 2 4.2.1`!

### Latihan 4: Menjelaskan Selisih Antar-Sumber (`2.5.2`)
Angka "Jumlah Penduduk Bekerja Sektor Pertanian" hasil rekap daftar anggota kelompok tani (Poktan) Dinas Pertanian berbeda cukup jauh dengan angka Sakernas BPS. Apakah angka Dinas Pertanian otomatis salah dan harus ditarik?

---

### Kunci Jawaban & Umpan Balik (`FT + FP + FR`)

| Latihan | Kunci Diagnosis & Umpan Balik (`FT + FP + FR`) |
|---|---|
| **Latihan 1** | **`[FT]` Koreksi Tugas:** Sesuai `Modul 1 Bab 6.4 (L847)`, syarat **Level 3** pada indikator `1.4.1` (*Kode Referensi*, bobot `7.00%` IPS) mewajibkan **seluruh produsen data dalam satu instansi menggunakan satu kode referensi yang sama**, bukan kode berbeda tiap bidang! **`[FP]` Kaidah Proses:** Gunakan jembatan kode Kemendagri-Wilkerstat BPS (`sig.bps.go.id` di `JA-04`) dan tetapkan satu aturan kode wilayah seragam lintas seluruh bidang di OPD. **`[FR]` Refleksi:** Apakah kode desa/kecamatan atau kode fasilitas di antar-bidang dinas Anda saat ini sudah 100% seragam? |
| **Latihan 2** | **`[FT]` Koreksi Tugas:** Penghapusan `Nama` dan `NIK` tidak cukup bila **kombinasi atribut langka** (*kelurahan kecil + profesi spesifik orang tua + sel `n = 1`*) memungkinkan masyarakat mengenali unit secara **tidak langsung** (`Modul 4 L299`; `Modul 3 L1228`). **`[FP]` Kaidah Proses:** Jalankan `JA-06` (`Disclosure Control 6.4`): agregasikan wilayah ke level Kecamatan, hapus kolom profesi orang tua untuk rilis terbuka, atau gabung sel kecil sebelum dipublikasikan. **`[FR]` Refleksi:** Cek apakah dinas Anda memiliki tabel rincian per desa/kelurahan dengan banyak angka `1` atau `2` pada topik sensitif. |
| **Latihan 3** | **`[FT]` Koreksi Tugas:** Menimpa diam-diam **melanggar kriteria ke-5 Indikator `2.2.1` (*Penilaian Akurasi Data*, `Modul 2 L781`)** yang mensyaratkan adanya **SOP revisi data beserta penjelasan terbuka tentang waktu dan alasan revisi**. Selain itu, tanpa pemberitahuan, pengguna yang terlanjur mengunduh file versi lama akan memegang angka berbeda tanpa tahu perubahannya. **`[FP]` Kaidah Proses:** Terapkan templat `1`-halaman **`SOP Revisi Data` (`JA-05`)**: publikasikan versi perbaikan bersama keterangan resmi (*"Pembaruan v1.1 tanggal X karena susulan data 45 guru swasta"*), lalu kirim notifikasi sinkronisasi ke *Walidata Diskominfo*. **`[FR]` Refleksi:** Apakah OPD Anda sudah memiliki SOP tertulis tentang tata cara ralat data terpublikasi? |
| **Latihan 4** | **`[FT]` Koreksi Tugas:** **Tidak otomatis salah.** Perbedaan itu wajar jika konsepnya berlainan: Dinas mencatat petani **yang bergabung di kelompok tani terdaftar** (administratif), sedangkan **Sakernas BPS** menghitung seluruh penduduk usia kerja yang bekerja di sektor pertanian termasuk petani gurem/mandiri yang tidak masuk Poktan. Namun menyembunyikan selisih tanpa penjelasan melanggar **`2.5.2` (*Konsistensi Statistik*)**. **`[FP]` Kaidah Proses:** Lakukan uji konsistensi (`SOP Pemeriksaan Konsistensi`) dan tulis **catatan penjelasan metodologi (`Modul 2 L849-858`)** yang menerangkan perbedaan cakupan tersebut kepada pengguna. **`[FR]` Refleksi:** Pernahkah angka dinas Anda dipertanyakan rapat Bappeda karena berbeda dengan publikasi BPS? Sudahkah disiapkan penjelasan perbedaannya secara tertulis? |

---

## Bagian E: Tugas Tempat Kerja & Aksi *Coaching Clinic* (*Integrate*)

Lanjutkan pengolahan berkas OPD Anda dari `MOD-02`:
1. Terapkan **daftar periksa kode referensi (`JA-04`)** dan cek apakah ada baris ganda/anomali memakai aturan validasi **`Gate 3` (`JA-05`)**.
2. Jalankan uji **`6.4` Kontrol Kerahasiaan (`JA-06`)** untuk menandai kolom mana yang harus disembunyikan (`Tertutup/Terbatas`) dan tabel agregat mana yang aman menjadi berkas **`Terbuka`**.
3. Jika berkas tahun ini mengalami perubahan definisi/cakupan atau perbaikan angka tahun lalu, tulis **`3` baris catatan metodologi / revisi (`2.5.1` & `2.2.1`)** langsung di lembar catatan kerja Anda.
