// Kelas 0, Langkah 6 ("Pekerjaan Saya Ada di Fase Mana?") domain model & compass evaluators (D-31).
// Content authority: docs/content/kelas-0/langkah-6.md.
// Official terminology: 8 GSBPM phases aligned with 4 SDI stages (modul-03 / ringkasan-pembelajaran-pss).

export type GsbpmPhaseNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
export type GsbpmHalfId = "awal" | "akhir";
export type SdiStageId = "perencanaan" | "pengumpulan" | "pemeriksaan" | "penyebarluasan" | "evaluasi";
export type HalfDialChallengeId = "meja-1" | "meja-2" | "meja-3";

export type GsbpmPhaseInfo = {
  number: GsbpmPhaseNumber;
  name: string;
  half: GsbpmHalfId;
  sdiStageId: SdiStageId;
  sdiStageLabel: string;
  opdExample: string;
};

export type GsbpmHalfOption = {
  id: GsbpmHalfId;
  label: string;
  rangeLabel: string;
  phases: readonly GsbpmPhaseNumber[];
};

export type SdiPustakaGroup = {
  stageId: SdiStageId;
  stageOrder: 1 | 2 | 3 | 4;
  stageLabel: string;
  bridgeNote?: string;
  phases: readonly GsbpmPhaseInfo[];
};

export const TOTAL_SCREENS = 7 as const;

export const GSBPM_PHASES: readonly GsbpmPhaseInfo[] = [
  {
    number: 1,
    name: "Identifikasi Kebutuhan",
    half: "awal",
    sdiStageId: "perencanaan",
    sdiStageLabel: "Perencanaan Data",
    opdExample:
      "Memeriksa apakah indikator yang diminta pimpinan sudah tersedia di BPS atau OPD lain sebelum membuat pendataan baru.",
  },
  {
    number: 2,
    name: "Perancangan",
    half: "awal",
    sdiStageId: "perencanaan",
    sdiStageLabel: "Perencanaan Data",
    opdExample:
      "Menyepakati konsep, definisi operasional, daftar variabel, serta jadwal pengumpulan data bersama bidang terkait.",
  },
  {
    number: 3,
    name: "Pembangunan",
    half: "awal",
    sdiStageId: "perencanaan",
    sdiStageLabel: "Perencanaan Data",
    opdExample:
      "Menyusun formulir isian baru lalu mengujicobakannya ke beberapa petugas lapangan sebelum dipakai se-kabupaten.",
  },
  {
    number: 4,
    name: "Pengumpulan",
    half: "awal",
    sdiStageId: "pengumpulan",
    sdiStageLabel: "Pengumpulan Data",
    opdExample:
      "Menghimpun laporan rutin dari petugas kecamatan atau unit layanan sesuai jadwal dan format baku yang ditetapkan.",
  },
  {
    number: 5,
    name: "Proses",
    half: "akhir",
    sdiStageId: "pemeriksaan",
    sdiStageLabel: "Olah OPD & Pemeriksaan",
    opdExample:
      "Menggabungkan berkas dari tiap kecamatan, menyamakan kode wilayah, serta membersihkan duplikat dan salah ketik sebelum dikirim ke Walidata.",
  },
  {
    number: 6,
    name: "Analisis",
    half: "akhir",
    sdiStageId: "pemeriksaan",
    sdiStageLabel: "Olah OPD & Pemeriksaan",
    opdExample:
      "Memeriksa kewajaran tren angka akhir dan menyamarkan sel kecil agar identitas warga tidak mudah ditebak.",
  },
  {
    number: 7,
    name: "Diseminasi",
    half: "akhir",
    sdiStageId: "penyebarluasan",
    sdiStageLabel: "Penyebarluasan Data",
    opdExample:
      "Menyatukan tabel akhir dengan catatan metadata lalu menyerahkannya ke Walidata untuk dirilis di portal data.",
  },
  {
    number: 8,
    name: "Evaluasi",
    half: "akhir",
    sdiStageId: "evaluasi",
    sdiStageLabel: "Siklus Evaluasi (Umpan Balik ke Perencanaan)",
    opdExample:
      "Menyusun catatan kendala lapangan dan perbaikan SOP setelah rilis selesai untuk masukan Perencanaan tahun berikutnya.",
  },
] as const;

