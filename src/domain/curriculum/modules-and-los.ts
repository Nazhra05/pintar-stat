import type {
  LearningModule,
  LearningObjective,
} from "@/domain/curriculum/types";

export const LEARNING_MODULES: readonly LearningModule[] = [
  {
    module_id: "MOD-00",
    title_id:
      "Peta Ekosistem Statistik Sektoral, Peran Penyelenggara, Klasifikasi Kompromin vs Survei, dan Tes Diagnostik Penempatan",
    est_jp: 0.5,
    sdi_stage_tag: "Governance",
    applicable_tiers: ["Tier 1", "Tier 2", "Tier 3", "Tier 4"],
    pathway_mode: "Kompromin-Default",
    content_version: "2026.1",
  },
  {
    module_id: "MOD-01",
    title_id:
      "Tahap 1 SDI: Daftar Data, Cek INDAH, 5 Komponen Standar Data (SDS), Draf Metadata Awal, Aturan ROMANTIK, Dummy Table, dan Quality Gate 1",
    est_jp: 1.0,
    sdi_stage_tag: "Stage 1",
    applicable_tiers: ["Tier 1", "Tier 2", "Tier 3", "Tier 4"],
    pathway_mode: "Kompromin-Default",
    content_version: "2026.1",
  },
  {
    module_id: "MOD-02",
    title_id:
      "Tahap 2 SDI: Pembakuan Tabel Rapi dari Bidang/UPTD, Kesepakatan Penyedia Data, Audit Kelengkapan Unit (4.4), dan Quality Gate 2",
    est_jp: 0.75,
    sdi_stage_tag: "Stage 2",
    applicable_tiers: ["Tier 1", "Tier 2"],
    pathway_mode: "Kompromin-Default",
    content_version: "2026.1",
  },
  {
    module_id: "MOD-03",
    title_id:
      "Tahap 3 SDI: Pengolahan Kompromin, Kode Referensi (NIK/Wilkerstat/Fasyankes), Quality Gate 3 Kewajaran, Konsistensi, SOP Revisi Data, dan Kontrol Kerahasiaan",
    est_jp: 1.25,
    sdi_stage_tag: "Stage 3",
    applicable_tiers: ["Tier 1", "Tier 2", "Tier 3"],
    pathway_mode: "Kompromin-Default",
    content_version: "2026.1",
  },
  {
    module_id: "MOD-04",
    title_id:
      "Tahap 4 SDI: Sinkronisasi Data-Metadata (6.1.1), Format Terbuka (CSV/API), Tingkat Akses, ARC Diseminasi, Pengarsipan, dan Siklus Reviu-Evaluasi-Pemutakhiran Tahunan",
    est_jp: 1.0,
    sdi_stage_tag: "Stage 4",
    applicable_tiers: ["Tier 1", "Tier 2", "Tier 3"],
    pathway_mode: "Kompromin-Default",
    content_version: "2026.1",
  },
  {
    module_id: "MOD-05",
    title_id:
      "Cabang Khusus Survei dan Big Data: Desain Kerangka dan Sampel, Uji Instrumen, Penimbang dan Presisi (SE/RSE/Deff), Wajib ROMANTIK, dan 5 Kriteria Big Data",
    est_jp: 1.0,
    sdi_stage_tag: "Survey Branch",
    applicable_tiers: ["Tier 1", "Tier 2", "Tier 3"],
    pathway_mode: "Survey-Branch",
    content_version: "2026.1",
  },
  {
    module_id: "MOD-06",
    title_id:
      "Tata Kelola Walidata, Kelembagaan Domain 4, Pemanfaatan Domain 5, Pemilihan 2 Kegiatan N-2, Audit Eviden Level 2 vs 3 vs 4/5, dan Persiapan Interviu TPB",
    est_jp: 1.5,
    sdi_stage_tag: "Governance",
    applicable_tiers: ["Tier 2", "Tier 3", "Tier 4"],
    pathway_mode: "Bypass-Target",
    content_version: "2026.1",
  },
];

