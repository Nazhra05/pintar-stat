import { describe, expect, it } from "vitest";
import {
  CAPSTONE_3A_DOSSIER,
  evaluateCapstone3A,
  type CapstoneDefectSubmission,
} from "@/domain/assessment/capstone-3a";
import {
  assertValidFeedbackPayload,
  validateGate1Advisory,
} from "@/domain/assessment/feedback-validator";

const RAW_NIK_REGEX = /(?<!\d)\d{16}(?!\d)/;

function makeCorrectSubmissions(count: number, partialOnNext = false): CapstoneDefectSubmission[] {
  return CAPSTONE_3A_DOSSIER.defects.map((defect, index) => {
    if (index < count) {
      return {
        defectId: defect.defectId,
        epssKey: defect.correctEpssKey,
        remediationKey: defect.correctRemediationKey,
      };
    }
    if (partialOnNext && index === count) {
      return {
        defectId: defect.defectId,
        epssKey: defect.correctEpssKey,
        remediationKey: "WRONG_REMEDIATION",
      };
    }
    return {
      defectId: defect.defectId,
      epssKey: "WRONG_EPSS",
      remediationKey: "WRONG_REMEDIATION",
    };
  });
}

describe("CAPSTONE_3A_DOSSIER & evaluateCapstone3A", () => {
  it("contains 10 planted defects, zero raw 16-digit NIKs, and valid FT+FP+FR copy", () => {
    expect(CAPSTONE_3A_DOSSIER.defects).toHaveLength(10);
    expect(CAPSTONE_3A_DOSSIER.passScore).toBe(75);
    expect(CAPSTONE_3A_DOSSIER.maxScore).toBe(100);

    const previewSerialized = JSON.stringify(CAPSTONE_3A_DOSSIER.artifactPreview);
    expect(previewSerialized).toContain("SIM-NIK-001");
    expect(previewSerialized).not.toMatch(RAW_NIK_REGEX);
    expect(previewSerialized).not.toMatch(/[\u00B7\u2022]/);
    expect(previewSerialized).not.toMatch(/opd-mu/i);

    for (const defect of CAPSTONE_3A_DOSSIER.defects) {
      assertValidFeedbackPayload(defect.correctFeedback);
      assertValidFeedbackPayload(defect.incorrectFeedback);
      expect(defect.epssOptions.length).toBeGreaterThanOrEqual(3);
      expect(defect.remediationOptions.length).toBeGreaterThanOrEqual(3);
      expect(
        defect.epssOptions.some((o) => o.key === defect.correctEpssKey),
      ).toBe(true);
      expect(
        defect.remediationOptions.some(
          (o) => o.key === defect.correctRemediationKey,
        ),
      ).toBe(true);

      const copy = [
        defect.artifactSection,
        defect.rawStatement,
        ...defect.epssOptions.map((o) => o.label),
        ...defect.remediationOptions.map((o) => o.label),
      ].join(" ");
      expect(copy).not.toMatch(RAW_NIK_REGEX);
      expect(copy).not.toMatch(/[\u00B7\u2022]/);
      expect(copy).not.toMatch(/opd-mu/i);
      // Zero upfront hints in options
      expect(copy).not.toMatch(/\((?:benar|kunci|petunjuk)\)/i);
    }

    const gate1Defect = CAPSTONE_3A_DOSSIER.defects.find(
      (d) => d.defectId === "CAP-09",
    );
    expect(gate1Defect).toBeDefined();
    expect(
      validateGate1Advisory(gate1Defect!.correctFeedback.task_correction_ft).ok,
    ).toBe(true);
  });

  it("fails at 70/100 and passes at 75/100, 80/100, and 100/100 with FT+FP+FR debrief", () => {
    const score70 = evaluateCapstone3A(makeCorrectSubmissions(7, false));
    expect(score70.score).toBe(70);
    expect(score70.maxScore).toBe(100);
    expect(score70.passed).toBe(false);
    assertValidFeedbackPayload(score70.summaryFeedback);
    expect(score70.defectResults).toHaveLength(10);
    for (const res of score70.defectResults) {
      assertValidFeedbackPayload(res.feedback);
    }

    const score75 = evaluateCapstone3A(makeCorrectSubmissions(7, true));
    expect(score75.score).toBe(75);
    expect(score75.passed).toBe(true);
    assertValidFeedbackPayload(score75.summaryFeedback);
    expect(score75.defectResults[7]!.pointsEarned).toBe(5);
    expect(score75.defectResults[7]!.feedback.correctness_state).toBe("partial");

    const score80 = evaluateCapstone3A(makeCorrectSubmissions(8, false));
    expect(score80.score).toBe(80);
    expect(score80.passed).toBe(true);

    const score100 = evaluateCapstone3A(makeCorrectSubmissions(10, false));
    expect(score100.score).toBe(100);
    expect(score100.passed).toBe(true);
    expect(score100.summaryFeedback.task_correction_ft).toContain(
      "penyusunan portofolio 20 JP",
    );
  });
});
