import { describe, expect, it } from "vitest";
import {
  DOWNSTREAM_PHASES,
  evaluateCycleAction,
  evaluateDownstreamCase,
  evaluatePrivacyAction,
  evaluateReleaseChoice,
  evaluateTableRowTap,
  getLiveBarChartData,
  SCREEN_1_CONTEXT,
  SCREEN_1_TABLE_ROWS,
  SCREEN_2_ACTIONS,
  SCREEN_2_CONTEXT,
  SCREEN_2_MERGED_ROWS,
  SCREEN_2_RAW_ROWS,
  SCREEN_3_CONTEXT,
  SCREEN_3_FILES,
  SCREEN_3_TESTS,
  SCREEN_4_CONTEXT,
  SCREEN_4_CYCLE_OPTIONS,
  SCREEN_5_CASES,
  SUMMARY_LOOP_NODES,
  TAKEAWAY_CARD_5,
} from "./langkah-5";

describe("Kelas 0 Langkah 5 domain logic", () => {
  describe("Screen 1: live table cleaner & SVG bar chart (Fase 5: Proses)", () => {
    it("starts distorted because of duplicate Sangir and 420 outlier in Pauh Duo", () => {
      const chart = getLiveBarChartData([]);
      expect(chart.maxScale).toBe(420);
      expect(chart.isBalanced).toBe(false);
      expect(chart.bars.find((b) => b.kecamatan === "Sangir")?.value).toBe(24);
      expect(chart.bars.find((b) => b.kecamatan === "Pauh Duo")?.value).toBe(
        420,
      );
    });

    it("confirms clean rows neutrally without modifying fixed list", () => {
      const res = evaluateTableRowTap([], "row-sungai-pagu");
      expect(res.isDefect).toBe(false);
      expect(res.fixedDefectIds).toEqual([]);
      expect(res.allFixed).toBe(false);
      expect(res.feedback).toContain("Sungai Pagu");
    });

    it("clears duplicate when tapping either identical Sangir row, then rescales cleanly after fixing 420", () => {
      const step1 = evaluateTableRowTap([], "row-sangir-1");
      expect(step1.isDefect).toBe(true);
      expect(step1.fixedDefectIds).toEqual(["row-sangir-dup"]);
      expect(step1.allFixed).toBe(false);

      // Tapping remaining clean Sangir row now confirms it is clean
      const tapRemaining = evaluateTableRowTap(
        step1.fixedDefectIds,
        "row-sangir-1",
      );
      expect(tapRemaining.isDefect).toBe(false);
      expect(tapRemaining.feedback).toContain("Sangir");

      const step2 = evaluateTableRowTap(step1.fixedDefectIds, "row-pauh-duo");
      expect(step2.isDefect).toBe(true);
      expect(step2.allFixed).toBe(true);
      expect(step2.statusLabel).toBe("Tabel Bersih (2/2)");
      expect(step2.feedback).toContain("Fase 5");

      const chart = getLiveBarChartData(step2.fixedDefectIds);
      expect(chart.isBalanced).toBe(true);
      expect(chart.maxScale).toBe(14);
      expect(chart.bars.map((b) => b.value)).toEqual([12, 11, 10, 9]);
    });

    it("handles tapping row-pauh-duo first then row-sangir-dup", () => {
      const first = evaluateTableRowTap([], "row-pauh-duo");
      expect(first.allFixed).toBe(false);
      const midChart = getLiveBarChartData(first.fixedDefectIds);
      expect(midChart.maxScale).toBe(24);
      expect(midChart.isBalanced).toBe(false);

      const second = evaluateTableRowTap(
        first.fixedDefectIds,
        "row-sangir-dup",
      );
      expect(second.allFixed).toBe(true);
      expect(second.feedback).toContain("Fase 5");
    });

    it("is idempotent when tapping an already-fixed defect", () => {
      const res = evaluateTableRowTap(["row-pauh-duo"], "row-pauh-duo");
      expect(res.alreadyFixed).toBe(true);
      expect(res.fixedDefectIds).toEqual(["row-pauh-duo"]);
    });
  });

  describe("Screen 2: privacy disclosure control cross-tab (Fase 6: Analisis)", () => {
    it("exposes Pauh Duo cell when published raw", () => {
      const res = evaluatePrivacyAction("publish-raw");
      expect(res.correct).toBe(false);
      expect(res.tableView).toBe("exposed");
      expect(res.callout).toContain("1 warga di Pauh Duo");
      expect(res.rows.find((r) => r.id === "pauh-duo")?.highlight).toBe(
        "exposed",
      );
    });

    it("blanks rows when deleting the whole table", () => {
      const res = evaluatePrivacyAction("delete-all");
      expect(res.correct).toBe(false);
      expect(res.tableView).toBe("deleted");
      expect(res.rows).toHaveLength(0);
    });

    it("merges Pauh Duo & KPGD into 23 and names Fase 6 (Analisis)", () => {
      const res = evaluatePrivacyAction("merge-small");
      expect(res.correct).toBe(true);
      expect(res.tableView).toBe("merged");
      expect(res.rows).toEqual(SCREEN_2_MERGED_ROWS);
      expect(res.rows.find((r) => r.id === "pauh-duo-kpgd")?.count).toBe(23);
      expect(res.feedback).toContain("Fase 6");
    });
  });

  describe("Screen 3: before/after release file tester (Fase 7: Diseminasi)", () => {
    it("fails both reader tests on Berkas A and passes both on Berkas B", () => {
      for (const testDef of SCREEN_3_TESTS) {
        expect(testDef.results["berkas-a"].pass).toBe(false);
        expect(testDef.results["berkas-b"].pass).toBe(true);
      }
    });

    it("rejects Berkas A and approves Berkas B naming Fase 7 (Diseminasi)", () => {
      const a = evaluateReleaseChoice("berkas-a");
      expect(a.correct).toBe(false);
      expect(a.feedback).toContain("PDF");

      const b = evaluateReleaseChoice("berkas-b");
      expect(b.correct).toBe(true);
      expect(b.feedback).toContain("Fase 7");
    });
  });

  describe("Screen 4: Annual cycle engine routing (Fase 8: Evaluasi)", () => {
    it("offers 3 distinct routing options and triggers cycleState 1 error repeat when skipped or archived", () => {
      expect(SCREEN_4_CYCLE_OPTIONS).toHaveLength(3);

      const skipped = evaluateCycleAction("skip");
      expect(skipped.correct).toBe(false);
      expect(skipped.cycleState).toBe(1);
      expect(skipped.feedback).toContain("Tahun 2");

      const archived = evaluateCycleAction("archive");
      expect(archived.correct).toBe(false);
      expect(archived.cycleState).toBe(1);
      expect(archived.feedback).toContain("Tahun 2");
    });

    it("triggers cycleState 2 lime flow and names Fase 8 (Evaluasi) when routed to Year 2", () => {
      const res = evaluateCycleAction("route-y2");
      expect(res.correct).toBe(true);
      expect(res.cycleState).toBe(2);
      expect(res.feedback).toContain("Fase 8");
    });
  });

  describe("Screen 5: downstream detective (2 rapid cases)", () => {
    it("maps case 1 to Fase 7 (Diseminasi) and gives targeted hints on wrong phases", () => {
      const wrong = evaluateDownstreamCase(0, "fase-5");
      expect(wrong.correct).toBe(false);
      expect(wrong.feedback.length).toBeGreaterThan(10);

      const right = evaluateDownstreamCase(0, "fase-7");
      expect(right.correct).toBe(true);
      expect(right.feedback).toContain("Fase 7");
    });

    it("maps case 2 to Fase 8 (Evaluasi)", () => {
      const wrong = evaluateDownstreamCase(1, "fase-6");
      expect(wrong.correct).toBe(false);

      const right = evaluateDownstreamCase(1, "fase-8");
      expect(right.correct).toBe(true);
      expect(right.feedback).toContain("Fase 8");
    });
  });

  describe("UI copy hygiene & structure rules", () => {
    it("has 5 table rows, 4 raw privacy rows, 2 release files, 4 downstream phases, and 5 summary loop nodes", () => {
      expect(SCREEN_1_TABLE_ROWS).toHaveLength(5);
      expect(SCREEN_2_RAW_ROWS).toHaveLength(4);
      expect(SCREEN_2_ACTIONS).toHaveLength(3);
      expect(SCREEN_3_FILES).toHaveLength(2);
      expect(DOWNSTREAM_PHASES).toHaveLength(4);
      expect(SUMMARY_LOOP_NODES).toHaveLength(5);
    });

    it("contains zero forbidden middots, zero OPD-mu, and zero em dashes", () => {
      const allCopy: string[] = [
        SCREEN_1_CONTEXT,
        SCREEN_2_CONTEXT,
        SCREEN_3_CONTEXT,
        SCREEN_4_CONTEXT,
        TAKEAWAY_CARD_5.title,
        TAKEAWAY_CARD_5.rule,
        ...DOWNSTREAM_PHASES.flatMap((p) => [
          p.name,
          p.railLabel,
          p.actionChip,
          p.actionDetail,
        ]),
        ...SUMMARY_LOOP_NODES.flatMap((n) => [
          n.shortLabel,
          n.title,
          n.actionChip,
          n.actionDetail,
        ]),
        ...SCREEN_2_ACTIONS.map((a) => a.label),
        ...SCREEN_3_FILES.flatMap((f) => [
          f.title,
          f.subtitle,
          f.description,
        ]),
        ...SCREEN_3_TESTS.flatMap((t) => [
          t.label,
          t.results["berkas-a"].chipLabel,
          t.results["berkas-b"].chipLabel,
        ]),
        ...SCREEN_5_CASES.flatMap((c) => [
          c.symptom,
          c.successFeedback,
          ...Object.values(c.wrongFeedback),
        ]),
        evaluateTableRowTap([], "row-sangir-dup").feedback,
        evaluateTableRowTap(["row-sangir-dup"], "row-pauh-duo").feedback,
        evaluateTableRowTap([], "row-kpgd").feedback,
        evaluatePrivacyAction("publish-raw").feedback,
        evaluatePrivacyAction("publish-raw").callout,
        evaluatePrivacyAction("merge-small").feedback,
        evaluatePrivacyAction("merge-small").callout,
        evaluatePrivacyAction("delete-all").feedback,
        evaluateReleaseChoice("berkas-a").feedback,
        evaluateReleaseChoice("berkas-b").feedback,
        evaluateCycleAction("skip").feedback,
        evaluateCycleAction("skip").year2Banner,
        evaluateCycleAction("archive").feedback,
        evaluateCycleAction("archive").year2Banner,
        evaluateCycleAction("route-y2").feedback,
        evaluateCycleAction("route-y2").year2Banner,
      ];

      for (const text of allCopy) {
        expect(text).not.toContain("·");
        expect(text).not.toContain("OPD-mu");
        expect(text).not.toContain("—");
      }
    });
  });
});