export const GSBPM_HALVES: readonly GsbpmHalfOption[] = [
  {
    id: "awal",
    label: "Paruh Awal",
    rangeLabel: "Fase 1-4",
    phases: [1, 2, 3, 4],
  },
  {
    id: "akhir",
    label: "Paruh Akhir",
    rangeLabel: "Fase 5-8",
    phases: [5, 6, 7, 8],
  },
] as const;

export function getPhasesByHalf(half: GsbpmHalfId): readonly GsbpmPhaseInfo[] {
  return GSBPM_PHASES.filter((phase) => phase.half === half);
}

export function getPhaseByNumber(phaseNumber: GsbpmPhaseNumber): GsbpmPhaseInfo {
  const found = GSBPM_PHASES.find((phase) => phase.number === phaseNumber);
  if (!found) {
    throw new Error(`Invalid GSBPM phase number: ${phaseNumber}`);
  }
  return found;
}

// ---------- Screen 1: Progressive-Narrowing Warm-up (Pintasan Dua Paruh) ----------

export type Screen1WarmupTask = {
  id: "screen-1-merge-codes";
  kicker: string;
  task: string;
  expectedHalf: GsbpmHalfId;
  expectedPhase: GsbpmPhaseNumber;
};

export const SCREEN_1_TASK: Screen1WarmupTask = {
  id: "screen-1-merge-codes",
  kicker: "Latihan Pintasan",
  task: "Menyamakan kode kecamatan dari 3 berkas laporan puskesmas.",
  expectedHalf: "akhir",
  expectedPhase: 5,
};

export type HalfEvaluation = {
  correct: boolean;
  selectedHalf: GsbpmHalfId;
  expectedHalf: GsbpmHalfId;
  feedback: string;
};

export type PhaseEvaluation = {
  correct: boolean;
  selectedPhase: GsbpmPhaseNumber;
  expectedPhase: GsbpmPhaseNumber;
  feedback: string;
};

export function evaluateScreen1Half(selectedHalf: GsbpmHalfId): HalfEvaluation {
  if (selectedHalf === SCREEN_1_TASK.expectedHalf) {
    return {
      correct: true,
      selectedHalf,
      expectedHalf: SCREEN_1_TASK.expectedHalf,
      feedback:
        "Tepat! Berkas laporan sudah masuk dan siap diolah, jadi posisinya berada di Paruh Akhir (Fase 5-8).",
    };
  }

  return {
    correct: false,
    selectedHalf,
    expectedHalf: SCREEN_1_TASK.expectedHalf,
    feedback:
      "Berkas laporan sudah terkumpul di meja, jadi pekerjaan ini bukan lagi di Paruh Awal (Fase 1-4).",
  };
}

export function evaluateScreen1Phase(selectedPhase: GsbpmPhaseNumber): PhaseEvaluation {
  if (selectedPhase === SCREEN_1_TASK.expectedPhase) {
    return {
      correct: true,
      selectedPhase,
      expectedPhase: SCREEN_1_TASK.expectedPhase,
      feedback:
        "Tepat! Menyamakan kode dan menggabungkan berkas laporan yang masuk adalah kerja Fase 5: Proses.",
    };
  }

  if (selectedPhase === 6) {
    return {
      correct: false,
      selectedPhase,
      expectedPhase: SCREEN_1_TASK.expectedPhase,
      feedback:
        "Fase 6: Analisis menelaah kewajaran hasil akhir, sedangkan berkas ini baru akan diseragamkan kodenya.",
    };
  }

  if (selectedPhase === 7) {
    return {
      correct: false,
      selectedPhase,
      expectedPhase: SCREEN_1_TASK.expectedPhase,
      feedback:
        "Fase 7: Diseminasi adalah tahap merilis produk jadi, belum saatnya sebelum berkas mentah dirapikan.",
    };
  }

  if (selectedPhase === 8) {
    return {
      correct: false,
      selectedPhase,
      expectedPhase: SCREEN_1_TASK.expectedPhase,
      feedback:
        "Fase 8: Evaluasi dilakukan setelah siklus selesai untuk meninjau perbaikan kegiatan berikutnya.",
    };
  }

  return {
    correct: false,
    selectedPhase,
    expectedPhase: SCREEN_1_TASK.expectedPhase,
    feedback:
      "Berkas sudah masuk di meja, jadi pilih fase pengolahan yang tepat di Paruh Akhir (Fase 5-8).",
  };
}

