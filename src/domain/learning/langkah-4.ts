export type UpstreamPhaseId = "fase-1" | "fase-2" | "fase-3" | "fase-4";

export type UpstreamPhase = {
  id: UpstreamPhaseId;
  number: 1 | 2 | 3 | 4;
  name: string;
  railLabel: string;
  shortCue: string;
  deliverableChip: string;
  deliverableDetail: string;
};

export const UPSTREAM_PHASES: readonly UpstreamPhase[] = [
  {
    id: "fase-1",
    number: 1,
    name: "Identifikasi Kebutuhan",
    railLabel: "Identifikasi Kebutuhan",
    shortCue: "Cek kebutuhan & data ada",
    deliverableChip: "Kerangka Acuan (KAK) & Cek Data",
    deliverableDetail:
      "Pastikan kebutuhan data benar-benar ada dan cek ketersediaan data di sistem yang sudah berjalan sebelum memulai kegiatan baru.",
  },
  {
    id: "fase-2",
    number: 2,
    name: "Perancangan",
    railLabel: "Perancangan",
    shortCue: "Definisi & rekomendasi BPS",
    deliverableChip: "Definisi Variabel & ROMANTIK",
    deliverableDetail:
      "Tetapkan konsep, definisi, satuan, dan metadata; ajukan Rekomendasi Kegiatan Statistik (ROMANTIK) ke BPS sebelum survei atau kegiatan statistik baru.",
  },
  {
    id: "fase-3",
    number: 3,
    name: "Pembangunan",
    railLabel: "Pembangunan",
    shortCue: "Buat & uji formulir",
    deliverableChip: "Template Rapi dan Uji Coba Instrumen",
    deliverableDetail:
      "Susun instrumen atau template tabel yang ramah pengolahan otomatis, lalu lakukan uji coba sebelum disebar ke lapangan.",
  },
  {
    id: "fase-4",
    number: 4,
    name: "Pengumpulan",
    railLabel: "Pengumpulan",
    shortCue: "Bekali & himpun data",
    deliverableChip: "Pelatihan Petugas dan Himpun Data",
    deliverableDetail:
      "Bekali petugas lapangan untuk menyamakan persepsi sebelum mengumpulkan data sesuai rancangan.",
  },
];

/* ---------- Screen 1: Domino Causal Diagnosis ---------- */

export type IncomingEntry = {
  id: string;
  kecamatan: string;
  value: string;
  status: "messy" | "clean";
};

export const SCREEN_1_CONTEXT =
  "Tugas OPD: Himpun jumlah ruang belajar aktif dari 7 kecamatan.";

export const SCREEN_1_MESSY_ENTRIES: readonly IncomingEntry[] = [
  { id: "sangir", kecamatan: "Sangir", value: "12 ruang", status: "messy" },
  { id: "sungai-pagu", kecamatan: "Sungai Pagu", value: "dua belas", status: "messy" },
  { id: "kpgd", kecamatan: "KPGD", value: "[Kosong]", status: "messy" },
];

export const SCREEN_1_CLEAN_ENTRIES: readonly IncomingEntry[] = [
  { id: "sangir", kecamatan: "Sangir", value: "12", status: "clean" },
  { id: "sungai-pagu", kecamatan: "Sungai Pagu", value: "12", status: "clean" },
  { id: "kpgd", kecamatan: "KPGD", value: "9", status: "clean" },
];

export type Screen1DiagnosisResult = {
  selectedPhaseId: UpstreamPhaseId;
  correct: boolean;
  repairWaveActive: boolean;
  entries: readonly IncomingEntry[];
  feedback: string;
};

