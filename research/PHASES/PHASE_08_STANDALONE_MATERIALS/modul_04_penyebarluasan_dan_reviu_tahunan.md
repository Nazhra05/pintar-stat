# MODUL 04: Tahap 4 SDI (Penyebarluasan Data, Sinkronisasi Portal, Pengarsipan, & Siklus Perbaikan Tahunan Level 4-5)

Estimasi Beban Belajar: **`1.0 JP`** (`~45-50 menit`)  
Sasaran Peran: **`Tier 1` (Agen Statistik/Pengelola Data OPD), `Tier 2` (Walidata Pendukung), `Tier 3` (Walidata Diskominfo)**  
Tujuan Pembelajaran: **`LO-11` & `LO-12`** (`PHASE_07`) | Miskonsepsi yang Diluruskan: **`M-07`, `M-09`, `M-13`**  
Indikator EPSS Terkait: **`1.2.1` (`7.00%` IPS)**, **`1.3.1` (`7.00%` IPS)**, **`2.1.1`**, **`2.1.2`**, **`2.3.2`**, **`2.4.1`**, **`2.4.2`**, **`2.4.3`**, **`3.4.1` (`3.99%` IPS)**  
Alat Bantu Kerja: **`JA-03`**, **`JA-04`**, **`JA-05`**, **`JA-06`**, **`JA-07`**  
Rujukan `KNOWLEDGE_BASE/`: `domain_01_satu_data_indonesia.md`, `domain_02_kualitas_data_and_quality_gates.md`, `domain_03_proses_bisnis_statistik.md`.

---

## Bagian A: Masalah Nyata di Meja Kerja OPD (*Activate*)

> **Vignette Lapangan: "Sudah Diunggah ke Website, Kenapa Masih Ditolak Saat EPSS?"**  
> Dinas Lingkungan Hidup merasa sudah tuntas bekerja karena tabel PDF *"Timbulan Sampah Terkelola Tahun 2025"* telah dipasang di halaman berita situs web dinas. Namun saat pemeriksaan *Walidata* dan evaluasi EPSS berlangsung, empat celah besar terbongkar:
> 1. **Angka Tidak Sinkron & Metadata Kedaluwarsa (`6.1.1`, `1.2.1`):** Angka di situs dinas berubah setelah revisi Desember, sedangkan di `INDAH` dan `e-Walidata SIPD-RI` masih memakai metadata draf lama yang tidak diperbarui (*belum sinkron*).
> 2. **Hanya Ada Berkas PDF Statis (`2.4.3`, `1.3.1`):** Pengunjung dari Bappeda dan akademisi tidak dapat mengunduh format `CSV` atau `XLSX` bersih untuk diolah ulang.
> 3. **Rilis Terlambat Tanpa Jadwal & Saluran Bantuan (`2.3.2`, `2.4.2`):** Tidak ada pengumuman kalender rilis resmi sebelumnya (*Advanced Release Calendar / ARC*), dan saat pengguna bingung membaca angka, tidak tersedia kontak layanan bantuan maupun catatan pengarsipan resmi (`2.4.1`).
> 4. **Mandek di Level 2-3 (`M-13`):** Dinas tidak pernah melakukan pertemuan formal evaluasi akhir tahun, sehingga seluruh indikator kualitas data gagal meraih Level 4 atau Level 5.

---

## Bagian B: Peta Konsep & Aturan Wajib (*Supportive Information*)

