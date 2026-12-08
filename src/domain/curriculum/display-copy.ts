import type {
  DiagnosticPathwayMode,
  RoleTierNumber,
  ScaffoldingState,
} from "@/domain/assessment/diagnostic-router";
import type {
  ModuleId,
  PathwayMode,
  RoleTier,
  SDIStageTag,
} from "@/domain/curriculum/types";
import type { JobAidId } from "@/domain/job-aids/job-aids";

export type AccentTone = "lime" | "yellow" | "sky" | "magenta" | "orange";

export type MisconceptionCode =
  | "M-01"
  | "M-02"
  | "M-03"
  | "M-04"
  | "M-05"
  | "M-06"
  | "M-07"
  | "M-08"
  | "M-09"
  | "M-10"
  | "M-11"
  | "M-12"
  | "M-13"
  | "M-14"
  | "M-15";

export interface ModuleDisplayCopy {
  title: string;
  shortTitle: string;
  pillLabel: string;
  accent: AccentTone;
  durationLabel: string;
  summary: string;
}

export const MODULE_DISPLAY_MAP: Readonly<Record<ModuleId, ModuleDisplayCopy>> = {
  "MOD-00": {
    title: "Penyesuaian Peran & Cek Awal",
    shortTitle: "Penyesuaian Peran & Cek Awal",
    pillLabel: "CEK AWAL",
    accent: "sky",
    durationLabel: "5 menit",
    summary:
      "Kenali peran Anda di OPD dan sesuaikan jalur belajar agar langsung relevan dengan tugas harian.",
  },
  "MOD-01": {
    title: "1. Perencanaan & Standar Data",
    shortTitle: "Perencanaan & Standar Data",
    pillLabel: "TAHAP 1",
    accent: "lime",
    durationLabel: "±12 menit",
    summary:
      "Menyusun daftar data, memeriksa rujukan INDAH, 5 komponen standar data, metadata awal, dan aturan ROMANTIK.",
  },
  "MOD-02": {
    title: "2. Menyiapkan Tabel Rapi & Kelengkapan Data",
    shortTitle: "Menyiapkan Tabel Rapi & Kelengkapan Data",
    pillLabel: "TAHAP 2",
    accent: "yellow",
    durationLabel: "±10 menit",
    summary:
      "Membakukan tabel siap olah tanpa gabungan sel serta memeriksa kelengkapan laporan dari setiap unit.",
  },
  "MOD-03": {
    title: "3. Pemeriksaan Kewajaran & Privasi Data",
    shortTitle: "Pemeriksaan Kewajaran & Privasi Data",
    pillLabel: "TAHAP 3",
    accent: "sky",
    durationLabel: "±10 menit",
    summary:
      "Menyeragamkan kode referensi, mengecek kewajaran angka, mencatat revisi, dan menjaga privasi data warga.",
  },
  "MOD-04": {
    title: "4. Publikasi, Jadwal Rilis & Evaluasi Tahunan",
    shortTitle: "Publikasi, Jadwal Rilis & Evaluasi Tahunan",
    pillLabel: "TAHAP 4",
    accent: "magenta",
    durationLabel: "±10 menit",
    summary:
      "Menyelaraskan data dan metadata dalam format terbuka, menetapkan jadwal rilis, serta melakukan reviu tahunan.",
  },
  "MOD-05": {
    title: "Topik Tambahan: Survei & Big Data",
    shortTitle: "Survei & Big Data",
    pillLabel: "TOPIK TAMBAHAN",
    accent: "orange",
    durationLabel: "±10 menit",
    summary:
      "Panduan praktis desain sampel, uji instrumen, ketepatan estimasi survei, dan syarat pemanfaatan data besar.",
  },
  "MOD-06": {
    title: "Tata Kelola Walidata & Persiapan Bukti EPSS",
    shortTitle: "Tata Kelola Walidata & Bukti EPSS",
    pillLabel: "TATA KELOLA",
    accent: "magenta",
    durationLabel: "±10 menit",
    summary:
      "Pembinaan lintas OPD, pemeriksaan kualitas bukti dukung EPSS, dan persiapan verifikasi evaluasi tahunan.",
  },
};

export function getModuleDisplay(moduleId: ModuleId): ModuleDisplayCopy {
  return MODULE_DISPLAY_MAP[moduleId];
}

export interface JobAidDisplayCopy {
  title: string;
  shortTitle: string;
  pillLabel: string;
  accent: AccentTone;
  summary: string;
}

