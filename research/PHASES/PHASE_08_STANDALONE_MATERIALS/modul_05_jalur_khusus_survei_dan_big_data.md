# MODUL 05: Cabang Khusus (Penyelenggaraan *Survei* Statistik Sektoral & Pengenalan Pemanfaatan *Big Data* `5.3.3`)

Estimasi Beban Belajar: **`1.0 JP`** (`~45-50 menit`)  
Sasaran Peran: **OPD Pelaksana *Survei* Sampel atau Rintisan *Big Data* (`Tier 1`, `Tier 2`, `Tier 3`)** *(OPD yang 100% hanya melaksanakan Kompromin boleh melewati modul cabang ini sesuai rute `MOD-00`)*  
Tujuan Pembelajaran: **`LO-13` & `LO-14`** (`PHASE_07`) | Miskonsepsi yang Diluruskan: **`M-03`, `M-04`**  
Indikator EPSS Terkait: **`2.2.1`** (*sampling error* metadata), **`3.1.2`**, **`3.1.3`**, **`3.2.1`**, **`3.3.1`**, **`5.2.1` (`3.96%` IPS)**, **`5.3.3`**  
Alat Bantu Kerja: **`JA-01`** (*Alur ROMANTIK Survei*) & **`JA-07`** (*Audit 5 Syarat Big Data*)  
Rujukan `KNOWLEDGE_BASE/`: `domain_03_proses_bisnis_statistik.md`, `domain_05_sistem_statistik_nasional.md`; `PHASE_03/kompromin_vs_survey_workflows.md`.

---

## Bagian A: Masalah Nyata di Meja Kerja OPD (*Activate*)

> **Vignette Lapangan: "Survei UMKM di Loket Dinas & Wacana Big Data Media Sosial"**  
> Tahun ini, Dinas Koperasi & UMKM diminta Bappeda mengukur **rata-rata omzet bulanan UMKM** seluruh kabupaten karena data izin NIB tidak mencatat nilai omzet. Karena tidak mungkin mendata seluruh `2.400` UMKM terdaftar, dinas berencana melakukan **Survei**.  
> Di saat bersamaan, Kepala Dinas meminta staf mengolah ulasan wisatawan di media sosial sebagai proyek rintisan **Big Data** pariwisata/UMKM.  
>  
> Masalah muncul saat rapat: staf menanyakan kuesioner hanya kepada 50 pedagang yang kebetulan datang ke kantor dinas (*convenience*), tidak mengurus `ROMANTIK`, memakai pertanyaan ganda yang membingungkan, lalu pada penilaian EPSS mengklaim inovasi Big Data hanya bermodal beberapa grafik dari tangkapan layar aplikasi gratis tanpa SOP maupun tim evaluasi.

---

## Bagian B: Peta Konsep & Aturan Wajib (*Supportive Information*)

