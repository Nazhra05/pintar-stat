import { describe, expect, it } from "vitest";
import { validateFeedbackPayload } from "@/domain/assessment/feedback-validator";
import {
  BIG_DATA_533_CRITERIA,
  calculateYamaneSampleSize,
  classifyRseReliability,
  evaluateBigDataReadiness533,
  SURVEY_PRECISION_PRESETS,
} from "@/domain/learning/survey-bigdata";

describe("survey-bigdata (MOD-05 & IP-04 Sub-Pattern C)", () => {
  describe("calculateYamaneSampleSize (Yamane 1967)", () => {
    it("computes the Modul 05 UMKM worked example (N=2400, e=0.05, r=0.90 -> n0=343, n_akhir=382)", () => {
      const result = calculateYamaneSampleSize({
        populationN: 2400,
        marginOfError: 0.05,
        responseRate: 0.9,
      });

      expect(result.ok).toBe(true);
      if (!result.ok) return;

      expect(result.baseSampleSize).toBe(343);
      expect(result.adjustedSampleSize).toBe(382);
      expect(result.isHighMarginWarning).toBe(false);
      expect(validateFeedbackPayload(result.feedback)).toEqual({ ok: true, errors: [] });
    });

    it("computes small and large population bounds cleanly without OCR formula defects", () => {
      const small = calculateYamaneSampleSize({ populationN: 100, marginOfError: 0.05 });
      expect(small.ok).toBe(true);
      if (small.ok) {
        // 100 / (1 + 100 * 0.0025) = 100 / 1.25 = 80
        expect(small.baseSampleSize).toBe(80);
        expect(small.adjustedSampleSize).toBe(80);
      }

      const large = calculateYamaneSampleSize({ populationN: 3800, marginOfError: 0.05 });
      expect(large.ok).toBe(true);
      if (large.ok) {
        // 3800 / (1 + 3800 * 0.0025) = 3800 / 10.5 = 361.904 -> 362
        expect(large.baseSampleSize).toBe(362);
      }

      const highMargin = calculateYamaneSampleSize({ populationN: 1000, marginOfError: 0.15 });
      expect(highMargin.ok).toBe(true);
      if (highMargin.ok) {
        expect(highMargin.isHighMarginWarning).toBe(true);
        expect(highMargin.feedback.correctness_state).toBe("partial");
        expect(validateFeedbackPayload(highMargin.feedback)).toEqual({
          ok: true,
          errors: [],
        });
      }
    });

    it("rejects invalid N <= 0, e <= 0, e >= 1, responseRate out of range, and NaN/Infinity", () => {
      const invalidCases = [
        { populationN: 0, marginOfError: 0.05 },
        { populationN: -50, marginOfError: 0.05 },
        { populationN: Number.NaN, marginOfError: 0.05 },
        { populationN: Number.POSITIVE_INFINITY, marginOfError: 0.05 },
        { populationN: 500, marginOfError: 0 },
        { populationN: 500, marginOfError: -0.05 },
        { populationN: 500, marginOfError: 1 },
        { populationN: 500, marginOfError: 1.2 },
        { populationN: 500, marginOfError: Number.NaN },
        { populationN: 500, marginOfError: Number.POSITIVE_INFINITY },
        { populationN: 500, marginOfError: 0.05, responseRate: 0 },
        { populationN: 500, marginOfError: 0.05, responseRate: 1.2 },
        { populationN: 500, marginOfError: 0.05, responseRate: Number.NaN },
      ];

      for (const testCase of invalidCases) {
        const res = calculateYamaneSampleSize(testCase);
        expect(res.ok).toBe(false);
        if (!res.ok) {
          expect(res.error.length).toBeGreaterThan(10);
        }
      }
    });
  });

  describe("classifyRseReliability", () => {
    it("classifies <= 25% as aman, 25-50% as hati_hati, and > 50% as tidak_andal", () => {
      const safe = classifyRseReliability({ estimate: 100, standardError: 25 });
      expect(safe.ok).toBe(true);
      if (safe.ok) {
        expect(safe.rsePercent).toBe(25);
        expect(safe.tier).toBe("aman");
        expect(safe.feedback.correctness_state).toBe("correct");
        expect(validateFeedbackPayload(safe.feedback)).toEqual({ ok: true, errors: [] });
      }

      const caution = classifyRseReliability({ estimate: 100, standardError: 25.01 });
      expect(caution.ok).toBe(true);
      if (caution.ok) {
        expect(caution.tier).toBe("hati_hati");
        expect(caution.feedback.correctness_state).toBe("partial");
        expect(validateFeedbackPayload(caution.feedback)).toEqual({
          ok: true,
          errors: [],
        });
      }

      const boundary50 = classifyRseReliability({ estimate: 100, standardError: 50 });
      expect(boundary50.ok).toBe(true);
      if (boundary50.ok) {
        expect(boundary50.rsePercent).toBe(50);
        expect(boundary50.tier).toBe("hati_hati");
      }

      const unreliable = classifyRseReliability({ estimate: 100, standardError: 50.01 });
      expect(unreliable.ok).toBe(true);
      if (unreliable.ok) {
        expect(unreliable.tier).toBe("tidak_andal");
        expect(unreliable.feedback.correctness_state).toBe("incorrect");
        expect(validateFeedbackPayload(unreliable.feedback)).toEqual({
          ok: true,
          errors: [],
        });
      }
    });

    it("rejects non-positive estimate, negative SE, or non-finite numbers", () => {
      expect(classifyRseReliability({ estimate: 0, standardError: 5 }).ok).toBe(false);
      expect(classifyRseReliability({ estimate: -10, standardError: 5 }).ok).toBe(false);
      expect(classifyRseReliability({ estimate: 10, standardError: -1 }).ok).toBe(false);
      expect(classifyRseReliability({ estimate: Number.NaN, standardError: 1 }).ok).toBe(
        false,
      );
      expect(
        classifyRseReliability({ estimate: 10, standardError: Number.POSITIVE_INFINITY })
          .ok,
      ).toBe(false);
    });
  });

  describe("evaluateBigDataReadiness533", () => {
    it("requires all 5 cumulative criteria for Level 3+ eligibility", () => {
      expect(BIG_DATA_533_CRITERIA).toHaveLength(5);

      const none = evaluateBigDataReadiness533({
        hasFormalPolicy: false,
        hasTechnicalSop: false,
        hasDedicatedTeam: false,
        hasQualityEvaluation: false,
        hasPublicOutputAndReview: false,
      });
      expect(none.metCount).toBe(0);
      expect(none.isEligibleLevel3Plus).toBe(false);
      expect(none.maxRealisticLevel).toBe(1);
      expect(none.missingCriteria).toHaveLength(5);
      expect(validateFeedbackPayload(none.feedback)).toEqual({ ok: true, errors: [] });

      const partial = evaluateBigDataReadiness533({
        hasFormalPolicy: true,
        hasTechnicalSop: true,
        hasDedicatedTeam: false,
        hasQualityEvaluation: false,
        hasPublicOutputAndReview: false,
      });
      expect(partial.metCount).toBe(2);
      expect(partial.isEligibleLevel3Plus).toBe(false);
      expect(partial.maxRealisticLevel).toBe(2);
      expect(partial.missingCriteria).toHaveLength(3);
      expect(validateFeedbackPayload(partial.feedback)).toEqual({
        ok: true,
        errors: [],
      });

      const almost = evaluateBigDataReadiness533({
        hasFormalPolicy: true,
        hasTechnicalSop: true,
        hasDedicatedTeam: true,
        hasQualityEvaluation: true,
        hasPublicOutputAndReview: false,
      });
      expect(almost.metCount).toBe(4);
      expect(almost.isEligibleLevel3Plus).toBe(false);
      expect(almost.maxRealisticLevel).toBe(2);

      const allMet = evaluateBigDataReadiness533({
        hasFormalPolicy: true,
        hasTechnicalSop: true,
        hasDedicatedTeam: true,
        hasQualityEvaluation: true,
        hasPublicOutputAndReview: true,
      });
      expect(allMet.metCount).toBe(5);
      expect(allMet.isEligibleLevel3Plus).toBe(true);
      expect(allMet.maxRealisticLevel).toBe(4);
      expect(allMet.missingCriteria).toHaveLength(0);
      expect(validateFeedbackPayload(allMet.feedback)).toEqual({ ok: true, errors: [] });
    });

    it("keeps presets clean of middots and OPD-mu copy hygiene violations", () => {
      for (const preset of SURVEY_PRECISION_PRESETS) {
        expect(preset.label).not.toMatch(/[\u00B7\u2022]|opd-mu/i);
        const yamane = calculateYamaneSampleSize(preset);
        const rse = classifyRseReliability(preset);
        expect(yamane.ok).toBe(true);
        expect(rse.ok).toBe(true);
      }
    });
  });
});