export const JOB_AID_DISPLAY_MAP: Readonly<Record<JobAidId, JobAidDisplayCopy>> = {
  "JA-01": {
    title: "Kartu Serah Terima Tugas (10 Menit)",
    shortTitle: "Kartu Serah Terima 10 Menit",
    pillLabel: "SERAH TERIMA",
    accent: "lime",
    summary:
      "Simpan tautan folder, kontak Walidata, dan catatan rutin agar pekerjaan aman saat mutasi.",
  },
  "JA-02": {
    title: "Formulir 5 Komponen Standar Data",
    shortTitle: "Formulir Standar Data",
    pillLabel: "STANDAR DATA",
    accent: "yellow",
    summary:
      "Susun konsep, definisi, klasifikasi, ukuran, dan satuan lalu ekspor langsung ke CSV.",
  },
  "JA-03": {
    title: "Lembar Kerja 3 Jenis Metadata",
    shortTitle: "Lembar Kerja Metadata",
    pillLabel: "METADATA",
    accent: "sky",
    summary:
      "Isi Metadata Kegiatan, Variabel, dan Indikator secara bertahap dan siap cetak.",
  },
  "JA-04": {
    title: "Daftar Cek Tabel Rapi & Kode Wilayah",
    shortTitle: "Daftar Cek Tabel Rapi",
    pillLabel: "TABEL RAPI",
    accent: "lime",
    summary:
      "Panduan cepat merapikan berkas Excel dari bidang atau unit layanan dan menyamakan kode referensi.",
  },
  "JA-05": {
    title: "Panduan Kendali Mutu & SOP Revisi Data",
    shortTitle: "Panduan Kendali Mutu",
    pillLabel: "KENDALI MUTU",
    accent: "yellow",
    summary:
      "Titik periksa kualitas data dan tata cara pencatatan ralat secara terbuka kepada pengguna.",
  },
  "JA-06": {
    title: "Daftar Cek Keamanan & Privasi Data Warga",
    shortTitle: "Daftar Cek Privasi Data",
    pillLabel: "PRIVASI DATA",
    accent: "orange",
    summary:
      "Pastikan tabel sebelum rilis bebas dari NIK, nama warga, dan rincian yang membuka identitas.",
  },
  "JA-07": {
    title: "Referensi 38 Indikator EPSS & Reviu Tahunan",
    shortTitle: "Referensi 38 Indikator EPSS",
    pillLabel: "REFERENSI EPSS",
    accent: "magenta",
    summary:
      "Direktori ringkas 38 indikator penilaian EPSS, syarat bukti dukung, dan pengingat reviu tahunan.",
  },
  "JA-08": {
    title: "Ringkasan Kebijakan Pimpinan Daerah",
    shortTitle: "Ringkasan Kebijakan Pimpinan",
    pillLabel: "PIMPINAN",
    accent: "sky",
    summary:
      "Ringkasan satu halaman keputusan strategis pimpinan terkait Perkada, anggaran, SDM, dan aturan mutasi.",
  },
};

export function getJobAidDisplay(jaId: JobAidId): JobAidDisplayCopy {
  return JOB_AID_DISPLAY_MAP[jaId];
}

export interface RoleTierDisplayCopy {
  tier: RoleTierNumber;
  label: string;
  shortLabel: string;
  summary: string;
}

export const ROLE_TIER_DISPLAY_MAP: Readonly<Record<RoleTierNumber, RoleTierDisplayCopy>> = {
  1: {
    tier: 1,
    label: "Pengelola Data OPD",
    shortLabel: "Pengelola Data",
    summary:
      "Menyiapkan, merapikan, dan mengirim data dari bidang atau unit kerja.",
  },
  2: {
    tier: 2,
    label: "Pemeriksa Data OPD (Walidata Pendukung)",
    shortLabel: "Pemeriksa Data OPD",
    summary:
      "Memeriksa tabel dan metadata internal OPD sebelum dikirim ke Diskominfo.",
  },
  3: {
    tier: 3,
    label: "Walidata Daerah (Diskominfo)",
    shortLabel: "Walidata Daerah",
    summary:
      "Memverifikasi data lintas OPD dan mengelola Portal Satu Data Daerah.",
  },
  4: {
    tier: 4,
    label: "Tim Penilai Internal & Forum Satu Data",
    shortLabel: "Tim Penilai & Forum",
    summary:
      "Menilai kesiapan bukti evaluasi EPSS dan mengoordinasikan kegiatan data.",
  },
  5: {
    tier: 5,
    label: "Pimpinan Daerah (Kepala OPD / Sekda)",
    shortLabel: "Pimpinan Daerah",
    summary:
      "Membuka langsung Ringkasan Kebijakan 1 Halaman (tanpa kuis atau pelatihan).",
  },
};

