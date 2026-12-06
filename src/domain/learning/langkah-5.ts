export type DownstreamPhaseId = "fase-5" | "fase-6" | "fase-7" | "fase-8";
export type SummaryLoopPhaseId = DownstreamPhaseId | "fase-1-next";

export type DownstreamPhase = {
  id: DownstreamPhaseId;
  number: 5 | 6 | 7 | 8;
  name: string;
  railLabel: string;
  actionChip: string;
  actionDetail: string;
};

export type SummaryLoopNode = {
  id: SummaryLoopPhaseId;
  number: 5 | 6 | 7 | 8 | 1;
  shortLabel: string;
  title: string;
  actionChip: string;
  actionDetail: string;
};

export const DOWNSTREAM_PHASES: readonly DownstreamPhase[] = [
  {
    id: "fase-5",
    number: 5,
    name: "Proses",
    railLabel: "5. Proses",
    actionChip: "Sunting Duplikat & Angka Janggal (Outlier)",
    actionDetail:
      "Integrasikan data mentah, hapus baris ganda, perbaiki angka salah ketik, lalu susun agregat sebelum dianalisis.",
  },
  {
    id: "fase-6",
    number: 6,
    name: "Analisis",
    railLabel: "6. Analisis",
    actionChip: "Validasi Output & Perlindungan Privasi",
    actionDetail:
      "Periksa kewajaran tabulasi, interpretasikan hasil secara objektif, dan lindungi sel kecil (disclosure control) agar privasi warga tetap aman.",
  },
  {
    id: "fase-7",
    number: 7,
    name: "Diseminasi",
    railLabel: "7. Diseminasi",
    actionChip: "Format Terbuka dan Kartu Metadata",
    actionDetail:
      "Sinkronkan data dengan kartu metadata, sajikan dalam format terbuka siap olah, dan kelola jadwal rilis publik.",
  },
  {
    id: "fase-8",
    number: 8,
    name: "Evaluasi",
    railLabel: "8. Evaluasi",
    actionChip: "Rencana Perbaikan Siklus Berikutnya",
    actionDetail:
      "Himpun masukan pengguna dan petugas, evaluasi capaian, lalu bawa rencana perbaikan ke Tahun 2 agar kendala tidak berulang.",
  },
];

export const SUMMARY_LOOP_NODES: readonly SummaryLoopNode[] = [
  ...DOWNSTREAM_PHASES.map((phase) => ({
    id: phase.id as SummaryLoopPhaseId,
    number: phase.number,
    shortLabel: phase.railLabel,
    title: `Fase ${phase.number}: ${phase.name}`,
    actionChip: phase.actionChip,
    actionDetail: phase.actionDetail,
  })),
  {
    id: "fase-1-next",
    number: 1,
    shortLabel: "1. Tahun 2",
    title: "Tahun 2: Fase 1 (Identifikasi Kebutuhan)",
    actionChip: "Siklus Baru Lebih Matang",
    actionDetail:
      "Masukan evaluasi Tahun 1 menjadi bekal langsung saat menyusun kebutuhan dan standar data pada siklus tahun berikutnya.",
  },
];

/* ---------- Screen 1: Clean Table, Watch Chart Rescale (Fase 5: Proses) ---------- */

export type PosyanduRowId =
  | "row-sangir-1"
  | "row-sangir-dup"
  | "row-pauh-duo"
  | "row-sungai-pagu"
  | "row-kpgd";

export type TableDefectId = "row-sangir-dup" | "row-pauh-duo";

export type PosyanduTableRow = {
  id: PosyanduRowId;
  kecamatan: string;
  rawValue: number;
  correctedValue?: number;
  kind: "clean" | "duplicate" | "outlier";
};

export const SCREEN_1_CONTEXT =
  "Data mentah masuk: Jumlah Posyandu Aktif di 4 kecamatan.";

export const SCREEN_1_TABLE_ROWS: readonly PosyanduTableRow[] = [
  { id: "row-sangir-1", kecamatan: "Sangir", rawValue: 12, kind: "clean" },
  {
    id: "row-sangir-dup",
    kecamatan: "Sangir",
    rawValue: 12,
    kind: "duplicate",
  },
  {
    id: "row-pauh-duo",
    kecamatan: "Pauh Duo",
    rawValue: 420,
    correctedValue: 11,
    kind: "outlier",
  },
  {
    id: "row-sungai-pagu",
    kecamatan: "Sungai Pagu",
    rawValue: 10,
    kind: "clean",
  },
  { id: "row-kpgd", kecamatan: "KPGD", rawValue: 9, kind: "clean" },
];

