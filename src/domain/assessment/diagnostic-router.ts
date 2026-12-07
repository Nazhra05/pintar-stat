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
    shortTitle: "Tier 1",
    label: "Produsen Data / Pengelola Data OPD",
    actor: "Staf teknis dinas atau badan penghasil data sektoral",
    summary: "Fokus penyusunan standar, tabel rapi, audit kelengkapan, dan privasi data OPD.",
  },
  {
    tier: 2,
    shortTitle: "Tier 2",
    label: "Walidata Pendukung OPD",
    actor: "Sekretariat atau Subbag Program dan Data di dalam OPD",
    summary: "Pemeriksa mutu internal sebelum data OPD dikirim ke Diskominfo.",
  },
  {
    tier: 3,
    shortTitle: "Tier 3",
    label: "Walidata Daerah (Diskominfo)",
    actor: "Bidang Statistik dan Persandian Diskominfo Kabupaten",
    summary: "Verifikasi prinsip SDI, Portal Satu Data, dan pembinaan lintas OPD.",
  },
  {
    tier: 4,
    shortTitle: "Tier 4",
    label: "TPI / Forum SDI (Bappeda / Tim Pembina)",
    actor: "Koordinator Forum SDI dan Tim Penilai Internal EPSS",
    summary: "Kurasi 2 kegiatan N-2, audit eviden SIMBATIK, dan sinkronisasi Renaksi SDI.",
  },
  {
    tier: 5,
    shortTitle: "Tier 5",
    label: "Pimpinan Daerah (Kepala OPD / Sekda)",
    actor: "Pengambil keputusan struktural non-pelatihan",
    summary: "Ringkasan Eksekutif JA-08: Perkada/SK, APBD, mutasi, dan ABK JF Statistisi.",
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
  correctFeedback: FeedbackPayload;
  incorrectFeedback: FeedbackPayload;
}