const ROLE_TIER_STRING_TO_NUM: Readonly<Record<RoleTier, RoleTierNumber>> = {
  "Tier 1": 1,
  "Tier 2": 2,
  "Tier 3": 3,
  "Tier 4": 4,
  "Tier 5": 5,
};

export function getRoleTierDisplay(tier: RoleTierNumber | RoleTier): RoleTierDisplayCopy {
  const num = typeof tier === "number" ? tier : ROLE_TIER_STRING_TO_NUM[tier];
  return ROLE_TIER_DISPLAY_MAP[num];
}

export interface PathwayDisplayCopy {
  label: string;
  shortLabel: string;
  adaptationNote: string;
  summary: string;
}

export const DIAGNOSTIC_PATHWAY_DISPLAY_MAP: Readonly<
  Record<DiagnosticPathwayMode, PathwayDisplayCopy>
> = {
  novice: {
    label: "Jalur Lengkap (Dengan Contoh Langkah demi Langkah)",
    shortLabel: "Jalur Lengkap Terpandu",
    adaptationNote: "Contoh ini menampilkan langkah lengkap dari awal hingga akhir.",
    summary:
      "Materi dimulai dari dasar dengan panduan contoh lengkap untuk setiap tahapan kerja.",
  },
  intermediate: {
    label: "Jalur Praktis (Fokus Latihan Pelengkapan)",
    shortLabel: "Jalur Praktis",
    adaptationNote: "Perhatikan bagian kunci untuk melengkapi langkah kerja Anda.",
    summary:
      "Materi berfokus pada praktik melengkapi standar data, tabel rapi, dan pemeriksaan mutu.",
  },
  bypass: {
    label: "Jalur Cepat (Langsung Tata Kelola & Audit)",
    shortLabel: "Jalur Cepat Tata Kelola",
    adaptationNote: "Ringkasan cepat untuk bahan audit dan verifikasi.",
    summary:
      "Dasar pengolahan data sudah Anda kuasai. Kami langsung arahkan ke topik tata kelola dan audit bukti.",
  },
  executive: {
    label: "Ringkasan Kebijakan Pimpinan Daerah",
    shortLabel: "Ringkasan Pimpinan",
    adaptationNote: "Ringkasan satu halaman khusus pengambilan keputusan pimpinan daerah.",
    summary:
      "Menampilkan keputusan strategis pimpinan daerah tanpa kuis atau latihan teknis.",
  },
};

export const CURRICULUM_PATHWAY_DISPLAY_MAP: Readonly<Record<PathwayMode, string>> = {
  "Kompromin-Default": "Jalur Utama Data Administrasi",
  "Survey-Branch": "Topik Tambahan Survei & Big Data",
  "Bypass-Target": "Jalur Cepat Tata Kelola & Audit",
};

export const SCAFFOLDING_STATE_DISPLAY_MAP: Readonly<Record<ScaffoldingState, string>> = {
  "state-a-worked": "Jalur Lengkap (Dengan Contoh Langkah demi Langkah)",
  "state-b-completion": "Jalur Praktis (Fokus Latihan Pelengkapan)",
  "state-c-audit": "Jalur Cepat (Langsung Tata Kelola & Audit)",
  "executive-non-coursework": "Ringkasan Kebijakan Pimpinan Daerah",
};

export function getDiagnosticPathwayDisplay(mode: DiagnosticPathwayMode): PathwayDisplayCopy {
  return DIAGNOSTIC_PATHWAY_DISPLAY_MAP[mode];
}

export interface SdiStageDisplayCopy {
  tag: SDIStageTag;
  stepNumber: 1 | 2 | 3 | 4 | null;
  pillLabel: string;
  title: string;
  summary: string;
  accent: AccentTone;
}

