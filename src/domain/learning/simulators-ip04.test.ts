import { describe, expect, it } from "vitest";
import {
  validateFeedbackPayload,
  validateGate1Advisory,
} from "@/domain/assessment/feedback-validator";
import {
  getStage12Module,
  MOD_01_DEFINITION,
  MOD_02_DEFINITION,
} from "@/domain/learning/modules-stage-1-2";
import {
  evaluateGate1Tolerance,
  evaluateRomantikBranch,
} from "@/domain/learning/simulators-ip04";

describe("IP-04 Sub-Pattern A: evaluateRomantikBranch (DEC-012)", () => {
  it("marks Survei as legally mandatory under PP 51/1999 Ps. 26(2) and EPSS 5.2.1", () => {
    const result = evaluateRomantikBranch({
      usesSampling: true,
      isStrategicMetric: true,
      checkedIndah: true,
    });

    expect(result.activityMode).toBe("Survei");
    expect(result.legalMandatory).toBe(true);
    expect(result.governanceRecommended).toBe(true);
    expect(result.legalDetermination.ruleCode).toContain("PP 51/1999 Ps. 26(2)");
    expect(result.legalDetermination.statusLabel).toMatch(/WAJIB/i);
    expect(result.governanceDetermination.ruleCode).toContain("PP 18/2016");
    expect(result.feedback.correctness_state).toBe("correct");
    expect(validateFeedbackPayload(result.feedback).ok).toBe(true);
  });

  it("distinguishes Kompromin Strategic from legal mandate while strongly recommending voluntary ROMANTIK (PP 18/2016 & 5.2.1)", () => {
    const result = evaluateRomantikBranch({
      usesSampling: false,
      isStrategicMetric: true,
      checkedIndah: true,
    });

    expect(result.activityMode).toBe("Kompromin");
    expect(result.legalMandatory).toBe(false);
    expect(result.governanceRecommended).toBe(true);
    expect(result.legalDetermination.statusLabel).toMatch(/Tidak Wajib Hukum/i);
    expect(result.governanceDetermination.ruleCode).toContain("PP 18/2016");
    expect(result.governanceDetermination.ruleCode).toContain("Pembinaan");
    expect(result.governanceDetermination.statusLabel).toMatch(/Sukarela/i);
    expect(result.feedback.correctness_state).toBe("correct");
    expect(validateFeedbackPayload(result.feedback).ok).toBe(true);
  });

  it("handles routine non-strategic Kompromin cleanly without falsely mandating ROMANTIK", () => {
    const result = evaluateRomantikBranch({
      usesSampling: false,
      isStrategicMetric: false,
      checkedIndah: true,
    });

    expect(result.activityMode).toBe("Kompromin");
    expect(result.legalMandatory).toBe(false);
    expect(result.governanceRecommended).toBe(false);
    expect(result.governanceDetermination.statusLabel).toMatch(/Opsional/i);
    expect(result.feedback.correctness_state).toBe("correct");
    expect(validateFeedbackPayload(result.feedback).ok).toBe(true);
  });

  it("returns partial feedback and enforces INDAH anti-duplication step when checkedIndah is false", () => {
    const result = evaluateRomantikBranch({
      usesSampling: false,
      isStrategicMetric: true,
      checkedIndah: false,
    });

    expect(result.feedback.correctness_state).toBe("partial");
    expect(result.actionChecklist[0]).toContain("indah.bps.go.id");
    expect(result.feedback.task_correction_ft).toContain("INDAH");
    expect(validateFeedbackPayload(result.feedback).ok).toBe(true);
  });

  it("passes FT+FP+FR validation and copy hygiene across all 8 boolean input combinations", () => {
    const bools = [false, true];
    for (const usesSampling of bools) {
      for (const isStrategicMetric of bools) {
        for (const checkedIndah of bools) {
          const res = evaluateRomantikBranch({
            usesSampling,
            isStrategicMetric,
            checkedIndah,
          });
          expect(validateFeedbackPayload(res.feedback).ok).toBe(true);
          const allCopy = [
            res.legalDetermination.statusLabel,
            res.legalDetermination.explanation,
            res.governanceDetermination.statusLabel,
            res.governanceDetermination.explanation,
            ...res.actionChecklist,
            ...res.jurisdictionGuide,
          ].join(" ");
          expect(allCopy).not.toMatch(/[\u00B7\u2022]/);
          expect(allCopy).not.toMatch(/opd-mu/i);
        }
      }
    }
  });
});

