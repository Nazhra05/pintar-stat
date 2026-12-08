import { describe, expect, it } from "vitest";
import {
  evaluateArtifactSpot,
  evaluateMiniRoleSort,
  evaluateVisualHook,
  getDefaultActiveRuleIds,
  resolveLiveRuleState,
  type ArtifactSpotPracticeSpec,
  type BeforeAfterSpec,
  type LiveRuleToggleSpec,
  type MiniRoleSortSpec,
  type TakeawayCardSpec,
  type UnitCoachReference,
  type UnitVisualCue,
  type VisualHookSpec,
} from "./visual-primitives";

const SAMPLE_BEFORE_AFTER: BeforeAfterSpec = {
  kind: "before-after",
  title: "Bandingkan Format Tabel Puskesmas",
  beforeLabel: "Contoh Bermasalah",
  afterLabel: "Contoh Rapi",
  beforeItems: [
    {
      label: "Judul Kolom",
      value: "Sel digabung (merged) 2 baris",
      issueNote: "Sulit dibaca otomatis saat rekap kabupaten.",
    },
    {
      label: "Isi Angka",
      value: "145 pasien",
      issueNote: "Satuan bercampur di sel angka sehingga tidak bisa dijumlah.",
    },
  ],
  afterItems: [
    {
      label: "Judul Kolom",
      value: "Satu baris nama variabel ringkas",
      benefitNote: "Langsung terbaca oleh alat pemeriksaan.",
    },
    {
      label: "Isi Angka",
      value: "145",
      benefitNote: "Angka murni siap olah, satuan ditulis di metadata.",
    },
  ],
  panduNote: "Memisahkan angka dari teks satuan menjaga data siap digabungkan.",
};

const SAMPLE_LIVE_RULE_SPEC: LiveRuleToggleSpec = {
  kind: "live-rule-toggle",
  title: "Simulasi Aturan Kebersihan Data",
  prompt: "Aktifkan aturan di bawah ini untuk melihat dampaknya pada rekap OPD.",
  rules: [
    { id: "dedup-nik", label: "Hapus duplikat NIK", defaultOn: false },
    { id: "mask-small-cell", label: "Samarkan sel kecil (n <= 2)", defaultOn: true },
  ],
  states: [
    {
      activeRuleIds: [],
      headline: "Rekap masih berisiko ganda dan bocor",
      metricLabel: "Risiko rilis",
      metricValue: "2 temuan kritis",
      status: "bermasalah",
      consequence: "Data mengandung baris ganda dan sel bernilai 1 yang mudah dikenali.",
    },
    {
      activeRuleIds: ["mask-small-cell"],
      headline: "Privasi aman, namun hitungan masih ganda",
      metricLabel: "Risiko rilis",
      metricValue: "1 temuan duplikat",
      status: "perlu-perbaikan",
      consequence: "Sel kecil sudah aman, tetapi jumlah penerima masih tercatat dua kali.",
    },
    {
      activeRuleIds: ["dedup-nik", "mask-small-cell"],
      headline: "Tabel rapi dan aman untuk dirilis",
      metricLabel: "Risiko rilis",
      metricValue: "0 temuan",
      status: "rapi",
      consequence: "Rekap bersih dari duplikat dan tidak membocorkan identitas individu.",
    },
  ],
  fallbackConsequence:
    "Sebagian aturan baru aktif, pastikan duplikat dan privasi sel kecil sama-sama diperiksa.",
};

const SAMPLE_SORT_SPEC: MiniRoleSortSpec = {
  kind: "mini-role-sort",
  title: "Kelompokkan Tugas Statistik Sektoral",
  prompt: "Tentukan siapa penanggung jawab utama untuk tiap tugas harian berikut.",
  buckets: [
    { id: "produsen", label: "Produsen Data (OPD)", hint: "Mengumpulkan & menyusun data layanan" },
    { id: "walidata", label: "Walidata (Diskominfo)", hint: "Memeriksa kesesuaian & menerbitkan di portal" },
    { id: "pembina", label: "Pembina Data (BPS)", hint: "Membina standar, metadata, dan rekomendasi" },
  ],
  items: [
    {
      id: "task-rekap",
      text: "Menyusun tabel pasien puskesmas bulanan sesuai standar",
      correctBucketId: "produsen",
      wrongHint: "OPD penyedia layanan berperan sebagai Produsen Data.",
    },
    {
      id: "task-portal",
      text: "Memeriksa kelengkapan metadata sebelum tayang di portal Satu Data",
      correctBucketId: "walidata",
      wrongHint: "Pemeriksaan dan publikasi lintas OPD di portal merupakan peran Walidata.",
    },
    {
      id: "task-romantik",
      text: "Memberi rekomendasi kegiatan statistik dan pembinaan metode",
      correctBucketId: "pembina",
      wrongHint: "Pembinaan metodologi dan rekomendasi ROMANTIK dilakukan oleh Pembina Data.",
    },
  ],
  solvedFeedback: "Tepat. Pembagian peran Produsen, Walidata, dan Pembina membuat siklus data berjalan tertib.",
};