export type LiveBarPoint = {
  kecamatan: string;
  value: number;
  ratio: number;
  isDistorted: boolean;
};

export function getLiveBarChartData(
  fixedDefectIds: readonly TableDefectId[],
): {
  bars: readonly LiveBarPoint[];
  maxScale: number;
  isBalanced: boolean;
} {
  const dupFixed = fixedDefectIds.includes("row-sangir-dup");
  const outlierFixed = fixedDefectIds.includes("row-pauh-duo");

  const rawPoints = [
    {
      kecamatan: "Sangir",
      value: dupFixed ? 12 : 24,
      isDistorted: !dupFixed,
    },
    {
      kecamatan: "Pauh Duo",
      value: outlierFixed ? 11 : 420,
      isDistorted: !outlierFixed,
    },
    {
      kecamatan: "Sungai Pagu",
      value: 10,
      isDistorted: false,
    },
    {
      kecamatan: "KPGD",
      value: 9,
      isDistorted: false,
    },
  ];

  const maxVal = Math.max(...rawPoints.map((point) => point.value));
  const maxScale = maxVal > 100 ? 420 : maxVal > 16 ? 24 : 14;

  const bars: LiveBarPoint[] = rawPoints.map((point) => ({
    kecamatan: point.kecamatan,
    value: point.value,
    ratio: point.value / maxScale,
    isDistorted: point.isDistorted,
  }));

  return {
    bars,
    maxScale,
    isBalanced: dupFixed && outlierFixed,
  };
}

export type TableCleanResult = {
  fixedDefectIds: readonly TableDefectId[];
  tappedRowId: PosyanduRowId;
  isDefect: boolean;
  alreadyFixed: boolean;
  allFixed: boolean;
  statusLabel: string;
  feedback: string;
};

export function evaluateTableRowTap(
  fixedDefectIds: readonly TableDefectId[],
  rowId: PosyanduRowId,
): TableCleanResult {
  const row = SCREEN_1_TABLE_ROWS.find((item) => item.id === rowId);
  if (!row) {
    return {
      fixedDefectIds,
      tappedRowId: rowId,
      isDefect: false,
      alreadyFixed: false,
      allFixed: fixedDefectIds.length === 2,
      statusLabel:
        fixedDefectIds.length === 2
          ? "Tabel Bersih (2/2)"
          : `Perlu Dibersihkan (${fixedDefectIds.length}/2)`,
      feedback: "Pilih salah satu baris pada tabel.",
    };
  }

  // Tapping either identical Sangir row before duplicate removal clears the duplicate fairly
  const resolvesDuplicate =
    rowId === "row-sangir-dup" ||
    (rowId === "row-sangir-1" && !fixedDefectIds.includes("row-sangir-dup"));

  if (resolvesDuplicate) {
    if (fixedDefectIds.includes("row-sangir-dup")) {
      return {
        fixedDefectIds,
        tappedRowId: rowId,
        isDefect: true,
        alreadyFixed: true,
        allFixed: fixedDefectIds.length === 2,
        statusLabel:
          fixedDefectIds.length === 2
            ? "Tabel Bersih (2/2)"
            : `Perlu Dibersihkan (${fixedDefectIds.length}/2)`,
        feedback: "Baris ganda Sangir sudah dihapus.",
      };
    }

    const nextFixed: TableDefectId[] = [...fixedDefectIds, "row-sangir-dup"];
    const allFixed = nextFixed.length === 2;
    return {
      fixedDefectIds: nextFixed,
      tappedRowId: rowId,
      isDefect: true,
      alreadyFixed: false,
      allFixed,
      statusLabel: allFixed
        ? "Tabel Bersih (2/2)"
        : `Perlu Dibersihkan (${nextFixed.length}/2)`,
      feedback: allFixed
        ? "Tabel bersih dan grafik kembali seimbang! Inilah Fase 5 (Proses): menyunting duplikat serta salah ketik sebelum analisis."
        : "Baris ganda Sangir dihapus agar total tidak dihitung dua kali. Temukan 1 baris bermasalah lagi.",
    };
  }

  if (rowId === "row-pauh-duo") {
    if (fixedDefectIds.includes("row-pauh-duo")) {
      return {
        fixedDefectIds,
        tappedRowId: rowId,
        isDefect: true,
        alreadyFixed: true,
        allFixed: fixedDefectIds.length === 2,
        statusLabel:
          fixedDefectIds.length === 2
            ? "Tabel Bersih (2/2)"
            : `Perlu Dibersihkan (${fixedDefectIds.length}/2)`,
        feedback: "Nilai Pauh Duo sudah dikoreksi menjadi 11.",
      };
    }

    const nextFixed: TableDefectId[] = [...fixedDefectIds, "row-pauh-duo"];
    const allFixed = nextFixed.length === 2;
    return {
      fixedDefectIds: nextFixed,
      tappedRowId: rowId,
      isDefect: true,
      alreadyFixed: false,
      allFixed,
      statusLabel: allFixed
        ? "Tabel Bersih (2/2)"
        : `Perlu Dibersihkan (${nextFixed.length}/2)`,
      feedback: allFixed
        ? "Tabel bersih dan grafik kembali seimbang! Inilah Fase 5 (Proses): menyunting duplikat serta mengoreksi salah ketik setelah konfirmasi sumber sebelum analisis."
        : "Salah ketik 420 di Pauh Duo dikoreksi menjadi 11 (setelah dikonfirmasi ke petugas) sehingga grafik kembali wajar. Temukan 1 baris bermasalah lagi.",
    };
  }

  const allFixed = fixedDefectIds.length === 2;
  return {
    fixedDefectIds,
    tappedRowId: rowId,
    isDefect: false,
    alreadyFixed: false,
    allFixed,
    statusLabel: allFixed
      ? "Tabel Bersih (2/2)"
      : `Perlu Dibersihkan (${fixedDefectIds.length}/2)`,
    feedback: `Baris ${row.kecamatan} (${row.rawValue}) sudah wajar dan konsisten.`,
  };
}