export function evaluateScreen1Domino(
  phaseId: UpstreamPhaseId,
): Screen1DiagnosisResult {
  if (phaseId === "fase-3") {
    return {
      selectedPhaseId: phaseId,
      correct: true,
      repairWaveActive: true,
      entries: SCREEN_1_CLEAN_ENTRIES,
      feedback:
        "Tepat! Fase 3 (Pembangunan) terlewat untuk menguji coba instrumen, sehingga format isian beragam baru muncul saat pengumpulan.",
    };
  }

  if (phaseId === "fase-1") {
    return {
      selectedPhaseId: phaseId,
      correct: false,
      repairWaveActive: false,
      entries: SCREEN_1_MESSY_ENTRIES,
      feedback:
        "Fase 1 memeriksa kebutuhan dan ketersediaan data, belum menguji kejelasan bentuk formulir bagi petugas.",
    };
  }

  if (phaseId === "fase-2") {
    return {
      selectedPhaseId: phaseId,
      correct: false,
      repairWaveActive: false,
      entries: SCREEN_1_MESSY_ENTRIES,
      feedback:
        "Fase 2 menetapkan rancangan konsep di atas kertas, tetapi masalah format isian ini lolos karena formulir belum diuji coba.",
    };
  }

  return {
    selectedPhaseId: phaseId,
    correct: false,
    repairWaveActive: false,
    entries: SCREEN_1_MESSY_ENTRIES,
    feedback:
      "Gejalanya memang muncul saat Fase 4, tetapi sumber masalahnya terjadi satu fase sebelum formulir disebar.",
  };
}

/* ---------- Screen 2: Proposal Card Audit ---------- */

export type ProposalSectionId = "biaya" | "cek-data" | "jadwal";

export type ProposalSection = {
  id: ProposalSectionId;
  label: string;
  initialValue: string;
  revealedValue?: string;
  revealedNote?: string;
};

export const SCREEN_2_CONTEXT =
  "Usulan OPD: Survei Baru Jumlah Ruang Kelas SD se-Kabupaten.";

export const SCREEN_2_PROPOSAL_TITLE = "Survei Baru Jumlah Ruang Kelas SD";

export const SCREEN_2_PROPOSAL_SECTIONS: readonly ProposalSection[] = [
  {
    id: "biaya",
    label: "Estimasi Biaya",
    initialValue: "Rp 45 juta",
  },
  {
    id: "cek-data",
    label: "Cek Data Tersedia",
    initialValue: "Belum dikonfirmasi",
    revealedValue: "Ditemukan di Dapodik dan BPS",
    revealedNote: "Hindari survei ganda",
  },
  {
    id: "jadwal",
    label: "Jadwal Rapat Internal",
    initialValue: "Pekan depan",
  },
];

export type ProposalAuditResult = {
  sectionId: ProposalSectionId;
  correct: boolean;
  namedPhaseId: UpstreamPhaseId | null;
  feedback: string;
};

export function evaluateProposalAudit(
  sectionId: ProposalSectionId,
): ProposalAuditResult {
  if (sectionId === "cek-data") {
    return {
      sectionId,
      correct: true,
      namedPhaseId: "fase-1",
      feedback:
        "Benar! Pada Fase 1 (Identifikasi Kebutuhan), cek ketersediaan data di Dapodik dan BPS wajib dilakukan agar tidak terjadi survei ganda.",
    };
  }

  if (sectionId === "biaya") {
    return {
      sectionId,
      correct: false,
      namedPhaseId: null,
      feedback:
        "Estimasi biaya belum perlu dibahas sebelum kita memastikan apakah datanya memang belum tersedia di sistem lain.",
    };
  }

  return {
    sectionId,
    correct: false,
    namedPhaseId: null,
    feedback:
      "Jadwal rapat internal sebaiknya menunggu kepastian apakah survei baru ini benar-benar dibutuhkan.",
  };
}

/* ---------- Screen 3: Design Desk 2-Switch Simulator ---------- */

export const SCREEN_3_CONTEXT =
  "Tahap: Fase 2 (Perancangan) untuk kegiatan statistik baru OPD.";

export type DesignDeskState = {
  definisiVariabel: boolean;
  rekomendasiBps: boolean;
};

export type GateStatus = "blocked" | "partial" | "open";