// ---------- Screens 2-4: Focused 4-Phase Half-Dial Challenges ----------

export type HalfDialChallenge = {
  id: HalfDialChallengeId;
  screenNumber: 2 | 3 | 4;
  kicker: string;
  half: GsbpmHalfId;
  task: string;
  expectedPhase: GsbpmPhaseNumber;
  correctFeedback: string;
  wrongFeedbackByPhase: Partial<Record<GsbpmPhaseNumber, string>>;
  defaultWrongFeedback: string;
};

export const HALF_DIAL_CHALLENGES: readonly HalfDialChallenge[] = [
  {
    id: "meja-1",
    screenNumber: 2,
    kicker: "Meja Kerja 1",
    half: "awal",
    task: "Memeriksa apakah indikator yang diminta pimpinan sudah tersedia di BPS.",
    expectedPhase: 1,
    correctFeedback:
      "Tepat! Mengecek ketersediaan data sebelum membuat pendataan baru berada di Fase 1: Identifikasi Kebutuhan.",
    wrongFeedbackByPhase: {
      2: "Fase 2: Perancangan mulai menyusun variabel dan alur, sementara di sini kita baru mengecek ketersediaan data.",
      3: "Fase 3: Pembangunan menyiapkan dan menguji instrumen, bukan mengecek apakah datanya sudah ada.",
      4: "Fase 4: Pengumpulan berarti sudah mengambil data ke lapangan, padahal ketersediaannya belum dipastikan.",
    },
    defaultWrongFeedback:
      "Pengecekan ketersediaan data dilakukan di awal sebelum merancang kegiatan baru.",
  },
  {
    id: "meja-2",
    screenNumber: 3,
    kicker: "Meja Kerja 2",
    half: "awal",
    task: "Menguji coba formulir isian baru ke 2 petugas nagari sebelum dipakai se-kabupaten.",
    expectedPhase: 3,
    correctFeedback:
      "Tepat! Membuat dan menguji coba instrumen sebelum dipakai penuh berada di Fase 3: Pembangunan.",
    wrongFeedbackByPhase: {
      1: "Fase 1: Identifikasi Kebutuhan memetakan kebutuhan data, sedangkan formulir di sini sudah dibuat untuk diuji.",
      2: "Fase 2: Perancangan masih pada rancangan konsep dan variabel, belum masuk tahap uji coba instrumen.",
      4: "Fase 4: Pengumpulan adalah pengambilan data penuh se-kabupaten, bukan uji coba terbatas ke 2 petugas.",
    },
    defaultWrongFeedback:
      "Uji coba instrumen dilakukan sebelum pengumpulan penuh berjalan di lapangan.",
  },
  {
    id: "meja-3",
    screenNumber: 4,
    kicker: "Meja Kerja 3",
    half: "akhir",
    task: "Menyatukan tabel akhir dengan catatan metadata lalu menyerahkannya ke Walidata.",
    expectedPhase: 7,
    correctFeedback:
      "Tepat! Mengemas tabel akhir bersama catatan metadata lalu menyerahkannya untuk rilis adalah Fase 7: Diseminasi.",
    wrongFeedbackByPhase: {
      5: "Fase 5: Proses mengolah berkas mentah, sedangkan di sini tabel akhir sudah jadi dan siap diserahkan.",
      6: "Fase 6: Analisis memeriksa kewajaran dan kerahasiaan tabel sebelum masuk tahap pengemasan rilis.",
      8: "Fase 8: Evaluasi baru dilakukan setelah rilis selesai untuk menyusun perbaikan siklus berikutnya.",
    },
    defaultWrongFeedback:
      "Penyerahan tabel akhir beserta catatan metadata termasuk tahap penyebarluasan produk data.",
  },
] as const;

