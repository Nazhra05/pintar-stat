import { describe, expect, it } from "vitest";
import {
  evaluateFullCompassCase,
  evaluateHalfDialChallenge,
  evaluateHalfDialHalf,
  evaluateScreen1Half,
  evaluateScreen1Phase,
  FULL_COMPASS_CASES,
  getHalfDialChallenge,
  getMappedPhasesForRoutines,
  getPhaseByNumber,
  getPhasesByHalf,
  GSBPM_HALVES,
  GSBPM_PHASES,
  HALF_DIAL_CHALLENGES,
  MELEK_DATA_MILESTONE,
  OPD_ROUTINE_OPTIONS,
  PUSTAKA_EVALUATION_PHASE,
  PUSTAKA_SDI_GROUPS,
  SCREEN_1_TASK,
  SCREEN_PROMPTS,
  TAKEAWAY_CARD,
  TOTAL_SCREENS,
  type GsbpmPhaseNumber,
} from "./langkah-6";

const OFFICIAL_PHASE_NAMES: Record<GsbpmPhaseNumber, string> = {
  1: "Identifikasi Kebutuhan",
  2: "Perancangan",
  3: "Pembangunan",
  4: "Pengumpulan",
  5: "Proses",
  6: "Analisis",
  7: "Diseminasi",
  8: "Evaluasi",
};