/* ---------- Screen 2: Protect Privacy in Cross-Tab (Fase 6: Analisis) ---------- */

export type PrivacyRow = {
  id: string;
  kecamatan: string;
  count: number;
  highlight?: "exposed" | "merged";
};

export type PrivacyActionId = "publish-raw" | "merge-small" | "delete-all";

export type PrivacyActionOption = {
  id: PrivacyActionId;
  label: string;
};

export const SCREEN_2_CONTEXT =
  "Draft tabel publikasi: Penerima Bantuan Khusus per Kecamatan.";

export const SCREEN_2_RAW_ROWS: readonly PrivacyRow[] = [
  { id: "sangir", kecamatan: "Sangir", count: 18 },
  { id: "sungai-pagu", kecamatan: "Sungai Pagu", count: 14 },
  { id: "pauh-duo", kecamatan: "Pauh Duo", count: 1 },
  { id: "kpgd", kecamatan: "KPGD", count: 22 },
];

export const SCREEN_2_MERGED_ROWS: readonly PrivacyRow[] = [
  { id: "sangir", kecamatan: "Sangir", count: 18 },
  { id: "sungai-pagu", kecamatan: "Sungai Pagu", count: 14 },
  {
    id: "pauh-duo-kpgd",
    kecamatan: "Pauh Duo & KPGD",
    count: 23,
    highlight: "merged",
  },
];

export const SCREEN_2_ACTIONS: readonly PrivacyActionOption[] = [
  { id: "publish-raw", label: "Terbitkan apa adanya" },
  { id: "merge-small", label: "Gabungkan kelompok kecil" },
  { id: "delete-all", label: "Hapus seluruh tabel" },
];

export type PrivacyEvaluationResult = {
  actionId: PrivacyActionId;
  correct: boolean;
  tableView: "exposed" | "merged" | "deleted";
  rows: readonly PrivacyRow[];
  callout: string;
  feedback: string;
};

export function evaluatePrivacyAction(
  actionId: PrivacyActionId,
): PrivacyEvaluationResult {
  if (actionId === "merge-small") {
    return {
      actionId,
      correct: true,
      tableView: "merged",
      rows: SCREEN_2_MERGED_ROWS,
      callout: "Pauh Duo & KPGD digabung menjadi 23",
      feedback:
        "Tepat! Menggabungkan sel kecil adalah perlindungan kerahasiaan (disclosure control) di Fase 6 (Analisis) agar identitas warga tetap terlindungi.",
    };
  }

  if (actionId === "publish-raw") {
    return {
      actionId,
      correct: false,
      tableView: "exposed",
      rows: SCREEN_2_RAW_ROWS.map((row) =>
        row.id === "pauh-duo" ? { ...row, highlight: "exposed" } : row,
      ),
      callout: "1 warga di Pauh Duo mudah dikenali",
      feedback:
        "Berisiko! Sel bernilai 1 di Pauh Duo membuat identitas penerima bantuan mudah ditebak publik.",
    };
  }

  return {
    actionId,
    correct: false,
    tableView: "deleted",
    rows: [],
    callout: "Seluruh informasi tabel ikut terhapus",
    feedback:
      "Menghapus seluruh tabel menghilangkan manfaat data, padahal kelompok kecil cukup digabungkan agar aman terbit.",
  };
}

