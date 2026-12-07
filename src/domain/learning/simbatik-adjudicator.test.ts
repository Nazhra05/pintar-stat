import { describe, expect, it } from "vitest";
import { validateFeedbackPayload } from "@/domain/assessment/feedback-validator";
import {
  EVIDEN_CLAIM_DOSSIERS,
  evaluateEvidenClaim,
  evaluateN2PortfolioSelection,
  evaluateTpbDefenseAnswer,
  N2_CANDIDATE_ACTIVITIES,
  TPB_DEFENSE_CARDS,
} from "@/domain/learning/simbatik-adjudicator";

describe("simbatik-adjudicator (MOD-06 & IP-07)", () => {
  describe("Part 1: N-2 Portfolio Curation (PerBPS 3/2022)", () => {
    it("provides 3 candidate OPD activities with unfinished t, completed t-2, and completed t-1", () => {
      expect(N2_CANDIDATE_ACTIVITIES).toHaveLength(3);
      expect(N2_CANDIDATE_ACTIVITIES.map((c) => c.yearWindow)).toEqual([
        "t",
        "t-2",
        "t-1",
      ]);
      expect(N2_CANDIDATE_ACTIVITIES[0].isEligibleN2).toBe(false);
      expect(N2_CANDIDATE_ACTIVITIES[1].isEligibleN2).toBe(true);
      expect(N2_CANDIDATE_ACTIVITIES[2].isEligibleN2).toBe(true);
    });

    it("rejects unfinished current-year activity ACT-T-SURVEY regardless of score band", () => {
      for (const band of ["lt_2_6", "gte_2_6"] as const) {
        const res = evaluateN2PortfolioSelection(
          ["ACT-T-SURVEY", "ACT-T2-STUNTING"],
          band,
        );
        expect(res.isCompliant).toBe(false);
        expect(res.correctnessState).toBe("incorrect");
        expect(res.rejectedIds).toEqual(["ACT-T-SURVEY"]);
        expect(validateFeedbackPayload(res.feedback)).toEqual({ ok: true, errors: [] });
      }
    });

    it("requires selecting 2 completed N-2 candidates and differentiates <2.6 vs >=2.6 rules", () => {
      const onlyOne = evaluateN2PortfolioSelection(["ACT-T1-TRADE"], "lt_2_6");
      expect(onlyOne.isCompliant).toBe(false);
      expect(onlyOne.correctnessState).toBe("partial");
      expect(validateFeedbackPayload(onlyOne.feedback)).toEqual({ ok: true, errors: [] });

      const lt26 = evaluateN2PortfolioSelection(
        ["ACT-T2-STUNTING", "ACT-T1-TRADE"],
        "lt_2_6",
      );
      expect(lt26.isCompliant).toBe(true);
      expect(lt26.correctnessState).toBe("correct");
      expect(lt26.continuityNote).toMatch(/<\s*2,60/);
      expect(validateFeedbackPayload(lt26.feedback)).toEqual({ ok: true, errors: [] });

      const gte26 = evaluateN2PortfolioSelection(
        ["ACT-T2-STUNTING", "ACT-T1-TRADE"],
        "gte_2_6",
      );
      expect(gte26.isCompliant).toBe(true);
      expect(gte26.correctnessState).toBe("correct");
      expect(gte26.continuityNote).toMatch(/>=\s*2,60/);
      expect(gte26.feedback.task_correction_ft).toMatch(/>=\s*2,60/);
      expect(validateFeedbackPayload(gte26.feedback)).toEqual({ ok: true, errors: [] });
    });
  });

  describe("Part 2: Audit the Claim Eviden Judge (Gate A/B/C & Level 1..5)", () => {
    it("contains 2.2.1, 4.2.1, 5.2.1, and 5.3.3 dossiers with 3 mock document stubs each", () => {
      const codes = EVIDEN_CLAIM_DOSSIERS.map((d) => d.indicatorCode);
      expect(codes).toEqual(expect.arrayContaining(["2.2.1", "4.2.1", "5.2.1", "5.3.3"]));

      for (const dossier of EVIDEN_CLAIM_DOSSIERS) {
        expect(dossier.mockStubs).toHaveLength(3);
      }
    });

    it("adjudicates 2.2.1 Level 4 claim down to Level 3 when Gate A & B pass but Gate C annual review fails", () => {
      const accurate = evaluateEvidenClaim("CLAIM-2-2-1", 3, {
        gateA: true,
        gateB: true,
        gateC: false,
      });
      expect(accurate.isAccurateAssessment).toBe(true);
      expect(accurate.correctnessState).toBe("correct");
      expect(accurate.realisticLevel).toBe(3);
      expect(accurate.feedback.task_correction_ft).toMatch(
        /minimal 1 \(satu\) kali dalam setahun/i,
      );
      expect(validateFeedbackPayload(accurate.feedback)).toEqual({
        ok: true,
        errors: [],
      });

      const inflated = evaluateEvidenClaim("CLAIM-2-2-1", 4, {
        gateA: true,
        gateB: true,
        gateC: true,
      });
      expect(inflated.isAccurateAssessment).toBe(false);
      expect(inflated.correctnessState).toBe("partial");
      expect(inflated.gateMismatches.length).toBeGreaterThan(0);
      expect(validateFeedbackPayload(inflated.feedback)).toEqual({
        ok: true,
        errors: [],
      });
    });

    it("adjudicates 4.2.1 (mutasi turnover), 5.2.1 (3-step chain), and 5.3.3 (5 criteria) accurately", () => {
      const c421 = evaluateEvidenClaim("CLAIM-4-2-1", 2, {
        gateA: false,
        gateB: false,
        gateC: false,
      });
      expect(c421.isAccurateAssessment).toBe(true);
      expect(c421.realisticLevel).toBe(2);
      expect(validateFeedbackPayload(c421.feedback)).toEqual({ ok: true, errors: [] });

      const c521 = evaluateEvidenClaim("CLAIM-5-2-1", 1, {
        gateA: false,
        gateB: false,
        gateC: false,
      });
      expect(c521.isAccurateAssessment).toBe(true);
      expect(c521.realisticLevel).toBe(1);
      expect(validateFeedbackPayload(c521.feedback)).toEqual({ ok: true, errors: [] });

      const c533 = evaluateEvidenClaim("CLAIM-5-3-3", 1, {
        gateA: false,
        gateB: false,
        gateC: false,
      });
      expect(c533.isAccurateAssessment).toBe(true);
      expect(c533.realisticLevel).toBe(1);
      expect(validateFeedbackPayload(c533.feedback)).toEqual({ ok: true, errors: [] });

      const bad533 = evaluateEvidenClaim("CLAIM-5-3-3", 5, {
        gateA: true,
        gateB: true,
        gateC: true,
        hasLevel5Update: true,
      });
      expect(bad533.isAccurateAssessment).toBe(false);
      expect(bad533.correctnessState).toBe("incorrect");
      expect(validateFeedbackPayload(bad533.feedback)).toEqual({
        ok: true,
        errors: [],
      });
    });
  });

  describe("Part 3: TPB Interview Defense Cards", () => {
    it("covers 4.3.2 Forum SDI, 4.3.4 verification returns, and M-13 honest self-scoring with valid FT+FP+FR", () => {
      expect(TPB_DEFENSE_CARDS.length).toBeGreaterThanOrEqual(3);
      const focuses = TPB_DEFENSE_CARDS.map((c) => c.epssFocus).join(" ");
      expect(focuses).toMatch(/Forum Satu Data/i);
      expect(focuses).toMatch(/Nota Pengembalian Verifikasi/i);
      expect(focuses).toMatch(/Kejujuran Nilai Mandiri/i);

      for (const card of TPB_DEFENSE_CARDS) {
        const strong = evaluateTpbDefenseAnswer(card.cardId, "opt-strong");
        expect(strong.isStrongDefense).toBe(true);
        expect(validateFeedbackPayload(strong.feedback)).toEqual({
          ok: true,
          errors: [],
        });

        const weak = evaluateTpbDefenseAnswer(card.cardId, "opt-weak");
        expect(weak.isStrongDefense).toBe(false);
        expect(validateFeedbackPayload(weak.feedback)).toEqual({
          ok: true,
          errors: [],
        });
      }
    });
  });
});