export const CORE_DIAGNOSTIC_SCENARIOS: readonly DiagnosticScenario[] = [
  {
    id: "D-01",
    set: "core",
    title: "Pemetaan Peran Penyelenggara SDI",
    prompt:
      "Saat Diskominfo meminta Dinas Sosial mengirim data penyandang disabilitas beserta metadatanya untuk Portal Satu Data Daerah, staf Dinsos menjawab: 'Kami cukup kirim angka totalnya via WhatsApp; penyusunan Standar Data, Metadata Kegiatan, dan pembersihan baris ganda biar dikerjakan Diskominfo sebagai Walidata.' Evaluasi pernyataan tersebut:",
    options: [
      {
        key: "A",
        label: "Benar, karena Perpres 39/2019 menugaskan seluruh pengelolaan metadata kepada Walidata.",
      },
      {
        key: "B",
        label:
          "Kurang tepat; Dinas Sosial adalah Produsen Data yang wajib menyiapkan data sesuai standar dan metadata sebelum diperiksa Walidata Pendukung serta Diskominfo, dan Diskominfo berhak mengembalikan berkas jika belum sesuai prinsip SDI.",
      },
      {
        key: "C",
        label: "Benar, asalkan datanya berasal dari kompilasi produk administrasi rutin.",
      },
      {
        key: "D",
        label: "Hanya berlaku untuk data prioritas nasional dari kementerian pusat.",
      },
    ],
    correctKey: "B",
    mappedMisconceptions: ["M-01", "M-02"],
    jobAidCode: "JA-01",
    correctFeedback: {
      correctness_state: "correct",
      task_correction_ft:
        "Tepat. OPD teknis bertindak sebagai Produsen Data (Perpres 39/2019 Pasal 22), bukan sekadar pengirim berkas mentah.",
      process_guidance_fp:
        "Tinjau rantai 4 aktor (Produsen Data, Walidata Pendukung, Walidata Diskominfo, Pembina Data BPS) pada JA-01 sebelum mengirim data.",
      self_regulation_fr:
        "Di dinas Anda saat ini, siapa staf atau pejabat yang bertugas menjadi pemeriksa internal (Walidata Pendukung) sebelum berkas dikirim ke Diskominfo?",
      validator_flag: "NO_FS_PRAISE",
    },
    incorrectFeedback: {
      correctness_state: "incorrect",
      task_correction_ft:
        "Belum tepat. Menurut Perpres 39/2019 Pasal 20 sampai 22, Produsen Data (OPD) wajib menyiapkan Standar Data, metadata, dan kebersihan data, sedangkan Walidata memeriksa kesesuaian serta berhak mengembalikan berkas.",
      process_guidance_fp:
        "Gunakan matriks pembagian tugas RACI pada JA-01 agar alur Produsen Data ke Walidata Pendukung hingga Diskominfo berjalan jelas.",
      self_regulation_fr:
        "Pada pengiriman data terakhir di OPD Anda, bagian mana yang masih menyerahkan pembersihan tabel atau metadata kepada Diskominfo?",
      validator_flag: "NO_FS_PRAISE",
    },
  },
  {
    id: "D-02",
    set: "core",
    title: "Memilah Kompromin vs Survei",
    prompt:
      "Dinas Pendidikan merekap data jumlah guru bersertifikat dari aplikasi kepegawaian seluruh sekolah negeri dan swasta se-kabupaten (100% populasi sekolah dalam register administrasi). Dari sudut pandang MOD-00 dan GSBPM, kegiatan ini:",
    options: [
      {
        key: "A",
        label: "Tidak termasuk kegiatan statistik dan tidak perlu mengikuti alur kualitas GSBPM sama sekali.",
      },
      {
        key: "B",
        label: "Adalah kegiatan Survei sehingga wajib menyusun kerangka sampel dan menghitung penimbang.",
      },
      {
        key: "C",
        label:
          "Adalah Kompilasi Produk Administrasi (Kompromin); tidak perlu desain sampel atau penimbang, tetapi tetap wajib membakukan definisi, memeriksa kelengkapan 100% sekolah (4.4), menghapus duplikasi, menjaga privasi, dan menyinkronkan metadata.",
      },
      {
        key: "D",
        label: "Termasuk Statistik Khusus karena datanya menyangkut sekolah swasta.",
      },
    ],
    correctKey: "C",
    mappedMisconceptions: ["M-03", "M-12"],
    jobAidCode: "JA-01",
    correctFeedback: {
      correctness_state: "correct",
      task_correction_ft:
        "Tepat. Merekap register rutin seluruh unit administrasi merupakan Kompromin (UU 16/1997 Pasal 7), bukan Survei dan bukan Statistik Khusus.",
      process_guidance_fp:
        "Gunakan daftar periksa Kompromin pada JA-01: lewati desain sampel dan penimbang, tetapi kunci kelengkapan 100% unit (4.4), deduplikasi, dan metadata.",
      self_regulation_fr:
        "Pada rekap administrasi terakhir OPD Anda, apakah ada unit pelapor yang terlambat lalu otomatis terhitung sebagai angka nol?",
      validator_flag: "NO_FS_PRAISE",
    },
    incorrectFeedback: {
      correctness_state: "incorrect",
      task_correction_ft:
        "Belum tepat. Kompromin tetap merupakan Statistik Sektoral yang tunduk pada GSBPM: hanya melewati desain sampel dan penimbang, namun wajib menjalankan standar data, audit kelengkapan 4.4, privasi 6.4, dan metadata.",
      process_guidance_fp:
        "Pakai Kartu Klasifikasi Data JA-01 untuk memisahkan kegiatan Kompromin dari Survei sampel sejak awal perencanaan.",
      self_regulation_fr:
        "Cek daftar kegiatan data OPD Anda tahun ini: mana yang sebenarnya Kompromin dari register rutin dan mana yang benar-benar Survei sampel?",
      validator_flag: "NO_FS_PRAISE",
    },
  },
  {
    id: "D-03",
    set: "core",
    title: "Kaidah Tabel Rapi dan Interoperabilitas",
    prompt:
      "Dari empat bentuk berkas berikut yang disiapkan staf OPD untuk diunggah ke Portal SDI dan e-Walidata, manakah yang paling memenuhi syarat interoperabilitas awal (1.3.1)?",
    options: [
      {
        key: "A",
        label: "Berkas PDF hasil pindai surat laporan tahunan bertanda tangan kepala dinas.",
      },
      {
        key: "B",
        label: "Berkas Excel dengan judul 3 baris di-merge, subtotal kuning di tengah tabel, dan angka bertuliskan '12 org'.",
      },
      {
        key: "C",
        label:
          "Berkas tabel datar CSV/XLSX dengan satu baris judul kolom baku tanpa merge cells, kode wilayah standar Kemendagri/BPS, dan kolom angka numerik murni terpisah dari kolom satuan.",
      },
      {
        key: "D",
        label: "Gambar infografis beresolusi tinggi berformat PNG/JPEG di media sosial OPD.",
      },
    ],
    correctKey: "C",
    mappedMisconceptions: ["M-07"],
    jobAidCode: "JA-04",
    correctFeedback: {
      correctness_state: "correct",
      task_correction_ft:
        "Tepat. Interoperabilitas SDI (Permenkominfo 1/2023 dan indikator EPSS 1.3.1) menuntut format terbuka terbaca mesin tanpa sel digabung.",
      process_guidance_fp:
        "Terapkan 5 Hukum Tabel Rapi pada JA-04 sebelum ekspor CSV/XLSX: satu baris header unik, satu nilai per sel, dan pisahkan angka dari satuan.",
      self_regulation_fr:
        "Coba buka satu tabel Excel dinas Anda minggu ini: berapa baris judul dan sel yang masih digabung (merge cells)?",
      validator_flag: "NO_FS_PRAISE",
    },
    incorrectFeedback: {
      correctness_state: "incorrect",
      task_correction_ft:
        "Belum tepat. PDF hasil pindai, gambar infografis, atau Excel dengan merge cells dan teks satuan campur tidak terbaca mesin dan gagal memenuhi indikator EPSS 1.3.1.",
      process_guidance_fp:
        "Gunakan daftar periksa JA-04 untuk mengubah tabel cetak menjadi tabel datar CSV/XLSX satu baris header dengan kolom satuan terpisah.",
      self_regulation_fr:
        "Jika satu sheet laporan Excel dinas Anda disimpan langsung sebagai file CSV hari ini, apakah kolomnya tetap sejajar rapi?",
      validator_flag: "NO_FS_PRAISE",
    },
  },
  {
    id: "D-04",
    set: "core",
    title: "Kesadaran Privasi dan Disclosure Control",
    prompt:
      "Untuk membuktikan keterbukaan data pada publik, seorang pengelola data OPD mengunggah berkas Excel terbuka berisi tabel pasien penerima pengobatan penyakit menular tertentu yang merinci Nama Lengkap, NIK 16 Digit, Alamat RT/RW, Desa, Jenis Kelamin, dan Diagnosis. Bagaimana status tindakan tersebut?",
    options: [
      {
        key: "A",
        label: "Tepat, karena mendukung prinsip keterbukaan informasi publik dan transparansi SDI.",
      },
      {
        key: "B",
        label:
          "Salah berat; melanggar prinsip kerahasiaan statistik (UU 16/1997 Pasal 21, EPSS 4.1.4, dan GSBPM 6.4) karena memungkinkan identifikasi individu dan seharusnya diagregasi serta diklasifikasikan aksesnya.",
      },
      {
        key: "C",
        label: "Diperbolehkan asalkan diunggah ke format CSV yang interoperabel.",
      },
      {
        key: "D",
        label: "Sah selama disetujui sekretaris dinas tanpa pembatasan akses.",
      },
    ],
    correctKey: "B",
    mappedMisconceptions: ["M-10"],
    jobAidCode: "JA-06",
    correctFeedback: {
      correctness_state: "correct",
      task_correction_ft:
        "Tepat. Data statistik wajib melindungi kerahasiaan responden baik identifikasi langsung (NIK atau Nama) maupun tidak langsung (sel kecil n <= 2) sesuai UU 16/1997 Pasal 21 dan UU 27/2022.",
      process_guidance_fp:
        "Jalankan uji GSBPM 6.4 Disclosure Control pada JA-06 sebelum rilis, lalu pisahkan berkas mikro Tertutup/Terbatas dari tabel agregat Terbuka.",
      self_regulation_fr:
        "Adakah berkas publikasi di situs atau folder berbagi dinas Anda yang masih menyertakan data by name by address tanpa pembatasan akses?",
      validator_flag: "NO_FS_PRAISE",
    },
    incorrectFeedback: {
      correctness_state: "incorrect",
      task_correction_ft:
        "Belum tepat. Mengunggah NIK atau data by name by address ke publik melanggar UU 16/1997 Pasal 21, UU 27/2022, dan EPSS 4.1.4 meskipun formatnya CSV atau disetujui internal.",
      process_guidance_fp:
        "Wajib lakukan agregasi, penekanan sel berisiko n <= 2, serta penetapan kategori akses Terbuka, Terbatas, atau Tertutup memakai JA-06.",
      self_regulation_fr:
        "Periksa tabel kasus sensitif di OPD Anda hari ini: apakah kolom NIK dan nama sudah dihapus serta sel bernilai 1 atau 2 sudah dilindungi?",
      validator_flag: "NO_FS_PRAISE",
    },
  },
  {
    id: "D-05",
    set: "core",
    title: "Logika Bukti Dukung Eviden EPSS Level 3 sampai 5",
    prompt:
      "Pada evaluasi EPSS, sebuah OPD mengklaim Level 4 (Terpadu dan Terukur) atau Level 5 (Optimum) untuk indikator kualitas data hanya dengan melampirkan foto rapat tim dan satu surat tugas umum kepala dinas tahun lalu. Mengapa klaim tersebut berisiko tinggi diturunkan oleh TPB BPS ke Level 1 atau Level 2?",
    options: [
      {
        key: "A",
        label: "Karena EPSS hanya menilai instansi yang memiliki pejabat fungsional statistisi.",
      },
      {
        key: "B",
        label:
          "Karena Level 3 menuntut SOP baku yang terbukti dijalankan pada kegiatan N-2, sedangkan Level 4 sampai 5 wajib membuktikan catatan reviu dan evaluasi berkala (minimal 1 (satu) kali dalam setahun pada Domain 2) beserta bukti pemutakhiran.",
      },
      {
        key: "C",
        label: "Karena foto rapat harus dicap basah oleh Bappeda terlebih dahulu.",
      },
      {
        key: "D",
        label: "Karena klaim Level 4 hanya boleh diisi oleh Pemerintah Provinsi.",
      },
    ],
    correctKey: "B",
    mappedMisconceptions: ["M-13"],
    jobAidCode: "JA-07",
    correctFeedback: {
      correctness_state: "correct",
      task_correction_ft:
        "Tepat. Penurunan nilai TPI ke TPB sering terjadi karena dokumen umum tidak disertai bukti pelaksanaan kegiatan N-2, reviu berkala minimal 1 (satu) kali dalam setahun, dan tindak lanjut pemutakhiran.",
      process_guidance_fp:
        "Susun satu bundel eviden standar per kegiatan memakai JA-07: SK/SOP berlaku, log kendali mutu kegiatan, serta berita acara reviu dan pemutakhiran tahunan.",
      self_regulation_fr:
        "Jika evaluator BPS memeriksa satu indikator andalan OPD Anda hari ini, bukti tindak lanjut pemutakhiran tahunan apa yang sudah siap ditunjukkan?",
      validator_flag: "NO_FS_PRAISE",
    },
    incorrectFeedback: {
      correctness_state: "incorrect",
      task_correction_ft:
        "Belum tepat. Klaim Level 3 ke atas tidak cukup bermodal foto rapat atau SK umum; Domain 2 Level 4 mewajibkan reviu dan evaluasi formal minimal 1 (satu) kali dalam setahun, dan Level 5 menuntut bukti pemutakhiran nyata.",
      process_guidance_fp:
        "Audit kelengkapan eviden memakai matriks 38 indikator JA-07 sebelum mengunci nilai mandiri di SIMBATIK.",
      self_regulation_fr:
        "Lihat map eviden OPD Anda saat ini: apakah sudah memuat berita acara evaluasi tahunan dan SOP versi pemutakhiran?",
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
      "Bidang Pariwisata mengirim tabel jumlah kunjungan wisatawan dalam format PDF hasil scan surat berkop ke Diskominfo sambil berkata: 'Nanti tolong staf Kominfo ketik ulang jadi CSV lalu perbaiki sendiri angka Februari yang selisih 200 kunjungan.' Apa respons tepat Walidata Diskominfo?",
    options: [
      {
        key: "A",
        label: "Mengubah angka Februari sendiri agar cepat naik ke Portal SDI.",
      },
      {
        key: "B",
        label:
          "Mengembalikan berkas ke Dinas Pariwisata (Produsen Data) dengan catatan wajib perbaikan format terbuka (CSV/XLSX) dan verifikasi ulang angka Februari oleh Produsen Data.",
      },
      {
        key: "C",
        label: "Mengunggah PDF scan apa adanya karena itu dokumen resmi bertanda tangan pimpinan.",
      },
    ],
    correctKey: "B",
    mappedMisconceptions: ["M-02", "M-07"],
    jobAidCode: "JA-01",
    correctFeedback: {
      correctness_state: "correct",
      task_correction_ft:
        "Tepat. Berdasarkan Perpres 39/2019 Pasal 20 sampai 22 dan indikator 1.3.1, Produsen Data bertanggung jawab atas keakuratan angka dan format terbuka, sedangkan Walidata memeriksa dan berhak mengembalikan berkas cacat.",
      process_guidance_fp:
        "Periksa matriks RACI pada JA-01 sebelum menerima atau mengubah angka yang berasal dari bidang teknis.",
      self_regulation_fr:
        "Saat menerima serah terima tugas di OPD Anda, apakah sudah jelas siapa yang memverifikasi angka sebelum berkas keluar ke Diskominfo?",
      validator_flag: "NO_FS_PRAISE",
    },
    incorrectFeedback: {
      correctness_state: "incorrect",
      task_correction_ft:
        "Belum tepat. Walidata tidak boleh mengubah angka mentah dinas teknis secara sepihak ataupun meloloskan PDF scan ke Portal SDI (1.3.1, 4.3.4).",
      process_guidance_fp:
        "Terapkan alur pengembalian berkas Walidata pada JA-01 dan pastikan Produsen Data menyerahkan CSV/XLSX rapi beserta verifikasi angka.",
      self_regulation_fr:
        "Pernahkah unit Anda meminta Diskominfo memperbaiki atau mengetik ulang angka yang sebenarnya berasal dari catatan bidang Anda?",
      validator_flag: "NO_FS_PRAISE",
    },
  },
  {
    id: "D-Alt-02",
    set: "post-mutasi",
    title: "Perlakuan Seri Data dan Break in Series",
    prompt:
      "Selama 3 tahun terakhir, jumlah penyandang disabilitas tercatat di Dinas Sosial naik 45% pada tahun ke-3 karena perubahan metode pendataan (tahun ke-1 hanya mencatat penerima bantuan tunai, tahun ke-3 mencatat seluruh warga berkartu disabilitas di desa). Pada tabel publik Portal SDI, apa perlakuan wajib agar indikator 2.5.1 (Keterbandingan) terpenuhi?",
    options: [
      {
        key: "A",
        label: "Langsung menampilkan grafik kenaikan 45% sebagai lonjakan jumlah penyandang disabilitas baru.",
      },
      {
        key: "B",
        label: "Menghapus data 2 tahun pertama dari portal agar publik tidak bertanya-tanya.",
      },
      {
        key: "C",
        label:
          "Tetap menyajikan seri data lengkap dengan catatan kaki perubahan metodologi (break in series) dan penjelasan perbedaan cakupan definisi secara terbuka.",
      },
    ],
    correctKey: "C",
    mappedMisconceptions: ["M-05", "M-11"],
    jobAidCode: "JA-05",
    correctFeedback: {
      correctness_state: "correct",
      task_correction_ft:
        "Tepat. Indikator 2.5.1 dan 4.1.1 mewajibkan penjelasan eksplisit setiap terjadi perubahan konsep atau cakupan (break in series), bukan menyembunyikan data lama atau menafsirkan lonjakan administratif secara keliru.",
      process_guidance_fp:
        "Gunakan pola 3 baris catatan seri waktu pada JA-05 setiap kali cakupan register administrasi berubah antar-tahun.",
      self_regulation_fr:
        "Adakah tren naik-turun tajam pada grafik tahunan di meja serah terima OPD Anda yang sebenarnya dipicu perubahan formulir atau aturan pendataan?",
      validator_flag: "NO_FS_PRAISE",
    },
    incorrectFeedback: {
      correctness_state: "incorrect",
      task_correction_ft:
        "Belum tepat. Menghapus histori atau menafsirkan perubahan cakupan sebagai fenomena nyata melanggar keterbandingan data (2.5.1) dan keterbatasan register (M-05).",
      process_guidance_fp:
        "Sajikan seri utuh disertai catatan kaki break in series dan jelaskan perubahan definisi di Metadata Kegiatan (JA-05 dan JA-03).",
      self_regulation_fr:
        "Periksa laporan tahunan warisan petugas sebelumnya: apakah perubahan metode pengumpulan antar-tahun sudah ditulis di catatan tabel?",
      validator_flag: "NO_FS_PRAISE",
    },
  },
  {
    id: "D-Alt-03",
    set: "post-mutasi",
    title: "Audit Eviden Level 3 vs Level 4 pada SIMBATIK",
    prompt:
      "Saat pengisian SIMBATIK, sebuah dinas melampirkan: (1) SK Kepala Dinas tentang SOP Pengolahan Data yang berlaku seluruh bidang, (2) log pengecekan kesalahan Excel untuk kegiatan N-2, dan (3) foto rapat umum akhir tahun tanpa notulen evaluasi indikator maupun matriks pemutakhiran. Berapa batas wajar nilai EPSS indikator 2.2.1?",
    options: [
      {
        key: "A",
        label: "Level 5 karena sudah ada SOP dan rapat akhir tahun.",
      },
      {
        key: "B",
        label:
          "Level 3, karena aturan dan penerapan pada kegiatan ada, tetapi syarat reviu dan evaluasi formal minimal 1 (satu) kali dalam setahun (Level 4) dan tindak lanjut (Level 5) belum terbukti oleh berita acara atau notulen.",
      },
      {
        key: "C",
        label: "Level 1, karena tidak memakai aplikasi statistik berbayar.",
      },
    ],
    correctKey: "B",
    mappedMisconceptions: ["M-13"],
    jobAidCode: "JA-07",
    correctFeedback: {
      correctness_state: "correct",
      task_correction_ft:
        "Tepat. Level 4 pada Domain 2 menuntut bukti evaluasi berkala formal minimal 1 (satu) kali dalam setahun berupa berita acara, notulen, daftar hadir, dan matriks reviu, bukan sekadar foto rapat umum.",
      process_guidance_fp:
        "Uji setiap klaim eviden sebelum diajukan ke SIMBATIK memakai daftar periksa Level 3 sampai 5 pada JA-07.",
      self_regulation_fr:
        "Cek folder serah terima eviden di dinas Anda: apakah rapat koordinasi akhir tahun sudah menghasilkan matriks evaluasi khusus indikator statistik?",
      validator_flag: "NO_FS_PRAISE",
    },
    incorrectFeedback: {
      correctness_state: "incorrect",
      task_correction_ft:
        "Belum tepat. EPSS tidak menuntut perangkat lunak berbayar (Level 1 salah), namun Level 4 sampai 5 juga tidak sah tanpa berita acara evaluasi formal minimal 1 (satu) kali dalam setahun dan bukti tindak lanjut.",
      process_guidance_fp:
        "Gunakan templat Berita Acara Reviu dan Pemutakhiran Tahunan pada JA-07 agar bukti dukung Level 4 dan Level 5 tersusun rapi.",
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
  "MOD-00": "Peta Ekosistem & Diagnostik",
  "MOD-01": "Tahap 1: Perencanaan & SDS",
  "MOD-02": "Tahap 2: Tabel Rapi & Gate 2",
  "MOD-03": "Tahap 3: Olah & Privasi 6.4",
  "MOD-04": "Tahap 4: Rilis, ARC & Reviu",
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
