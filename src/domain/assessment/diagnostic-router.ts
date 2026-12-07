import { assertValidFeedbackPayload } from "@/domain/assessment/feedback-validator";
import { LEARNING_MODULES } from "@/domain/curriculum/registry";
import type {
  FeedbackPayload,
  LearningModule,
  ModuleId,
  SDIStageTag,
} from "@/domain/curriculum/types";

export type RoleTierNumber = 1 | 2 | 3 | 4 | 5;
export type DiagnosticOptionKey = "A" | "B" | "C" | "D";
export type DiagnosticPathwayMode =
  | "executive"
  | "novice"
  | "intermediate"
  | "bypass";
export type ScaffoldingState =
  | "state-a-worked"
  | "state-b-completion"
  | "state-c-audit"
  | "executive-non-coursework";

export interface RoleTierMeta {
  tier: RoleTierNumber;
  shortTitle: string;
  label: string;
  actor: string;
  summary: string;
}

export const ROLE_TIERS: readonly RoleTierMeta[] = [
  {
    tier: 1,
    shortTitle: "Produsen Data OPD",
    label: "Produsen Data / Pengelola Data OPD",
    actor: "Staf teknis dinas atau badan penghasil data sektoral",
    summary: "Fokus penyusunan standar data, tabel rapi, pemeriksaan kelengkapan, dan privasi data OPD.",
  },
  {
    tier: 2,
    shortTitle: "Pemeriksa Internal OPD",
    label: "Walidata Pendukung OPD",
    actor: "Sekretariat atau Subbag Program dan Data di dalam OPD",
    summary: "Pemeriksa mutu internal sebelum data OPD dikirim ke Diskominfo.",
  },
  {
    tier: 3,
    shortTitle: "Walidata Daerah",
    label: "Walidata Daerah (Diskominfo)",
    actor: "Bidang Statistik dan Persandian Diskominfo Kabupaten",
    summary: "Pemeriksaan prinsip Satu Data, pengelolaan Portal Satu Data, dan pembinaan lintas OPD.",
  },
  {
    tier: 4,
    shortTitle: "Tim Penilai & Forum",
    label: "Tim Penilai Daerah / Forum Satu Data (Bappeda)",
    actor: "Koordinator Forum Satu Data dan Tim Penilai Internal daerah",
    summary: "Kurasi 2 kegiatan tuntas dua tahun terakhir, audit bukti SIMBATIK, dan rencana aksi Satu Data.",
  },
  {
    tier: 5,
    shortTitle: "Pimpinan Daerah",
    label: "Pimpinan Daerah (Kepala OPD / Sekda)",
    actor: "Pengambil keputusan struktural non-pelatihan",
    summary: "Ringkasan Eksekutif Pimpinan: Perkada Satu Data, dukungan APBD, serah terima mutasi, dan formasi JF Statistisi.",
  },
] as const;

export interface DiagnosticOption {
  key: DiagnosticOptionKey;
  label: string;
}

export interface DiagnosticScenario {
  id: string;
  set: "core" | "post-mutasi";
  title: string;
  prompt: string;
  options: readonly DiagnosticOption[];
  correctKey: DiagnosticOptionKey;
  mappedMisconceptions: readonly string[];
  jobAidCode: string;
  rationale: string;
  correctFeedback: FeedbackPayload;
  incorrectFeedback: FeedbackPayload;
}