### 1. Pemeriksaan Berulang oleh *Walidata* & Sinkronisasi Akhir Data-Metadata (`6.1.1`, `1.2.1`)
Sebelum data terbit, berlaku mekanisme berjenjang sesuai `Modul 1 Gambar 5` (`Hal. 31`, PDF p. 45) dan `Modul 3 Bab 6.1.1` (`L1244-1266`):
- **Umpan Balik Penolakan *Walidata* (`Modul 1 L563-569`):** Data yang dikirim *Produsen Data* diperiksa kesesuaiannya dengan 4 prinsip SDI oleh *Walidata Daerah* (dibantu lebih dulu oleh *Walidata Pendukung* di dalam OPD). Jika belum sesuai, *Walidata* **wajib mengembalikan** untuk diperbaiki. Khusus untuk ***Data Prioritas***, dilakukan pemeriksaan lapis kedua oleh *Pembina Data* (BPS), yang bila belum sesuai juga dikembalikan melalui *Walidata* ke *Produsen Data*.
- **Sinkronisasi Data dengan Metadata (`GSBPM 7.1 / Modul 3 6.1.1`):** Jangan biarkan draf metadata awal (`MOD-01`) usang ketika data sudah selesai diolah (`MOD-03`). Periksa ulang dan selaraskan ketiganya (**Metadata Kegiatan `9`, Variabel `12`, Indikator `14`**): apakah periode rujukan, cakupan unit pelapor (*misal jika ada penyesuaian*), cara pengumpulan, hingga rumus indikator sudah sama persis dengan tabel final sebelum diunggah ke **INDAH** (`indah.bps.go.id`), **Portal Satu Data Daerah / `data.go.id`**, dan **`e-Walidata SIPD-RI`** (`Permendagri 5/2024`).
- **Ingat Fungsi Anti-*Mutasi* (`Modul 1 Hal. 57 L825`):** Saat disebarluaskan, metadata **wajib melekat terbawa bersama datanya**, sehingga pegawai baru yang masuk pasca-*mutasi* langsung memahami asal-usul setiap angka tanpa mencari berkas terpisah.

### 2. Penyajian Produk, Multi-Format, Pengarsipan, & Katalog (`2.4.1`, `2.4.2`, `2.4.3`, `3.4.1`)
Indikator di Aspek **Aksesibilitas (`5.04%` IPS)** dan **Diseminasi Data (`3.99%` IPS)** menuntut standar penyebarluasan berikut (`SRC-EPSS-02 L805-839`, `SRC-EPSS-03 L1268-1312`):
- **Pedoman Penyajian & Multi-Format (`2.4.3`):** Gunakan pedoman tata letak baku (judul jelas, sumber tertulis, tabel/grafik mudah dibaca) dan sediakan keluaran dalam beragam format terbuka yang mudah diolah ulang pengguna, misalnya **`XLSX`**, **`CSV`**, **`HTML/API`**, di samping ringkasan infografis atau `PDF` (`Modul 2 L839`).
- **Ketersediaan, Legalitas, & Pengarsipan Resmi (`2.4.1`):** Data rilis harus disertai catatan penjelasan (*technical notes*) serta **regulasi/SOP pengarsipan data dan metadata** (`Modul 2 L815`) agar versi historis tahun lalu tidak tertimpa hilang.
- **Katalog Publikasi & Layanan Bantuan Pengguna (`2.4.2`, `3.4.1`, `5.1.3`):** Instansi menyediakan katalog daftar publikasi/dataset (`portal SDI / halaman statistik web dinas`), kebijakan diseminasi/penggunaan ulang terbuka, serta **unit/petugas layanan bantuan pengguna** (`Modul 2 L829`, `Modul 3 L1304-1312`) lengkap dengan prosedur layanan jelas, standar waktu jawab (*SLA*), akses inklusif (ramah disabilitas jika layanan tatap muka), dan survei kepuasan pengguna. *(Pembelajaran nyata `Modul 3 L1328-1332` dari Survei Kebutuhan Data BPS Provinsi Jambi 2018: menempelkan pengumuman jam pelayanan langsung di pintu kantor/laman utama secara drastis mengatasi keluhan pengguna yang melewatkan informasi jadwal tersembunyi).*