export type DesignDeskResult = {
  passed: boolean;
  gateStatus: GateStatus;
  gateLabel: string;
  namedPhaseId: UpstreamPhaseId | null;
  feedback: string;
};

export function evaluateDesignDesk(state: DesignDeskState): DesignDeskResult {
  if (state.definisiVariabel && state.rekomendasiBps) {
    return {
      passed: true,
      gateStatus: "open",
      gateLabel: "Lolos Gerbang Walidata dan BPS",
      namedPhaseId: "fase-2",
      feedback:
        "Tepat! Di Fase 2 (Perancangan), definisi variabel baku dan pengajuan ROMANTIK (Rekomendasi Kegiatan Statistik BPS) sebelum pengumpulan membuka jalan ke pembangunan instrumen.",
    };
  }

  if (state.definisiVariabel && !state.rekomendasiBps) {
    return {
      passed: false,
      gateStatus: "partial",
      gateLabel: "Tertahan di Gerbang BPS",
      namedPhaseId: null,
      feedback:
        "Definisi variabel sudah baku, tetapi meminta catatan BPS setelah data masuk sudah terlambat. Ajukan ROMANTIK (Rekomendasi Kegiatan Statistik BPS) sebelum pengumpulan dimulai.",
    };
  }

  if (!state.definisiVariabel && state.rekomendasiBps) {
    return {
      passed: false,
      gateStatus: "partial",
      gateLabel: "Tertahan di Gerbang Walidata",
      namedPhaseId: null,
      feedback:
        "Rekomendasi BPS sudah diajukan sebelum pengumpulan, tetapi membiarkan definisi ikut kebiasaan kecamatan akan memicu perbedaan tafsir.",
    };
  }

  return {
    passed: false,
    gateStatus: "blocked",
    gateLabel: "Ditolak Walidata dan BPS",
    namedPhaseId: null,
    feedback:
      "Rancangan masih berisiko: definisi mengikuti kebiasaan lokal dan pengajuan ROMANTIK (Rekomendasi Kegiatan Statistik BPS) baru direncanakan setelah data masuk.",
  };
}

/* ---------- Screen 4: Spot & Fix 3x3 Mini Spreadsheet ---------- */

export type SpreadsheetCellId =
  | "h-kec"
  | "h-merged"
  | "r1-kec"
  | "r1-mixed"
  | "r2-kec"
  | "r2-num"
  | "r2-unit";

export type SpreadsheetDefectId = "h-merged" | "r1-mixed";

export const SPREADSHEET_DEFECT_IDS: readonly SpreadsheetDefectId[] = [
  "h-merged",
  "r1-mixed",
];

export const SCREEN_4_CONTEXT =
  "Instrumen Kompromin: Template Rekap Fasilitas Kesehatan.";

export type SpreadsheetTapResult = {
  cellId: SpreadsheetCellId;
  isDefect: boolean;
  fixedDefectIds: readonly SpreadsheetDefectId[];
  allFixed: boolean;
  sheetStatusLabel: string;
  namedPhaseId: UpstreamPhaseId | null;
  feedback: string;
};