export const CORE_DIAGNOSTIC_SCENARIOS: readonly DiagnosticScenario[] = [
  {
    id: "D-01",
    set: "core",
    title: "Pemetaan Peran Penyelenggara Satu Data",
    prompt:
      "Saat Diskominfo meminta Dinas Sosial mengirim data penyandang disabilitas beserta penjelasannya (metadata) untuk Portal Satu Data Daerah, staf Dinsos menjawab: 'Kami cukup kirim angka totalnya via WhatsApp; penyusunan Standar Data, keterangan variabel, dan pembersihan baris ganda biar dikerjakan Diskominfo sebagai Walidata.' Bagaimana penilaian Anda atas pernyataan tersebut?",
    options: [
      {
        key: "A",
        label:
          "Benar, karena Perpres 39/2019 menugaskan Diskominfo sebagai Walidata menyusun seluruh metadata dan membersihkan angka mentah milik OPD.",
      },
      {
        key: "B",
        label:
          "Kurang tepat; Dinsos menyiapkan metadata dan data bersih sesuai standar Pembina Data (BPS) sebelum diperiksa Walidata (Diskominfo).",
      },
      {
        key: "C",
        label:
          "Benar, asalkan angka tersebut berasal dari catatan administrasi harian dan dikirim resmi melalui surat pengantar kepala dinas.",
      },
      {
        key: "D",
        label:
          "Aturan kelengkapan metadata dan pemeriksaan Walidata hanya berlaku bagi data prioritas yang diminta oleh kementerian pusat.",
      },
    ],
    correctKey: "B",
    mappedMisconceptions: ["M-01", "M-02"],
    jobAidCode: "JA-01",
    rationale:
      "OPD sebagai Produsen Data wajib menyiapkan metadata dan kebersihan data sesuai standar Pembina Data (BPS) sebelum diperiksa dan disebarluaskan Walidata (Diskominfo).",
    correctFeedback: {
      correctness_state: "correct",
      task_correction_ft:
        "Tepat. Perpres 39/2019 menetapkan Pembina Data (BPS) menyusun standar dan pembinaan, Produsen Data (OPD) menyiapkan data bersih dan metadata, lalu Walidata (Diskominfo) memeriksa serta menyebarluaskannya.",
      process_guidance_fp:
        "Tinjau pembagian tugas 4 peran (Produsen Data, Pemeriksa Internal OPD, Walidata Diskominfo, dan Pembina Data BPS) sebelum mengirim berkas.",
      self_regulation_fr:
        "Di dinas Anda saat ini, siapa staf atau pejabat yang bertugas menjadi pemeriksa internal sebelum berkas dikirim ke Diskominfo?",
      validator_flag: "NO_FS_PRAISE",
    },
    incorrectFeedback: {
      correctness_state: "incorrect",
      task_correction_ft:
        "Belum tepat. Menurut Perpres 39/2019, Pembina Data (BPS) menetapkan standar dan membina, Produsen Data (OPD) menyiapkan metadata dan data bersih sesuai standar, sedangkan Walidata (Diskominfo) memeriksa sebelum menyebarluaskan.",
      process_guidance_fp:
        "Gunakan matriks pembagian tugas agar alur dari Produsen Data ke pemeriksa internal OPD hingga Diskominfo berjalan jelas.",
      self_regulation_fr:
        "Pada pengiriman data terakhir di OPD Anda, bagian mana yang masih menyerahkan pembersihan tabel atau metadata kepada Diskominfo?",
      validator_flag: "NO_FS_PRAISE",
    },
  },
  {
    id: "D-02",
    set: "core",
    title: "Memilah Rekap Administrasi vs Survei Lapangan",
    prompt:
      "Dinas Pendidikan merekap data jumlah guru bersertifikat dari aplikasi kepegawaian seluruh sekolah negeri dan swasta se-kabupaten (100% sekolah tercatat dalam daftar administrasi dinas). Dalam penyelenggaraan data sektoral, kegiatan ini termasuk apa?",
    options: [
      {
        key: "A",
        label:
          "Bukan kegiatan statistik sehingga dinas pelaksana tidak perlu mengikuti standar kualitas maupun penyusunan metadata data.",
      },
      {
        key: "B",
        label:
          "Termasuk kegiatan Survei sehingga dinas wajib menyusun rancangan sampel acak dan menghitung bobot penimbang untuk seluruh sekolah di daerah.",
      },
      {
        key: "C",
        label:
          "Termasuk Kompromin; tanpa sampel acak, namun wajib menjaga definisi baku, kelengkapan seluruh sekolah, privasi, serta metadata.",
      },
      {
        key: "D",
        label:
          "Termasuk Statistik Khusus karena datanya menggabungkan catatan administrasi milik sekolah negeri dan sekolah swasta di daerah.",
      },
    ],
    correctKey: "C",
    mappedMisconceptions: ["M-03", "M-12"],
    jobAidCode: "JA-01",
    rationale:
      "Rekap catatan rutin seluruh unit populasi adalah Kompromin: tidak butuh sampel acak, tetapi tetap wajib menjaga definisi, kelengkapan, privasi, dan metadata.",
    correctFeedback: {
      correctness_state: "correct",
      task_correction_ft:
        "Tepat. Merekap catatan rutin seluruh unit administrasi merupakan Kompilasi Produk Administrasi (Kompromin sesuai UU 16/1997 Pasal 7), bukan Survei dan bukan Statistik Khusus.",
      process_guidance_fp:
        "Untuk kegiatan Kompromin, lewati rancangan sampel dan penimbang, tetapi kunci kelengkapan 100% unit pelapor, penghapusan data ganda, dan metadata.",
      self_regulation_fr:
        "Pada rekap administrasi terakhir OPD Anda, apakah ada unit pelapor yang terlambat lalu otomatis terhitung sebagai angka nol?",
      validator_flag: "NO_FS_PRAISE",
    },
    incorrectFeedback: {
      correctness_state: "incorrect",
      task_correction_ft:
        "Belum tepat. Kompromin tetap merupakan Statistik Sektoral yang tunduk pada alur mutu: hanya melewati rancangan sampel dan penimbang, namun tetap wajib menjaga standar data, kelengkapan unit, privasi, dan metadata.",
      process_guidance_fp:
        "Pisahkan kegiatan rekap catatan administrasi (Kompromin) dari Survei sampel sejak awal perencanaan kerja tahunan.",
      self_regulation_fr:
        "Cek daftar kegiatan data OPD Anda tahun ini: mana yang berasal dari rekap rutin dan mana yang benar-benar turun lapangan menarik sampel?",
      validator_flag: "NO_FS_PRAISE",
    },
  },
  {
    id: "D-03",
    set: "core",
    title: "Kaidah Tabel Rapi dan Kemudahan Dibaca Sistem",
    prompt:
      "Dari empat bentuk berkas berikut yang disiapkan staf OPD untuk diunggah ke Portal Satu Data, manakah yang paling memenuhi syarat agar data bisa langsung dibaca dan diolah oleh sistem?",
    options: [
      {
        key: "A",
        label:
          "Berkas PDF hasil pindai surat laporan tahunan bertanda tangan kepala dinas beserta lampiran tabel rekap yang sudah dicetak.",
      },
      {
        key: "B",
        label:
          "Berkas Excel dengan judul bertingkat tiga baris yang digabung, baris subtotal kuning di tengah tabel, dan angka bertuliskan '12 org'.",
      },
      {
        key: "C",
        label:
          "Berkas tabel datar CSV/XLSX satu baris judul kolom tanpa sel digabung, kode wilayah baku, dan kolom angka terpisah dari satuan.",
      },
      {
        key: "D",
        label:
          "Gambar infografis beresolusi tinggi berformat PNG atau JPEG yang sudah dipublikasikan di situs web dan media sosial resmi dinas.",
      },
    ],
    correctKey: "C",
    mappedMisconceptions: ["M-07"],
    jobAidCode: "JA-04",
    rationale:
      "Portal Satu Data memerlukan tabel datar CSV atau XLSX berformat terbuka tanpa sel digabung, dengan kode wilayah baku dan kolom angka terpisah dari satuan.",
    correctFeedback: {
      correctness_state: "correct",
      task_correction_ft:
        "Tepat. Pertukaran data Portal Satu Data (Permenkominfo 1/2023) menuntut format terbuka terbaca mesin seperti CSV atau XLSX rapi tanpa sel digabung.",
      process_guidance_fp:
        "Terapkan 5 aturan tabel rapi sebelum ekspor CSV atau XLSX: satu baris judul kolom unik, satu nilai per sel, dan pisahkan angka dari satuan.",
      self_regulation_fr:
        "Coba buka satu tabel Excel dinas Anda minggu ini: berapa baris judul dan sel yang masih digabung (merge cells)?",
      validator_flag: "NO_FS_PRAISE",
    },
    incorrectFeedback: {
      correctness_state: "incorrect",
      task_correction_ft:
        "Belum tepat. PDF hasil pindai, gambar infografis, atau Excel dengan sel digabung dan teks satuan campur tidak bisa dibaca mesin dan ditolak portal.",
      process_guidance_fp:
        "Ubah tampilan laporan cetak menjadi tabel datar CSV/XLSX satu baris judul kolom dengan kolom satuan terpisah.",
      self_regulation_fr:
        "Jika satu sheet laporan Excel dinas Anda disimpan langsung sebagai file CSV hari ini, apakah kolomnya tetap sejajar rapi?",
      validator_flag: "NO_FS_PRAISE",
    },
  },
  {
    id: "D-04",
    set: "core",
    title: "Perlindungan Privasi dan Pengendalian Data Sensitif",
    prompt:
      "Untuk membuktikan keterbukaan data pada publik, seorang pengelola data OPD mengunggah berkas Excel terbuka berisi tabel pasien penerima pengobatan penyakit menular tertentu yang merinci Nama Lengkap, NIK 16 Digit, Alamat RT/RW, Nagari/Desa, Jenis Kelamin, dan Diagnosis. Bagaimana status tindakan tersebut?",
    options: [
      {
        key: "A",
        label:
          "Tepat, karena langkah tersebut mendukung prinsip keterbukaan informasi publik dan transparansi data daerah pada Portal Satu Data.",
      },
      {
        key: "B",
        label:
          "Salah; melanggar kerahasiaan data pribadi karena identitas warga terlihat dan seharusnya direkap per wilayah serta dibatasi aksesnya.",
      },
      {
        key: "C",
        label:
          "Diperbolehkan sepanjang berkasnya diubah menjadi format tabel datar CSV terbuka agar mudah dibaca oleh sistem portal data daerah.",
      },
      {
        key: "D",
        label:
          "Sah dijalankan selama berkas sudah mendapat persetujuan tertulis dari sekretaris dinas tanpa perlu membatasi akses unduhan publik.",
      },
    ],
    correctKey: "B",
    mappedMisconceptions: ["M-10"],
    jobAidCode: "JA-06",
    rationale:
      "Data individu sensitif seperti NIK dan nama lengkap dilarang dipublikasikan terbuka; rekap angkanya per wilayah dan batasi akses data rincinya.",
    correctFeedback: {
      correctness_state: "correct",
      task_correction_ft:
        "Tepat. Data statistik wajib melindungi kerahasiaan warga baik pengenalan langsung (NIK atau Nama) maupun tidak langsung (sel kecil berisi 1 atau 2 orang) sesuai UU 16/1997 Pasal 21 dan UU 27/2022.",
      process_guidance_fp:
        "Jalankan pemeriksaan privasi sebelum rilis, lalu pisahkan data individu berstatus Tertutup atau Terbatas dari rekap angka wilayah yang Terbuka.",
      self_regulation_fr:
        "Adakah berkas publikasi di situs atau folder berbagi dinas Anda yang masih menyertakan data nama dan alamat lengkap tanpa pembatasan akses?",
      validator_flag: "NO_FS_PRAISE",
    },
    incorrectFeedback: {
      correctness_state: "incorrect",
      task_correction_ft:
        "Belum tepat. Mengunggah NIK atau daftar nama dan alamat lengkap ke publik melanggar UU 16/1997 Pasal 21 dan UU 27/2022 meskipun formatnya CSV atau disetujui internal.",
      process_guidance_fp:
        "Wajib lakukan penggabungan angka per wilayah, penekanan sel berisiko berisi 1 atau 2 kasus, serta pemisahan status akses Terbuka, Terbatas, atau Tertutup.",
      self_regulation_fr:
        "Periksa tabel kasus sensitif di OPD Anda hari ini: apakah kolom NIK dan nama sudah dihapus serta sel bernilai 1 atau 2 sudah dilindungi?",
      validator_flag: "NO_FS_PRAISE",
    },
  },
  {
    id: "D-05",
    set: "core",
    title: "Syarat Bukti Dukung Penilaian Kematangan Level 3 sampai Level 5",
    prompt:
      "Pada pengisian penilaian mandiri, sebuah OPD mengklaim Level 4 (Terpadu dan Terukur) atau Level 5 (Optimum) untuk kualitas data hanya dengan melampirkan foto rapat tim dan satu surat tugas umum kepala dinas tahun lalu. Mengapa klaim tersebut berisiko tinggi diturunkan oleh tim penilai BPS ke Level 1 atau Level 2?",
    options: [
      {
        key: "A",
        label:
          "Karena nilai tinggi hanya diberikan bagi instansi daerah yang sudah memiliki pejabat fungsional statistisi ahli di unit pengelola data.",
      },
      {
        key: "B",
        label:
          "Karena Level 3 menuntut penerapan SOP pada kegiatan tuntas, sedangkan Level 4 sampai 5 wajib disertai reviu tahunan dan bukti perbaikan.",
      },
      {
        key: "C",
        label:
          "Karena seluruh foto rapat evaluasi tim harus dilegalisasi dan dicap basah terlebih dahulu oleh koordinator forum data di Bappeda.",
      },
      {
        key: "D",
        label:
          "Karena pengisian nilai kematangan Level 4 ke atas hanya diperuntukkan bagi dinas tingkat pemerintah provinsi, bukan tingkat kabupaten.",
      },
    ],
    correctKey: "B",
    mappedMisconceptions: ["M-13"],
    jobAidCode: "JA-07",
    rationale:
      "Level 3 menuntut SOP yang dijalankan pada kegiatan tuntas, sedangkan Level 4 sampai 5 wajib disertai berita acara evaluasi tahunan dan bukti perbaikan.",
    correctFeedback: {
      correctness_state: "correct",
      task_correction_ft:
        "Tepat. Penurunan nilai sering terjadi karena dokumen umum tidak disertai bukti pelaksanaan pada kegiatan tuntas, reviu berkala minimal 1 (satu) kali dalam setahun, dan tindak lanjut perbaikan.",
      process_guidance_fp:
        "Susun satu bundel bukti standar per kegiatan: SOP berlaku, log kendali mutu kegiatan, serta berita acara evaluasi dan pemutakhiran tahunan.",
      self_regulation_fr:
        "Jika tim penilai BPS memeriksa satu indikator andalan OPD Anda hari ini, bukti perbaikan tahunan apa yang sudah siap ditunjukkan?",
      validator_flag: "NO_FS_PRAISE",
    },
    incorrectFeedback: {
      correctness_state: "incorrect",
      task_correction_ft:
        "Belum tepat. Klaim Level 3 ke atas tidak cukup bermodal foto rapat atau surat tugas umum; kualitas data Level 4 mewajibkan evaluasi formal minimal 1 (satu) kali dalam setahun, dan Level 5 menuntut bukti perbaikan nyata.",
      process_guidance_fp:
        "Periksa kelengkapan bukti menggunakan daftar cek 3 lapis sebelum mengunci nilai mandiri di aplikasi penilaian.",
      self_regulation_fr:
        "Lihat map bukti dukung OPD Anda saat ini: apakah sudah memuat berita acara evaluasi tahunan dan SOP versi terbaru?",
      validator_flag: "NO_FS_PRAISE",
    },
  },
] as const;