### 1. Syarat Tambahan Wajib Saat OPD Melaksanakan *Survei* (`PP 51/1999`, `5.2.1`)
Berbeda dari *Kompromin*, saat OPD melakukan **Survei** (mengumpulkan data primer dari sebagian sampel populasi untuk menaksir kondisi keseluruhan), berlaku **empat kewajiban tambahan mutlak**:
1. **Wajib Hukum `ROMANTIK` Sebelum Lapangan (`PP 51/1999 Ps. 26`, `Modul 3 L586`, `Modul 5 L333-375`):** Ajukan rancangan kegiatan (`FS3`) melalui `romantik.web.bps.go.id` / `pst.bps.go.id` (ke BPS Kab/Kota jika wilayah `1` kab/kota; BPS Prov jika lintas kab/kota dalam `1` provinsi; BPS Pusat jika lintas provinsi atau instansi vertikal pusat di daerah), tunggu surat rekomendasi BPS, cantumkan nomor rekomendasi pada kuesioner, dan kirimkan hasilnya ke BPS setelah selesai.
2. **Kerangka Sampel (*Sampling Frame*, `GSBPM 2.4 & 4.1`, `Modul 3 L868-872`):** Siapkan daftar seluruh unit populasi yang mutakhir (*List Frame*, misal direktori 2.400 UMKM aktif atau daftar rumah tangga) atau peta wilayah blok sensus (*Area Frame* untuk tahap 1 survei wilayah bertahap). Kerangka yang usang/bolong menyebabkan ***coverage error*** (`Modul 2 L225`).
3. **Memilih Metode Sampling Secara Sadar (`Modul 3 Tabel 6, L910-944`):**
   - **Probabilistik (Setiap unit punya peluang terpilih > 0 dan terukur):**
     - *Simple Random Sampling (SRS):* Acak sederhana dari daftar populasi homogen.
     - *Systematic Sampling:* Mengambil tiap kelipatan interval `k = N/n` sesudah menentukan angka acak awal.
     - *Probability Proportional to Size (PPS):* Peluang terpilih sebanding ukuran unit (`Measure of Size`, misal jumlah rumah tangga per desa atau omzet perusahaan).
   - **Non-Probabilistik (*Accidental/Convenience*, *Quota*, *Purposive*):** Memilih responden yang kebetulan ditemui, memenuhi kuota cepat, atau sesuai pertimbangan subjektif. **Peringatan Tegas `Modul 3 (L940-944)`:** Metode non-probabilistik **TIDAK DAPAT menghitung *sampling error* dan TIDAK SAH dipakai menggeneralisasi angka untuk mewakili seluruh populasi kabupaten!**
4. **Menentukan Ukuran Sampel Secara Sehat (*Formula Yamane 1967*, Terverifikasi Bebas Rusak OCR):**
   *(Catatan Audit `PHASE_04`: Teks Markdown `Modul 3 L884-904` mengalami kerusakan penyalinan rumus matematika OCR PDF. Persamaan baku `Yamane (1967)` yang dirujuk pada `Modul 3 L888` adalah sebagai berikut):*
   $$n = \frac{N}{1 + N \cdot e^2}$$
   di mana `N` = total unit dalam populasi sasaran, dan `e` = batas toleransi kesalahan (*margin of error* yang ditetapkan, `Modul 3 L878` menyebut rentang lazim `MoE 5% - 10%` pada selang kepercayaan `95%`, serta batas atas `MoE relatif 20%`). Hasil `n` masih perlu dibagi perkiraan tingkat respons (`r`, misal `0.90`) agar kecukupan sampel tetap aman bila ada responden menolak diwawancarai!

### 2. Merancang Kuesioner, Uji Validitas-Reliabilitas (`3.3.1`, `3.3.3`), & Pelatihan Petugas (`4.2`)
Mengikuti `Modul 3 Bab 3.3.1 - 4.3 (L964-1085)`:
- **6 Aturan Emas Menulis Pertanyaan Kuesioner (`L972-996`):** Hindari (1) *pertanyaan ganda* (*double-barreled*, dua hal dalam satu kalimat), (2) *pertanyaan mengarahkan* (*leading*), (3) *pertanyaan sensitif* tanpa kalimat pengantar netral, (4) *kata-kata mengintimidasi*, (5) *lupa referensi waktu (*time reference*)* (misal "sebulan terakhir" vs "setahun terakhir"), dan (6) *tidak menyertakan alur loncat (`skip pattern`)* untuk pertanyaan bersyarat.
- **Uji Coba Lapangan (*Pilot Test* `3.3.3`):** Sebelum survei penuh, uji instrumen dan aplikasi (`CAPI/PAPI/swacacah`) pada sekelompok kecil responden di luar sampel utama guna memeriksa **validitas** (apakah pertanyaan tepat mengukur maksud) dan **reliabilitas** konsistensi (`Singarimbun & Effendi, 1982`, `L1012-1026`).
- **Pelatihan Petugas (`4.2`, `L1060-1066`):** Wajib melatih pencacah (bukan sekadar kirim PDF buku pedoman!), meliputi simulasi wawancara (**role-play**) dan **uji pemahaman pasca-pelatihan** guna menekan *measurement error*.

