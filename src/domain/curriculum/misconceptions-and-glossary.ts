import type {
  GlossaryTerm,
  MisconceptionRef,
} from "@/domain/curriculum/types";

export const MISCONCEPTIONS: readonly MisconceptionRef[] = [
  {
    misconception_id: "M-01",
    misconception_claim_id:
      "Data mentah Excel yang dikumpulkan unit kerja sudah otomatis merupakan Statistik Sektoral yang siap dilaporkan.",
    authoritative_correction_id:
      "Data adalah catatan fakta mentah, sedangkan Statistik wajib melalui pengumpulan, pengolahan, penyajian, analisis, 5 komponen Standar Data, serta 3 jenis metadata baku.",
  },
  {
    misconception_id: "M-02",
    misconception_claim_id:
      "Semua urusan kualitas data dan kepatuhan Satu Data Indonesia merupakan tugas Diskominfo atau BPS, sedangkan OPD teknis cukup mengirim berkas.",
    authoritative_correction_id:
      "OPD adalah Produsen Data yang wajib menyiapkan data sesuai standar dan metadata lengkap sebelum diperiksa Walidata Pendukung dan Diskominfo sebagai Walidata.",
  },
  {
    misconception_id: "M-03",
    misconception_claim_id:
      "Kegiatan kompilasi produk administrasi (kompromin) tidak perlu menerapkan GSBPM dan Quality Gates karena tidak melakukan survei.",
    authoritative_correction_id:
      "Kompromin hanya melewati tahap desain sampel, wawancara survei, dan penimbang, tetapi tetap wajib menjalankan kebutuhan, standar, audit kelengkapan 4.4, validasi, kontrol kerahasiaan, dan diseminasi.",
  },
  {
    misconception_id: "M-04",
    misconception_claim_id:
      "Kompromin dilarang atau otomatis wajib hukum mengajukan rekomendasi kegiatan statistik ROMANTIK.",
    authoritative_correction_id:
      "Kewajiban hukum mutlak ROMANTIK berlaku bagi survei, sedangkan untuk kompromin strategis pendaftaran ROMANTIK sangat dianjurkan guna memperoleh asistensi BPS dan bukti dukung indikator 5.2.1.",
  },
  {
    misconception_id: "M-05",
    misconception_claim_id:
      "Jumlah pendaftar atau kunjungan layanan di catatan administrasi dinas sama dengan kondisi riil seluruh masyarakat.",
    authoritative_correction_id:
      "Register administrasi hanya merekam peristiwa pada penduduk yang terjangkau layanan sehingga keterbatasan cakupan wajib dijelaskan di Metadata Kegiatan dan interpretasi keluaran.",
  },
  {
    misconception_id: "M-06",
    misconception_claim_id:
      "Jika ada kecamatan atau unit pelapor yang terlambat menyerahkan laporan, tabel rekap cukup dijumlahkan apa adanya atau dibiarkan bernilai nol.",
    authoritative_correction_id:
      "Menjumlahkan laporan parsial mencampuradukkan nilai nol riil dengan non-respons pada GSBPM 4.4 sehingga wajib dipisahkan melalui kolom status_laporan_unit dan Quality Gate 2.",
  },
  {
    misconception_id: "M-07",
    misconception_claim_id:
      "Menggabungkan sel judul (merge cells), memberi warna subtotal, dan mengekspor PDF rapi sudah memenuhi prinsip Interoperabilitas.",
    authoritative_correction_id:
      "Interoperabilitas menuntut konsistensi sintaks, skema, dan semantik dalam format terbuka terbaca mesin (CSV, XLSX rapi, JSON, API), bukan tabel berjenjang untuk cetak.",
  },
  {
    misconception_id: "M-08",
    misconception_claim_id:
      "Satu dinas atau bidang boleh membuat kode wilayah atau klasifikasi kategori internal sendiri agar lebih cepat.",
    authoritative_correction_id:
      "Indikator EPSS 1.4.1 mensyaratkan seluruh Produsen Data dalam satu instansi menggunakan satu kode referensi seragam yang mengacu pada kesepakatan nasional seperti NIK, Kemendagri-Wilkerstat, atau Fasyankes.",
  },
  {
    misconception_id: "M-09",
    misconception_claim_id:
      "Metadata cukup diisi tergesa-gesa di akhir tahun saat hendak mengunggah data ke portal.",
    authoritative_correction_id:
      "Metadata adalah proses lintas siklus sejak tahap desain dan disinkronkan sebelum rilis (6.1.1) agar definisi konsisten serta menjaga memori institusi saat staf mengalami mutasi.",
  },
  {
    misconception_id: "M-10",
    misconception_claim_id:
      "Semakin transparan berarti semakin lengkap mempublikasikan daftar nama atau NIK penerima bantuan per desa.",
    authoritative_correction_id:
      "UU 16/1997 dan UU PDP melarang publikasi data yang memungkinkan identifikasi langsung maupun tidak langsung sehingga tabel wajib melalui Statistical Disclosure Control dan klasifikasi akses.",
  },
  {
    misconception_id: "M-11",
    misconception_claim_id:
      "Jika definisi atau metode pengumpulan berubah di tengah tahun, angka tahun ini tetap bisa dibandingkan langsung seperti biasa dengan tahun sebelumnya.",
    authoritative_correction_id:
      "Perubahan konsep, definisi, klasifikasi, atau metode wajib disertai catatan jeda seri (break in series) dan pemberitahuan terbuka kepada pengguna data.",
  },
  {
    misconception_id: "M-12",
    misconception_claim_id:
      "Seluruh 44 subproses GSBPM harus dihafal berurutan dan dijalankan kaku satu arah untuk setiap kegiatan.",
    authoritative_correction_id:
      "GSBPM bersifat non-linear, iteratif, dan adaptif sesuai jenis kegiatan, sehingga praktisi OPD cukup memetakannya ke 4 Tahap SDI beserta rel kualitas dan metadata.",
  },
  {
    misconception_id: "M-13",
    misconception_claim_id:
      "Karena kegiatan sudah rutin berjalan setiap tahun di dinas, TPI otomatis dapat mengklaim Level 3, Level 4, atau Level 5 di SIMBATIK.",
    authoritative_correction_id:
      "Level 3 menuntut aturan mengikat lintas instansi plus eviden pelaksanaan nyata, Level 4 menuntut reviu dan evaluasi berkala minimal 1 kali setahun di Domain 2, dan Level 5 menuntut tindak lanjut pemutakhiran.",
  },
  {
    misconception_id: "M-14",
    misconception_claim_id:
      "Lampu merah pada Quality Gate 1 berarti sistem berjalan baik tanpa error mengikuti kekeliruan cetak pada Modul 2.",
    authoritative_correction_id:
      "Teks pada Modul 2 halaman 51 merupakan erratum salin-tempel dari Lampu Hijau; Lampu Merah yang benar berarti toleransi terlampaui sehingga pengumpulan wajib ditahan dan dieskalasi ke Sign-off Person.",
  },
  {
    misconception_id: "M-15",
    misconception_claim_id:
      "Data yang sudah terlanjur salah setelah dipublikasikan tidak boleh dikoreksi atau cukup diganti diam-diam di portal.",
    authoritative_correction_id:
      "Indikator 2.2.1 mewajibkan SOP Revisi Data terdokumentasi yang mengumumkan waktu serta alasan ralat secara terbuka kepada pengguna.",
  },
];

