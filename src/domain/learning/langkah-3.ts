export type TrackId = "kompromin" | "survei";

export type FeedbackMood = "pointing" | "thinking" | "stop";
export type FeedbackTone = "success" | "insight" | "alert";

// ---------- Screen 1: Administrative records vs door-to-door ----------

export type Screen1PathId = "puskesmas-report" | "door-to-door";

export type Screen1Option = {
  id: Screen1PathId;
  label: string;
};

export type ResourceMetric = {
  id: "waktu" | "biaya" | "duplikasi";
  label: string;
  level: number;
  statusLabel: string;
  tone: "neutral" | "good" | "danger";
};

export type Screen1Result = {
  choice: Screen1PathId;
  passed: boolean;
  trackRevealed: TrackId | null;
  metrics: ResourceMetric[];
  mood: FeedbackMood;
  tone: FeedbackTone;
  feedback: string;
};

export const SCREEN_1_CONTEXT =
  "Tugas OPD: Hitung cakupan imunisasi balita dari 10 puskesmas bulan ini.";

export const SCREEN_1_OPTIONS: readonly Screen1Option[] = [
  { id: "puskesmas-report", label: "Himpun laporan rutin puskesmas" },
  { id: "door-to-door", label: "Datangi rumah warga satu per satu" },
];

export const SCREEN_1_BASELINE_METRICS: readonly ResourceMetric[] = [
  { id: "waktu", label: "Waktu", level: 0, statusLabel: "Belum diuji", tone: "neutral" },
  { id: "biaya", label: "Biaya", level: 0, statusLabel: "Belum diuji", tone: "neutral" },
  {
    id: "duplikasi",
    label: "Duplikasi Kerja",
    level: 0,
    statusLabel: "Belum diuji",
    tone: "neutral",
  },
];

export function evaluateScreen1Path(choice: Screen1PathId): Screen1Result {
  if (choice === "puskesmas-report") {
    return {
      choice,
      passed: true,
      trackRevealed: "kompromin",
      metrics: [
        { id: "waktu", label: "Waktu", level: 22, statusLabel: "Cepat", tone: "good" },
        { id: "biaya", label: "Biaya", level: 18, statusLabel: "Hemat", tone: "good" },
        { id: "duplikasi", label: "Duplikasi Kerja", level: 8, statusLabel: "Nihil", tone: "good" },
      ],
      mood: "pointing",
      tone: "success",
      feedback:
        "Tepat! Menghimpun catatan rutin puskesmas disebut Kompromin (Kompilasi Produk Administrasi) karena cepat, hemat, dan tanpa kerja ganda.",
    };
  }

  return {
    choice,
    passed: false,
    trackRevealed: null,
    metrics: [
      { id: "waktu", label: "Waktu", level: 92, statusLabel: "Lama", tone: "danger" },
      { id: "biaya", label: "Biaya", level: 88, statusLabel: "Tinggi", tone: "danger" },
      {
        id: "duplikasi",
        label: "Duplikasi Kerja",
        level: 95,
        statusLabel: "Tinggi",
        tone: "danger",
      },
    ],
    mood: "stop",
    tone: "alert",
    feedback:
      "Catatan layanan sebenarnya sudah rutin dicatat puskesmas, sehingga mendatangi rumah warga memicu biaya dan duplikasi kerja.",
  };
}

// ---------- Screen 2: When records are not enough ----------

export type Screen2PathId = "hotel-records" | "visitor-sample";

export type Screen2Option = {
  id: Screen2PathId;
  label: string;
};

export type PreviewRow = {
  field: string;
  value: string;
  isMissing: boolean;
};

export type Screen2Result = {
  choice: Screen2PathId;
  passed: boolean;
  trackRevealed: TrackId | null;
  previewTitle: string;
  rows: PreviewRow[];
  mood: FeedbackMood;
  tone: FeedbackTone;
  feedback: string;
};

export const SCREEN_2_CONTEXT =
  "Tugas OPD: Ketahui alasan wisatawan batal menginap di Solok Selatan.";

export const SCREEN_2_OPTIONS: readonly Screen2Option[] = [
  { id: "hotel-records", label: "Ambil catatan jumlah kamar hotel" },
  { id: "visitor-sample", label: "Tanyakan langsung ke sampel pengunjung" },
];

export const SCREEN_2_BASELINE_ROWS: readonly PreviewRow[] = [
  { field: "Jumlah tamu", value: "Menunggu uji jalur", isMissing: false },
  { field: "Alasan batal", value: "Menunggu uji jalur", isMissing: false },
];

