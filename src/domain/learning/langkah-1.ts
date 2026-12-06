// Kelas 0, Langkah 1 ("Kenapa Data Tidak Bisa Langsung Jadi?") domain model & workflow simulator (D-31).
// Uses the 4 official SDI stages (modul-03 section 2.1) mapped to the 8 GSBPM phases.
// Content authority: docs/content/kelas-0/langkah-1.md.

export type PipelineStageId = "perencanaan" | "pengumpulan" | "pemeriksaan" | "penyebarluasan";

export type PipelineStage = {
  id: PipelineStageId;
  order: 1 | 2 | 3 | 4;
  label: string;
  actionHint: string;
};

export const PIPELINE_STAGES: readonly PipelineStage[] = [
  {
    id: "perencanaan",
    order: 1,
    label: "Perencanaan Data",
    actionHint: "Sepakati definisi & kriteria",
  },
  {
    id: "pengumpulan",
    order: 2,
    label: "Pengumpulan Data",
    actionHint: "Himpun angka dari kecamatan",
  },
  {
    id: "pemeriksaan",
    order: 3,
    label: "Pemeriksaan Data",
    actionHint: "Cek duplikat & salah ketik",
  },
  {
    id: "penyebarluasan",
    order: 4,
    label: "Penyebarluasan Data",
    actionHint: "Kirim laporan ke pimpinan",
  },
] as const;

export const SAFE_PIPELINE_ORDER: readonly PipelineStageId[] = [
  "perencanaan",
  "pengumpulan",
  "pemeriksaan",
  "penyebarluasan",
] as const;

export const SHUFFLED_STAGE_IDS: readonly PipelineStageId[] = [
  "penyebarluasan",
  "pemeriksaan",
  "perencanaan",
  "pengumpulan",
] as const;

export const TASK_CONTEXT =
  "Hitung jumlah Posyandu aktif di 3 kecamatan untuk laporan pimpinan";

export const TASK_CONTEXT_S3 =
  "Hitung jumlah ruang kelas SD rusak berat di 3 kecamatan untuk usulan anggaran";

export const S3_STAGE_HINTS: Record<PipelineStageId, string> = {
  perencanaan: "Sepakati kriteria ruang rusak berat",
  pengumpulan: "Himpun kondisi kelas dari tiap SD",
  pemeriksaan: "Saring sekolah ganda & angka janggal",
  penyebarluasan: "Kirim rekap resmi usulan anggaran",
};

export type PacketShape = "circle" | "square" | "triangle" | "check";

export type DataPacket = {
  area: string;
  value: number;
  shape: PacketShape;
  tag: string;
  bug?: string;
};

export type ReportCallout = {
  id: string;
  label: string;
  detail: string;
  badge: string;
};

export const MISMATCHED_PACKETS: readonly DataPacket[] = [
  { area: "Sangir", value: 18, shape: "circle", tag: "Hitung yang buka & tutup" },
  { area: "Sungai Pagu", value: 9, shape: "square", tag: "Hanya yang buka bulan ini" },
  { area: "Pauh Duo", value: 15, shape: "triangle", tag: "Tanpa catatan kriteria" },
] as const;

export const DIRTY_PACKETS: readonly DataPacket[] = [
  { area: "Sangir", value: 13, shape: "check", tag: "Definisi sama: buka rutin", bug: "Melati 2x" },
  { area: "Sungai Pagu", value: 11, shape: "check", tag: "Definisi sama: buka rutin" },
  { area: "Pauh Duo", value: 120, shape: "check", tag: "Definisi sama: buka rutin", bug: "Salah ketik" },
] as const;

export const VERIFIED_PACKETS: readonly DataPacket[] = [
  { area: "Sangir", value: 12, shape: "check", tag: "Definisi sama: buka rutin" },
  { area: "Sungai Pagu", value: 11, shape: "check", tag: "Definisi sama: buka rutin" },
  { area: "Pauh Duo", value: 12, shape: "check", tag: "Definisi sama: buka rutin" },
] as const;

export const REPORT_CALLOUTS: readonly ReportCallout[] = [
  {
    id: "duplicate",
    label: "Posyandu Melati (Sangir)",
    detail: "Tercatat dua kali pada rekap kecamatan",
    badge: "Duplikat 2x",
  },
  {
    id: "typo",
    label: "Pauh Duo tertulis 120",
    detail: "Seharusnya 12 Posyandu aktif",
    badge: "Salah ketik",
  },
] as const;

