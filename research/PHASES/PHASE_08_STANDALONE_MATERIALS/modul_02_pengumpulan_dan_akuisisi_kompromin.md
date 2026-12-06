# MODUL 02: Tahap 2 SDI (Pengumpulan, Penertiban Format Masuk, & Audit Kelengkapan *Kompromin*: `4.4` + `Gate 2`)

Estimasi Beban Belajar: **`0.75 JP`** (`~35-40 menit`)  
Sasaran Peran: **`Tier 1` (Agen Statistik/Pengelola Data OPD), `Tier 2` (Walidata Pendukung)**  
Tujuan Pembelajaran: **`LO-06` & `LO-07`** (`PHASE_07`) | Miskonsepsi yang Diluruskan: **`M-05`, `M-06`, `M-07`**  
Indikator EPSS Terkait: **`1.3.1` (`7.00%` IPS)**, **`2.3.1`**, **`2.4.3`**, **`3.2.1` (`4.94%` IPS)**  
Alat Bantu Kerja: **`JA-04`** (*Daftar Periksa Tabel Rapi*) & **`JA-05`** (*Quality Gate Ringan Kompromin*)  
Rujukan `KNOWLEDGE_BASE/`: `domain_01_satu_data_indonesia.md`, `domain_02_kualitas_data_and_quality_gates.md`, `domain_03_proses_bisnis_statistik.md`; `PHASE_03/kompromin_vs_survey_workflows.md`.

---

## Bagian A: Masalah Nyata di Meja Kerja OPD (*Activate*)

> **Vignette Lapangan: "Rekap WhatsApp 14 UPTD" di Dinas Kesehatan**  
> Ibu Rina diminta mengumpulkan data *"Cakupan Imunisasi Dasar Lengkap Bayi per Puskesmas"*. Ia mengirim pesan ke 14 operator *Puskesmas*. Tiga hari kemudian, masuk 14 berkas dengan bentuk beraneka ragam:
> - **Puskesmas A:** Mengirim foto tabel cetak dalam bentuk `PDF` miring.
> - **Puskesmas B & C:** Menulis `"142 anak"` dan `"98%"` (angka bercampur teks) di satu sel Excel serta menggabungkan sel judul (`merge cells`) 3 baris.
> - **Puskesmas D & E:** Sibuk audit internal sehingga belum mengirim data sampai batas waktu. Ibu Rina tetap menjumlahkan 12 Puskesmas yang sudah masuk dan membiarkan baris Puskesmas D & E **kosong (dibaca Excel `= 0`)**.
>  
> Akibatnya: saat laporan disajikan ke Kepala Dinas dan diunggah ke portal, grafik kabupaten terlihat **anjlok tajam 18% dibanding bulan lalu**, memicu teguran mendadak, padahal penyakitnya bukan imunisasi turun, melainkan **2 Puskesmas belum melapor**!

---

## Bagian B: Peta Konsep & Aturan Wajib (*Supportive Information*)

### 1. Kesepakatan Jadwal & Alur Penyedia Data (`2.3.1`, `Modul 2 4.3.1`)
Pada *Kompromin*, data berasal dari unit internal (*Bidang, Seksi, UPTD, Puskesmas, Sekolah*) atau instansi mitra. Indikator **`2.3.1` (*Penjaminan Aktualitas Data*)** di `Modul 2` (`L785-793`) mensyaratkan adanya:
- **Kesepakatan/Prosedur Formal dengan Penyedia Data:** Surat edaran Kepala OPD, SOP internal, atau *Perjanjian Kerja Sama (PKS/MoU)* jika dari instansi luar yang mengatur tegas: **(a) waktu pengiriman (`cut-off date`)**, **(b) format file baku**, dan **(c) jalur pengiriman resmi** (bukan kirim acak lewat pesan pribadi yang rawan hilang saat staf berganti).
- **Pembekalan Singkat Pengisi Administrasi (`GSBPM 4.2` adapted):** Meski tidak memakai pewawancara survei, operator *UPTD/Bidang* wajib diberi panduan tertulis singkat (1 halaman) sebelum batas pengiriman agar mereka memakai definisi yang sama (misal: hanya menghitung imunisasi penduduk berdomisili kabupaten atau seluruh kunjungan faskes? Waspadai **`M-05`**: *jumlah kunjungan layanan tidak selalu sama dengan cakupan seluruh populasi riil!*).