/* ---------- Screen 3: Test Two Release Files (Fase 7: Diseminasi) ---------- */

export type ReleaseFileId = "berkas-a" | "berkas-b";
export type ReleaseTestId = "excel-test" | "metadata-test";

export type ReleaseFileCard = {
  id: ReleaseFileId;
  title: string;
  subtitle: string;
  formatLabel: string;
  description: string;
};

export type ReleaseTestDefinition = {
  id: ReleaseTestId;
  label: string;
  results: Record<
    ReleaseFileId,
    {
      pass: boolean;
      chipLabel: string;
    }
  >;
};

export const SCREEN_3_CONTEXT =
  "Pilih berkas yang siap tayang di Portal Satu Data.";

export const SCREEN_3_FILES: readonly ReleaseFileCard[] = [
  {
    id: "berkas-a",
    title: "Berkas A",
    subtitle: "Rekap_Posyandu_Final.pdf (2,4 MB)",
    formatLabel: "PDF",
    description: "Dokumen tabel resmi siap cetak dari laporan bulanan dinas.",
  },
  {
    id: "berkas-b",
    title: "Berkas B",
    subtitle: "Rekap_Posyandu_2026.csv (180 KB)",
    formatLabel: "CSV",
    description: "Berkas tabel terbuka bersama lampiran kartu keterangan data.",
  },
];

export const SCREEN_3_TESTS: readonly ReleaseTestDefinition[] = [
  {
    id: "excel-test",
    label: "Uji olah di Excel",
    results: {
      "berkas-a": { pass: false, chipLabel: "Gagal diolah" },
      "berkas-b": { pass: true, chipLabel: "Langsung terolah" },
    },
  },
  {
    id: "metadata-test",
    label: "Cek definisi & sumber",
    results: {
      "berkas-a": { pass: false, chipLabel: "Metadata kosong" },
      "berkas-b": { pass: true, chipLabel: "Metadata lengkap" },
    },
  },
];

export type ReleaseChoiceResult = {
  selectedFileId: ReleaseFileId;
  correct: boolean;
  feedback: string;
};

export function evaluateReleaseChoice(
  fileId: ReleaseFileId,
): ReleaseChoiceResult {
  if (fileId === "berkas-b") {
    return {
      selectedFileId: fileId,
      correct: true,
      feedback:
        "Tepat! Fase 7 (Diseminasi) menyinkronkan data terbuka siap olah bersama kartu metadata yang jelas bagi pengguna.",
    };
  }

  return {
    selectedFileId: fileId,
    correct: false,
    feedback:
      "Berkas PDF hasil scan sulit diolah ulang di Excel dan tidak membawa metadata untuk menjelaskan arti angkanya.",
  };
}

/* ---------- Screen 4: Annual GSBPM Cycle Engine (Fase 8: Evaluasi) ---------- */

export type CycleEngineState = 0 | 1 | 2;
export type CycleDecisionId = "skip" | "archive" | "route-y2";

export type CycleDecisionOption = {
  id: CycleDecisionId;
  label: string;
  hint: string;
};

export const SCREEN_4_CONTEXT =
  "Tahun 1 selesai dirilis, tetapi sempat ada salah ketik & keterlambatan jadwal.";

export const SCREEN_4_CYCLE_OPTIONS: readonly CycleDecisionOption[] = [
  {
    id: "skip",
    label: "Langsung Jalankan Jadwal Tahun 2",
    hint: "Pakai ulang prosedur Tahun 1 agar proses lebih cepat",
  },
  {
    id: "archive",
    label: "Simpan di Arsip Internal",
    hint: "Catat kendala tanpa mengubah rancangan Tahun 2",
  },
  {
    id: "route-y2",
    label: "Bawa ke Perencanaan Tahun 2",
    hint: "Jadikan masukan untuk perbaikan kebutuhan & rancangan",
  },
];

export type CycleRunResult = {
  decisionId: CycleDecisionId;
  bridgeEnabled: boolean;
  correct: boolean;
  cycleState: CycleEngineState;
  year2Banner: string;
  feedback: string;
};