export function getHalfDialChallenge(id: HalfDialChallengeId): HalfDialChallenge {
  const challenge = HALF_DIAL_CHALLENGES.find((item) => item.id === id);
  if (!challenge) {
    throw new Error(`Unknown half-dial challenge id: ${id}`);
  }
  return challenge;
}

export function evaluateHalfDialHalf(
  challengeId: HalfDialChallengeId,
  selectedHalf: GsbpmHalfId,
): HalfEvaluation {
  const challenge = getHalfDialChallenge(challengeId);
  if (selectedHalf === challenge.half) {
    return {
      correct: true,
      selectedHalf,
      expectedHalf: challenge.half,
      feedback:
        challenge.half === "awal"
          ? "Tepat! Kegiatan persiapan sebelum angka mentah diolah berada di Paruh Awal (Fase 1-4)."
          : "Tepat! Kegiatan pada tabel hasil atau setelah pengumpulan berada di Paruh Akhir (Fase 5-8).",
    };
  }

  return {
    correct: false,
    selectedHalf,
    expectedHalf: challenge.half,
    feedback:
      challenge.half === "awal"
        ? "Kegiatan ini dilakukan sebelum data diolah, jadi posisinya masih di Paruh Awal (Fase 1-4)."
        : "Data sudah terkumpul dan berwujud tabel hasil, jadi posisinya berada di Paruh Akhir (Fase 5-8).",
  };
}

export function evaluateHalfDialChallenge(
  challengeId: HalfDialChallengeId,
  selectedPhase: GsbpmPhaseNumber,
): PhaseEvaluation {
  const challenge = getHalfDialChallenge(challengeId);
  if (selectedPhase === challenge.expectedPhase) {
    return {
      correct: true,
      selectedPhase,
      expectedPhase: challenge.expectedPhase,
      feedback: challenge.correctFeedback,
    };
  }

  return {
    correct: false,
    selectedPhase,
    expectedPhase: challenge.expectedPhase,
    feedback: challenge.wrongFeedbackByPhase[selectedPhase] ?? challenge.defaultWrongFeedback,
  };
}

// ---------- Screen 5: Full 8-Phase GSBPM Compass (2 Cross-Cycle Cases) ----------

export type FullCompassCase = {
  id: string;
  caseNumber: 1 | 2;
  task: string;
  expectedPhase: GsbpmPhaseNumber;
  correctFeedback: string;
  wrongFeedbackByPhase: Partial<Record<GsbpmPhaseNumber, string>>;
  earlyHalfWrongFeedback: string;
};