### 2. Menertibkan Format Masuk (*Tidy Table* = Fondasi `1.3.1` & `2.4.3`, `M-07`)
Sebagian besar masalah interoperabilitas dan kegagalan olah data OPD disebabkan tabel yang disusun untuk **"enak dicetak"**, bukan **"siap dibaca sistem komputer"** (`Permenkominfo 1/2023`, `SRC-EPSS-01 L413-417`). Terapkan **`5` Hukum Tabel Rapi (`Tidy Data`, `JA-04`)** sejak pengumpulan dari *UPTD*:
1. **Hanya `1` Baris Judul Kolom (*Single Header Row*):** Judul laporan, nama dinas, dan tahun jangan ditaruh di sel A1-D3 sebagai bagian tabel data. Letakkan pada metadata atau lembar `README`, biarkan baris 1 tabel murni nama variabel (`kode_unit, nama_unit, periode, jumlah_sasaran, jumlah_imunisasi, satuan`).
2. **Dilarang Keras `Merge Cells` pada Data:** Jangan menggabungkan baris atau kolom di dalam badan tabel. Setiap baris wajib memiliki nilai lengkap di seluruh kolom identitasnya.
3. **Satu Sel Hanya Memuat Satu Jenis Nilai (`Angka Murni` Terpisah dari `Satuan`):** Tulis `142` (numerik), **bukan** `"142 anak"`; letakkan kata `"Orang"` atau `"Anak"` di kolom tersendiri bernama `satuan`.
4. **Dilarang Menyisipkan Baris Subtotal / Total di Tengah Badan Tabel:** Baris `JUMLAH TOTAL` membuat mesin/portal menghitung angka dua kali (*double counting*). Letakkan rumus total pada tampilan laporan/dashboard terpisah, bukan di tabel mentah pengumpulan.
5. **Gunakan Kode Wilayah / Unit Baku & Format Tanggal `ISO` (`YYYY-MM-DD`):** Memastikan penyatuan antar file berlangsung otomatis tanpa ketik ulang.

### 3. Langkah Kritis yang Sering Terlupa: Audit Kelengkapan Unit `4.4` & `Quality Gate 2` (`M-06`)
Di `Modul 3 Tabel 1`, langkah `4.4 Finalise collection` diringkas ke luar tabel, namun dalam `Modul 3 Bab 7 (L1402-1412)` **proses finalisasi pengumpulan tetap dievaluasi (`3.2.1`, bobot `4.94%` IPS)** dan `SRC-INT-03` menegaskan langkah inilah yang membedakan statistik administrasi andal dari angka palsu!
- **Aturan Wajib Membedakan Nol vs Kosong (`M-06`):** Buat kolom kendali `status_laporan_unit` berisi salah satu dari 3 kode wajib:
  - `LENGKAP` -> Unit melapor resmi (jika nilainya `0`, berarti **benar-benar nol kejadian**).
  - `BELUM_LAPOR` -> Unit belum menyerahkan data hingga tenggat (*missing unit*; **DILARANG keras menjumlahkan secara diam-diam seolah total kabupaten lengkap**!).
  - `TIDAK_BERLAKU` -> Variabel tidak relevan di unit tersebut (misal pelabuhan laut pada kecamatan pegunungan).
- **Menerapkan `Quality Gate 2` (*Selama & Akhir Pengumpulan*, `Modul 2 L539-610` disederhanakan untuk *Kompromin*):**

| Ukuran Kualitas `Gate 2` | Lampu Hijau (Aman Lanjut Olah) | Lampu Kuning (Perlu Kejaran / Catatan) | Lampu Merah (Tahan Agregasi Publik) |
|---|---|---|---|
| **A. Kelengkapan Penyedia (`4.4`)** | **`100%`** seluruh unit/UPTD melapor lengkap tepat tenggat (`0` status `BELUM_LAPOR`). | **`90%` s.d. `<100%`** unit melapor; ada rencana kejar susulan berjangka pendek. | **`< 90%`** unit melapor **atau** unit penyumbang proporsi besar absen. **Aksi:** *Sign-off Person* tahan publikasi angka total & wajib kejar unit. |
| **B. Kepatuhan Format & Panduan (`4.2`)** | **`0%`** berkas melanggar format tabel rapi / panduan definisi. | **`<= 20%`** berkas masih perlu penyesuaian minor (misal salah tanggal/spasi) dan segera dibenahi operator unit. | **`> 20%`** berkas masuk berupa PDF pindai, *merge cells*, atau beda definisi. **Aksi:** Kembalikan berkas ke unit sumber disertai lembar panduan `JA-04`. |