export function evaluateSpreadsheetTap(
  currentFixedIds: readonly SpreadsheetDefectId[],
  cellId: SpreadsheetCellId,
): SpreadsheetTapResult {
  const isDefect = cellId === "h-merged" || cellId === "r1-mixed";

  if (!isDefect) {
    const allFixed = currentFixedIds.length === SPREADSHEET_DEFECT_IDS.length;
    const cleanFeedback =
      cellId === "r2-num"
        ? "Sel angka 11 sudah bersih tanpa teks tambahan sehingga langsung bisa dihitung otomatis."
        : "Sel ini sudah rapi dan terbaca mesin, coba periksa sel yang tergabung atau mencampur angka dan teks.";

    return {
      cellId,
      isDefect: false,
      fixedDefectIds: currentFixedIds,
      allFixed,
      sheetStatusLabel: allFixed
        ? "Siap Uji Coba"
        : `Perlu Perbaikan (${currentFixedIds.length}/2)`,
      namedPhaseId: allFixed ? "fase-3" : null,
      feedback: cleanFeedback,
    };
  }

  const nextSet = new Set<SpreadsheetDefectId>(currentFixedIds);
  nextSet.add(cellId);
  const nextFixed = SPREADSHEET_DEFECT_IDS.filter((id) => nextSet.has(id));
  const allFixed = nextFixed.length === SPREADSHEET_DEFECT_IDS.length;

  if (allFixed) {
    return {
      cellId,
      isDefect: true,
      fixedDefectIds: nextFixed,
      allFixed: true,
      sheetStatusLabel: "Siap Uji Coba",
      namedPhaseId: "fase-3",
      feedback:
        "Semua sel bermasalah berhasil diperbaiki! Di Fase 3 (Pembangunan), template tabel dirapikan sebelum uji coba instrumen.",
    };
  }

  const partialFeedback =
    cellId === "h-merged"
      ? "Header tergabung sudah dipisah menjadi Jumlah dan Satuan agar kolom terbaca otomatis, tinggal 1 sel lagi."
      : "Nilai campuran sudah dipisah menjadi angka 14 dan satuan unit agar bisa dijumlahkan mesin, tinggal 1 sel lagi.";

  return {
    cellId,
    isDefect: true,
    fixedDefectIds: nextFixed,
    allFixed: false,
    sheetStatusLabel: `Perlu Perbaikan (${nextFixed.length}/2)`,
    namedPhaseId: null,
    feedback: partialFeedback,
  };
}

/* ---------- Screen 5: Fase 4 (Pengumpulan) Collector Briefing Lab ---------- */

export type BriefingRow = {
  id: string;
  kecamatan: string;
  officerNote: string;
  aligned: boolean;
};

export const SCREEN_5_BRIEFING_CONTEXT =
  "Instrumen sudah rapi di Fase 3. Kini 3 petugas kecamatan siap mengumpulkan data ruang rusak berat.";

export const SCREEN_5_UNBRIEFED_ROWS: readonly BriefingRow[] = [
  {
    id: "sangir",
    kecamatan: "Sangir",
    officerNote: "Catat genteng bocor sebagai rusak berat",
    aligned: false,
  },
  {
    id: "sungai-pagu",
    kecamatan: "Sungai Pagu",
    officerNote: "Hanya catat dinding retak besar",
    aligned: false,
  },
  {
    id: "pauh-duo",
    kecamatan: "Pauh Duo",
    officerNote: "Ikut masukkan gudang sekolah",
    aligned: false,
  },
];

export const SCREEN_5_BRIEFED_ROWS: readonly BriefingRow[] = [
  {
    id: "sangir",
    kecamatan: "Sangir",
    officerNote: "Gunakan daftar cek rusak berat baku",
    aligned: true,
  },
  {
    id: "sungai-pagu",
    kecamatan: "Sungai Pagu",
    officerNote: "Gunakan daftar cek rusak berat baku",
    aligned: true,
  },
  {
    id: "pauh-duo",
    kecamatan: "Pauh Duo",
    officerNote: "Hanya ruang kelas, gudang dipisahkan",
    aligned: true,
  },
];

export type BriefingResult = {
  briefed: boolean;
  passed: boolean;
  statusLabel: string;
  rows: readonly BriefingRow[];
  namedPhaseId: UpstreamPhaseId | null;
  feedback: string;
};

export function evaluateBriefingChoice(briefed: boolean): BriefingResult {
  if (briefed) {
    return {
      briefed: true,
      passed: true,
      statusLabel: "Persepsi Petugas Seragam",
      rows: SCREEN_5_BRIEFED_ROWS,
      namedPhaseId: "fase-4",
      feedback:
        "Tepat! Di Fase 4 (Pengumpulan), membekali petugas menyamakan tafsir di lapangan sebelum data dihimpun dan diserahterimakan.",
    };
  }

  return {
    briefed: false,
    passed: false,
    statusLabel: "Tafsir Lapangan Berbeda",
    rows: SCREEN_5_UNBRIEFED_ROWS,
    namedPhaseId: null,
    feedback:
      "Hanya mengirim surat edaran lewat grup WA tanpa briefing tetap membuat petugas menafsirkan kriteria rusak berat secara berbeda meski formulirnya sudah rapi.",
  };
}

