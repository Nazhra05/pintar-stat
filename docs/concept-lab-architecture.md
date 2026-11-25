# Catatan Arsitektur Pembelajaran: Concept-First Learning & Concept Lab

Tanggal: 2026-11-25
Status: Catatan rujukan hipotesis desain pembelajaran (akan diuji pada tahap `P-02a` dan `P-02b` setelah kerangka luar aplikasi terbentuk).

Dokumen ini menyimpan arah pedagogi dan pola interaksi *reusable* yang dirumuskan pemilik untuk PINTAR-STAT agar konsep dasar statistik sektoral benar-benar "duduk" secara intuitif pada agen statistik OPD (usia rata-rata 35-40 tahun), tidak monoton seperti kuis kartu berulang, dan tidak membengkak biaya produksinya.

---

## 0. Konteks Lapangan & Batas Acuan (Temuan Diskusi & Petugas PSS)
1. **Kurangnya kesadaran akan data dan statistik:** di lapangan, persoalan bukan hanya soal teknis pengisian format, melainkan masih rendahnya kesadaran tentang pentingnya data dan statistik yang rapi, terstandar, dan dapat dipertanggungjawabkan dalam kerja pemerintahan sehari-hari.
2. **Konsep dasar belum "duduk":** banyak agen statistik sektoral (usia rata-rata 35-40 tahun) masih belum menguasai konsep dasar secara intuitif; penyampaian ala buku dibacakan atau kuis kartu berulang membuat cepat bosan dan lupa.
3. **Minim dokumentasi saat review:** menurut petugas PSS BPS, pada review triwulanan maupun tahunan banyak OPD sebenarnya sudah menjalankan aktivitas data, tetapi tidak mendokumentasikan prosesnya (metadata, kebutuhan data, validasi, jadwal rilis).
4. **Variasi kasus antar-OPD:** setiap OPD punya karakteristik data dan kasus kerja berbeda, sehingga pendekatan *concept-first* lintas-OPD jauh lebih skalabel daripada membuat simulasi teknis mendalam terpisah untuk tiap dinas.
5. **Batas acuan KAM & PRD:** KAM 2 JP (`docs/kurikulum/`) dan `PRD.md` adalah acuan awal yang masih fleksibel (belum sepenuhnya matang); perancangan pengalaman belajar tidak boleh terlalu terpaku pada struktur birokratis KAM maupun menumpahkan seluruh isi PRD ke layar pertama.

---

## 1. Pemisahan 3 Dimensi Desain
Desain pembelajaran dipisahkan menjadi tiga hal independen agar dapat dikombinasikan secara fleksibel:
1. **Learning principle:** bagaimana pengguna memahami konsep secara intuitif.
2. **Interaction mechanic:** apa yang dilakukan pengguna pada layar.
3. **Content structure:** konsep apa yang sedang dipelajari.

---

## 2. Satu Learning Loop Standar (Bukan Satu Jenis Permainan)
Setiap *Concept Lab* mengikuti satu siklus berpikir yang konsisten (fleksibel jumlah layarnya; yang *reusable* adalah pola berpikirnya, bukan layout kaku 5 layar):

| Tahap | Tujuan Kognitif | Contoh |
|---|---|---|
| **01 · Trigger** | Buat pengguna merasakan adanya sesuatu yang belum dipahami atau ambigu tanpa definisi terlebih dahulu. | "Mengapa dua angka ini tidak bisa dibandingkan?" atau tabel angka tanpa satuan/periode. |
| **02 · Explore** | Pengguna melakukan tindakan sederhana terhadap objek belajar (memanipulasi, memilih, mengurutkan, membandingkan, mengamati). | Memasang elemen konteks, mengubah parameter cakupan, membuka lapisan catatan. |
| **03 · Observe** | Pengguna melihat konsekuensi langsung dari tindakan atau perubahan yang dilakukan (visual, hasil, kondisi, penjelasan). | Ambiguitas berkurang, tabel/grafik berubah, dampak 6 bulan kemudian terlihat. |
| **04 · Understand** | Konsep, istilah, dan prinsip formal diperkenalkan untuk menamai apa yang baru saja diamati. | Definisi metadata, variabel, atau prinsip dokumentasi muncul setelah dialami. |
| **05 · Transfer** | Pengguna menghadapi contoh baru dengan bentuk/konteks berbeda untuk menguji apakah prinsip benar-benar dipahami. | Setelah belajar Metadata di tabel, temukan informasi hilang pada grafik atau catatan administrasi baru. |