export function evaluateScreen2Path(choice: Screen2PathId): Screen2Result {
  if (choice === "visitor-sample") {
    return {
      choice,
      passed: true,
      trackRevealed: "survei",
      previewTitle: "Hasil Sampel Pengunjung",
      rows: [
        { field: "Jumlah responden", value: "120 pengunjung", isMissing: false },
        {
          field: "Alasan batal",
          value: "Akses jalan (48%), info penginapan (34%), jadwal (18%)",
          isMissing: false,
        },
      ],
      mood: "pointing",
      tone: "success",
      feedback:
        "Tepat! Menanyakan informasi yang tidak ada di catatan kepada sampel responden disebut jalur Survei.",
    };
  }

  return {
    choice,
    passed: false,
    trackRevealed: null,
    previewTitle: "Rekap Catatan Hotel",
    rows: [
      { field: "Jumlah tamu", value: "420", isMissing: false },
      { field: "Alasan batal", value: "[Tidak tercatat]", isMissing: true },
    ],
    mood: "thinking",
    tone: "alert",
    feedback:
      "Catatan hotel hanya merekam jumlah tamu dan kamar, sehingga alasan pembatalan tetap kosong.",
  };
}

// ---------- Screen 3: Prune survey-only activities on Kompromin circuit ----------

export type CircuitActivityId =
  | "identifikasi"
  | "kerangka-sampel"
  | "dummy-table"
  | "pemilihan-sampel"
  | "penimbang"
  | "pemeriksaan";

export type CircuitActivity = {
  id: CircuitActivityId;
  code: "A" | "B" | "C" | "D" | "E" | "F";
  label: string;
  hint: string;
  requiredForKompromin: boolean;
};

export type CircuitState = Record<CircuitActivityId, boolean>;

export type CircuitEvaluation = {
  passed: boolean;
  status: "passed" | "extra-survey" | "missing-core" | "mixed-error";
  extraSurveyIds: CircuitActivityId[];
  missingCoreIds: CircuitActivityId[];
  misconfiguredIds: CircuitActivityId[];
  mood: FeedbackMood;
  tone: FeedbackTone;
  feedback: string;
};

export const SCREEN_3_CONTEXT = "Jalur aktif: Kompromin (Rekap data puskesmas).";

export const CIRCUIT_ACTIVITIES: readonly CircuitActivity[] = [
  {
    id: "identifikasi",
    code: "A",
    label: "Identifikasi Kebutuhan",
    hint: "Pastikan tujuan & cek data yang sudah ada",
    requiredForKompromin: true,
  },
  {
    id: "kerangka-sampel",
    code: "B",
    label: "Kerangka Sampel",
    hint: "Daftar populasi untuk memilih sebagian responden",
    requiredForKompromin: false,
  },
  {
    id: "dummy-table",
    code: "C",
    label: "Rancangan Tabel Output (Dummy Table)",
    hint: "Format tabel hasil yang menjadi acuan rekap",
    requiredForKompromin: true,
  },
  {
    id: "pemilihan-sampel",
    code: "D",
    label: "Pemilihan Sampel",
    hint: "Menarik sebagian warga atau unit lapangan",
    requiredForKompromin: false,
  },
  {
    id: "penimbang",
    code: "E",
    label: "Menghitung Penimbang",
    hint: "Faktor pengali agar hasil sampel wakili populasi",
    requiredForKompromin: false,
  },
  {
    id: "pemeriksaan",
    code: "F",
    label: "Pemeriksaan Data",
    hint: "Cek duplikat, salah ketik, & kewajaran angka",
    requiredForKompromin: true,
  },
];

export const INITIAL_CIRCUIT_STATE: CircuitState = {
  identifikasi: true,
  "kerangka-sampel": true,
  "dummy-table": true,
  "pemilihan-sampel": true,
  penimbang: true,
  pemeriksaan: true,
};

function formatIndonesianList(items: string[]): string {
  if (items.length <= 1) return items[0] ?? "";
  if (items.length === 2) return `${items[0]} dan ${items[1]}`;
  return `${items.slice(0, -1).join(", ")}, dan ${items[items.length - 1]}`;
}