### 3. Penimbang (`Weight` `5.1.3`) & Ukuran Presisi Estimasi (`5.1.4`, `2.2.1`)
Berbeda dari *Kompromin* yang menjumlahkan seluruh populasi register, hasil sampel survei wajib diolah dengan prinsip berikut (`Modul 3 L1112-1192`):
- **Penimbang (*Sampling Weight* `w`):** Secara dasar `w = 1 / f` (kebalikan dari peluang terpilihnya responden), lalu disesuaikan dengan tingkat non-respons (`w_nr`) dan kalibrasi populasi (*post-stratification*) agar hasil sampel mencerminkan jumlah populasi sebenarnya.
- **4 Ukuran Presisi yang Wajib Dipantau & Dinyatakan di Metadata (`2.2.1`, `Modul 2 L779`, `Modul 3 L1150-1192`):**
  1. **Standard Error (`SE`):** Ukuran variasi kesalahan penaksiran akibat mengambil sampel (*pedoman praktis Modul 3 L1176: jaga agar `SE <= 5%` dari nilai estimasi*).
  2. **Relative Standard Error (`RSE` / `CV`):** Rasio `SE` terhadap nilai taksiran dalam persen (semakin kecil `RSE`, semakin andal estimasi; nilai `RSE` tinggi memberi sinyal estimasi tidak presisi untuk level kecamatan kecil).
  3. **Confidence Interval (`CI 95%`):** Rentang keyakinan letak nilai populasi sebenarnya.
  4. **Design Effect (`Deff`, `Kish, 2005`):** Rasio varians rancangan sampel kompleks terhadap `SRS` (penting saat menghitung kecukupan sampel survei klaster bertahap).

### 4. Pemanfaatan *Big Data* (`Cara Lain`, Indikator EPSS `5.3.3`)
Indikator **`5.3.3` (*Pemanfaatan Big Data*, `Modul 5 Bab 4.3.3, Hal. 33-34, L473-490`)** menilai kesiapan instansi mengolah sumber data modern (*UN GWG March 2014*: data ponsel, citra satelit, transaksi e-commerce, media sosial, sensor lalu lintas). Agar **diakui pada penilaian EPSS**, OPD tidak boleh sekadar menampilkan tangkapan layar media sosial, melainkan wajib memenuhi **`5` syarat kumulatif**:
1. Tersedia **kebijakan resmi** K/L/D/I yang mengatur pemanfaatan/pengembangan *Big Data*;
2. Tersedia **SOP/pedoman teknis** baku pemrosesan & metodologi *Big Data*;
3. Tersedia **unit/fungsi/tim khusus** pengelola *Big Data*;
4. Tersedia **laporan evaluasi dan penjaminan kualitas** hasil pemanfaatan *Big Data* (mengantisipasi bias representasi pengguna platform);
5. Tersedia **hasil/produk statistik *Big Data*** yang dipublikasikan untuk umum, plus bukti **reviu dan evaluasi berkala** serta tindak lanjut perbaikannya (`L489`).

---

## Bagian C: Contoh Kerja Terpandu (Merancang Survei Omzet UMKM `N = 2.400`) (*Demonstrate*)