export const POST_MUTASI_SCENARIOS: readonly DiagnosticScenario[] = [
  {
    id: "D-Alt-01",
    set: "post-mutasi",
    title: "Batas Peran Produsen Data dan Walidata (Pasca-Mutasi)",
    prompt:
      "Bidang Pariwisata mengirim tabel jumlah kunjungan wisatawan dalam format PDF hasil pindai surat berkop ke Diskominfo sambil berkata: 'Nanti tolong staf Kominfo ketik ulang jadi CSV lalu perbaiki sendiri angka Februari yang selisih 200 kunjungan.' Apa respons tepat Walidata Diskominfo?",
    options: [
      {
        key: "A",
        label:
          "Mengetik ulang PDF menjadi tabel CSV lalu mengubah angka Februari sendiri agar data cepat tayang di Portal Satu Data.",
      },
      {
        key: "B",
        label:
          "Mengembalikan berkas ke Dinas Pariwisata agar diperbaiki ke format CSV/XLSX dan diverifikasi ulang angkanya oleh Produsen Data.",
      },
      {
        key: "C",
        label:
          "Mengunggah berkas PDF hasil pindai apa adanya karena surat tersebut sudah resmi bertanda tangan kepala dinas teknis.",
      },
    ],
    correctKey: "B",
    mappedMisconceptions: ["M-02", "M-07"],
    jobAidCode: "JA-01",
    rationale:
      "Produsen Data bertanggung jawab atas kebenaran angka dan format tabel terbuka, sementara Walidata memeriksa serta berhak mengembalikan berkas yang belum sesuai.",
    correctFeedback: {
      correctness_state: "correct",
      task_correction_ft:
        "Tepat. Berdasarkan Perpres 39/2019 Pasal 20 sampai 22, Produsen Data bertanggung jawab atas keakuratan angka dan format terbuka, sedangkan Walidata memeriksa dan berhak mengembalikan berkas cacat.",
      process_guidance_fp:
        "Periksa pembagian tugas sebelum menerima atau menyentuh angka yang berasal dari bidang teknis.",
      self_regulation_fr:
        "Saat menerima serah terima tugas di OPD Anda, apakah sudah jelas siapa yang memverifikasi angka sebelum berkas keluar ke Diskominfo?",
      validator_flag: "NO_FS_PRAISE",
    },
    incorrectFeedback: {
      correctness_state: "incorrect",
      task_correction_ft:
        "Belum tepat. Walidata tidak boleh mengubah angka mentah dinas teknis secara sepihak ataupun meloloskan PDF hasil pindai ke Portal Satu Data.",
      process_guidance_fp:
        "Terapkan alur pengembalian berkas resmi dan pastikan Produsen Data menyerahkan CSV/XLSX rapi beserta pemeriksaan angka.",
      self_regulation_fr:
        "Pernahkah unit Anda meminta Diskominfo memperbaiki atau mengetik ulang angka yang sebenarnya berasal dari catatan bidang Anda?",
      validator_flag: "NO_FS_PRAISE",
    },
  },
  {
    id: "D-Alt-02",
    set: "post-mutasi",
    title: "Perlakuan Seri Data dan Perubahan Definisi Antar-Tahun",
    prompt:
      "Selama 3 tahun terakhir, jumlah penyandang disabilitas tercatat di Dinas Sosial naik 45% pada tahun ke-3 karena perubahan cara pendataan (tahun ke-1 hanya mencatat penerima bantuan tunai, tahun ke-3 mencatat seluruh warga berkartu disabilitas di nagari/desa). Pada tabel publik Portal Satu Data, apa perlakuan wajib agar angka tetap bisa dibandingkan?",
    options: [
      {
        key: "A",
        label:
          "Langsung menampilkan grafik kenaikan 45% pada portal sebagai lonjakan jumlah penyandang disabilitas baru di daerah.",
      },
      {
        key: "B",
        label:
          "Menghapus seluruh data dua tahun pertama dari portal agar pembaca publik tidak bingung melihat perubahan angkanya.",
      },
      {
        key: "C",
        label:
          "Tetap menyajikan seri data lengkap disertai catatan kaki perubahan metode dan perbedaan cakupan definisi secara terbuka.",
      },
    ],
    correctKey: "C",
    mappedMisconceptions: ["M-05", "M-11"],
    jobAidCode: "JA-05",
    rationale:
      "Perubahan definisi atau cakupan antar-tahun wajib dijelaskan dengan catatan kaki jeda seri agar pembaca tidak salah menafsirkan tren data.",
    correctFeedback: {
      correctness_state: "correct",
      task_correction_ft:
        "Tepat. Keterbandingan dan transparansi mewajibkan penjelasan terbuka setiap terjadi perubahan konsep atau cakupan (jeda seri), bukan menyembunyikan data lama atau menafsirkan lonjakan pencatatan sebagai kenyataan baru.",
      process_guidance_fp:
        "Tulis catatan kaki seri waktu secara jelas setiap kali cakupan catatan administrasi berubah antar-tahun.",
      self_regulation_fr:
        "Adakah tren naik-turun tajam pada grafik tahunan di meja serah terima OPD Anda yang sebenarnya dipicu perubahan formulir atau aturan pendataan?",
      validator_flag: "NO_FS_PRAISE",
    },
    incorrectFeedback: {
      correctness_state: "incorrect",
      task_correction_ft:
        "Belum tepat. Menghapus data lama atau menafsirkan perubahan cakupan sebagai lonjakan kasus nyata merusak keterbandingan data dan menyesatkan pembaca.",
      process_guidance_fp:
        "Sajikan seri utuh disertai catatan kaki jeda seri dan jelaskan perubahan definisi di Metadata Kegiatan.",
      self_regulation_fr:
        "Periksa laporan tahunan warisan petugas sebelumnya: apakah perubahan cara pengumpulan antar-tahun sudah ditulis di catatan tabel?",
      validator_flag: "NO_FS_PRAISE",
    },
  },
  {
    id: "D-Alt-03",
    set: "post-mutasi",
    title: "Menilai Bukti Dukung Level 3 vs Level 4 pada SIMBATIK",
    prompt:
      "Saat pengisian SIMBATIK, sebuah dinas melampirkan: (1) SK Kepala Dinas tentang SOP Pengolahan Data yang berlaku seluruh bidang, (2) log pengecekan kesalahan Excel untuk kegiatan dua tahun terakhir, dan (3) foto rapat umum akhir tahun tanpa notulen evaluasi indikator maupun matriks pembaruan. Berapa batas wajar nilai kualitas data tersebut?",
    options: [
      {
        key: "A",
        label:
          "Level 5, karena dinas sudah memiliki SK SOP kepala dinas dan dokumentasi foto rapat koordinasi akhir tahun.",
      },
      {
        key: "B",
        label:
          "Level 3, karena aturan dan log kegiatan tersedia, tetapi reviu formal tahunan serta bukti perbaikan belum ada.",
      },
      {
        key: "C",
        label:
          "Level 1, karena seluruh pengolahan datanya belum menggunakan aplikasi perangkat lunak statistik berbayar.",
      },
    ],
    correctKey: "B",
    mappedMisconceptions: ["M-13"],
    jobAidCode: "JA-07",
    rationale:
      "Level 4 menuntut berita acara atau notulen reviu formal minimal 1 kali setahun dan Level 5 menuntut bukti tindak lanjut perbaikan.",
    correctFeedback: {
      correctness_state: "correct",
      task_correction_ft:
        "Tepat. Level 4 pada aspek kualitas data menuntut bukti evaluasi berkala formal minimal 1 (satu) kali dalam setahun berupa berita acara, notulen, daftar hadir, dan matriks reviu, bukan sekadar foto rapat umum.",
      process_guidance_fp:
        "Uji setiap klaim bukti sebelum diajukan ke SIMBATIK memakai daftar periksa 3 lapis (Aturan, Pelaksanaan, dan Reviu Tahunan).",
      self_regulation_fr:
        "Cek folder serah terima bukti di dinas Anda: apakah rapat koordinasi akhir tahun sudah menghasilkan matriks evaluasi khusus indikator statistik?",
      validator_flag: "NO_FS_PRAISE",
    },
    incorrectFeedback: {
      correctness_state: "incorrect",
      task_correction_ft:
        "Belum tepat. Penilaian tidak menuntut perangkat lunak berbayar (Level 1 salah), namun Level 4 sampai 5 juga tidak sah tanpa berita acara evaluasi formal minimal 1 (satu) kali dalam setahun dan bukti tindak lanjut.",
      process_guidance_fp:
        "Siapkan Berita Acara Reviu dan Pemutakhiran Tahunan agar bukti dukung Level 4 dan Level 5 tersusun rapi.",
      self_regulation_fr:
        "Di arsip kegiatan tahun lalu OPD Anda, dokumen notulen mana yang secara khusus mengevaluasi kualitas indikator statistik sektoral?",
      validator_flag: "NO_FS_PRAISE",
    },
  },
] as const;