export const GLOSSARY_TERMS: readonly GlossaryTerm[] = [
  {
    term_id: "GLOSS-01",
    term: "Satu Data Indonesia (SDI)",
    plain_gloss_id:
      "Kebijakan tata kelola data pemerintah agar data antar instansi akurat, mutakhir, terpadu, dapat dipertanggungjawabkan, dan mudah dibagipakaikan melalui empat prinsip baku.",
    regulatory_source: "Perpres 39/2019",
  },
  {
    term_id: "GLOSS-02",
    term: "Standar Data Statistik (SDS)",
    plain_gloss_id:
      "Aturan baku yang mendasari suatu data melalui lima komponen wajib yaitu konsep, definisi, klasifikasi, ukuran, dan satuan.",
    regulatory_source: "Perpres 39/2019; PerBPS 4/2020; PerBPS 10/2023",
  },
  {
    term_id: "GLOSS-03",
    term: "Metadata Statistik",
    plain_gloss_id:
      "Informasi terstruktur yang menjelaskan asal-usul, definisi, variabel, dan metode penghitungan data agar mudah dipahami serta mencegah hilangnya konteks saat staf berganti.",
    regulatory_source: "PerBPS 5/2020",
  },
  {
    term_id: "GLOSS-04",
    term: "Interoperabilitas Data",
    plain_gloss_id:
      "Kemampuan data untuk dipertukarkan langsung antar sistem elektronik secara konsisten dalam format terbuka yang terbaca mesin seperti CSV, JSON, atau API.",
    regulatory_source: "Perpres 39/2019; Permenkominfo 1/2023",
  },
  {
    term_id: "GLOSS-05",
    term: "Kode Referensi",
    plain_gloss_id:
      "Identitas unik berbasis kesepakatan nasional seperti NIK, kode wilayah Kemendagri-Wilkerstat, atau kode Fasyankes agar dataset lintas unit dapat digabungkan akurat.",
    regulatory_source: "Perpres 39/2019; EPSS 1.4.1",
  },
  {
    term_id: "GLOSS-06",
    term: "Produsen Data",
    plain_gloss_id:
      "Unit atau instansi OPD yang menghasilkan data dan metadata sesuai kewenangannya untuk diserahkan ke Walidata.",
    regulatory_source: "Perpres 39/2019 Ps. 21",
  },
  {
    term_id: "GLOSS-07",
    term: "Walidata",
    plain_gloss_id:
      "Satu unit resmi tingkat daerah seperti Diskominfo yang mengumpulkan, memeriksa kepatuhan prinsip SDI, mengelola, dan menyebarluaskan data dari seluruh Produsen Data.",
    regulatory_source: "Perpres 39/2019 Ps. 20; EPSS 4.3.4",
  },
  {
    term_id: "GLOSS-08",
    term: "Walidata Pendukung",
    plain_gloss_id:
      "Unit internal di dalam OPD yang ditunjuk Kepala Daerah untuk membantu memeriksa kerapian format, standar, dan metadata sebelum data dikirim ke Walidata daerah.",
    regulatory_source: "Perpres 39/2019 Ps. 20(3)",
  },
  {
    term_id: "GLOSS-09",
    term: "Pembina Data",
    plain_gloss_id:
      "Instansi pusat atau perwakilan BPS di daerah yang berwenang membina standar, metadata, rekomendasi kegiatan statistik, dan verifikasi EPSS.",
    regulatory_source: "Perpres 39/2019 Ps. 19",
  },
  {
    term_id: "GLOSS-10",
    term: "Kompilasi Produk Administrasi (Kompromin)",
    plain_gloss_id:
      "Cara pengumpulan statistik dengan menghimpun, mengolah, menyajikan, dan menganalisis catatan administrasi rutin yang sudah ada di unit layanan atau instansi.",
    regulatory_source: "UU 16/1997 Ps. 7",
  },
  {
    term_id: "GLOSS-11",
    term: "GSBPM",
    plain_gloss_id:
      "Model referensi proses bisnis statistik internasional delapan fase yang bersifat non-linear dan dapat disesuaikan untuk kegiatan survei maupun kompromin.",
    regulatory_source: "UNECE GSBPM v5.1/v5.2; EPSS Domain 3",
  },
  {
    term_id: "GLOSS-12",
    term: "Quality Gates (QG)",
    plain_gloss_id:
      "Titik periksa terencana berbasis risiko yang membandingkan ukuran kualitas terhadap ambang toleransi Lampu Hijau, Kuning, dan Merah bersama Sign-off Person.",
    regulatory_source: "Perka BPS 117/2023",
  },
  {
    term_id: "GLOSS-13",
    term: "Statistical Disclosure Control",
    plain_gloss_id:
      "Teknik penyaringan tabel dan mikrodata agar identitas individu atau unit pelapor tidak dapat dikenali secara langsung maupun tidak langsung saat data dipublikasikan.",
    regulatory_source: "UU 16/1997 Ps. 21; UU 27/2022",
  },
  {
    term_id: "GLOSS-14",
    term: "ROMANTIK",
    plain_gloss_id:
      "Mekanisme pengajuan rekomendasi kegiatan statistik ke BPS sebelum pengumpulan data untuk mencegah duplikasi serta memastikan kelayakan rancangan metodologi.",
    regulatory_source: "PP 51/1999 Ps. 26; PerBPS 4/2019",
  },
  {
    term_id: "GLOSS-15",
    term: "INDAH",
    plain_gloss_id:
      "Platform hub data kolaboratif milik BPS yang menghimpun metadata statistik dasar dan sektoral serta katalog Standar Data Statistik Nasional sebagai rujukan sebelum pengumpulan baru.",
    regulatory_source: "PerBPS 4/2020; PerBPS 5/2020",
  },
  {
    term_id: "GLOSS-16",
    term: "Advanced Release Calendar (ARC)",
    plain_gloss_id:
      "Jadwal rencana terbit publikasi atau dataset yang diumumkan lebih awal kepada pengguna untuk memantau ketepatan waktu diseminasi.",
    regulatory_source: "PerBPS 3/2022; EPSS 2.3.2",
  },
];