Dinas Koperasi & UMKM kini memperbaiki rancangannya sebelum turun lapangan:
1. **Memilih Desain Probabilistik:** Alih-alih mewawancarai 50 pengunjung loket (*accidental/convenience*), Dinas memakai daftar seluruh `N = 2.400` UMKM terdaftar di basis data perizinan sebagai ***List Frame*** (`4.1`) dan menarik sampel memakai ***Simple Random Sampling (SRS)*** (atau *Stratified SRS* menurut kecamatan).
2. **Menghitung Ukuran Sampel (*Yamane 1967* + Antisipasi Non-Respons):**
   - Ditetapkan toleransi error `e = 0.05` (`5%` pada kepercayaan `95%`):
     $$n_0 = \frac{2.400}{1 + 2.400 \cdot (0.05)^2} = \frac{2.400}{1 + 6.0} = 342.86 \approx 343 \text{ UMKM}$$
   - Antisipasi tingkat respons `r = 90%` (`0.90`): `n_akhir = 343 / 0.90 = 381.1 -> 382 responden`.
3. **Memperbaiki Pertanyaan Ganda (*Before -> After*):**
   - *Before (Salah):* `"Apakah usaha Anda memiliki rekening bank dan mencatat pembukuan rutin bulanan?"` *(menggabungkan dua variabel berbeda! Jika ya untuk bank tapi tidak untuk pembukuan, responden bingung).*
   - *After (Benar):* Pecah menjadi 2 butir terpisah lengkap dengan referensi waktu:
     - `Q1:` *"Apakah usaha Anda saat ini memiliki rekening bank atas nama usaha/pemilik untuk transaksi usaha?"* (`1. Ya / 2. Tidak`)
     - `Q2:` *"Selama **3 bulan terakhir**, apakah usaha Anda membuat catatan pemasukan dan pengeluaran secara rutin?"* (`1. Ya / 2. Tidak`)
4. **Pengajuan `ROMANTIK` & Penyiapan Metadata Presisi:** Ajukan `FS3` ke **BPS Kabupaten/Kota** (`3-4` minggu sebelum pencacahan), cantumkan Nomor Rekomendasi pada kuesioner cetak/CAPI, latih 10 petugas melalui *role-play*, dan sertakan hasil **`RSE` & `CI 95%`** pada metadata indikator `2.2.1` di `INDAH` saat publikasi!

---

## Bagian D: Latihan Terbimbing & Cek Cepat (*Apply + Retrieval*)

### Latihan 1: Memilih Metode Sampling (`3.2.6`)
Untuk menilai kepuasan pengunjung objek wisata kabupaten, seorang staf menyarankan *"mewawancarai 200 pengunjung pertama yang mau berhenti di pintu gerbang hari Minggu saja agar tidak butuh daftar populasi."* Jika hasil survei tersebut hendak diklaim mewakili kepuasan **seluruh wisatawan kabupaten sepanjang tahun**, apakah klaim itu sah secara metodologi `Modul 3`? Mengapa?

### Latihan 2: Mengaudit Pertanyaan Kuesioner (`3.3.1`)
Temukan **dua kesalahan penulisan kuesioner** pada kalimat berikut: *"Berapa kali Bapak/Ibu mengalami penolakan pelayanan yang menyebalkan di loket puskesmas?"*

### Latihan 3: Mengaudit Klaim `5.3.3` *Big Data*
Dalam dokumen pengisian `SIMBATIK`, sebuah dinas mengklaim **Level 4** pada indikator `5.3.3` (*Pemanfaatan Big Data*) dengan melampirkan dashboard *monitoring* sentimen komentar warga di Instagram yang dibuat vendor aplikasi beserta tangkapan layar undangan rapat peluncuran. Apa saja bukti wajib yang masih hilang agar klaim tersebut sah?

---

### Kunci Jawaban & Umpan Balik (`FT + FP + FR`)