export const ALL_DIAGNOSTIC_SCENARIOS: readonly DiagnosticScenario[] = [
  ...CORE_DIAGNOSTIC_SCENARIOS,
  ...POST_MUTASI_SCENARIOS,
];

export function getDiagnosticScenarios(
  isPostMutasi: boolean,
): readonly DiagnosticScenario[] {
  return isPostMutasi ? POST_MUTASI_SCENARIOS : CORE_DIAGNOSTIC_SCENARIOS;
}

export interface DiagnosticAnswerEvaluation {
  scenarioId: string;
  selectedKey: DiagnosticOptionKey;
  isCorrect: boolean;
  feedback: FeedbackPayload;
  flaggedMisconceptions: readonly string[];
  jobAidCode: string;
}

export function evaluateDiagnosticAnswer(
  scenarioId: string,
  selectedKey: DiagnosticOptionKey,
): DiagnosticAnswerEvaluation {
  const scenario = ALL_DIAGNOSTIC_SCENARIOS.find((item) => item.id === scenarioId);
  if (!scenario) {
    throw new Error(`Unknown diagnostic scenario: ${scenarioId}`);
  }

  const isCorrect = selectedKey === scenario.correctKey;
  const feedback = isCorrect ? scenario.correctFeedback : scenario.incorrectFeedback;
  assertValidFeedbackPayload(feedback);

  return {
    scenarioId: scenario.id,
    selectedKey,
    isCorrect,
    feedback,
    flaggedMisconceptions: isCorrect ? [] : scenario.mappedMisconceptions,
    jobAidCode: scenario.jobAidCode,
  };
}

