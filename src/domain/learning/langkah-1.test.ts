import { describe, expect, it } from "vitest";
import {
  evaluateDiagnosisTap,
  evaluateMission1,
  evaluateMission2,
  GSBPM_EVALUATION_BRIDGE,
  GSBPM_EXPANSION,
  MISSION_1_OPTIONS,
  PIPELINE_STAGES,
  SAFE_PIPELINE_ORDER,
  SCREEN_4_SYMPTOMS,
  SHUFFLED_STAGE_IDS,
  simulateFullPipeline,
  TAKEAWAY_CARD,
  TASK_CONTEXT,
  TASK_CONTEXT_S3,
  type PipelineStageId,
} from "@/domain/learning/langkah-1";

describe("Kelas 0 Langkah 1: SDI -> GSBPM workflow simulator", () => {
  it("defines the 4 official SDI stages with concrete action hints and a shuffled tray", () => {
    expect(PIPELINE_STAGES.map((s) => s.id)).toEqual([
      "perencanaan",
      "pengumpulan",
      "pemeriksaan",
      "penyebarluasan",
    ]);
    for (const stage of PIPELINE_STAGES) {
      expect(stage.actionHint.length).toBeGreaterThan(10);
    }
    expect(TASK_CONTEXT).toContain("Posyandu aktif");
    expect(SHUFFLED_STAGE_IDS).not.toEqual(SAFE_PIPELINE_ORDER);
    expect([...SHUFFLED_STAGE_IDS].sort()).toEqual([...SAFE_PIPELINE_ORDER].sort());
  });

  describe("Screen 1: Samakan Definisi Sebelum Mengumpulkan", () => {
    it("offers 3 distinct choices so learner must decide", () => {
      expect(MISSION_1_OPTIONS).toHaveLength(3);
      expect(MISSION_1_OPTIONS.map((o) => o.id)).toContain("perencanaan");
    });

    it("fails visually with mismatched packets when distractor choices are tested", () => {
      const retryCollect = evaluateMission1("kumpulkan-ulang");
      expect(retryCollect.passed).toBe(false);
      expect(retryCollect.outputKind).toBe("mismatched");
      expect(retryCollect.totalLabel).toBe("?");
      expect(retryCollect.packets.map((p) => p.shape)).toEqual(["circle", "square", "triangle"]);

      const forceSum = evaluateMission1("langsung-jumlahkan");
      expect(forceSum.passed).toBe(false);
      expect(forceSum.outputKind).toBe("mismatched");
      expect(forceSum.totalLabel).toBe("42?");
    });

    it("passes with aligned packets only when Perencanaan Data precedes Pengumpulan Data", () => {
      const aligned = evaluateMission1("perencanaan");
      expect(aligned.passed).toBe(true);
      expect(aligned.outputKind).toBe("aligned");
      expect(aligned.totalLabel).toBe("35");
      expect(aligned.packets.every((p) => p.shape === "check")).toBe(true);
      expect(aligned.feedback).toContain("Perencanaan Data");
    });
  });

  describe("Screen 2: Pemeriksaan Data Sebelum Penyebarluasan", () => {
    it("fails with dirty report 144? when Penyebarluasan runs before Pemeriksaan", () => {
      const result = evaluateMission2(["penyebarluasan", "pemeriksaan"]);
      expect(result.passed).toBe(false);
      expect(result.outputKind).toBe("dirty-report");
      expect(result.totalLabel).toBe("144?");
      expect(result.failedSlotIndex).toBe(2);
      expect(result.callouts).toHaveLength(2);
    });

    it("passes with verified report 35 when Pemeriksaan runs before Penyebarluasan", () => {
      const result = evaluateMission2(["pemeriksaan", "penyebarluasan"]);
      expect(result.passed).toBe(true);
      expect(result.outputKind).toBe("verified");
      expect(result.totalLabel).toBe("35");
      expect(result.failedSlotIndex).toBeNull();
      expect(result.callouts).toHaveLength(0);
    });
  });

  describe("Screen 3: simulateFullPipeline (all 24 permutations simulated honestly)", () => {
    it("succeeds only for Perencanaan -> Pengumpulan -> Pemeriksaan -> Penyebarluasan on a fresh school-room case", () => {
      expect(TASK_CONTEXT_S3).toContain("ruang kelas");
      const ok = simulateFullPipeline([
        "perencanaan",
        "pengumpulan",
        "pemeriksaan",
        "penyebarluasan",
      ]);
      expect(ok.passed).toBe(true);
      expect(ok.outputKind).toBe("verified");
      expect(ok.totalLabel).toBe("24");
      expect(ok.failedStageId).toBeNull();
    });

    it("reports empty-report when Penyebarluasan runs before Pengumpulan", () => {
      const res = simulateFullPipeline([
        "penyebarluasan",
        "perencanaan",
        "pengumpulan",
        "pemeriksaan",
      ]);
      expect(res.passed).toBe(false);
      expect(res.outputKind).toBe("empty-report");
      expect(res.failedStageId).toBe("penyebarluasan");
    });

    it("reports mismatched packets when Pengumpulan runs before Perencanaan", () => {
      const res = simulateFullPipeline([
        "pengumpulan",
        "perencanaan",
        "pemeriksaan",
        "penyebarluasan",
      ]);
      expect(res.passed).toBe(false);
      expect(res.outputKind).toBe("mismatched");
      expect(res.totalLabel).toBe("?");
      expect(res.failedStageId).toBe("pengumpulan");
    });

    it("reports dirty-report when Pemeriksaan runs before Pengumpulan", () => {
      const res = simulateFullPipeline([
        "perencanaan",
        "pemeriksaan",
        "pengumpulan",
        "penyebarluasan",
      ]);
      expect(res.passed).toBe(false);
      expect(res.outputKind).toBe("dirty-report");
      expect(res.totalLabel).toBe("97?");
      expect(res.failedStageId).toBe("pemeriksaan");
    });

    it("reports dirty-report when Penyebarluasan runs before Pemeriksaan", () => {
      const res = simulateFullPipeline([
        "perencanaan",
        "pengumpulan",
        "penyebarluasan",
        "pemeriksaan",
      ]);
      expect(res.passed).toBe(false);
      expect(res.outputKind).toBe("dirty-report");
      expect(res.totalLabel).toBe("97?");
      expect(res.failedStageId).toBe("penyebarluasan");
    });

    it("rejects every single non-canonical permutation of the 4 stages", () => {
      const perms: PipelineStageId[][] = [];
      const generate = (curr: PipelineStageId[], rest: PipelineStageId[]) => {
        if (rest.length === 0) {
          perms.push(curr);
          return;
        }
        rest.forEach((item, i) => {
          generate([...curr, item], [...rest.slice(0, i), ...rest.slice(i + 1)]);
        });
      };
      generate([], [...SAFE_PIPELINE_ORDER]);
      expect(perms).toHaveLength(24);

      const passing = perms.filter((p) => simulateFullPipeline(p).passed);
      expect(passing).toEqual([["perencanaan", "pengumpulan", "pemeriksaan", "penyebarluasan"]]);
    });
  });

  describe("Screen 4 & Screen 5: Office diagnosis + 4 SDI -> 8 GSBPM expansion", () => {
    it("diagnoses both OPD office cases accurately", () => {
      expect(SCREEN_4_SYMPTOMS).toHaveLength(2);
      expect(evaluateDiagnosisTap(0, "pengumpulan").correct).toBe(false);
      expect(evaluateDiagnosisTap(0, "pemeriksaan").correct).toBe(true);
      expect(evaluateDiagnosisTap(1, "penyebarluasan").correct).toBe(false);
      expect(evaluateDiagnosisTap(1, "perencanaan")).toMatchObject({
        correct: true,
        isFinalItem: true,
      });
    });

    it("expands the 4 SDI stages into GSBPM Phases 1-7 plus Phase 8 cycle bridge", () => {
      expect(GSBPM_EXPANSION.map((g) => g.stageId)).toEqual(SAFE_PIPELINE_ORDER);
      const phases = GSBPM_EXPANSION.flatMap((g) => g.phases);
      expect(phases.map((p) => p.number)).toEqual([1, 2, 3, 4, 5, 6, 7]);
      expect(GSBPM_EVALUATION_BRIDGE.number).toBe(8);
      expect(GSBPM_EVALUATION_BRIDGE.name).toBe("Evaluasi");
      expect(TAKEAWAY_CARD.title).toContain("SDI");
      expect(TAKEAWAY_CARD.title).toContain("GSBPM");
      expect(TAKEAWAY_CARD.title).not.toContain("->");
    });
  });
});