describe("IP-04 Sub-Pattern B: evaluateGate1Tolerance (Corrected Lampu Merah & M-14 Quarantine)", () => {
  it("returns Green band only when missingRate=0, invalidCode=0, and hasSignOffApproval=true", () => {
    const result = evaluateGate1Tolerance({
      missingRatePercent: 0,
      invalidCodePercent: 0,
      hasSignOffApproval: true,
    });

    expect(result.band).toBe("green");
    expect(result.bandLabel).toBe("Lampu Hijau");
    expect(result.feedback.correctness_state).toBe("correct");
    expect(validateFeedbackPayload(result.feedback).ok).toBe(true);
    expect(result.actionSummary).not.toMatch(/berjalan\s+dengan\s+baik/i);
    expect(result.actionSummary).not.toMatch(/tidak\s+ada\s+error/i);
  });

  it("returns Yellow band for minor gaps <= 5% or missing sign-off approval", () => {
    const minorRates = evaluateGate1Tolerance({
      missingRatePercent: 3,
      invalidCodePercent: 2,
      hasSignOffApproval: true,
    });
    expect(minorRates.band).toBe("yellow");
    expect(minorRates.bandLabel).toBe("Lampu Kuning");
    expect(minorRates.feedback.correctness_state).toBe("partial");
    expect(validateFeedbackPayload(minorRates.feedback).ok).toBe(true);

    const missingSignOff = evaluateGate1Tolerance({
      missingRatePercent: 0,
      invalidCodePercent: 0,
      hasSignOffApproval: false,
    });
    expect(missingSignOff.band).toBe("yellow");
    expect(missingSignOff.feedback.correctness_state).toBe("partial");
  });

  it("returns Red band with quarantined M-14 stop-and-escalate Sign-off Person action passing validateGate1Advisory", () => {
    const result = evaluateGate1Tolerance({
      missingRatePercent: 12,
      invalidCodePercent: 1,
      hasSignOffApproval: true,
    });

    expect(result.band).toBe("red");
    expect(result.bandLabel).toBe("Lampu Merah");
    expect(result.feedback.correctness_state).toBe("incorrect");
    expect(validateFeedbackPayload(result.feedback).ok).toBe(true);

    const advisoryCheck = validateGate1Advisory(result.actionSummary);
    expect(advisoryCheck.ok).toBe(true);

    const quarantinedRuleCheck = validateGate1Advisory(
      result.erratumQuarantineNote.correctedRule,
    );
    expect(quarantinedRuleCheck.ok).toBe(true);
    expect(result.erratumQuarantineNote.defectId).toBe("M-14");
    expect(result.erratumQuarantineNote.sourceRef).toContain("hal. 51");
  });

  it("triggers Red band when invalidCodePercent > 5 even if missingRatePercent is 0", () => {
    const result = evaluateGate1Tolerance({
      missingRatePercent: 0,
      invalidCodePercent: 8,
      hasSignOffApproval: false,
    });

    expect(result.band).toBe("red");
    expect(validateGate1Advisory(result.actionSummary).ok).toBe(true);
  });

  it("guards out-of-range or NaN inputs safely and preserves copy hygiene", () => {
    const nanInput = evaluateGate1Tolerance({
      missingRatePercent: Number.NaN,
      invalidCodePercent: -5,
      hasSignOffApproval: true,
    });

    expect(nanInput.band).toBe("red");
    expect(nanInput.invalidCodePercent).toBe(0);
    expect(validateGate1Advisory(nanInput.actionSummary).ok).toBe(true);
    expect(nanInput.actionSummary).not.toMatch(/[\u00B7\u2022]/);
    expect(nanInput.actionSummary).not.toMatch(/opd-mu/i);
  });
});

describe("MOD-01 and MOD-02 stage definitions (DEC-009, M-14, Merrill 4-beat)", () => {
  it("resolves MOD-01 and MOD-02 via getStage12Module and rejects unsupported IDs", () => {
    expect(getStage12Module("MOD-01")?.moduleId).toBe("MOD-01");
    expect(getStage12Module("MOD-02")?.moduleId).toBe("MOD-02");
    expect(getStage12Module("MOD-00")).toBeUndefined();
    expect(getStage12Module("MOD-99")).toBeUndefined();
  });

  it("packages 5-12 minute Merrill micro-sessions with zero Yamane/RSE math (DEC-009), zero middots, and valid FT+FP+FR", () => {
    for (const mod of [MOD_01_DEFINITION, MOD_02_DEFINITION]) {
      expect(mod.units.length).toBeGreaterThanOrEqual(3);
      for (const unit of mod.units) {
        expect(unit.estMinutes).toBeGreaterThanOrEqual(5);
        expect(unit.estMinutes).toBeLessThanOrEqual(12);

        const serialized = JSON.stringify(unit);
        expect(serialized).not.toMatch(/yamane/i);
        expect(serialized).not.toMatch(/\bRSE\b/);
        expect(serialized).not.toMatch(/[\u00B7\u2022]/);
        expect(serialized).not.toMatch(/opd-mu/i);
        expect(serialized).not.toMatch(/berjalan\s+(?:dengan\s+)?baik/i);
        expect(serialized).not.toMatch(/tidak\s+ada\s+error/i);

        if (unit.terapanLab.embed.kind === "quick-check") {
          expect(
            validateFeedbackPayload(unit.terapanLab.embed.correctFeedback).ok,
          ).toBe(true);
          expect(
            validateFeedbackPayload(unit.terapanLab.embed.incorrectFeedback).ok,
          ).toBe(true);
        }
      }
    }
  });
});