export interface DiagnosticAnswerValidationResult {
  valid: boolean;
  missingScenarioIds: string[];
  answeredCount: number;
  totalCount: number;
}

export function validateDiagnosticAnswers(
  scenarios: readonly DiagnosticScenario[],
  answers: Record<string, string | undefined>,
): DiagnosticAnswerValidationResult {
  const missingScenarioIds: string[] = [];

  for (const scenario of scenarios) {
    const rawValue = answers[scenario.id];
    const trimmed = typeof rawValue === "string" ? rawValue.trim() : "";
    const isValidOption =
      trimmed.length > 0 &&
      scenario.options.some((option) => option.key === trimmed);

    if (!isValidOption) {
      missingScenarioIds.push(scenario.id);
    }
  }

  const totalCount = scenarios.length;
  const answeredCount = totalCount - missingScenarioIds.length;

  return {
    valid: missingScenarioIds.length === 0,
    missingScenarioIds,
    answeredCount,
    totalCount,
  };
}

export interface DiagnosticRouteInput {
  roleTier: RoleTierNumber;
  runsSurvey: boolean;
  isPostMutasi: boolean;
  answers: Record<string, DiagnosticOptionKey | undefined>;
}

export interface DiagnosticRouteResult {
  roleTier: RoleTierNumber;
  runsSurvey: boolean;
  isPostMutasi: boolean;
  pathwayMode: DiagnosticPathwayMode;
  initialScaffoldingState: ScaffoldingState;
  scorePercent: number;
  correctCount: number;
  totalQuestions: number;
  recommendedModules: ModuleId[];
  referenceModules: ModuleId[];
  flaggedMisconceptions: string[];
  directTargetHref: string;
}