export const SDI_STAGE_DISPLAY_MAP: Readonly<Record<SDIStageTag, SdiStageDisplayCopy>> = {
  "Stage 1": {
    tag: "Stage 1",
    stepNumber: 1,
    pillLabel: "Tahap 1 dari 4: Perencanaan",
    title: "Perencanaan",
    summary:
      "Menyusun daftar data, mengecek rujukan INDAH, 5 komponen standar data, dan metadata awal.",
    accent: "lime",
  },
  "Stage 2": {
    tag: "Stage 2",
    stepNumber: 2,
    pillLabel: "Tahap 2 dari 4: Pengumpulan",
    title: "Pengumpulan",
    summary:
      "Membakukan tabel rapi dari bidang atau unit layanan serta memeriksa kelengkapan laporan unit.",
    accent: "yellow",
  },
  "Stage 3": {
    tag: "Stage 3",
    stepNumber: 3,
    pillLabel: "Tahap 3 dari 4: Pemeriksaan & Privasi",
    title: "Pemeriksaan & Privasi",
    summary:
      "Mengecek kewajaran angka, keseragaman kode referensi, prosedur revisi, dan privasi data warga.",
    accent: "sky",
  },
  "Stage 4": {
    tag: "Stage 4",
    stepNumber: 4,
    pillLabel: "Tahap 4 dari 4: Rilis & Evaluasi",
    title: "Rilis & Evaluasi",
    summary:
      "Menyelaraskan data dan metadata dalam format terbuka, jadwal rilis, serta evaluasi tahunan.",
    accent: "magenta",
  },
  "Survey Branch": {
    tag: "Survey Branch",
    stepNumber: null,
    pillLabel: "Topik Tambahan: Survei & Big Data",
    title: "Survei & Big Data",
    summary:
      "Panduan khusus bagi OPD yang menjalankan survei sampel responden atau memanfaatkan data besar.",
    accent: "orange",
  },
  Governance: {
    tag: "Governance",
    stepNumber: null,
    pillLabel: "Tata Kelola & Evaluasi",
    title: "Tata Kelola & Evaluasi",
    summary:
      "Pembagian peran penyelenggara data, verifikasi Walidata, dan penyiapan bukti evaluasi EPSS.",
    accent: "magenta",
  },
};

export const SDI_CORE_STAGES_DISPLAY: readonly SdiStageDisplayCopy[] = [
  SDI_STAGE_DISPLAY_MAP["Stage 1"],
  SDI_STAGE_DISPLAY_MAP["Stage 2"],
  SDI_STAGE_DISPLAY_MAP["Stage 3"],
  SDI_STAGE_DISPLAY_MAP["Stage 4"],
] as const;

export const SDI_CONTINUOUS_THREADS = [
  {
    key: "quality",
    title: "Kendali Mutu",
    summary: "Pemeriksaan kualitas di setiap tahap sebelum data diteruskan ke tahap berikutnya.",
  },
  {
    key: "metadata",
    title: "Metadata",
    summary: "Catatan definisi, variabel, dan metode yang diisi sejak awal agar konteks tidak hilang saat mutasi.",
  },
] as const;

export function getSdiStageDisplay(stage: SDIStageTag): SdiStageDisplayCopy {
  return SDI_STAGE_DISPLAY_MAP[stage];
}

export interface MisconceptionDisplayCopy {
  topicLabel: string;
  attentionNote: string;
}

export const MISCONCEPTION_DISPLAY_MAP: Readonly<
  Record<MisconceptionCode, MisconceptionDisplayCopy>