### 3. Manajemen Rilis & **`Advanced Release Calendar (ARC)` (`2.3.2`)**
Indikator **`2.3.2` (*Pemantauan Ketepatan Waktu Diseminasi*, `Modul 2 L795-801`)** dan `Modul 3 6.1.3` (`L1282-1292`) menuntut dua kebiasaan disiplin:
1. **Terbitkan Jadwal Rilis di Muka (`ARC` / *Senarai Rencana Terbit*):** Umumkan lebih awal ke publik/Walidata kapan tabel triwulanan atau tahunan akan dirilis (selaras jadwal pada *Daftar Data* di `MOD-01`).
2. **Pantau & Umumkan Ketepatan Waktu:** Catat tanggal target vs tanggal rilis aktual (`tepat waktu` vs `tertunda`). Jika terpaksa mundur, keluarkan pemberitahuan resmi penundaan rilis beserta tanggal baru, dan laporkan capaian ketepatan rilis dalam evaluasi tahunan!

### 4. Kunci Naik ke EPSS Level 4 & Level 5: **`Reviu, Evaluasi, & Pemutakhiran Tahunan`** (`M-13`)
Banyak OPD berhenti di Level 2 atau Level 3 karena mengira setelah data terbit di portal, seluruh siklus sudah tutup. Padahal **`Modul 2 Bab 4 (L751-857)`** mewajibkan pada **seluruh 10 indikator Kualitas Data**:
> *"Secara berkala, kegiatan ini harus dilakukan reviu dan evaluasi **minimal 1 (satu) kali dalam setahun**. Selanjutnya, dilakukan pemutakhiran berdasarkan hasil reviu dan evaluasi yang telah dilakukan."*

Kewajiban reviu, evaluasi, dan tindak lanjut pemutakhiran yang sama juga berlaku secara berkala di seluruh Domain 1, 3, 4, dan 5 (`Modul 1`, `3`, `4`, `5`). Tanpa bukti catatan evaluasi (`8.1-8.3`) dan bukti pemutakhiran nyata (`Level 5`), skor OPD tidak mungkin menembus **Level 4 (`Terpadu dan Terukur`)** dan **Level 5 (`Optimum`)**.

**Resep `4` Dokumen Wajib Rapat Reviu Tahunan (`JA-07`, `~45 menit/tahun` per OPD):**
1. **Undangan Resmi** rapat evaluasi tahunan penyediaan data OPD (libatkan *Produsen Data, Walidata Pendukung, Diskominfo, & perwakilan pengguna/Bappeda*).
2. **Daftar Hadir** peserta rapat (daring atau luring).
3. **Notulen / Laporan Evaluasi** berisi: masukan pengguna (`2.1.1`), hasil audit ketepatan waktu `ARC` (`2.3.2`), temuan Gate `1-3` (`2.2.1`), serta kendala `4.4` kelengkapan unit.
4. **Matriks Rencana Aksi / Bukti Pemutakhiran (`8.3`)** yang nyata berubah untuk tahun berikutnya (misal: pembaruan *dummy table* versi 2.0, revisi SOP pengiriman UPTD, penambahan format `CSV`).

---

## Bagian C: Contoh Kerja Terpandu (Paket Rilis & Reviu Tahunan Dinas Lingkungan Hidup) (*Demonstrate*)

### 1. Daftar Periksa Sinkronisasi Akhir Data-Metadata (`6.1.1`)

| Aspek yang Disinkronkan | Draf Awal (`MOD-01`, Jan) | Realisasi Akhir Lapangan (`MOD-04`, Des) | Tindakan Penyelarasan (`6.1.1`) |
|---|---|---|---|
| **Cakupan Wilayah** | Target 10 kecamatan | Hanya 9 kecamatan yang memiliki TPS resmi; 1 kecamatan tidak punya TPS (`TIDAK_BERLAKU`) | Perbarui kolom `Cakupan` di **`MS-Kegiatan`** & beri catatan kaki eksplisit di tabel rilis. |
| **Metode Penghitungan** | Estimasi rata-rata kapasitas truk | Ditambah verifikasi timbangan jembatan timbang di 3 TPA | Mutakhirkan kolom `Metode/Rumus` di **`MS-Indikator`** agar cocok 100% dengan angka akhir. |
| **Format & Ketersediaan** | File kerja Excel internal | Ekspor menjadi `timbulan_sampah_2026.csv` & `.xlsx` bersih (`JA-04`), + `PDF` ringkas | Unggah ke *Portal Satu Data Daerah*, tautkan metadata di `INDAH`, & input `e-Walidata SIPD-RI`. |