---

## 3. Library 6 Interaction Archetypes (Dibatasi untuk Efisiensi MVP)

| Archetype | Fokus | Ideal untuk Konsep | Mekanik Contoh |
|---|---|---|---|
| **A. Manipulate** | *Intuition* | Variabel & karakteristik observasi, pengaruh cakupan, hubungan periode dan nilai, perubahan definisi indikator | Slider, toggle, parameter adjustment, diagram interaktif |
| **B. Reveal** | *Discovery* | Metadata, definisi operasional, sumber data, dokumentasi | Reveal layers, uncover, progressive disclosure, info tersembunyi |
| **C. Compare** | *Contrast* | Data vs metadata, statistik vs data mentah, sensus vs survei, data primer vs sekunder, kualitas vs kelengkapan | Side-by-side, switch, compare cards, kontras visual |
| **D. Construct** | *Build* | Komponen metadata, tahapan penyelenggaraan, struktur pengumpulan data, relasi konsep-indikator-variabel | Matching, assembly, ordering, diagram construction |
| **E. Diagnose** | *Problem solving* | Anomali data, inkonsistensi metadata, salah satuan, klasifikasi keliru, dokumentasi tidak memadai | Find the error, inspect, flag, correct |
| **F. Predict** | *Reasoning* | Dampak perubahan cakupan, ketidaksesuaian periode, definisi berbeda, pemilihan sumber data | Prediction, simulation, hypothesis, reveal outcome |

**Prinsip anti-monoton:** Satu konsep tidak harus memakai satu archetype saja; satu *Concept Lab* dapat menggabungkan beberapa archetype lintas tahap *Learning Loop*:
- **Metadata:** `Reveal` (Trigger) -> `Construct` (Explore) -> `Compare` (Observe) -> Formal (Understand) -> `Diagnose` (Transfer).
- **Variabel:** `Compare` (Trigger) -> `Manipulate` (Explore) -> `Predict` (Observe) -> Formal (Understand) -> `Classify` / variasi `Construct` (Transfer).
- **Dokumentasi:** `Compare` (Trigger) -> `Reveal` (Explore) -> `Predict` (Observe) -> Formal (Understand) -> `Construct` (Transfer).

---

## 4. Arsitektur 4 Lapis Content Engine (Implementasi Bertahap)
1. **Layer 1 · Concept:** apa yang dipelajari (metadata, variabel, indikator, kualitas data, dokumentasi, dll.).
2. **Layer 2 · Learning objective:** memahami fungsi, membedakan, menjelaskan relasi, memprediksi, atau menerapkan.
3. **Layer 3 · Interaction archetype:** `Manipulate`, `Reveal`, `Compare`, `Construct`, `Diagnose`, `Predict`.
4. **Layer 4 · Content payload:** dataset, diagram, ilustrasi, pilihan, feedback konseptual, penjelasan, dan contoh.

**Aturan anti-overengineering:** Mulai dengan **2 sampai 3 archetype** dulu pada prototipe/ticket awal (`P-02a` dan `P-02b`), uji ke agen statistik sektoral nyata, lalu perluas berdasarkan bukti lapangan.

---

## 5. Tiga Kriteria Uji Intuitivitas Setiap Modul
1. **Intuitive discovery:** pengguna bisa langsung berinteraksi tanpa membaca penjelasan panjang di awal.
2. **Conceptual feedback:** hasil interaksi menjelaskan *mengapa* sesuatu terjadi, bukan sekadar label benar/salah.
3. **Transfer:** pengguna mampu mengenali prinsip yang sama pada bentuk data atau konteks yang berbeda (bukan hanya mengganti angka pada tabel yang identik).