> = {
  "M-01": {
    topicLabel: "Perbedaan Data Mentah dan Statistik Sektoral",
    attentionNote:
      "Perlu perhatian: Data mentah perlu dilengkapi standar data dan metadata agar menjadi statistik siap pakai.",
  },
  "M-02": {
    topicLabel: "Pembagian Peran Produsen Data dan Walidata",
    attentionNote:
      "Perlu perhatian: OPD sebagai Produsen Data wajib menyiapkan data rapi dan metadata sebelum dikirim ke Diskominfo.",
  },
  "M-03": {
    topicLabel: "Standar Mutu pada Data Administrasi",
    attentionNote:
      "Perlu perhatian: Kompilasi data administrasi rutin tetap memerlukan standar data, cek kelengkapan, dan privasi.",
  },
  "M-04": {
    topicLabel: "Aturan Pengajuan Rekomendasi ROMANTIK",
    attentionNote:
      "Perlu perhatian: ROMANTIK wajib untuk survei lapangan dan sangat dianjurkan bagi kegiatan data administrasi strategis.",
  },
  "M-05": {
    topicLabel: "Batas Cakupan Catatan Layanan Administrasi",
    attentionNote:
      "Perlu perhatian: Catatan layanan hanya merekam warga yang terlayani sehingga batas cakupannya perlu ditulis di metadata.",
  },
  "M-06": {
    topicLabel: "Memisahkan Nilai Nol dengan Unit Belum Melapor",
    attentionNote:
      "Perlu perhatian: Unit yang terlambat mengirim laporan harus ditandai terpisah agar tidak tercampur dengan nilai nol asli.",
  },
  "M-07": {
    topicLabel: "Tabel Rapi Tanpa Gabungan Sel dan Format Terbuka",
    attentionNote:
      "Perlu perhatian: Berkas siap tukar menggunakan tabel datar CSV atau Excel tanpa gabungan sel judul dan subtotal warna.",
  },
  "M-08": {
    topicLabel: "Keseragaman Kode Referensi Wilayah dan Instansi",
    attentionNote:
      "Perlu perhatian: Seluruh bidang wajib memakai kode referensi baku nasional agar data mudah digabungkan.",
  },
  "M-09": {
    topicLabel: "Penyusunan Metadata Sejak Tahap Perencanaan",
    attentionNote:
      "Perlu perhatian: Metadata diisi bertahap sejak desain awal agar definisi tetap jelas meski staf berganti.",
  },
  "M-10": {
    topicLabel: "Perlindungan Privasi dan Identitas Warga",
    attentionNote:
      "Perlu perhatian: Daftar nama, NIK, atau rincian yang membuka identitas warga dilarang dipublikasikan secara terbuka.",
  },
  "M-11": {
    topicLabel: "Catatan Perubahan Definisi Antar Tahun",
    attentionNote:
      "Perlu perhatian: Perubahan definisi atau metode di tengah jalan wajib diberi catatan jeda seri secara terbuka.",
  },
  "M-12": {
    topicLabel: "Alur Kerja Statistik yang Adaptif",
    attentionNote:
      "Perlu perhatian: Tahapan kerja statistik bersifat adaptif dan dapat ditinjau ulang sesuai kebutuhan kegiatan.",
  },
  "M-13": {
    topicLabel: "Bukti Nyata untuk Penilaian EPSS",
    attentionNote:
      "Perlu perhatian: Penilaian EPSS membutuhkan bukti aturan mengikat, dokumen pelaksanaan nyata, dan evaluasi berkala.",
  },
  "M-14": {
    topicLabel: "Tindakan Saat Batas Toleransi Mutu Terlampaui",
    attentionNote:
      "Perlu perhatian: Status merah pada pemeriksaan mutu berarti proses ditahan dulu dan dilaporkan kepada penanggung jawab.",
  },
  "M-15": {
    topicLabel: "Prosedur Revisi Data yang Terbuka",
    attentionNote:
      "Perlu perhatian: Kesalahan data setelah terbit tetap diperbaiki secara terbuka disertai waktu dan alasan ralat.",
  },
};

export function getMisconceptionDisplay(code: string): MisconceptionDisplayCopy {
  const entry = MISCONCEPTION_DISPLAY_MAP[code as MisconceptionCode];
  if (entry) return entry;
  return {
    topicLabel: "Penguatan Praktik Kerja Data",
    attentionNote: "Perlu perhatian: Tinjau kembali langkah kerja standar pada topik terkait.",
  };
}

export const PLAIN_UI_COPY = {
  feedbackTask: "Penjelasan",
  feedbackProcess: "Langkah yang Dianjurkan",
  feedbackSelfReg: "Cek di Meja Kerja Anda",
  capstoneTitle: "Ujian Audit Kasus Data",
  portfolioTitle: "Paket Dokumen Kerja Nyata (20 JP)",
  refresherTitle: "Latihan Singkat Pengingat",
  clinicGuideTitle: "Panduan Sesi Klinik Data (90 Menit)",
  techRefSummary: "Referensi Teknis & Kode EPSS (Opsional)",
  roleSetupCta: "Atur Peran Saya",
  quickCheckCta: "Cek Awal 3 Menit",
  structuralNoticeShortTitle:
    "Catatan Penting Tentang Peran Pelatihan dan Kebijakan Daerah",
  structuralNoticeTitle:
    "Catatan Penting: Pelatihan Staf dan Kebijakan Daerah Saling Melengkapi",
  structuralNoticeBody:
    "Ringkasan ini mengukur kesiapan teknis staf dan kerapian dokumen kerja OPD. Peningkatan Indeks Pembangunan Statistik (IPS) Daerah secara menyeluruh tetap memerlukan dukungan kebijakan pimpinan: penegakan Perkada dan SK Tim Data, alokasi anggaran statistik APBD, pemenuhan tenaga fungsional statistisi, aturan serah terima saat mutasi, serta keselarasan portal pusat (INDAH dan SIPD-RI e-Walidata).",
} as const;