export function evaluateDiagnosticRoute(
  input: DiagnosticRouteInput,
): DiagnosticRouteResult {
  if (input.roleTier === 5) {
    return {
      roleTier: 5,
      runsSurvey: false,
      isPostMutasi: input.isPostMutasi,
      pathwayMode: "executive",
      initialScaffoldingState: "executive-non-coursework",
      scorePercent: 0,
      correctCount: 0,
      totalQuestions: 0,
      recommendedModules: [],
      referenceModules: [],
      flaggedMisconceptions: [],
      directTargetHref: "/beranda",
    };
  }

  const scenarios = getDiagnosticScenarios(input.isPostMutasi);
  let correctCount = 0;
  const flaggedSet = new Set<string>();

  for (const scenario of scenarios) {
    const selected = input.answers[scenario.id];
    if (selected === scenario.correctKey) {
      correctCount += 1;
    } else {
      for (const mId of scenario.mappedMisconceptions) {
        flaggedSet.add(mId);
      }
    }
  }

  const totalQuestions = scenarios.length;
  const scorePercent =
    totalQuestions === 0 ? 0 : Math.round((correctCount / totalQuestions) * 100);
  const flaggedMisconceptions = Array.from(flaggedSet);

  if (scorePercent < 60) {
    const recommendedModules: ModuleId[] = [
      "MOD-00",
      "MOD-01",
      "MOD-02",
      "MOD-03",
      "MOD-04",
    ];
    if (input.runsSurvey) {
      recommendedModules.push("MOD-05");
    }

    return {
      roleTier: input.roleTier,
      runsSurvey: input.runsSurvey,
      isPostMutasi: input.isPostMutasi,
      pathwayMode: "novice",
      initialScaffoldingState: "state-a-worked",
      scorePercent,
      correctCount,
      totalQuestions,
      recommendedModules,
      referenceModules: [],
      flaggedMisconceptions,
      directTargetHref: "/belajar/MOD-01",
    };
  }

  if (scorePercent < 80) {
    const recommendedModules: ModuleId[] = [
      "MOD-01",
      "MOD-02",
      "MOD-03",
      "MOD-04",
    ];
    if (input.runsSurvey) {
      recommendedModules.push("MOD-05");
    }
    if (input.roleTier >= 2) {
      recommendedModules.push("MOD-06");
    }

    return {
      roleTier: input.roleTier,
      runsSurvey: input.runsSurvey,
      isPostMutasi: input.isPostMutasi,
      pathwayMode: "intermediate",
      initialScaffoldingState: "state-b-completion",
      scorePercent,
      correctCount,
      totalQuestions,
      recommendedModules,
      referenceModules: ["MOD-00"],
      flaggedMisconceptions,
      directTargetHref: "/belajar/MOD-01",
    };
  }

  const recommendedModules: ModuleId[] = ["MOD-06"];
  if (input.runsSurvey) {
    recommendedModules.push("MOD-05");
  }

  return {
    roleTier: input.roleTier,
    runsSurvey: input.runsSurvey,
    isPostMutasi: input.isPostMutasi,
    pathwayMode: "bypass",
    initialScaffoldingState: "state-c-audit",
    scorePercent,
    correctCount,
    totalQuestions,
    recommendedModules,
    referenceModules: ["MOD-00", "MOD-01", "MOD-02", "MOD-03", "MOD-04"],
    flaggedMisconceptions,
    directTargetHref: "/belajar/MOD-06",
  };
}