export const S3_MISMATCHED_PACKETS: readonly DataPacket[] = [
  { area: "Sangir", value: 14, shape: "circle", tag: "Campur rusak ringan & berat" },
  { area: "Sungai Pagu", value: 7, shape: "square", tag: "Hanya atap roboh" },
  { area: "Pauh Duo", value: 11, shape: "triangle", tag: "Tanpa patokan kerusakan" },
] as const;

export const S3_DIRTY_PACKETS: readonly DataPacket[] = [
  { area: "Sangir", value: 10, shape: "check", tag: "Kriteria sama: rusak berat", bug: "SDN 04 2x" },
  { area: "Sungai Pagu", value: 7, shape: "check", tag: "Kriteria sama: rusak berat" },
  { area: "Pauh Duo", value: 80, shape: "check", tag: "Kriteria sama: rusak berat", bug: "Salah ketik" },
] as const;

export const S3_VERIFIED_PACKETS: readonly DataPacket[] = [
  { area: "Sangir", value: 9, shape: "check", tag: "Kriteria sama: rusak berat" },
  { area: "Sungai Pagu", value: 7, shape: "check", tag: "Kriteria sama: rusak berat" },
  { area: "Pauh Duo", value: 8, shape: "check", tag: "Kriteria sama: rusak berat" },
] as const;

export const S3_REPORT_CALLOUTS: readonly ReportCallout[] = [
  {
    id: "s3-duplicate",
    label: "SDN 04 Sangir",
    detail: "Tercatat ganda dalam rekap kecamatan",
    badge: "Duplikat 2x",
  },
  {
    id: "s3-typo",
    label: "Pauh Duo tertulis 80",
    detail: "Seharusnya 8 ruang kelas rusak berat",
    badge: "Salah ketik",
  },
] as const;

// ---------- Screen 1: Samakan Definisi Sebelum Mengumpulkan ----------

export type Mission1OptionId = "kumpulkan-ulang" | "perencanaan" | "langsung-jumlahkan";

export type Mission1Option = {
  id: Mission1OptionId;
  label: string;
  hint: string;
};

export const MISSION_1_OPTIONS: readonly Mission1Option[] = [
  {
    id: "kumpulkan-ulang",
    label: "Kumpulkan Ulang",
    hint: "Minta 3 kecamatan kirim angka lagi",
  },
  {
    id: "perencanaan",
    label: "Perencanaan Data",
    hint: "Sepakati definisi & kriteria dulu",
  },
  {
    id: "langsung-jumlahkan",
    label: "Langsung Jumlahkan",
    hint: "Totalkan 18 + 9 + 15 apa adanya",
  },
] as const;

export type Mission1Result = {
  passed: boolean;
  outputKind: "mismatched" | "aligned";
  totalLabel: string;
  packets: readonly DataPacket[];
  feedback: string;
};

export function evaluateMission1(choice: Mission1OptionId): Mission1Result {
  if (choice === "perencanaan") {
    return {
      passed: true,
      outputKind: "aligned",
      totalLabel: "35",
      packets: VERIFIED_PACKETS,
      feedback:
        "Tepat. Lewat Perencanaan Data di awal, definisi Posyandu aktif disepakati dulu sehingga angka ketiga kecamatan setara (35, bukan 42).",
    };
  }

  if (choice === "kumpulkan-ulang") {
    return {
      passed: false,
      outputKind: "mismatched",
      totalLabel: "?",
      packets: MISMATCHED_PACKETS,
      feedback:
        "Meminta data ulang tanpa menyepakati definisi tetap membuat tiap kecamatan menghitung Posyandu aktif dengan cara berbeda.",
    };
  }

  return {
    passed: false,
    outputKind: "mismatched",
    totalLabel: "42?",
    packets: MISMATCHED_PACKETS,
    feedback:
      "Menjumlahkan 18 + 9 + 15 menghasilkan 42 yang keliru karena ketiganya menghitung Posyandu aktif dengan patokan berbeda.",
  };
}

// ---------- Screen 2: Pemeriksaan Data Sebelum Penyebarluasan ----------

export type Mission2StageId = "pemeriksaan" | "penyebarluasan";

export type Mission2Result = {
  passed: boolean;
  outputKind: "dirty-report" | "verified";
  totalLabel: string;
  failedSlotIndex: number | null;
  packets: readonly DataPacket[];
  callouts: readonly ReportCallout[];
  feedback: string;
};