export const FULL_COMPASS_CASES: readonly FullCompassCase[] = [
  {
    id: "compass-1-disclosure",
    caseNumber: 1,
    task: "Menyamarkan sel berjumlah 1 orang agar identitas warga tidak mudah ditebak.",
    expectedPhase: 6,
    correctFeedback:
      "Tepat! Menjaga kerahasiaan identitas pada tabel hasil sebelum dirilis dilakukan di Fase 6: Analisis.",
    wrongFeedbackByPhase: {
      5: "Fase 5: Proses fokus membersihkan dan menghitung agregat, sedangkan perlindungan kerahasiaan tabel ada sesudahnya.",
      7: "Kerahasiaan identitas warga harus diamankan lebih dulu sebelum tabel masuk ke Fase 7: Diseminasi.",
      8: "Fase 8: Evaluasi meninjau proses setelah rilis selesai, bukan menyamarkan sel pada tabel output.",
    },
    earlyHalfWrongFeedback:
      "Penyamaran sel dilakukan pada tabel hasil sebelum dirilis, bukan di Paruh Awal (Fase 1-4).",
  },
  {
    id: "compass-2-sop-review",
    caseNumber: 2,
    task: "Menyusun catatan perbaikan SOP setelah rilis data tahunan selesai.",
    expectedPhase: 8,
    correctFeedback:
      "Tepat! Meninjau pelaksanaan setelah rilis selesai untuk memperbaiki siklus berikutnya adalah Fase 8: Evaluasi.",
    wrongFeedbackByPhase: {
      5: "Fase 5: Proses mengolah data mentah, bukan mengevaluasi SOP setelah rilis tahunan selesai.",
      6: "Fase 6: Analisis memeriksa tabel sebelum rilis, sedangkan rilis tahunan di kasus ini sudah selesai.",
      7: "Fase 7: Diseminasi adalah proses rilis data itu sendiri, bukan catatan perbaikan SOP sesudahnya.",
    },
    earlyHalfWrongFeedback:
      "Rilis data tahunan sudah selesai, jadi penyusunan catatan perbaikan SOP berada di ujung Paruh Akhir.",
  },
] as const;

export type CompassCaseEvaluation = {
  correct: boolean;
  selectedPhase: GsbpmPhaseNumber;
  expectedPhase: GsbpmPhaseNumber;
  feedback: string;
  isFinalCase: boolean;
};

export function evaluateFullCompassCase(
  caseIndex: number,
  selectedPhase: GsbpmPhaseNumber,
): CompassCaseEvaluation {
  const item = FULL_COMPASS_CASES[caseIndex];
  if (!item) {
    throw new Error(`Invalid full compass case index: ${caseIndex}`);
  }

  if (selectedPhase === item.expectedPhase) {
    return {
      correct: true,
      selectedPhase,
      expectedPhase: item.expectedPhase,
      feedback: item.correctFeedback,
      isFinalCase: caseIndex === FULL_COMPASS_CASES.length - 1,
    };
  }

  const phaseInfo = getPhaseByNumber(selectedPhase);
  const feedback =
    item.wrongFeedbackByPhase[selectedPhase] ??
    (phaseInfo.half === "awal" ? item.earlyHalfWrongFeedback : item.earlyHalfWrongFeedback);

  return {
    correct: false,
    selectedPhase,
    expectedPhase: item.expectedPhase,
    feedback,
    isFinalCase: caseIndex === FULL_COMPASS_CASES.length - 1,
  };
}

// ---------- Screen 6: Personal OPD Routine Self-Mapping ----------

export type OpdRoutineId =
  | "cek-tersedia"
  | "sepakati-definisi"
  | "rekap-bulanan"
  | "cek-excel"
  | "cek-privasi"
  | "kirim-walidata";

export type OpdRoutineOption = {
  id: OpdRoutineId;
  label: string;
  phaseNumber: GsbpmPhaseNumber;
};

export const OPD_ROUTINE_OPTIONS: readonly OpdRoutineOption[] = [
  {
    id: "cek-tersedia",
    label: "Cek data yang sudah tersedia di BPS atau dinas lain",
    phaseNumber: 1,
  },
  {
    id: "sepakati-definisi",
    label: "Susun definisi variabel & format tabel bersama bidang",
    phaseNumber: 2,
  },
  {
    id: "rekap-bulanan",
    label: "Himpun laporan rutin dari puskesmas, sekolah, atau nagari",
    phaseNumber: 4,
  },
  {
    id: "cek-excel",
    label: "Bersihkan baris ganda & salah ketik di Excel",
    phaseNumber: 5,
  },
  {
    id: "cek-privasi",
    label: "Periksa kewajaran tabel & samarkan sel kecil",
    phaseNumber: 6,
  },
  {
    id: "kirim-walidata",
    label: "Serahkan tabel akhir & kartu metadata ke Diskominfo",
    phaseNumber: 7,
  },
] as const;