---

## Bagian C: Contoh Kerja Terpandu (Audit Penerimaan 6 *Puskesmas*) (*Demonstrate*)

### Kondisi Masuk (*Before*: Berantakan & Menyesatkan)
- *Puskesmas A (kode 01):* kirim file Excel dengan judul `LAPORAN IMUNISASI` di `A1:D2` (*merged*), isi sel `120 bayi`.
- *Puskesmas B (kode 02):* kirim file rapi (`85`).
- *Puskesmas C (kode 03):* mengirim nilai `0` disertai keterangan resmi *"memang tidak ada kasus baru bulan ini"*.
- *Puskesmas D (kode 04):* **belum mengirim** hingga tenggat.
- *Puskesmas E (kode 05):* kirim file `PDF` pindai tabel buram.
- *Puskesmas F (kode 06):* mengirim file rapi (`110`) tetapi menyertakan baris `TOTAL = 110` di baris paling bawah.

### Hasil Perbaikan Terstruktur (*After*: Siap Masuk Tahap 3 `Pemeriksaan`)

**1. Tabel Akuisisi Bersih (`Tidy Table`):**

| kode_unit | nama_unit | periode | jumlah_sasaran_bayi | jumlah_imunisasi_lengkap | satuan | status_laporan_unit |
|---|---|---|---|---|---|---|
| `PKM-01` | Puskesmas A | `2026-05` | `130` | `120` | Bayi | `LENGKAP` *(teks "bayi" dipisah ke kolom satuan)* |
| `PKM-02` | Puskesmas B | `2026-05` | `95` | `85` | Bayi | `LENGKAP` |
| `PKM-03` | Puskesmas C | `2026-05` | `40` | `0` | Bayi | `LENGKAP` *(nol riil terkonfirmasi)* |
| `PKM-04` | Puskesmas D | `2026-05` | `NULL` | `NULL` | Bayi | `BELUM_LAPOR` *(jangan isi angka 0!)* |
| `PKM-05` | Puskesmas E | `2026-05` | `NULL` | `NULL` | Bayi | `DIKEMBALIKAN_FORMAT_PDF` *(minta kirim ulang CSV/XLSX)* |
| `PKM-06` | Puskesmas F | `2026-05` | `118` | `110` | Bayi | `LENGKAP` *(baris TOTAL dihapus)* |

**2. Keputusan `Quality Gate 2`:**
- Unit berstatus `LENGKAP` yang sah = `4 dari 6 unit` (**`66.7%`**, di bawah batas toleransi `< 90%`).
- Berkas cacat format (`PDF` pindai + teks di sel + baris total) = `3 dari 6 unit` (**`50%`**).
- **Keputusan:** **LAMPU MERAH!** Pengelola Gate (Ibu Rina) melaporkan status ke *Walidata Pendukung* (`Sign-off Person`) untuk mengejar `PKM-04` & `PKM-05` selama `2x24 jam` sebelum data dibawa ke Tahap Pemeriksaan (`MOD-03`). **Angka total kabupaten TIDAK boleh diterbitkan sebagai total resmi pada kondisi `66.7%` ini!**

---

## Bagian D: Latihan Terbimbing & Cek Cepat (*Apply + Retrieval*)

### Latihan 1: Menghindari Jebakan "Nol Palsu" (`M-06`)
Pada rekap bulanan kasus DBD dari `10` kecamatan, Kecamatan IX tidak mengirim laporan karena jaringan internet kantor camat putus. Staf dinas tetap menghitung total `9` kecamatan (`270` kasus) dan menulis angka Kecamatan IX sebagai `0` agar tabelnya tidak kosong saat diekspor ke Portal SDI. Apa dampak teknis dari tindakan tersebut, dan bagaimana solusi benarnya menurut `GSBPM 4.4` dan `Gate 2`?

### Latihan 2: Mengaudit Bias Sumber Administrasi (`M-05`)
Dinas Koperasi melaporkan jumlah UMKM di Kabupaten Y sebanyak `1.250 unit` berdasarkan daftar pemohon Surat Keterangan Usaha / NIB yang masuk ke sistem dinas sepanjang tahun ini, lalu memberi judul tabel: **"Jumlah Seluruh UMKM Riil di Kabupaten Y Tahun 2026"**. Apa kekeliruan konseptual judul tersebut, dan bagaimana perbaikannya pada panduan unit/metadata?