export function evaluateKomprominCircuit(state: CircuitState): CircuitEvaluation {
  const extraSurveyIds: CircuitActivityId[] = [];
  const missingCoreIds: CircuitActivityId[] = [];

  for (const activity of CIRCUIT_ACTIVITIES) {
    const isOn = Boolean(state[activity.id]);
    if (!activity.requiredForKompromin && isOn) {
      extraSurveyIds.push(activity.id);
    } else if (activity.requiredForKompromin && !isOn) {
      missingCoreIds.push(activity.id);
    }
  }

  const labelMap = new Map(CIRCUIT_ACTIVITIES.map((a) => [a.id, a.label]));
  const missingLabels = missingCoreIds.map((id) => labelMap.get(id) ?? id);
  const misconfiguredIds = [...extraSurveyIds, ...missingCoreIds];

  if (misconfiguredIds.length === 0) {
    return {
      passed: true,
      status: "passed",
      extraSurveyIds: [],
      missingCoreIds: [],
      misconfiguredIds: [],
      mood: "pointing",
      tone: "success",
      feedback:
        "Jalur Kompromin menyala efisien karena tiga tahap sampling dipangkas dan tiga aktivitas inti tetap aktif.",
    };
  }

  if (missingCoreIds.length > 0 && extraSurveyIds.length > 0) {
    return {
      passed: false,
      status: "mixed-error",
      extraSurveyIds,
      missingCoreIds,
      misconfiguredIds,
      mood: "stop",
      tone: "alert",
      feedback: `${formatIndonesianList(missingLabels)} tetap wajib aktif untuk Kompromin agar mutu rekap terjaga. Karena Kompromin merekap catatan yang sudah ada, matikan ${extraSurveyIds.length} aktivitas yang hanya dipakai untuk menarik sampel.`,
    };
  }

  if (missingCoreIds.length > 0) {
    return {
      passed: false,
      status: "missing-core",
      extraSurveyIds: [],
      missingCoreIds,
      misconfiguredIds,
      mood: "stop",
      tone: "alert",
      feedback: `Aktivitas ${formatIndonesianList(missingLabels)} tetap diperlukan pada Kompromin agar mutu rekap terjaga.`,
    };
  }

  return {
    passed: false,
    status: "extra-survey",
    extraSurveyIds,
    missingCoreIds: [],
    misconfiguredIds,
    mood: "thinking",
    tone: "alert",
    feedback: `Kompromin merekap catatan yang sudah tersedia tanpa menarik sampel, sehingga masih ada ${extraSurveyIds.length} aktivitas sampling yang perlu dimatikan.`,
  };
}

// ---------- Screen 4: Plan audit (spot the mismatch) ----------

export type PlanRowId = "sumber" | "instrumen" | "output";

export type PlanAuditRow = {
  id: PlanRowId;
  prefix: string;
  originalText: string;
  fixedText: string;
  isMismatch: boolean;
};

export type PlanAuditResult = {
  rowId: PlanRowId;
  passed: boolean;
  mood: FeedbackMood;
  tone: FeedbackTone;
  feedback: string;
};

export const SCREEN_4_CONTEXT =
  "Rencana Kompromin: Jumlah Guru Sekolah Negeri per Kecamatan.";

export const PLAN_AUDIT_ROWS: readonly PlanAuditRow[] = [
  {
    id: "sumber",
    prefix: "Sumber",
    originalText: "Laporan rutin tiap sekolah",
    fixedText: "Laporan rutin tiap sekolah",
    isMismatch: false,
  },
  {
    id: "instrumen",
    prefix: "Instrumen",
    originalText: "Kuesioner wawancara 40 pertanyaan",
    fixedText: "Template Daftar Isian Rekap (mengacu Dummy Table output)",
    isMismatch: true,
  },
  {
    id: "output",
    prefix: "Output",
    originalText: "Tabel jumlah guru per kecamatan",
    fixedText: "Tabel jumlah guru per kecamatan",
    isMismatch: false,
  },
];

export function evaluatePlanAuditTap(rowId: PlanRowId): PlanAuditResult {
  if (rowId === "instrumen") {
    return {
      rowId,
      passed: true,
      mood: "pointing",
      tone: "success",
      feedback:
        "Tepat! Kompromin menghimpun catatan memakai template daftar isian rekap yang mengacu pada Dummy Table output, bukan kuesioner wawancara panjang.",
    };
  }

  if (rowId === "sumber") {
    return {
      rowId,
      passed: false,
      mood: "thinking",
      tone: "insight",
      feedback:
        "Sumber dari laporan rutin tiap sekolah sudah cocok untuk jalur Kompromin, coba periksa bagian lainnya.",
    };
  }

  return {
    rowId,
    passed: false,
    mood: "thinking",
    tone: "insight",
    feedback:
      "Output berupa tabel jumlah guru per kecamatan sudah sesuai, coba periksa bagian lainnya.",
  };
}

// ---------- Screen 5: Single-card rapid triage (3 OPD cases) ----------

export type TriageCase = {
  id: "bansos" | "angkutan" | "padi";
  title: string;
  expectedTrack: TrackId;
  correctFeedback: string;
  wrongFeedback: string;
};