export function evaluateMission2(
  tailSlots: readonly [Mission2StageId, Mission2StageId],
): Mission2Result {
  if (tailSlots[0] === "pemeriksaan" && tailSlots[1] === "penyebarluasan") {
    return {
      passed: true,
      outputKind: "verified",
      totalLabel: "35",
      failedSlotIndex: null,
      packets: VERIFIED_PACKETS,
      callouts: [],
      feedback:
        "Tepat. Pemeriksaan Data menyaring duplikat dan salah ketik terlebih dahulu, baru laporan bersih 35 Posyandu aktif disebarluaskan.",
    };
  }

  return {
    passed: false,
    outputKind: "dirty-report",
    totalLabel: "144?",
    failedSlotIndex: 2,
    packets: DIRTY_PACKETS,
    callouts: REPORT_CALLOUTS,
    feedback:
      "Laporan telanjur dikirim ke pimpinan dengan duplikat dan salah ketik karena Penyebarluasan Data dilakukan sebelum Pemeriksaan Data.",
  };
}

// ---------- Screen 3: Full 4-Stage SDI Workflow Simulator ----------

export type PipelineOutputKind = "empty-report" | "mismatched" | "dirty-report" | "verified";

export type PipelineSimulation = {
  passed: boolean;
  outputKind: PipelineOutputKind;
  totalLabel: string;
  failedStageId: PipelineStageId | null;
  packets: readonly DataPacket[];
  callouts: readonly ReportCallout[];
  feedback: string;
};

export function simulateFullPipeline(sequence: readonly PipelineStageId[]): PipelineSimulation {
  const idxPlan = sequence.indexOf("perencanaan");
  const idxCollect = sequence.indexOf("pengumpulan");
  const idxCheck = sequence.indexOf("pemeriksaan");
  const idxPublish = sequence.indexOf("penyebarluasan");

  if (idxPublish < idxCollect) {
    return {
      passed: false,
      outputKind: "empty-report",
      totalLabel: "0",
      failedStageId: "penyebarluasan",
      packets: [],
      callouts: [],
      feedback:
        "Laporan kosong terkirim karena Penyebarluasan Data dilakukan sebelum Pengumpulan Data.",
    };
  }

  if (idxCollect < idxPlan) {
    return {
      passed: false,
      outputKind: "mismatched",
      totalLabel: "?",
      failedStageId: "pengumpulan",
      packets: S3_MISMATCHED_PACKETS,
      callouts: [],
      feedback:
        "Angka ruang kelas masuk dengan patokan kerusakan berbeda karena Pengumpulan Data berjalan sebelum Perencanaan Data.",
    };
  }

  if (idxCheck < idxCollect) {
    return {
      passed: false,
      outputKind: "dirty-report",
      totalLabel: "97?",
      failedStageId: "pemeriksaan",
      packets: S3_DIRTY_PACKETS,
      callouts: S3_REPORT_CALLOUTS,
      feedback:
        "Pemeriksaan Data tidak bisa menyaring kesalahan karena berjalan sebelum data dikumpulkan, sehingga duplikat dan salah ketik tetap lolos.",
    };
  }

  if (idxPublish < idxCheck) {
    return {
      passed: false,
      outputKind: "dirty-report",
      totalLabel: "97?",
      failedStageId: "penyebarluasan",
      packets: S3_DIRTY_PACKETS,
      callouts: S3_REPORT_CALLOUTS,
      feedback:
        "Laporan berisi duplikat SDN 04 dan salah ketik 80 telanjur dikirim karena Penyebarluasan Data berjalan sebelum Pemeriksaan Data.",
    };
  }

  return {
    passed: true,
    outputKind: "verified",
    totalLabel: "24",
    failedStageId: null,
    packets: S3_VERIFIED_PACKETS,
    callouts: [],
    feedback:
      "Tepat! Alur kerja yang utuh menjaga usulan anggaran tetap akurat (24 ruang rusak berat) dari definisi hingga laporan resmi.",
  };
}

// ---------- Screen 4: Office Case Diagnosis ----------

export type DiagnosisSymptom = {
  id: string;
  symptom: string;
  brokenTag: string;
  healedTag: string;
  expectedStage: PipelineStageId;
  correctFeedback: string;
  wrongHint: string;
};