export type BerandaModuleStatus = "done" | "current" | "recommended" | "reference";

export interface BerandaModuleCardItem {
  moduleId: ModuleId;
  shortTitle: string;
  fullTitle: string;
  estJp: number;
  sdiStageTag: SDIStageTag;
  status: BerandaModuleStatus;
  href: string;
  isFocus: boolean;
}

const MODULE_SHORT_TITLES: Record<ModuleId, string> = {
  "MOD-00": "Peta Kerja & Pemetaan Awal",
  "MOD-01": "Tahap 1: Rencana & Standar Data",
  "MOD-02": "Tahap 2: Tabel Rapi & Cek Masuk",
  "MOD-03": "Tahap 3: Olah & Jaga Privasi",
  "MOD-04": "Tahap 4: Rilis, Jadwal & Reviu",
  "MOD-05": "Cabang Survei & Big Data",
  "MOD-06": "Tata Kelola & Audit SIMBATIK",
};

export function moduleHrefFor(moduleId: ModuleId): string {
  if (moduleId === "MOD-00") {
    return "/mulai";
  }
  return `/belajar/${moduleId}`;
}

function getModuleById(moduleId: ModuleId): LearningModule {
  const found = LEARNING_MODULES.find((m) => m.module_id === moduleId);
  if (!found) {
    throw new Error(`Unknown module ID in registry: ${moduleId}`);
  }
  return found;
}