describe("Visual Primitives Domain Contracts (L-08)", () => {
  it("supports BeforeAfterSpec and LiveRuleToggleSpec inside UnitVisualCue union alongside UnitCoachReference", () => {
    const cues: readonly UnitVisualCue[] = [
      SAMPLE_BEFORE_AFTER,
      SAMPLE_LIVE_RULE_SPEC,
    ];
    const coachRef: UnitCoachReference = {
      epssIndicators: ["1.1.1", "1.2.1"],
      coachNote: "Gunakan saat pendampingan Desk Metadata OPD.",
    };

    expect(cues).toHaveLength(2);
    expect(SAMPLE_BEFORE_AFTER.beforeItems).toHaveLength(2);
    expect(SAMPLE_BEFORE_AFTER.afterItems).toHaveLength(2);
    expect(coachRef.epssIndicators).toEqual(["1.1.1", "1.2.1"]);
  });
});

describe("resolveLiveRuleState (L-08)", () => {
  it("reads defaultOn rule IDs cleanly", () => {
    expect(getDefaultActiveRuleIds(SAMPLE_LIVE_RULE_SPEC)).toEqual([
      "mask-small-cell",
    ]);
  });

  it("matches exact active rule set regardless of order or duplicate IDs", () => {
    const reversed = resolveLiveRuleState(SAMPLE_LIVE_RULE_SPEC, [
      "mask-small-cell",
      "dedup-nik",
      "dedup-nik",
    ]);
    expect(reversed.status).toBe("rapi");
    expect(reversed.metricValue).toBe("0 temuan");

    const empty = resolveLiveRuleState(SAMPLE_LIVE_RULE_SPEC, []);
    expect(empty.status).toBe("bermasalah");
  });

  it("ignores unknown rule IDs and falls back gracefully when combination is not explicitly listed", () => {
    const partialMissing = resolveLiveRuleState(SAMPLE_LIVE_RULE_SPEC, [
      "dedup-nik",
      "unknown-rule",
    ]);

    expect(partialMissing.consequence).toBe(
      SAMPLE_LIVE_RULE_SPEC.fallbackConsequence,
    );
    expect(["bermasalah", "perlu-perbaikan", "rapi"]).toContain(
      partialMissing.status,
    );
  });

  it("returns a safe synthesized state if states list is empty", () => {
    const emptyStatesSpec: LiveRuleToggleSpec = {
      ...SAMPLE_LIVE_RULE_SPEC,
      states: [],
    };
    const resolved = resolveLiveRuleState(emptyStatesSpec, ["dedup-nik"]);
    expect(resolved.status).toBe("perlu-perbaikan");
    expect(resolved.consequence).toBe(emptyStatesSpec.fallbackConsequence);
    expect(resolved.activeRuleIds).toEqual(["dedup-nik"]);
  });
});

describe("evaluateMiniRoleSort (L-08)", () => {
  it("reports incomplete evaluation when any card is unassigned or has an unknown bucket", () => {
    const partial = evaluateMiniRoleSort(SAMPLE_SORT_SPEC, {
      "task-rekap": "produsen",
      "task-portal": "invalid-bucket",
    });

    expect(partial.allAssigned).toBe(false);
    expect(partial.allCorrect).toBe(false);
    expect(partial.correctCount).toBe(1);
    expect(partial.totalCount).toBe(3);
    expect(partial.itemFeedback["task-rekap"]?.isCorrect).toBe(true);
    expect(partial.itemFeedback["task-portal"]?.isCorrect).toBe(false);
    expect(partial.itemFeedback["task-romantik"]?.isCorrect).toBe(false);
  });

  it("returns per-card wrongHint without unlocking when at least one card is misassigned", () => {
    const wrong = evaluateMiniRoleSort(SAMPLE_SORT_SPEC, {
      "task-rekap": "walidata",
      "task-portal": "walidata",
      "task-romantik": "pembina",
    });

    expect(wrong.allAssigned).toBe(true);
    expect(wrong.allCorrect).toBe(false);
    expect(wrong.correctCount).toBe(2);
    expect(wrong.itemFeedback["task-rekap"]).toEqual({
      isCorrect: false,
      message: "OPD penyedia layanan berperan sebagai Produsen Data.",
    });
    expect(wrong.itemFeedback["task-portal"]?.isCorrect).toBe(true);
    expect(wrong.itemFeedback["task-romantik"]?.isCorrect).toBe(true);
  });

  it("marks allAssigned and allCorrect true only when every card is in its right bucket", () => {
    const solved = evaluateMiniRoleSort(SAMPLE_SORT_SPEC, {
      "task-rekap": "produsen",
      "task-portal": "walidata",
      "task-romantik": "pembina",
    });

    expect(solved.allAssigned).toBe(true);
    expect(solved.allCorrect).toBe(true);
    expect(solved.correctCount).toBe(3);
    expect(solved.totalCount).toBe(3);
    expect(
      Object.values(solved.itemFeedback).every((fb) => fb.isCorrect),
    ).toBe(true);
  });
});