describe("Kelas 0 Langkah 6 domain model", () => {
  it("defines 7 screens and all 8 official Indonesian GSBPM phases split into 2 halves", () => {
    expect(TOTAL_SCREENS).toBe(7);
    expect(GSBPM_PHASES).toHaveLength(8);

    for (const phase of GSBPM_PHASES) {
      expect(phase.name).toBe(OFFICIAL_PHASE_NAMES[phase.number]);
      expect(phase.opdExample.trim().length).toBeGreaterThan(20);
      expect(getPhaseByNumber(phase.number)).toEqual(phase);
    }

    expect(GSBPM_HALVES.map((h) => h.id)).toEqual(["awal", "akhir"]);
    expect(getPhasesByHalf("awal").map((p) => p.number)).toEqual([1, 2, 3, 4]);
    expect(getPhasesByHalf("akhir").map((p) => p.number)).toEqual([5, 6, 7, 8]);
  });

  describe("Screen 1: two-step progressive narrowing warm-up", () => {
    it("matches the documented desk task for puskesmas code alignment", () => {
      expect(SCREEN_1_TASK.task).toBe(
        "Menyamakan kode kecamatan dari 3 berkas laporan puskesmas.",
      );
      expect(SCREEN_1_TASK.expectedHalf).toBe("akhir");
      expect(SCREEN_1_TASK.expectedPhase).toBe(5);
    });

    it("evaluates Step 1a half selection accurately", () => {
      const rightHalf = evaluateScreen1Half("akhir");
      expect(rightHalf.correct).toBe(true);
      expect(rightHalf.expectedHalf).toBe("akhir");
      expect(rightHalf.feedback).toContain("Paruh Akhir");

      const wrongHalf = evaluateScreen1Half("awal");
      expect(wrongHalf.correct).toBe(false);
      expect(wrongHalf.expectedHalf).toBe("akhir");
      expect(wrongHalf.feedback.length).toBeGreaterThan(15);
    });

    it("evaluates Step 1b phase selection inside Paruh Akhir", () => {
      const correct = evaluateScreen1Phase(5);
      expect(correct.correct).toBe(true);
      expect(correct.expectedPhase).toBe(5);
      expect(correct.feedback).toContain("Fase 5: Proses");

      for (const wrongPhase of [1, 2, 3, 4, 6, 7, 8] as const) {
        const res = evaluateScreen1Phase(wrongPhase);
        expect(res.correct).toBe(false);
        expect(res.selectedPhase).toBe(wrongPhase);
        expect(res.expectedPhase).toBe(5);
        expect(res.feedback.trim().length).toBeGreaterThan(15);
      }
    });
  });

  describe("Screens 2-4: focused 4-phase half-dial challenges", () => {
    it("evaluates two-step half selection accurately for Meja Kerja 1 and Meja Kerja 3", () => {
      expect(evaluateHalfDialHalf("meja-1", "awal").correct).toBe(true);
      expect(evaluateHalfDialHalf("meja-1", "akhir").correct).toBe(false);
      expect(evaluateHalfDialHalf("meja-3", "akhir").correct).toBe(true);
      expect(evaluateHalfDialHalf("meja-3", "awal").correct).toBe(false);
    });

    it("maps Meja Kerja 1 (Screen 2) to Fase 1: Identifikasi Kebutuhan in Paruh Awal", () => {
      const challenge = getHalfDialChallenge("meja-1");
      expect(challenge.screenNumber).toBe(2);
      expect(challenge.half).toBe("awal");
      expect(challenge.task).toBe(
        "Memeriksa apakah indikator yang diminta pimpinan sudah tersedia di BPS.",
      );

      const ok = evaluateHalfDialChallenge("meja-1", 1);
      expect(ok.correct).toBe(true);
      expect(ok.feedback).toContain("Fase 1: Identifikasi Kebutuhan");

      for (const wrong of [2, 3, 4] as const) {
        const res = evaluateHalfDialChallenge("meja-1", wrong);
        expect(res.correct).toBe(false);
        expect(res.feedback.trim().length).toBeGreaterThan(15);
      }
    });

    it("maps Meja Kerja 2 (Screen 3) to Fase 3: Pembangunan in Paruh Awal", () => {
      const challenge = getHalfDialChallenge("meja-2");
      expect(challenge.screenNumber).toBe(3);
      expect(challenge.half).toBe("awal");
      expect(challenge.task).toBe(
        "Menguji coba formulir isian baru ke 2 petugas nagari sebelum dipakai se-kabupaten.",
      );

      const ok = evaluateHalfDialChallenge("meja-2", 3);
      expect(ok.correct).toBe(true);
      expect(ok.feedback).toContain("Fase 3: Pembangunan");

      for (const wrong of [1, 2, 4] as const) {
        const res = evaluateHalfDialChallenge("meja-2", wrong);
        expect(res.correct).toBe(false);
        expect(res.feedback.trim().length).toBeGreaterThan(15);
      }
    });

    it("maps Meja Kerja 3 (Screen 4) to Fase 7: Diseminasi in Paruh Akhir", () => {
      const challenge = getHalfDialChallenge("meja-3");
      expect(challenge.screenNumber).toBe(4);
      expect(challenge.half).toBe("akhir");
      expect(challenge.task).toBe(
        "Menyatukan tabel akhir dengan catatan metadata lalu menyerahkannya ke Walidata.",
      );

      const ok = evaluateHalfDialChallenge("meja-3", 7);
      expect(ok.correct).toBe(true);
      expect(ok.feedback).toContain("Fase 7: Diseminasi");

      for (const wrong of [5, 6, 8] as const) {
        const res = evaluateHalfDialChallenge("meja-3", wrong);
        expect(res.correct).toBe(false);
        expect(res.feedback.trim().length).toBeGreaterThan(15);
      }
    });
  });

  describe("Screen 5: full 8-phase GSBPM compass evaluator", () => {
    it("evaluates Case 1 (disclosure control) -> Fase 6: Analisis", () => {
      expect(FULL_COMPASS_CASES).toHaveLength(2);
      expect(FULL_COMPASS_CASES[0].task).toBe(
        "Menyamarkan sel berjumlah 1 orang agar identitas warga tidak mudah ditebak.",
      );

      const ok = evaluateFullCompassCase(0, 6);
      expect(ok.correct).toBe(true);
      expect(ok.isFinalCase).toBe(false);
      expect(ok.feedback).toContain("Fase 6: Analisis");

      for (const wrong of [1, 2, 3, 4, 5, 7, 8] as const) {
        const res = evaluateFullCompassCase(0, wrong);
        expect(res.correct).toBe(false);
        expect(res.isFinalCase).toBe(false);
        expect(res.feedback.trim().length).toBeGreaterThan(15);
      }
    });

    it("evaluates Case 2 (SOP improvement after annual release) -> Fase 8: Evaluasi", () => {
      expect(FULL_COMPASS_CASES[1].task).toBe(
        "Menyusun catatan perbaikan SOP setelah rilis data tahunan selesai.",
      );

      const ok = evaluateFullCompassCase(1, 8);
      expect(ok.correct).toBe(true);
      expect(ok.isFinalCase).toBe(true);
      expect(ok.feedback).toContain("Fase 8: Evaluasi");

      for (const wrong of [1, 2, 3, 4, 5, 6, 7] as const) {
        const res = evaluateFullCompassCase(1, wrong);
        expect(res.correct).toBe(false);
        expect(res.isFinalCase).toBe(true);
        expect(res.feedback.trim().length).toBeGreaterThan(15);
      }
    });

    it("throws on out-of-range case index", () => {
      expect(() => evaluateFullCompassCase(9, 1)).toThrow();
    });
  });

  describe("Screen 6: personal OPD routine self-mapping (upstream & downstream)", () => {
    it("maps 6 everyday OPD tasks spanning upstream and downstream GSBPM phases", () => {
      expect(OPD_ROUTINE_OPTIONS).toHaveLength(6);
      expect(getMappedPhasesForRoutines(["cek-tersedia", "sepakati-definisi"])).toEqual([1, 2]);
      expect(getMappedPhasesForRoutines(["rekap-bulanan", "cek-excel", "cek-privasi", "kirim-walidata"])).toEqual([
        4, 5, 6, 7,
      ]);
    });
  });

  describe("Screen 6: Kompas Pustaka, Melek Data milestone, and Takeaway Card", () => {
    it("groups Phases 1-7 under the 4 SDI stages and keeps Phase 8 as the cycle-closing Evaluasi bridge", () => {
      expect(PUSTAKA_SDI_GROUPS).toHaveLength(4);
      expect(PUSTAKA_SDI_GROUPS.map((g) => g.stageLabel)).toEqual([
        "Perencanaan Data",
        "Pengumpulan Data",
        "Olah OPD & Pemeriksaan",
        "Penyebarluasan Data",
      ]);

      expect(PUSTAKA_SDI_GROUPS[0].phases.map((p) => p.number)).toEqual([1, 2, 3]);
      expect(PUSTAKA_SDI_GROUPS[1].phases.map((p) => p.number)).toEqual([4]);
      expect(PUSTAKA_SDI_GROUPS[2].phases.map((p) => p.number)).toEqual([5, 6]);
      expect(PUSTAKA_SDI_GROUPS[3].phases.map((p) => p.number)).toEqual([7]);
      expect(PUSTAKA_EVALUATION_PHASE.number).toBe(8);

      const allPhaseNumbers = [
        ...PUSTAKA_SDI_GROUPS.flatMap((g) => g.phases.map((p) => p.number)),
        PUSTAKA_EVALUATION_PHASE.number,
      ];
      expect(allPhaseNumbers).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    });

    it("exposes exact Melek Data milestone emblem and Takeaway Card copy", () => {
      expect(MELEK_DATA_MILESTONE.kicker).toBe("Kelas 0 Tuntas");
      expect(MELEK_DATA_MILESTONE.title).toBe("Melek Data");
      expect(MELEK_DATA_MILESTONE.emblemSrc).toBe("/icons/title-0-melek-data.svg");

      expect(TAKEAWAY_CARD.title).toBe("Kompas 8 Fase GSBPM untuk Kerja Harian OPD");
      expect(TAKEAWAY_CARD.rule).toBe(
        "Setiap pekerjaan data OPD punya rumah di 8 fase GSBPM: mulai dari cek kebutuhan, rancang, bangun, kumpulkan, proses, analisis, diseminasi, hingga evaluasi.",
      );
    });
  });

  describe("Anti-spoiler & owner UI copy hygiene", () => {
    it("keeps all screen prompts to 1 concise sentence under 20 words", () => {
      for (const prompt of Object.values(SCREEN_PROMPTS)) {
        const wordCount = prompt.trim().split(/\s+/).length;
        expect(wordCount).toBeLessThan(20);
        // Single sentence: at most one trailing period
        expect(prompt.split(".").filter((part) => part.trim().length > 0)).toHaveLength(1);
      }
    });

    it("keeps GSBPM half labels free of spoiler verbs or subtitles", () => {
      expect(GSBPM_HALVES[0].label).toBe("Paruh Awal");
      expect(GSBPM_HALVES[0].rangeLabel).toBe("Fase 1-4");
      expect(GSBPM_HALVES[1].label).toBe("Paruh Akhir");
      expect(GSBPM_HALVES[1].rangeLabel).toBe("Fase 5-8");
    });

    it("contains zero middots, zero em/en dashes, and never uses OPD-mu", () => {
      const allStrings: string[] = [
        ...Object.values(SCREEN_PROMPTS),
        SCREEN_1_TASK.kicker,
        SCREEN_1_TASK.task,
        evaluateScreen1Half("awal").feedback,
        evaluateScreen1Half("akhir").feedback,
        ...([1, 2, 3, 4, 5, 6, 7, 8] as const).map((n) => evaluateScreen1Phase(n).feedback),
        ...HALF_DIAL_CHALLENGES.flatMap((c) => [
          c.kicker,
          c.task,
          c.correctFeedback,
          c.defaultWrongFeedback,
          ...Object.values(c.wrongFeedbackByPhase).filter((v): v is string => Boolean(v)),
        ]),
        ...FULL_COMPASS_CASES.flatMap((c) => [
          c.task,
          c.correctFeedback,
          c.earlyHalfWrongFeedback,
          ...Object.values(c.wrongFeedbackByPhase).filter((v): v is string => Boolean(v)),
        ]),
        ...GSBPM_PHASES.flatMap((p) => [p.name, p.sdiStageLabel, p.opdExample]),
        ...GSBPM_HALVES.flatMap((h) => [h.label, h.rangeLabel]),
        MELEK_DATA_MILESTONE.kicker,
        MELEK_DATA_MILESTONE.title,
        MELEK_DATA_MILESTONE.summary,
        TAKEAWAY_CARD.title,
        TAKEAWAY_CARD.rule,
      ];

      for (const text of allStrings) {
        expect(text).not.toContain("·");
        expect(text).not.toContain("—");
        expect(text).not.toContain("–");
        expect(text.toLowerCase()).not.toContain("opd-mu");
      }
    });
  });
});