export function buildBerandaModules(params: {
  roleTier: RoleTierNumber;
  runsSurvey: boolean;
  pathwayMode: DiagnosticPathwayMode;
  completedModuleIds: ReadonlySet<string>;
  diagnosticCompleted: boolean;
}): BerandaModuleCardItem[] {
  if (params.roleTier === 5) {
    return [];
  }

  let primaryIds: ModuleId[];
  let referenceIds: ModuleId[];

  if (params.pathwayMode === "bypass") {
    primaryIds = params.runsSurvey ? ["MOD-06", "MOD-05"] : ["MOD-06"];
    referenceIds = ["MOD-00", "MOD-01", "MOD-02", "MOD-03", "MOD-04"];
  } else if (params.pathwayMode === "intermediate") {
    primaryIds = ["MOD-01", "MOD-02", "MOD-03", "MOD-04"];
    if (params.runsSurvey) {
      primaryIds.push("MOD-05");
    }
    if (params.roleTier >= 2) {
      primaryIds.push("MOD-06");
    }
    referenceIds = ["MOD-00"];
  } else {
    primaryIds = ["MOD-00", "MOD-01", "MOD-02", "MOD-03", "MOD-04"];
    if (params.runsSurvey) {
      primaryIds.push("MOD-05");
    }
    referenceIds = [];
  }

  // Ensure MOD-05 is strictly never shown unless runsSurvey is true
  const orderedIds = [...primaryIds, ...referenceIds].filter(
    (id) => id !== "MOD-05" || params.runsSurvey,
  );
  const referenceSet = new Set<ModuleId>(referenceIds);
  const firstPendingPrimary = primaryIds.find((id) => {
    if (id === "MOD-00") {
      return !params.diagnosticCompleted;
    }
    return !params.completedModuleIds.has(id);
  });

  return orderedIds.map((moduleId) => {
    const mod = getModuleById(moduleId);
    const isDone =
      moduleId === "MOD-00"
        ? params.diagnosticCompleted
        : params.completedModuleIds.has(moduleId);
    const isReference = referenceSet.has(moduleId);
    const isCurrent = moduleId === firstPendingPrimary;

    let status: BerandaModuleStatus;
    if (isDone) {
      status = "done";
    } else if (isCurrent) {
      status = "current";
    } else if (isReference) {
      status = "reference";
    } else {
      status = "recommended";
    }

    return {
      moduleId,
      shortTitle: MODULE_SHORT_TITLES[moduleId],
      fullTitle: mod.title_id,
      estJp: mod.est_jp,
      sdiStageTag: mod.sdi_stage_tag,
      status,
      href: moduleHrefFor(moduleId),
      isFocus: isCurrent,
    };
  });
}

export function roleTierMetaFor(tier: number): RoleTierMeta {
  return ROLE_TIERS.find((r) => r.tier === tier) ?? ROLE_TIERS[0];
}