const SAMPLE_VISUAL_HOOK: VisualHookSpec = {
  kind: "visual-hook",
  officeLabel: "Dinas Sosial",
  visualTitle: "Dua Formulir Kemiskinan Beredar Bersamaan",
  rows: [
    { label: "Bidang A", value: "Formulir Baru ke 39 Nagari", tone: "warn" },
    { label: "Portal INDAH", value: "Data Dasar Sudah Tersedia", tone: "accent" },
  ],
  question: "Apa yang sebaiknya dicek tim sebelum menyebar formulir baru?",
  choices: [
    {
      id: "cek-indah",
      label: "Cek portal INDAH dulu",
      reaction: "Tepat, cek INDAH mencegah pendataan ulang atas angka yang sudah dirilis.",
      isExpected: true,
    },
    {
      id: "sebar-langsung",
      label: "Langsung sebar agar cepat",
      reaction: "Terburu-buru turun lapangan membuat nagari mengisi ulang data yang sama.",
      isExpected: false,
    },
  ],
  inlineTerm: {
    term: "INDAH",
    meaning: "Portal resmi BPS untuk memeriksa ketersediaan data dan metadata statistik.",
  },
};

const SAMPLE_ARTIFACT_SPOT: ArtifactSpotPracticeSpec = {
  kind: "artifact-spot",
  artifactTitle: "Draf Tabel Rekap Jalan Kabupaten",
  prompt: "Pilih bagian tabel yang masih bermasalah agar siap digabungkan.",
  items: [
    {
      id: "row-satuan",
      tag: "Kolom Satuan",
      text: "Diisi 'Baik / Sedang / Rusak'",
      subtext: "Dicampur dengan kategori kondisi",
      isTarget: true,
      fixedText: "Kilometer (Km) — kategori kondisi dipindah ke kolom Klasifikasi",
      wrongHint: "Satuan ukur panjang seharusnya memakai unit baku, bukan kategori kondisi.",
    },
    {
      id: "row-judul",
      tag: "Judul Kolom",
      text: "panjang_jalan_km",
      isTarget: false,
      wrongHint: "Judul kolom sudah satu baris ringkas dan mudah dibaca mesin.",
    },
    {
      id: "row-periode",
      tag: "Kolom Tahun",
      text: "Diisi '2024 (sementara)'",
      isTarget: true,
      fixedText: "2024 — catatan status dipindah ke kolom Keterangan",
      wrongHint: "Sel angka tahun tidak boleh dicampur teks catatan di dalam sel yang sama.",
    },
  ],
  solvedSummary: "Semua sel bermasalah berhasil ditemukan dan dirapikan.",
  solvedBanner: "Tabel Rapi & Siap Rekap",
};

const SAMPLE_TAKEAWAY_CARD: TakeawayCardSpec = {
  headline: "Cek data yang sudah ada di INDAH sebelum merancang survei baru.",
  cues: [
    {
      avoid: "Langsung cetak kuesioner tanpa cek katalog",
      doInstead: "Periksa portal INDAH dan Daftar Data lebih dulu",
    },
    {
      avoid: "Campur satuan dan kategori dalam satu kolom",
      doInstead: "Pisahkan Satuan ukur dari Klasifikasi kondisi",
    },
  ],
  toolCta: {
    label: "Buka Cek Ketersediaan Data",
    jobAidCode: "JA-01",
  },
  nextBridge: "Langkah berikutnya menyusun unsur Standar Data agar tabel seragam.",
};