| Latihan | Kunci Diagnosis & Umpan Balik (`FT + FP + FR`) |
|---|---|
| **Latihan 1** | **`[FT]` Koreksi Tugas:** **Tidak sah** untuk inferensi populasi kabupaten sepanjang tahun. Wawancara pengunjung hari Minggu di satu titik merupakan **Non-Probability Sampling (*Accidental/Convenience*)**. Sesuai **`Modul 3 Tabel 6` (`L940-944`)**, teknik non-probabilistik **tidak dapat menghitung *sampling error*** dan bias waktu/tempat (`hari Minggu` sangat berbeda dari hari kerja), sehingga tidak boleh digeneralisasi ke populasi tahunan. **`[FP]` Kaidah Proses:** Jika ingin menyimpulkan kondisi seluruh pengunjung, gunakan jadwal hari kerja + akhir pekan teracak (*time-location probability sampling*) atau batasi klaim judul & metadata secara jujur pada *"pengunjung akhir pekan yang diwawancarai"* (`2.2.1`). **`[FR]` Refleksi:** Pernahkah survei singkat OPD Anda menarik kesimpulan umum kabupaten dari sampel sukarela atau tautan Google Form terbuka yang dibagikan di grup WhatsApp? |
| **Latihan 2** | **`[FT]` Koreksi Tugas:** Terdapat sedikitnya **tiga cacat `3.3.1` (`Modul 3 L972-996`)**: (1) kata *"yang menyebalkan"* bersifat **mengarahkan & bermuatan emosi (*leading*)**; (2) menanyakan *"mengalami penolakan pelayanan"* secara langsung berisiko **sensitif/memancing bias** tanpa pengantar netral; dan (3) **tidak mencantumkan referensi waktu (*time reference*)** yang jelas (*dalam 1 bulan terakhir? 1 tahun terakhir?*). **`[FP]` Kaidah Proses:** Perbaiki menjadi kalimat netral berbatas waktu: *"Dalam 6 bulan terakhir, pernahkah Bapak/Ibu mengalami penundaan atau tidak terpenuhinya permohonan layanan di loket Puskesmas?"* diikuti pertanyaan jumlah kali. **`[FR]` Refleksi:** Periksalah 3 pertanyaan survei terakhir OPD Anda terhadap daftar periksa 6 aturan penulisan pertanyaan. |
| **Latihan 3** | **`[FT]` Koreksi Tugas:** Menurut **`Modul 5 Bab 4.3.3` (`L473-490`)**, untuk memenuhi standar `5.3.3` secara utuh, dinas wajib menunjukkan **`5` syarat kumulatif** ditambah **reviu dan evaluasi berkala**: (1) **kebijakan resmi** pemanfaatan Big Data, (2) **SOP/pedoman teknis** pengolahan/validasi, (3) **SK tim/unit pengelola** khusus, (4) **laporan evaluasi & penjaminan kualitas (*QA*)** (misal menilai bias sampel pengguna media sosial), dan (5) produk output publik + catatan reviu berkala. Dashboard vendor saja tanpa kebijakan, SOP, tim, dan laporan QA akan jatuh saat verifikasi `TPB`. **`[FP]` Kaidah Proses:** Cek matriks `JA-07` khusus indikator `5.3.3` sebelum mengklaim kematangan di `SIMBATIK`. **`[FR]` Refleksi:** Jika daerah Anda memiliki inisiatif *smart city* / *Big Data*, apakah SOP dan laporan *QA*-nya sudah terdokumentasi resmi? |

---

## Bagian E: Tugas Tempat Kerja (*Integrate*)

Jika OPD Anda berencana menjalankan survei atau kajian berbasis sampel tahun ini, terapkan daftar periksa `4` langkah sebelum hari-H pencacahan:
1. Uji rancangan Anda pada alur **`JA-01`**: siapkan kerangka sampel, formula ukuran sampel + antisipasi *non-response*, serta kuesioner bebas bias (`3.3.1`), lalu daftarkan ke **`ROMANTIK`** (BPS Kab/Kota/Prov/Pusat sesuai cakupan) minimal `2-4` minggu sebelum lapangan.
2. Siapkan sesi **`role-play` latihan petugas** + uji coba instrumen (`3.3.3`) serta simpan daftar hadir & evaluasi uji cobanya untuk bukti dukung `3.1.3` & `3.2.1`.