export function evaluateCycleAction(decisionId: CycleDecisionId): CycleRunResult {
  if (decisionId === "route-y2") {
    return {
      decisionId,
      bridgeEnabled: true,
      correct: true,
      cycleState: 2,
      year2Banner: "Perbaikan mengalir lewat Fase 8 ke Tahun 2: Fase 1 & 2",
      feedback:
        "Tepat! Fase 8 (Evaluasi) meneruskan rencana perbaikan ke Fase 1 & 2 tahun berikutnya sehingga GSBPM berjalan sebagai siklus yang terus membaik.",
    };
  }

  if (decisionId === "archive") {
    return {
      decisionId,
      bridgeEnabled: false,
      correct: false,
      cycleState: 1,
      year2Banner: "Catatan berhenti di arsip, kendala Tahun 1 tetap berulang",
      feedback:
        "Mencatat kendala tanpa meneruskannya ke rencana Tahun 2 membuat salah ketik dan keterlambatan tetap terulang pada siklus berikutnya.",
    };
  }

  return {
    decisionId,
    bridgeEnabled: false,
    correct: false,
    cycleState: 1,
    year2Banner: "Kesalahan Tahun 1 langsung terulang di Tahun 2",
    feedback:
      "Melewati evaluasi membuat salah ketik dan keterlambatan Tahun 1 kembali terulang saat Tahun 2 dimulai.",
  };
}

/* ---------- Screen 5: Downstream Detective (2 Rapid Cases) ---------- */

export type DownstreamCase = {
  id: string;
  caseNumber: number;
  totalCases: number;
  symptom: string;
  correctPhaseId: DownstreamPhaseId;
  successFeedback: string;
  wrongFeedback: Record<DownstreamPhaseId, string>;
};

export const SCREEN_5_CASES: readonly DownstreamCase[] = [
  {
    id: "kasus-1",
    caseNumber: 1,
    totalCases: 2,
    symptom:
      "Tabel akhir sudah bersih, tetapi dirilis tanpa catatan definisi dan jadwal terbit.",
    correctPhaseId: "fase-7",
    successFeedback:
      "Tepat! Menyertakan metadata definisi dan manajemen jadwal rilis adalah peran Fase 7 (Diseminasi).",
    wrongFeedback: {
      "fase-5":
        "Fase 5 fokus menyunting data mentah, sedangkan tabel pada kasus ini sudah bersih.",
      "fase-6":
        "Fase 6 memeriksa kewajaran dan privasi tabel sebelum disiapkan untuk jadwal rilis.",
      "fase-7": "",
      "fase-8":
        "Fase 8 mengevaluasi siklus yang sudah selesai, bukan kelengkapan saat merilis tabel.",
    },
  },
  {
    id: "kasus-2",
    caseNumber: 2,
    totalCases: 2,
    symptom:
      "Kesalahan salah input yang sama terus terulang setiap tahun.",
    correctPhaseId: "fase-8",
    successFeedback:
      "Tepat! Fase 8 (Evaluasi) menutup siklus dengan rencana perbaikan agar kesalahan lama tidak terulang tahun depan.",
    wrongFeedback: {
      "fase-5":
        "Fase 5 hanya memperbaiki data tahun berjalan, bukan mencegah kendala yang berulang antar tahun.",
      "fase-6":
        "Fase 6 menelaah hasil tabulasi, belum menyusun rencana aksi perbaikan lintas siklus tahunan.",
      "fase-7":
        "Fase 7 mengatur rilis keluaran ke publik, bukan menindaklanjuti kendala ke tahun berikutnya.",
      "fase-8": "",
    },
  },
];

export type DownstreamCaseResult = {
  caseId: string;
  selectedPhaseId: DownstreamPhaseId;
  correct: boolean;
  feedback: string;
};

export function evaluateDownstreamCase(
  caseIndex: number,
  selectedPhaseId: DownstreamPhaseId,
): DownstreamCaseResult {
  const item = SCREEN_5_CASES[caseIndex];
  if (!item) {
    return {
      caseId: "unknown",
      selectedPhaseId,
      correct: false,
      feedback: "Kasus tidak ditemukan.",
    };
  }

  if (selectedPhaseId === item.correctPhaseId) {
    return {
      caseId: item.id,
      selectedPhaseId,
      correct: true,
      feedback: item.successFeedback,
    };
  }

  return {
    caseId: item.id,
    selectedPhaseId,
    correct: false,
    feedback: item.wrongFeedback[selectedPhaseId],
  };
}

/* ---------- Screen 6: Takeaway Card ---------- */

export const TAKEAWAY_CARD_5 = {
  title: "Peta Paruh Akhir & Siklus Evaluasi",
  rule: "Angka mentah dibersihkan (Fase 5), dicek kewajaran dan privasinya (Fase 6), dirilis terbuka bersama metadata (Fase 7), lalu dievaluasi agar tahun depan lebih baik (Fase 8).",
} as const;
