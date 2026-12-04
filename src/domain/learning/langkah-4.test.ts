import { describe, expect, it } from "vitest";
import {
  evaluateBriefingChoice,
  evaluateDesignDesk,
  evaluateProposalAudit,
  evaluateRootCauseCase,
  evaluateScreen1Domino,
  evaluateSpreadsheetTap,
  SCREEN_1_CLEAN_ENTRIES,
  SCREEN_1_MESSY_ENTRIES,
  SCREEN_2_PROPOSAL_SECTIONS,
  SCREEN_5_CASES,
  TAKEAWAY_CARD_4,
  UPSTREAM_PHASES,
} from "./langkah-4";

describe("Kelas 0 Langkah 4 domain evaluators", () => {
  it("defines 4 upstream GSBPM phases with clean official labels (no duplicated numbers)", () => {
    expect(UPSTREAM_PHASES.map((p) => p.railLabel)).toEqual([
      "Identifikasi Kebutuhan",
      "Perancangan",
      "Pembangunan",
      "Pengumpulan",
    ]);
    for (const phase of UPSTREAM_PHASES) {
      expect(phase.shortCue.length).toBeGreaterThan(10);
    }
  });

  describe("Screen 1: Domino causal diagnosis", () => {
    it("triggers repair wave and standardizes preview rows when Fase 3 is tapped", () => {
      const res = evaluateScreen1Domino("fase-3");
      expect(res.correct).toBe(true);
      expect(res.repairWaveActive).toBe(true);
      expect(res.entries).toEqual(SCREEN_1_CLEAN_ENTRIES);
      expect(res.feedback).toContain("Fase 3");
    });

    it("keeps messy rows and returns specific guidance for Fase 1, 2, and 4", () => {
      for (const phaseId of ["fase-1", "fase-2", "fase-4"] as const) {
        const res = evaluateScreen1Domino(phaseId);
        expect(res.correct).toBe(false);
        expect(res.repairWaveActive).toBe(false);
        expect(res.entries).toEqual(SCREEN_1_MESSY_ENTRIES);
        expect(res.feedback.length).toBeGreaterThan(20);
      }
    });
  });

  describe("Screen 2: Proposal card audit", () => {
    it("exposes 3 proposal sections with cek-data revealing Dapodik and BPS", () => {
      expect(SCREEN_2_PROPOSAL_SECTIONS).toHaveLength(3);
      const cekData = SCREEN_2_PROPOSAL_SECTIONS.find((s) => s.id === "cek-data");
      expect(cekData?.revealedValue).toContain("Dapodik");
    });

    it("accepts cek-data and names Fase 1", () => {
      const res = evaluateProposalAudit("cek-data");
      expect(res.correct).toBe(true);
      expect(res.namedPhaseId).toBe("fase-1");
      expect(res.feedback).toContain("Fase 1");
    });

    it("rejects biaya and jadwal without naming Fase 1", () => {
      const biaya = evaluateProposalAudit("biaya");
      const jadwal = evaluateProposalAudit("jadwal");
      expect(biaya.correct).toBe(false);
      expect(biaya.namedPhaseId).toBeNull();
      expect(jadwal.correct).toBe(false);
      expect(jadwal.namedPhaseId).toBeNull();
      expect(biaya.feedback).not.toBe(jadwal.feedback);
    });
  });

  describe("Screen 3: Design desk 4-state deterministic evaluator", () => {
    it("blocks the gate when both switches are OFF", () => {
      const res = evaluateDesignDesk({
        definisiVariabel: false,
        rekomendasiBps: false,
      });
      expect(res.passed).toBe(false);
      expect(res.gateStatus).toBe("blocked");
      expect(res.namedPhaseId).toBeNull();
    });

    it("holds at BPS gate when Definisi Variabel is ON but ROMANTIK is OFF", () => {
      const res = evaluateDesignDesk({
        definisiVariabel: true,
        rekomendasiBps: false,
      });
      expect(res.passed).toBe(false);
      expect(res.gateStatus).toBe("partial");
      expect(res.gateLabel).toContain("BPS");
      expect(res.namedPhaseId).toBeNull();
    });

    it("holds at Walidata gate when ROMANTIK is ON but Definisi Variabel is OFF", () => {
      const res = evaluateDesignDesk({
        definisiVariabel: false,
        rekomendasiBps: true,
      });
      expect(res.passed).toBe(false);
      expect(res.gateStatus).toBe("partial");
      expect(res.gateLabel).toContain("Walidata");
      expect(res.namedPhaseId).toBeNull();
    });

    it("opens the gate and names Fase 2 when both switches are ON", () => {
      const res = evaluateDesignDesk({
        definisiVariabel: true,
        rekomendasiBps: true,
      });
      expect(res.passed).toBe(true);
      expect(res.gateStatus).toBe("open");
      expect(res.namedPhaseId).toBe("fase-2");
      expect(res.feedback).toContain("Fase 2");
    });
  });

  describe("Screen 4: Mini spreadsheet spot & fix evaluator", () => {
    it("confirms clean decoy cells without mutating fixed defect count", () => {
      const res = evaluateSpreadsheetTap([], "r2-num");
      expect(res.isDefect).toBe(false);
      expect(res.fixedDefectIds).toEqual([]);
      expect(res.allFixed).toBe(false);
      expect(res.namedPhaseId).toBeNull();
      expect(res.sheetStatusLabel).toBe("Perlu Perbaikan (0/2)");
    });

    it("repairs each defect incrementally and marks Siap Uji Coba when both are fixed", () => {
      const first = evaluateSpreadsheetTap([], "h-merged");
      expect(first.isDefect).toBe(true);
      expect(first.fixedDefectIds).toEqual(["h-merged"]);
      expect(first.allFixed).toBe(false);
      expect(first.sheetStatusLabel).toBe("Perlu Perbaikan (1/2)");
      expect(first.namedPhaseId).toBeNull();

      // Re-tapping the same already-fixed defect stays idempotent
      const repeat = evaluateSpreadsheetTap(first.fixedDefectIds, "h-merged");
      expect(repeat.fixedDefectIds).toEqual(["h-merged"]);
      expect(repeat.allFixed).toBe(false);

      // Tapping the second defect completes repair and names Fase 3
      const second = evaluateSpreadsheetTap(first.fixedDefectIds, "r1-mixed");
      expect(second.isDefect).toBe(true);
      expect(second.fixedDefectIds).toEqual(["h-merged", "r1-mixed"]);
      expect(second.allFixed).toBe(true);
      expect(second.sheetStatusLabel).toBe("Siap Uji Coba");
      expect(second.namedPhaseId).toBe("fase-3");
    });

    it("supports repairing in reverse order (r1-mixed then h-merged)", () => {
      const first = evaluateSpreadsheetTap([], "r1-mixed");
      expect(first.fixedDefectIds).toEqual(["r1-mixed"]);
      expect(first.allFixed).toBe(false);

      const second = evaluateSpreadsheetTap(first.fixedDefectIds, "h-merged");
      expect(second.fixedDefectIds).toEqual(["h-merged", "r1-mixed"]);
      expect(second.allFixed).toBe(true);
      expect(second.namedPhaseId).toBe("fase-3");
    });
  });

  describe("Screen 5: Fase 4 Pengumpulan collector briefing lab", () => {
    it("aligns officer interpretations and names Fase 4 only when briefing is enabled", () => {
      const skipped = evaluateBriefingChoice(false);
      expect(skipped.passed).toBe(false);
      expect(skipped.namedPhaseId).toBeNull();
      expect(skipped.rows.every((r) => !r.aligned)).toBe(true);

      const briefed = evaluateBriefingChoice(true);
      expect(briefed.passed).toBe(true);
      expect(briefed.namedPhaseId).toBe("fase-4");
      expect(briefed.rows.every((r) => r.aligned)).toBe(true);
      expect(briefed.feedback).toContain("Fase 4");
    });
  });

  describe("Screen 6: Root-cause detective cases", () => {
    it("contains 2 rapid cases targeting Fase 4 and Fase 2", () => {
      expect(SCREEN_5_CASES).toHaveLength(2);
      expect(evaluateRootCauseCase(0, "fase-4").correct).toBe(true);
      expect(evaluateRootCauseCase(0, "fase-2").correct).toBe(false);
      expect(evaluateRootCauseCase(1, "fase-2").correct).toBe(true);
      expect(evaluateRootCauseCase(1, "fase-4").correct).toBe(false);
    });

    it("throws on invalid case index", () => {
      expect(() => evaluateRootCauseCase(9, "fase-1")).toThrow(RangeError);
    });
  });

  it("includes Pustaka takeaway card without middot or OPD-mu", () => {
    expect(TAKEAWAY_CARD_4.title).toBe("Peta Paruh Awal: Fase 1 sampai 4");
    expect(TAKEAWAY_CARD_4.rule).not.toContain("·");
    expect(TAKEAWAY_CARD_4.rule).not.toContain("OPD-mu");
  });
});