export const LEARNING_OBJECTIVES: readonly LearningObjective[] = [
  {
    lo_id: "LO-01",
    module_id: "MOD-00",
    competency_statement_id:
      "Mengklasifikasikan peran OPD sendiri dalam Perpres 39/2019 (Produsen Data, Walidata Pendukung, Walidata, Pembina Data, Forum SDI) serta mengikuti penempatan diagnostik awal.",
    mapped_epss_codes: [],
    mapped_misconceptions: ["M-01", "M-02"],
    linked_job_aids: ["JA-01"],
  },
  {
    lo_id: "LO-02",
    module_id: "MOD-00",
    competency_statement_id:
      "Membedakan alur Kompromin, Survei, dan Cara Lain secara tepat tanpa terjebak mitos hanya-survei atau hafalan kaku 44 subproses GSBPM.",
    mapped_epss_codes: [],
    mapped_misconceptions: ["M-03", "M-12"],
    linked_job_aids: ["JA-01"],
  },
  {
    lo_id: "LO-03",
    module_id: "MOD-01",
    competency_statement_id:
      "Berpartisipasi dalam penyusunan Daftar Data dan Data Prioritas Forum SDI serta memeriksa ketersediaan data eksisting di INDAH sebelum merancang pengumpulan baru.",
    mapped_epss_codes: ["3.1.1", "4.3.2"],
    mapped_misconceptions: ["M-02"],
    linked_job_aids: ["JA-01"],
  },
  {
    lo_id: "LO-04",
    module_id: "MOD-01",
    competency_statement_id:
      "Menguraikan indikator OPD ke dalam 5 komponen Standar Data Statistik (SDS), mencocokkannya dengan SDSN, serta menyusun draf MS-Keg, MS-Var, dan MS-Ind sejak tahap desain.",
    mapped_epss_codes: ["1.1.1", "1.2.1", "3.1.2"],
    mapped_misconceptions: ["M-01", "M-09"],
    linked_job_aids: ["JA-02", "JA-03"],
  },
  {
    lo_id: "LO-05",
    module_id: "MOD-01",
    competency_statement_id:
      "Menentukan kewajiban dan jalur pengajuan ROMANTIK secara tepat (wajib hukum untuk survei vs dianjurkan untuk kompromin strategis) serta menyusun dummy table dan daftar periksa Gate 1 terkoreksi.",
    mapped_epss_codes: ["5.2.1", "3.1.3", "2.2.1"],
    mapped_misconceptions: ["M-04", "M-14"],
    linked_job_aids: ["JA-01", "JA-05"],
  },
  {
    lo_id: "LO-06",
    module_id: "MOD-02",
    competency_statement_id:
      "Membakukan format penerimaan data dari Bidang atau UPTD menggunakan tabel rapi tanpa merge cells (XLSX/CSV) serta membekali petugas pengisi dengan definisi seragam.",
    mapped_epss_codes: ["1.3.1", "2.4.3", "3.2.1"],
    mapped_misconceptions: ["M-07"],
    linked_job_aids: ["JA-04"],
  },
  {
    lo_id: "LO-07",
    module_id: "MOD-02",
    competency_statement_id:
      "Menyepakati jadwal pengiriman penyedia data dan menjalankan Audit Kelengkapan Unit (GSBPM 4.4 / Gate 2) agar unit yang belum melapor tidak berubah menjadi angka nol semu.",
    mapped_epss_codes: ["2.3.1", "3.2.1"],
    mapped_misconceptions: ["M-05", "M-06"],
    linked_job_aids: ["JA-05"],
  },
  {
    lo_id: "LO-08",
    module_id: "MOD-03",
    competency_statement_id:
      "Melakukan deduplikasi rekaman terkait, menyelaraskan klasifikasi kategori, dan menerapkan satu Kode Referensi seragam instansi berbasis NIK, Wilkerstat-Kemendagri, atau Fasyankes.",
    mapped_epss_codes: ["1.4.1", "3.3.1"],
    mapped_misconceptions: ["M-08"],
    linked_job_aids: ["JA-04"],
  },
  {
    lo_id: "LO-09",
    module_id: "MOD-03",
    competency_statement_id:
      "Menjalankan pemeriksaan kewajaran, pencilan, dan konsistensi lintas sumber pada Gate 3, menyusun catatan break in series, serta menerapkan SOP Revisi Data secara terbuka.",
    mapped_epss_codes: ["2.2.1", "2.5.1", "2.5.2", "3.3.1", "3.3.2"],
    mapped_misconceptions: ["M-11", "M-15"],
    linked_job_aids: ["JA-05"],
  },
  {
    lo_id: "LO-10",
    module_id: "MOD-03",
    competency_statement_id:
      "Menyaring tabel administrasi dari risiko identifikasi ulang individu langsung maupun tidak langsung melalui Statistical Disclosure Control dan menetapkan kategori akses Terbuka, Terbatas, atau Tertutup.",
    mapped_epss_codes: ["3.3.2", "4.1.4", "5.3.2"],
    mapped_misconceptions: ["M-10"],
    linked_job_aids: ["JA-06"],
  },
  {
    lo_id: "LO-11",
    module_id: "MOD-04",
    competency_statement_id:
      "Menjalankan serah terima verifikasi mutu Walidata Pendukung ke Diskominfo, menyinkronkan metadata aktual sebelum rilis, dan menerbitkan berkas terbuka multi-format yang terarsip resmi.",
    mapped_epss_codes: ["1.2.1", "1.3.1", "2.4.1", "2.4.3", "3.4.1"],
    mapped_misconceptions: ["M-07", "M-09"],
    linked_job_aids: ["JA-03", "JA-04", "JA-06"],
  },
  {
    lo_id: "LO-12",
    module_id: "MOD-04",
    competency_statement_id:
      "Mengelola ketepatan waktu rilis menggunakan Advanced Release Calendar (ARC), layanan pengguna, dan siklus tahunan reviu, evaluasi, serta pemutakhiran untuk membuka Level 4 dan 5 EPSS.",
    mapped_epss_codes: ["2.1.1", "2.1.2", "2.3.2", "2.4.2"],
    mapped_misconceptions: ["M-13"],
    linked_job_aids: ["JA-05", "JA-07"],
  },
  {
    lo_id: "LO-13",
    module_id: "MOD-05",
    competency_statement_id:
      "Merancang komponen khusus survei meliputi kerangka dan metode penarikan sampel, pengendalian bias kuesioner, uji validitas dan reliabilitas, serta pemenuhan wajib ROMANTIK.",
    mapped_epss_codes: ["3.1.2", "3.1.3", "3.2.1", "5.2.1"],
    mapped_misconceptions: ["M-03", "M-04"],
    linked_job_aids: ["JA-01"],
  },
  {
    lo_id: "LO-14",
    module_id: "MOD-05",
    competency_statement_id:
      "Menafsirkan penimbang survei dan ukuran presisi (SE, RSE, CI, Deff) secara tepat serta menilai 5 syarat kumulatif adopsi Big Data pada indikator EPSS 5.3.3.",
    mapped_epss_codes: ["2.2.1", "3.3.1", "5.3.3"],
    mapped_misconceptions: [],
    linked_job_aids: ["JA-07"],
  },
  {
    lo_id: "LO-15",
    module_id: "MOD-06",
    competency_statement_id:
      "Mengaudit dan mengoperasionalkan profesionalitas kelembagaan yang mencakup transparansi, netralitas dan objektivitas, tata kelola penjaminan kualitas, serta keamanan konfidensialitas.",
    mapped_epss_codes: ["4.1.1", "4.1.2", "4.1.3", "4.1.4"],
    mapped_misconceptions: ["M-10", "M-13"],
    linked_job_aids: ["JA-06", "JA-07"],
  },
  {
    lo_id: "LO-16",
    module_id: "MOD-06",
    competency_statement_id:
      "Memetakan kapasitas SDM statistik beserta ketahanan mutasi dan 8 komponen DAMA, serta menjalankan koordinasi tim internal, Forum SDI, Pembina Data BPS, dan tugas Walidata.",
    mapped_epss_codes: ["4.2.1", "4.2.2", "4.3.1", "4.3.2", "4.3.3", "4.3.4"],
    mapped_misconceptions: [],
    linked_job_aids: ["JA-07", "JA-08"],
  },
  {
    lo_id: "LO-17",
    module_id: "MOD-06",
    competency_statement_id:
      "Mengkurasi bukti pemanfaatan Statistik Dasar dan Sektoral dalam kebijakan, menyelenggarakan literasi dan pelayanan data, menyelaraskan Renaksi SDI, serta menegakkan rilis satu pintu.",
    mapped_epss_codes: ["5.1.1", "5.1.2", "5.1.3", "5.3.1", "5.3.2"],
    mapped_misconceptions: [],
    linked_job_aids: ["JA-07"],
  },
  {
    lo_id: "LO-18",
    module_id: "MOD-06",
    competency_statement_id:
      "Memilih 2 kegiatan statistik N-2 yang memenuhi syarat, mengaudit klaim bukti dukung SIMBATIK untuk mencegah penurunan nilai Level 3 ke Level 1 atau 2, dan menyiapkan pembelaan interviu TPB.",
    mapped_epss_codes: [
      "1.1.1",
      "1.2.1",
      "1.3.1",
      "1.4.1",
      "2.1.1",
      "2.1.2",
      "2.2.1",
      "2.3.1",
      "2.3.2",
      "2.4.1",
      "2.4.2",
      "2.4.3",
      "2.5.1",
      "2.5.2",
      "3.1.1",
      "3.1.2",
      "3.1.3",
      "3.2.1",
      "3.3.1",
      "3.3.2",
      "3.4.1",
      "4.1.1",
      "4.1.2",
      "4.1.3",
      "4.1.4",
      "4.2.1",
      "4.2.2",
      "4.3.1",
      "4.3.2",
      "4.3.3",
      "4.3.4",
      "5.1.1",
      "5.1.2",
      "5.1.3",
      "5.2.1",
      "5.3.1",
      "5.3.2",
      "5.3.3",
    ],
    mapped_misconceptions: ["M-13"],
    linked_job_aids: ["JA-07"],
  },
  {
    lo_id: "LO-19",
    module_id: "JA-08",
    competency_statement_id:
      "Menyadari dampak IPS pada Reformasi Birokrasi General, menerbitkan Perkada atau SK Tim Kerja, menjaga anggaran statistik APBD, mewajibkan SOP serah terima mutasi, dan mengusulkan formasi JF Statistisi.",
    mapped_epss_codes: ["4.2.1", "4.3.1", "4.3.2", "4.3.3", "4.3.4", "5.3.1"],
    mapped_misconceptions: [],
    linked_job_aids: ["JA-08"],
  },
];