/* ---------- Screen 6: Root-Cause Detective (2 Cases) ---------- */

export type RootCauseCase = {
  id: string;
  kicker: string;
  symptom: string;
  correctPhaseId: UpstreamPhaseId;
  correctFeedback: string;
  wrongFeedback: Record<UpstreamPhaseId, string>;
};

export const SCREEN_5_CASES: readonly RootCauseCase[] = [
  {
    id: "kasus-1",
    kicker: "Kasus 1 dari 2",
    symptom:
      "Kuesioner dan pedoman sudah baku, tetapi petugas langsung turun tanpa briefing sehingga berbeda cara menafsirkan pertanyaan saat pengumpulan berjalan.",
    correctPhaseId: "fase-4",
    correctFeedback:
      "Tepat! Pelatihan untuk menyamakan persepsi petugas merupakan bagian dari Fase 4 (Pengumpulan).",
    wrongFeedback: {
      "fase-1":
        "Kebutuhan data sudah jelas, kendala ini muncul karena petugas lapangan belum disamakan persepsinya.",
      "fase-2":
        "Rancangan kuesioner sudah selesai, tetapi perbedaan tafsir di lapangan dicegah lewat pelatihan petugas.",
      "fase-3":
        "Instrumen sudah terbangun, masalah ini terjadi saat pembekalan petugas sebelum turun mengumpulkan data.",
      "fase-4":
        "Tepat! Pelatihan untuk menyamakan persepsi petugas merupakan bagian dari Fase 4 (Pengumpulan).",
    },
  },
  {
    id: "kasus-2",
    kicker: "Kasus 2 dari 2",
    symptom:
      "Setelah angka masuk, baru disadari definisi dan satuan variabel belum disepakati.",
    correctPhaseId: "fase-2",
    correctFeedback:
      "Benar! Definisi dan satuan variabel wajib ditetapkan sejak awal pada Fase 2 (Perancangan).",
    wrongFeedback: {
      "fase-1":
        "Fase 1 hanya mengonfirmasi kebutuhan dan ketersediaan data, belum menetapkan definisi dan satuan variabel.",
      "fase-2":
        "Benar! Definisi dan satuan variabel wajib ditetapkan sejak awal pada Fase 2 (Perancangan).",
      "fase-3":
        "Fase 3 hanya membangun instrumen dari rancangan, sedangkan kesepakatan definisi dibuat satu fase sebelumnya.",
      "fase-4":
        "Dampaknya memang baru terlihat setelah pengumpulan, tetapi definisi variabel seharusnya tuntas sebelum instrumen dibangun.",
    },
  },
];

export type RootCauseResult = {
  correct: boolean;
  correctPhaseId: UpstreamPhaseId;
  feedback: string;
};

export function evaluateRootCauseCase(
  caseIndex: number,
  phaseId: UpstreamPhaseId,
): RootCauseResult {
  const item = SCREEN_5_CASES[caseIndex];
  if (!item) {
    throw new RangeError(`Invalid root-cause case index: ${caseIndex}`);
  }
  const correct = item.correctPhaseId === phaseId;
  return {
    correct,
    correctPhaseId: item.correctPhaseId,
    feedback: correct ? item.correctFeedback : item.wrongFeedback[phaseId],
  };
}

/* ---------- Screen 6: Takeaway Card ---------- */

export const TAKEAWAY_CARD_4 = {
  title: "Peta Paruh Awal: Fase 1 sampai 4",
  rule: "Pastikan kebutuhan dan ketersediaan data dicek (Fase 1), rancangan dan rekomendasi jelas (Fase 2), instrumen diuji coba (Fase 3), baru petugas dibekali dan mengumpulkan data (Fase 4).",
} as const;