export type TriageEvaluation = {
  caseId: TriageCase["id"];
  chosenTrack: TrackId;
  expectedTrack: TrackId;
  passed: boolean;
  mood: FeedbackMood;
  tone: FeedbackTone;
  feedback: string;
};

export const TRIAGE_CASES: readonly TriageCase[] = [
  {
    id: "bansos",
    title: "Jumlah penerima bantuan sosial bulanan yang sudah direkam Dinsos tiap pencairan",
    expectedTrack: "kompromin",
    correctFeedback:
      "Tepat! Data penerima bantuan sudah tercatat rutin di Dinsos sehingga cukup dihimpun lewat Kompromin.",
    wrongFeedback:
      "Data penerima bantuan sosial sudah tersedia di administrasi Dinsos sehingga tidak perlu Survei ulang.",
  },
  {
    id: "angkutan",
    title: "Tingkat kepuasan penumpang terhadap kenyamanan layanan angkutan umum",
    expectedTrack: "survei",
    correctFeedback:
      "Tepat! Kepuasan warga tidak tercatat di buku administrasi sehingga harus digali langsung lewat Survei.",
    wrongFeedback:
      "Persepsi kepuasan warga tidak terekam di dokumen rutin OPD sehingga memerlukan jalur Survei.",
  },
  {
    id: "padi",
    title: "Total luas tanam padi per kecamatan dari formulir pelaporan bulanan penyuluh",
    expectedTrack: "kompromin",
    correctFeedback:
      "Tepat! Formulir pelaporan bulanan penyuluh pertanian merupakan produk administrasi yang langsung direkap lewat Kompromin.",
    wrongFeedback:
      "Luas tanam padi sudah dilaporkan berkala oleh penyuluh sehingga cukup dikompilasi melalui Kompromin.",
  },
];

export function evaluateTriageChoice(
  caseIndex: number,
  chosenTrack: TrackId,
): TriageEvaluation {
  const item = TRIAGE_CASES[caseIndex];
  if (!item) {
    throw new RangeError(`Invalid triage case index: ${caseIndex}`);
  }

  const passed = chosenTrack === item.expectedTrack;
  return {
    caseId: item.id,
    chosenTrack,
    expectedTrack: item.expectedTrack,
    passed,
    mood: passed ? "pointing" : "thinking",
    tone: passed ? "success" : "alert",
    feedback: passed ? item.correctFeedback : item.wrongFeedback,
  };
}

// ---------- Screen 6: Comparison toggle & Pustaka takeaway ----------

export type TrackComparisonRow = {
  aspect: string;
  value: string;
};

export type TrackComparison = {
  id: TrackId;
  label: string;
  fullName: string;
  rows: readonly TrackComparisonRow[];
};

export const TRACK_COMPARISONS: Record<TrackId, TrackComparison> = {
  kompromin: {
    id: "kompromin",
    label: "Kompromin",
    fullName: "Kompilasi Produk Administrasi",
    rows: [
      {
        aspect: "Sumber Data",
        value: "Catatan dan laporan administrasi rutin unit kerja OPD",
      },
      {
        aspect: "Instrumen Utama",
        value: "Template daftar isian rekap (mengacu Dummy Table output)",
      },
      {
        aspect: "Tahap Sampel & Penimbang",
        value: "Tidak digunakan karena merekap catatan yang tersedia",
      },
      {
        aspect: "Standar & Rekomendasi",
        value: "Wajib lengkapi Standar Data & Metadata; koordinasikan dengan BPS/Walidata saat menyusun kegiatan baru",
      },
    ],
  },
  survei: {
    id: "survei",
    label: "Survei",
    fullName: "Pengumpulan Data dari Sampel Responden",
    rows: [
      {
        aspect: "Sumber Data",
        value: "Informasi langsung dari sampel responden di lapangan",
      },
      {
        aspect: "Instrumen Utama",
        value: "Kuesioner wawancara atau formulir pengisian responden",
      },
      {
        aspect: "Tahap Sampel & Penimbang",
        value: "Digunakan pada survei sampel (kerangka sampel, pemilihan sampel, dan penimbang)",
      },
      {
        aspect: "Standar & Rekomendasi",
        value: "Wajib ajukan Rekomendasi Kegiatan Statistik (ROMANTIK) ke BPS sebelum pengumpulan, plus Standar Data & Metadata",
      },
    ],
  },
};

export const TAKEAWAY_CARD = {
  title: "Dua Jalur: Kompromin vs Survei",
  rule: "Pakai Kompromin saat catatan administrasi sudah tersedia (pakai template rekap sesuai dummy table tanpa tahap sampel); pakai Survei saat informasi harus digali langsung dari responden.",
} as const;