### 2. Contoh Kalender Rilis (`ARC` `2.3.2`) & Catatan Ketepatan Waktu

| Nama Dataset / Publikasi | Jadwal Rilis Dijanjikan (`ARC`) | Tanggal Rilis Aktual | Status Ketepatan | Catatan Publik / Tindak Lanjut |
|---|---|---|---|---|
| Timbulan Sampah Terkelola (`2025`) | `15 Februari 2026` | `15 Februari 2026` | **Tepat Waktu (`On-Time`)** | Dirilis lengkap format `CSV, XLSX, PDF` disertai metadata melekat. |
| Rekap Izin Pengelolaan Limbah B3 (`Triwulan II`) | `10 Juli 2026` | `17 Juli 2026` | **Tertunda `+7 hari`** | Surat pemberitahuan penundaan dipasang `8 Juli 2026` karena menunggu rekonsiliasi 2 izin baru (`2.3.2`). |

### 3. Cuplikan Matriks Reviu & Pemutakhiran Tahunan (`Level 4 -> Level 5`, `JA-07`)
- **Tanggal Rapat Reviu Tahunan:** `15 Desember 2026` (*Bukti terlampir: Undangan No. 005/DLH-Stat/2026 + Daftar Hadir 9 orang*).
- **Temuan Evaluasi (`Level 4`):** (1) Terjadi penundaan rilis `+7 hari` pada Triwulan II akibat telat serah data bidang perizinan; (2) `2` permintaan pengguna dari Bappeda meminta data terpilah jenis sampah organik/anorganik (`2.1.1`).
- **Tindak Lanjut Pemutakhiran Nyata (`Level 5`):** (1) Memajukan tanggal *cut-off* pengumpulan internal pada *SOP Penyedia Data (`2.3.1`)* dari tanggal 5 menjadi tanggal 2 akhir triwulan; (2) Memperbarui *dummy table* versi 2027 menambah kolom klasifikasi organik/anorganik sesuai `SDSN`.

---

## Bagian D: Latihan Terbimbing & Cek Cepat (*Apply + Retrieval*)

### Latihan 1: Penolakan Data di *Portal SDI*
*Diskominfo* selaku *Walidata Daerah* menemukan sebuah dinas mengunggah angka kemiskinan daerah ke situs web pribadinya dengan format berbeda dari yang dikirim ke *Portal SDI Daerah* serta belum melampirkan *Metadata Variabel* maupun *Metadata Indikator*. Langkah tepat apa yang wajib dilakukan oleh: (a) *Diskominfo*, dan (b) *Dinas Produsen Data*?

### Latihan 2: Mengatasi Kebuntuan Level 3 -> Level 4/5 (`M-13`)
Pada evaluasi EPSS tahun lalu, Dinas Perhubungan telah memiliki seluruh SOP kualitas data yang bagus (`Level 3`), namun tetap diturunkan/tertahan dari klaim **Level 5** karena untuk indikator `2.1.1` (*Relevansi Data*) dan `2.4.3` (*Penyediaan Format Data*) tidak ada bukti evaluasi maupun perubahan tahun berikutnya. Dokumen konkret apa yang paling minimal harus disiapkan Dishub tahun ini?

### Latihan 3: Mengukur Ketepatan Waktu Tanpa `ARC`
Sebuah OPD mengklaim selalu merilis data tepat waktu karena "setiap diminta pimpinan selalu langsung dikumpulkan". Mengapa pernyataan lisan itu belum memenuhi kriteria **`2.3.2` (*Pemantauan Ketepatan Waktu Diseminasi*)**?

---

### Kunci Jawaban & Umpan Balik (`FT + FP + FR`)