export function getMappedPhasesForRoutines(
  selectedIds: readonly OpdRoutineId[],
): GsbpmPhaseNumber[] {
  const phases: GsbpmPhaseNumber[] = [];
  for (const id of selectedIds) {
    const found = OPD_ROUTINE_OPTIONS.find((item) => item.id === id);
    if (found && !phases.includes(found.phaseNumber)) {
      phases.push(found.phaseNumber);
    }
  }
  return phases;
}

// ---------- Screen 6: Kompas Pustaka 8 Fase & Melek Data Milestone ----------

export const PUSTAKA_SDI_GROUPS: readonly SdiPustakaGroup[] = [
  {
    stageId: "perencanaan",
    stageOrder: 1,
    stageLabel: "Perencanaan Data",
    phases: GSBPM_PHASES.filter((p) => p.sdiStageId === "perencanaan"),
  },
  {
    stageId: "pengumpulan",
    stageOrder: 2,
    stageLabel: "Pengumpulan Data",
    phases: GSBPM_PHASES.filter((p) => p.sdiStageId === "pengumpulan"),
  },
  {
    stageId: "pemeriksaan",
    stageOrder: 3,
    stageLabel: "Olah OPD & Pemeriksaan",
    bridgeNote: "OPD olah & validasi (Fase 5-6), lalu Walidata periksa prinsip SDI.",
    phases: GSBPM_PHASES.filter((p) => p.sdiStageId === "pemeriksaan"),
  },
  {
    stageId: "penyebarluasan",
    stageOrder: 4,
    stageLabel: "Penyebarluasan Data",
    phases: GSBPM_PHASES.filter((p) => p.sdiStageId === "penyebarluasan"),
  },
] as const;

export const PUSTAKA_EVALUATION_PHASE: GsbpmPhaseInfo = getPhaseByNumber(8);

export const MELEK_DATA_MILESTONE = {
  kicker: "Kelas 0 Tuntas",
  title: "Melek Data",
  emblemSrc: "/icons/title-0-melek-data.svg",
  summary:
    "Seluruh 6 Langkah Kelas 0 sudah tuntas dan kamu siap memetakan kerja harian OPD ke 8 fase GSBPM.",
} as const;

export const TAKEAWAY_CARD = {
  title: "Kompas 8 Fase GSBPM untuk Kerja Harian OPD",
  rule: "Setiap pekerjaan data OPD punya rumah di 8 fase GSBPM: mulai dari cek kebutuhan, rancang, bangun, kumpulkan, proses, analisis, diseminasi, hingga evaluasi.",
} as const;

export const SCREEN_PROMPTS = {
  screen1Half: "Tentukan dulu paruh fase yang tepat untuk tugas meja kerja ini.",
  screen1Phase: "Sekarang pilih fase GSBPM yang tepat di Paruh Akhir.",
  screen2Half: "Tentukan paruh fase dulu untuk tugas meja kerja ini.",
  screen2: "Pilih fase GSBPM di Paruh Awal untuk tugas meja kerja ini.",
  screen3: "Pilih fase GSBPM di Paruh Awal untuk tugas meja kerja ini.",
  screen4Half: "Tentukan paruh fase dulu untuk tugas meja kerja ini.",
  screen4: "Pilih fase GSBPM di Paruh Akhir untuk tugas meja kerja ini.",
  screen5: "Gunakan Kompas 8 Fase untuk menempatkan setiap tugas meja kerja ini.",
  screen6Self: "Ketuk minimal 2 pekerjaan rutin di mejamu untuk menyalakan Kompas GSBPM.",
  screen7: "Ketuk tiap fase pada Kompas Pustaka untuk melihat contoh kerja harian OPD.",
} as const;
