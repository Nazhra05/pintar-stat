import { describe, expect, it } from "vitest";
import { assertValidFeedbackPayload } from "@/domain/assessment/feedback-validator";
import { CASE_BANK, getCaseById } from "@/domain/learning/case-bank";
import {
  DEFAULT_DEFECT_LAB,
  DEFECT_VIOLATION_OPTIONS,
  buildCleanCsv,
  computeLabScore,
  evaluateDefectTag,
  serializeRfc4180Csv,
  type DefectArchetype,
  type DefectSubmission,
} from "@/domain/learning/defect-lab";

describe("CASE_BANK (CASE-BANK-08)", () => {
  it("encodes all 6 OPD scenarios across the 3 progressive 4C/ID scaffolding levels", () => {
    expect(CASE_BANK).toHaveLength(6);
    expect(CASE_BANK.map((c) => c.caseId)).toEqual([
      "CASE-01",
      "CASE-02",
      "CASE-03",
      "CASE-04",
      "CASE-05",
      "CASE-06",
    ]);

    expect(CASE_BANK.map((c) => c.opdSector)).toEqual([
      "Disdik",
      "Dinkes",
      "Distan",
      "PUPR",
      "Dinsos_Dukcapil",
      "Diskominfo_TPI",
    ]);

    expect(getCaseById("CASE-01").scaffoldingLevel).toBe("worked_example");
    expect(getCaseById("CASE-01").workedPins).toHaveLength(4);

    expect(getCaseById("CASE-02").scaffoldingLevel).toBe("completion_problem");
    expect(getCaseById("CASE-02").prePopulatedPercent).toBe(30);
    expect(getCaseById("CASE-02").completionRepairs).toHaveLength(5);

    expect(getCaseById("CASE-03").scaffoldingLevel).toBe("completion_problem");
    expect(getCaseById("CASE-03").workflowType).toBe("Hybrid");
    expect(getCaseById("CASE-03").completionRepairs).toHaveLength(5);

    expect(getCaseById("CASE-04").scaffoldingLevel).toBe("independent_audit");
    expect(getCaseById("CASE-05").scaffoldingLevel).toBe("independent_audit");
    expect(getCaseById("CASE-06").scaffoldingLevel).toBe("independent_audit");
  });

  it("passes IP-05 FT+FP+FR validation on every embedded feedback payload", () => {
    for (const scenario of CASE_BANK) {
      expect(() =>
        assertValidFeedbackPayload(scenario.caseSummaryFeedback),
      ).not.toThrow();

      for (const pin of scenario.workedPins ?? []) {
        expect(() => assertValidFeedbackPayload(pin.feedback)).not.toThrow();
      }
      for (const slot of scenario.completionRepairs ?? []) {
        expect(() =>
          assertValidFeedbackPayload(slot.correctFeedback),
        ).not.toThrow();
        expect(() =>
          assertValidFeedbackPayload(slot.incorrectFeedback),
        ).not.toThrow();
      }
      if (scenario.auditFeedbackCorrect) {
        expect(() =>
          assertValidFeedbackPayload(scenario.auditFeedbackCorrect!),
        ).not.toThrow();
      }
      if (scenario.auditFeedbackPartial) {
        expect(() =>
          assertValidFeedbackPayload(scenario.auditFeedbackPartial!),
        ).not.toThrow();
      }
      if (scenario.auditFeedbackIncorrect) {
        expect(() =>
          assertValidFeedbackPayload(scenario.auditFeedbackIncorrect!),
        ).not.toThrow();
      }
    }
  });
});