| Latihan | Kunci Diagnosis & Umpan Balik (`FT + FP + FR`) |
|---|---|
| **Latihan 1** | **`[FT]` Koreksi Tugas:** Sesuai **`Modul 1 Gambar 5` (`Hal. 31`)** dan **`Modul 5 4.3.2` (`L471`)**, diseminasi data resmi daerah berlaku prinsip **pintu tunggal melalui Walidata (`Portal SDI`)** dan data harus sinkron bersama metadatanya (`6.1.1`). *Diskominfo* berhak **mengembalikan data** tersebut agar dinas memperbaiki kesesuaian SDI dan menarik/menyelaraskan versi web pribadi dengan Portal SDI; *Dinas* wajib menyamakan angka final dan melengkapi `MS-Keg/Var/Ind` sebelum rilis ulang. **`[FP]` Kaidah Proses:** Jalankan checklist sinkronisasi `6.1.1` dan serahkan lewat *Walidata Pendukung -> Diskominfo* sebelum memajang angka di situs internal dinas. **`[FR]` Refleksi:** Pernahkah situs web dinas Anda menampilkan angka yang berbeda versi dengan *Portal Satu Data* atau `SIPD-RI`? |
| **Latihan 2** | **`[FT]` Koreksi Tugas:** Aturan **`Modul 2 Bab 4` (`L751-857`)** mensyaratkan bukti **`reviu dan evaluasi minimal 1 (satu) kali dalam setahun`** (`Level 4`) ditambah bukti nyata **tindak lanjut pemutakhiran (`Level 5`)** berdasarkan hasil evaluasi tersebut. SOP statis dari 2 tahun lalu tanpa log reviu berhenti di Level 3. **`[FP]` Kaidah Proses:** Pakai templat `1`-halaman **`Berita Acara Reviu & Pemutakhiran Tahunan` (`JA-07`)**: kumpulkan survei/masukan Bappeda/pengguna (`2.1.1`) + cek kebutuhan format baru seperti `CSV/API` (`2.4.3`), catat dalam notulen berdaftar hadir, lalu terbitkan versi SOP/tabel terbarukan (`v2.0`). **`[FR]` Refleksi:** Kapan jadwal rapat evaluasi tahunan satu jam di OPD Anda akan dimasukkan ke kalender resmi tahun ini? |
| **Latihan 3** | **`[FT]` Koreksi Tugas:** Ketepatan waktu (*punctuality*) pada `2.3.2` (`Modul 2 L229, L795-801`) diukur dari kesesuaian rilis terhadap **jadwal rilis yang diumumkan sebelumnya (`ARC` / kalender rilis publik)**, disertai pemantauan rasio ketepatan dan informasi ketepatan waktu bagi pengguna (bukan sekadar reaksi mendadak saat diminta pimpinan). **`[FP]` Kaidah Proses:** Buat daftar tanggal rilis tahunan (`ARC`) di awal tahun (`JA-05`), unggah di situs OPD/Portal SDI, dan log tanggal aktual setiap kali rilis. **`[FR]` Refleksi:** Apakah publik/pengguna data di luar OPD Anda saat ini bisa melihat kapan tanggal rilis rutin tabel tahunan dinas Anda? |

---

## Bagian E: Tugas Tempat Kerja & Aksi *Coaching Clinic* (*Integrate*)

Tuntaskan berkas data OPD Anda dari `MOD-00..03` hingga menjadi **karya bukti dukung siap audit**:
1. Lakukan uji sinkronisasi **`6.1.1`** antara isi file `CSV/XLSX` bersih Anda dengan draf **`JA-03` (`MS-Keg/Var/Ind`)** dan pastikan berkas terarsip rapi (`2.4.1`).
2. Cantumkan data tersebut ke dalam tabel **`ARC` / Jadwal Rilis** instansi Anda (`2.3.2`).
3. Siapkan draf **`Berita Acara Reviu & Pemutakhiran Tahunan` (`JA-07`)** (boleh berupa draf agenda rapat evaluasi akhir tahun OPD Anda) untuk dibahas bersama *Walidata Diskominfo* atau *Pembina Data BPS* pada sesi *Coaching Clinic*.