export const SCREEN_4_SYMPTOMS: readonly DiagnosisSymptom[] = [
  {
    id: "duplicate-jump",
    symptom:
      "Rekap data balita dari 3 puskesmas sudah masuk ke dinas, tetapi 2 nagari tercatat ganda dan totalnya melonjak tajam.",
    brokenTag: "Perlu diagnosis",
    healedTag: "Tersaring & wajar",
    expectedStage: "pemeriksaan",
    correctFeedback:
      "Tepat. Data ganda dan lonjakan tidak wajar seharusnya tertangkap pada tahap Pemeriksaan Data.",
    wrongHint:
      "Datanya sudah dihimpun, tetapi belum disaring dari kesalahan sebelum dilaporkan.",
  },
  {
    id: "mismatch-rules",
    symptom:
      "Dua bidang melaporkan jumlah sekolah aktif berbeda jauh karena satu ikut menghitung madrasah sementara yang lain tidak.",
    brokenTag: "Perlu diagnosis",
    healedTag: "Definisi seragam",
    expectedStage: "perencanaan",
    correctFeedback:
      "Tepat. Kesepakatan definisi dan cakupan data ditetapkan sejak tahap Perencanaan Data.",
    wrongHint:
      "Masalahnya muncul sebelum pengumpulan karena cakupan objek yang dihitung belum disepakati.",
  },
] as const;

export type DiagnosisEvaluation = {
  correct: boolean;
  feedback: string;
  isFinalItem: boolean;
};

export function evaluateDiagnosisTap(
  symptomIndex: number,
  tappedStage: PipelineStageId,
): DiagnosisEvaluation {
  const item = SCREEN_4_SYMPTOMS[symptomIndex];
  if (!item) {
    throw new Error(`Invalid symptom index: ${symptomIndex}`);
  }
  const correct = tappedStage === item.expectedStage;
  return {
    correct,
    feedback: correct ? item.correctFeedback : item.wrongHint,
    isFinalItem: symptomIndex === SCREEN_4_SYMPTOMS.length - 1,
  };
}

// ---------- Screen 5: 4 SDI Stages -> 8 GSBPM Phases & Takeaway ----------

export type GsbpmPhaseChip = {
  number: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
  name: string;
  preview: string;
};

export type GsbpmStageGroup = {
  stageId: PipelineStageId;
  stageLabel: string;
  bridgeNote?: string;
  phases: readonly GsbpmPhaseChip[];
};

export const GSBPM_EXPANSION: readonly GsbpmStageGroup[] = [
  {
    stageId: "perencanaan",
    stageLabel: "Perencanaan Data",
    phases: [
      { number: 1, name: "Identifikasi Kebutuhan", preview: "Pastikan kebutuhan dan tujuan data" },
      { number: 2, name: "Perancangan", preview: "Tetapkan definisi, variabel, dan alur" },
      { number: 3, name: "Pembangunan", preview: "Siapkan instrumen dan uji coba" },
    ],
  },
  {
    stageId: "pengumpulan",
    stageLabel: "Pengumpulan Data",
    phases: [{ number: 4, name: "Pengumpulan", preview: "Himpun data sesuai aturan baku" }],
  },
  {
    stageId: "pemeriksaan",
    stageLabel: "Olah OPD & Pemeriksaan",
    bridgeNote:
      "OPD mengolah & memvalidasi internal (Fase 5-6), lalu Walidata (Diskominfo) melakukan Pemeriksaan Data prinsip SDI sebelum rilis.",
    phases: [
      { number: 5, name: "Proses", preview: "OPD bersihkan duplikat, edit, dan gabungkan" },
      { number: 6, name: "Analisis", preview: "OPD cek kewajaran sebelum diperiksa Walidata" },
    ],
  },
  {
    stageId: "penyebarluasan",
    stageLabel: "Penyebarluasan Data",
    phases: [{ number: 7, name: "Diseminasi", preview: "Rilis data rapi bersama metadata" }],
  },
] as const;

export const GSBPM_EVALUATION_BRIDGE: GsbpmPhaseChip = {
  number: 8,
  name: "Evaluasi",
  preview: "Tinjau seluruh siklus untuk umpan balik Perencanaan tahun berikutnya",
};

export const TAKEAWAY_CARD = {
  title: "Peta 4 Tahap SDI → 8 Fase GSBPM",
  rule: "Alur data berjalan utuh dari perencanaan, pengumpulan, olah OPD & pemeriksaan, penyebarluasan, lalu ditutup evaluasi untuk siklus tahun berikutnya.",
} as const;