### Latihan 3: Menolak Input Tidak Interoperabel (`1.3.1`, `2.4.3`)
Seorang kepala bidang mendesak agar laporan rutin dari `20` kelurahan tetap dikumpulkan lewat foto WhatsApp supaya cepat lalu staf sekretariat yang mengetik ulang ke Excel. Mengapa alur ini berisiko gagal secara kualitas dan melanggar prinsip `MOD-02`?

---

### Kunci Jawaban & Umpan Balik (`FT + FP + FR`)

| Latihan | Kunci Diagnosis & Umpan Balik (`FT + FP + FR`) |
|---|---|
| **Latihan 1** | **`[FT]` Koreksi Tugas:** Mengisi `0` untuk unit yang belum melapor menyamakan **tidak ada kejadian (`true zero`)** dengan **data hilang (`missing unit`)**. Hasil agregat `270` tampak turun palsu (**error cakupan / non-response error** pada `2.2.1`), sekaligus merusak keterbandingan waktu (`2.5.1`). **`[FP]` Kaidah Proses:** Pisahkan nilai kosong (`NULL`/`BELUM_LAPOR`) pada kolom status `GSBPM 4.4` (`Gate 2` di `JA-05`). Karena `9/10 = 90%` (*Lampu Kuning*), lakukan kejaran ke Kec. IX lewat telepon/luring sebelum rilis, atau jika terpaksa rilis awal, publikasikan angka sementara dengan catatan cakupan eksplisit (*"9 dari 10 kecamatan, Kec. IX menyusul"*). **`[FR]` Refleksi:** Pada tabel rekap bulanan di OPD Anda, apakah ada sel kosong yang selama ini otomatis terjumlah atau berubah menjadi angka `0`? |
| **Latihan 2** | **`[FT]` Koreksi Tugas:** Register izin/NIB hanya menangkap **UMKM yang mendaftar/mengurus izin administratif**, bukan seluruh populasi UMKM riil (termasuk usaha mikro informal yang belum mengurus izin). Judul tersebut menyesatkan (*concept-definition drift*). **`[FP]` Kaidah Proses:** Sesuaikan konsep/definisi pada `MS-Kegiatan` (`MOD-01`) dan `Panduan Pengisi (4.2)` menjadi **"Jumlah UMKM Terdaftar / Penerima Izin Usaha pada Sistem Dinas"** serta jelaskan keterbatasan cakupan ini pada catatan metadata agar selaras dengan indikator `2.2.1` & `2.4.1`. **`[FR]` Refleksi:** Periksa judul tabel dinas Anda: apakah judulnya menjanjikan kondisi "seluruh kabupaten" padahal datanya hanya berasal dari pendaftar layanan? |
| **Latihan 3** | **`[FT]` Koreksi Tugas:** Mengetik ulang dari foto WhatsApp memperbesar risiko salah ketik (*measurement/processing error*), menghabiskan waktu staf yang sudah terkena *rangkap tugas*, menghilangkan jejak bukti penerimaan resmi (`3.2.1`), serta menyulitkan pembinaan kepatuhan format ke unit pelapor. **`[FP]` Kaidah Proses:** Tetapkan satu templat `XLSX/CSV` datar standar (`JA-04`) dan satu saluran kirim resmi (*email dinas / folder bersama / formulir e-walidata*), didukung surat jadwal penyedia data (`2.3.1`). **`[FR]` Refleksi:** Berapa menit/jam yang habis tiap bulan di unit Anda hanya untuk mengetik ulang kiriman foto atau PDF dari bawahan? |

---

## Bagian E: Tugas Tempat Kerja & Aksi *Coaching Clinic* (*Integrate*)

Terapkan langsung pada berkas data OPD Anda dari `MOD-01`:
1. Bersihkan templat masuknya mengikuti **`5` Hukum Tabel Rapi (`JA-04`)** hingga bebas `merge cells`, bebas teks dalam angka, dan bebas baris total di tengah tabel.
2. Tambahkan kolom `status_laporan_unit` (`LENGKAP`, `BELUM_LAPOR`, `TIDAK_BERLAKU`) serta siapkan tabel **Audit Kelengkapan `4.4` (`Gate 2`, `JA-05`)**.
3. Jika berkas Anda berasal dari `UPTD/Kecamatan/Bidang`, simpan bukti pengiriman jadwal/panduan singkat (`1` halaman surat/WA resmi + daftar hadir pengarahan jika ada) ke map *eviden* **`3.2.1`** dan **`2.3.1`**.