describe("evaluateVisualHook (L-15)", () => {
  it("returns illuminating reaction and inlineTerm for valid choices", () => {
    const expected = evaluateVisualHook(SAMPLE_VISUAL_HOOK, "cek-indah");
    expect(expected).toEqual({
      choiceId: "cek-indah",
      reaction: "Tepat, cek INDAH mencegah pendataan ulang atas angka yang sudah dirilis.",
      isExpected: true,
      inlineTerm: SAMPLE_VISUAL_HOOK.inlineTerm,
    });

    const alternate = evaluateVisualHook(SAMPLE_VISUAL_HOOK, "sebar-langsung");
    expect(alternate).toEqual({
      choiceId: "sebar-langsung",
      reaction: "Terburu-buru turun lapangan membuat nagari mengisi ulang data yang sama.",
      isExpected: false,
      inlineTerm: SAMPLE_VISUAL_HOOK.inlineTerm,
    });
  });

  it("returns null for unknown choiceId or handles spec without inlineTerm", () => {
    expect(evaluateVisualHook(SAMPLE_VISUAL_HOOK, "missing-id")).toBeNull();

    const noTermSpec: VisualHookSpec = {
      ...SAMPLE_VISUAL_HOOK,
      inlineTerm: undefined,
    };
    const res = evaluateVisualHook(noTermSpec, "cek-indah");
    expect(res?.inlineTerm).toBeNull();
  });
});

describe("evaluateArtifactSpot (L-15)", () => {
  it("stays unsolved when selection is empty or only partial targets are chosen", () => {
    const empty = evaluateArtifactSpot(SAMPLE_ARTIFACT_SPOT, []);
    expect(empty.solved).toBe(false);
    expect(empty.correctTargetCount).toBe(0);
    expect(empty.totalTargetCount).toBe(2);
    expect(empty.missedCount).toBe(2);
    expect(empty.falsePositiveCount).toBe(0);
    expect(empty.itemFeedback["row-satuan"]?.state).toBe("missed");
    expect(empty.summaryMessage).not.toContain("Kilometer (Km)");

    const partial = evaluateArtifactSpot(SAMPLE_ARTIFACT_SPOT, ["row-satuan"]);
    expect(partial.solved).toBe(false);
    expect(partial.correctTargetCount).toBe(1);
    expect(partial.missedCount).toBe(1);
    expect(partial.falsePositiveCount).toBe(0);
    expect(partial.itemFeedback["row-satuan"]?.state).toBe("correct");
    expect(partial.itemFeedback["row-periode"]?.state).toBe("missed");
    expect(partial.summaryMessage).not.toContain("2024 (sementara)");
  });

  it("rejects false positives even when all targets are also selected", () => {
    const withFalsePositive = evaluateArtifactSpot(SAMPLE_ARTIFACT_SPOT, [
      "row-satuan",
      "row-periode",
      "row-judul",
    ]);
    expect(withFalsePositive.solved).toBe(false);
    expect(withFalsePositive.correctTargetCount).toBe(2);
    expect(withFalsePositive.falsePositiveCount).toBe(1);
    expect(withFalsePositive.missedCount).toBe(0);
    expect(withFalsePositive.itemFeedback["row-judul"]).toEqual({
      state: "wrong",
      message: "Judul kolom sudah satu baris ringkas dan mudah dibaca mesin.",
    });
  });

  it("solves only when all targets are selected with zero false positives and ignores duplicate/unknown IDs", () => {
    const solved = evaluateArtifactSpot(SAMPLE_ARTIFACT_SPOT, [
      "row-satuan",
      "row-satuan",
      "row-periode",
      "unknown-id",
    ]);
    expect(solved.solved).toBe(true);
    expect(solved.correctTargetCount).toBe(2);
    expect(solved.totalTargetCount).toBe(2);
    expect(solved.falsePositiveCount).toBe(0);
    expect(solved.missedCount).toBe(0);
    expect(solved.summaryMessage).toBe(SAMPLE_ARTIFACT_SPOT.solvedSummary);
  });

  it("does not solve when spec has zero targets", () => {
    const noTargetSpec: ArtifactSpotPracticeSpec = {
      ...SAMPLE_ARTIFACT_SPOT,
      items: [SAMPLE_ARTIFACT_SPOT.items[1]!],
    };
    const res = evaluateArtifactSpot(noTargetSpec, []);
    expect(res.solved).toBe(false);
    expect(res.totalTargetCount).toBe(0);
  });
});

describe("TakeawayCardSpec contract (L-15)", () => {
  it("supports headline, cue pairs, optional JobAidId CTA, and nextBridge", () => {
    expect(SAMPLE_TAKEAWAY_CARD.cues).toHaveLength(2);
    expect(SAMPLE_TAKEAWAY_CARD.toolCta?.jobAidCode).toBe("JA-01");
    expect(SAMPLE_TAKEAWAY_CARD.nextBridge.length).toBeGreaterThan(0);
  });
});