describe("Defect-Spotter Lab domain engine (IP-03)", () => {
  it("covers all 6 core defect archetypes in DEFAULT_DEFECT_LAB", () => {
    const archetypes = new Set<DefectArchetype>(
      DEFAULT_DEFECT_LAB.targets.map((target) => target.archetype),
    );
    expect(archetypes).toEqual(
      new Set<DefectArchetype>([
        "merged_headers_and_subtotals",
        "mixed_unit_and_location_text",
        "false_zero_belum_lapor",
        "nonstandard_internal_code",
        "privacy_nik_and_small_cell",
        "ms_var_denominator_drift",
      ]),
    );
    expect(DEFAULT_DEFECT_LAB.targets).toHaveLength(6);
    expect(DEFECT_VIOLATION_OPTIONS).toHaveLength(5);
  });

  it("evaluates right-tag and wrong-tag submissions with valid FT+FP+FR feedback", () => {
    for (const target of DEFAULT_DEFECT_LAB.targets) {
      const right = evaluateDefectTag(
        DEFAULT_DEFECT_LAB,
        target.targetId,
        target.expectedTag,
      );
      expect(right.correctness_state).toBe("correct");
      expect(() => assertValidFeedbackPayload(right)).not.toThrow();

      const wrongTag =
        DEFECT_VIOLATION_OPTIONS.find((opt) => opt.tag !== target.expectedTag)
          ?.tag ?? "RISIKO_PRIVASI_6_4";
      const wrong = evaluateDefectTag(
        DEFAULT_DEFECT_LAB,
        target.targetId,
        wrongTag,
      );
      expect(wrong.correctness_state).toBe("incorrect");
      expect(() => assertValidFeedbackPayload(wrong)).not.toThrow();
      const expectedLabel =
        DEFECT_VIOLATION_OPTIONS.find((opt) => opt.tag === target.expectedTag)
          ?.label ?? target.expectedTag;
      expect(wrong.process_guidance_fp).toContain(expectedLabel);
    }

    const unknown = evaluateDefectTag(
      DEFAULT_DEFECT_LAB,
      "NON_EXISTENT",
      "TABEL_RAPI_1_3_1",
    );
    expect(unknown.correctness_state).toBe("incorrect");
    expect(() => assertValidFeedbackPayload(unknown)).not.toThrow();
  });

  it("computes accurate first-attempt and resolution scores", () => {
    const submissions: DefectSubmission[] = [
      {
        targetId: "T-FALSE-ZERO-44",
        chosenTag: "TABEL_RAPI_1_3_1",
        isCorrect: false,
        attemptNumber: 1,
      },
      {
        targetId: "T-FALSE-ZERO-44",
        chosenTag: "KELENGKAPAN_UNIT_4_4",
        isCorrect: true,
        attemptNumber: 2,
      },
      {
        targetId: "T-CODE-PKM01",
        chosenTag: "KODE_REFERENSI_1_4_1",
        isCorrect: true,
        attemptNumber: 1,
      },
    ];

    const partial = computeLabScore(DEFAULT_DEFECT_LAB, submissions);
    expect(partial.totalTargets).toBe(6);
    expect(partial.resolvedCount).toBe(2);
    expect(partial.firstAttemptCorrectCount).toBe(1);
    expect(partial.scorePercent).toBe(33);
    expect(partial.isReadyForExport).toBe(false);
    expect(partial.unresolvedTargetIds).toHaveLength(4);

    const allSolved = DEFAULT_DEFECT_LAB.targets.map((target, index) => ({
      targetId: target.targetId,
      chosenTag: target.expectedTag,
      isCorrect: true,
      attemptNumber: index === 0 ? 1 : 1,
    }));
    const full = computeLabScore(DEFAULT_DEFECT_LAB, allSolved);
    expect(full.resolvedCount).toBe(6);
    expect(full.firstAttemptCorrectCount).toBe(6);
    expect(full.scorePercent).toBe(100);
    expect(full.isReadyForExport).toBe(true);
    expect(full.unresolvedTargetIds).toEqual([]);
  });

  it("transforms dirty OPD rows into clean RFC-4180 Portal SDI CSV as defects are resolved", () => {
    const unresolvedCsv = buildCleanCsv(DEFAULT_DEFECT_LAB, []);
    expect(unresolvedCsv.appliedFixCount).toBe(0);
    expect(unresolvedCsv.pendingFixCount).toBe(6);
    expect(unresolvedCsv.warnings).toHaveLength(6);
    expect(unresolvedCsv.csvText).toContain("MERGE_HEADER_ERROR");
    expect(unresolvedCsv.csvText).toContain("PKM-01");
    expect(unresolvedCsv.csvText).toContain("FALSE_ZERO_4_4");
    expect(unresolvedCsv.csvText).toContain("14 ton");

    const allIds = DEFAULT_DEFECT_LAB.targets.map((t) => t.targetId);
    const cleanCsv = buildCleanCsv(DEFAULT_DEFECT_LAB, allIds);
    expect(cleanCsv.appliedFixCount).toBe(6);
    expect(cleanCsv.pendingFixCount).toBe(0);
    expect(cleanCsv.warnings).toEqual([]);
    expect(cleanCsv.csvText).not.toContain("MERGE_HEADER_ERROR");
    expect(cleanCsv.csvText).not.toContain("PKM-01");
    expect(cleanCsv.csvText).not.toContain("FALSE_ZERO_4_4");
    expect(cleanCsv.csvText).not.toContain("14 ton");
    expect(cleanCsv.csvText).not.toContain("SIM-NIK");
    expect(cleanCsv.csvText).toContain("1031101");
    expect(cleanCsv.csvText).toContain("BELUM_LAPOR");
    expect(cleanCsv.csvText).toContain("NA");
    expect(cleanCsv.csvText).toContain("Open (Lolos Uji Privasi)");
    expect(cleanCsv.csvText).toContain("Sinkron: Kunjungan fasilitas pemerintah");
    expect(cleanCsv.csvText).toContain("\r\n");
  });

  it("escapes commas and double quotes according to RFC-4180", () => {
    const csv = serializeRfc4180Csv(
      ["kolom_a", "kolom_b"],
      [['nilai, dengan koma', 'kutip "ganda" di sini']],
    );
    expect(csv).toBe(
      'kolom_a,kolom_b\r\n"nilai, dengan koma","kutip ""ganda"" di sini"',
    );
  });

  it("neutralizes spreadsheet formula prefixes (=, +, -, @) while keeping negative numbers safe", () => {
    const csv = serializeRfc4180Csv(
      ["formula_eq", "formula_plus", "formula_at", "formula_minus", "neg_int", "neg_dec"],
      [["=SUM(A1:A2)", "+cmd|'/C calc'!A0", "@SUM(1,2)", "-1+1", "-12", "-3.5"]],
    );
    expect(csv).toBe(
      "formula_eq,formula_plus,formula_at,formula_minus,neg_int,neg_dec\r\n" +
        "'=SUM(A1:A2),'+cmd|'/C calc'!A0,\"'@SUM(1,2)\",'-1+1,-12,-3.5",
    );
  });

  it("contains zero real 16-digit citizen NIKs, zero middots, and zero 'OPD-mu'", () => {
    const serialized = JSON.stringify({
      cases: CASE_BANK,
      lab: DEFAULT_DEFECT_LAB,
    });
    expect(serialized).not.toMatch(/\b\d{16}\b/);
    expect(serialized).not.toMatch(/[\u00B7\u2022]/);
    expect(serialized).not.toMatch(/opd-mu/i);
  });
});
