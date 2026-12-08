import { describe, expect, it } from "vitest";
import {
  canAdvanceModuleBeat,
  canCompleteUnit,
  evaluateUnitPracticeGate,
} from "./unit-gate";

const INTERACTIVE_LAB_KINDS = [
  "case-workbench",
  "defect-spotter",
  "romantik-simulator",
  "gate1-simulator",
  "survey-precision-lab",
  "simbatik-adjudicator-lab",
  "mini-role-sort",
  "artifact-spot",
  "data-shelf-matcher",
  "live-table-sandbox",
] as const;

const PUNITIVE_WORDING_PATTERN =
  /timer|detik|waktu habis|nyawa|skor berkurang|hukuman|penalti|diblokir/i;

describe("Unit Practice Gate Engine (L-07)", () => {
  it("keeps Beat 3->4 and completion locked when quick-check is unanswered", () => {
    const gate = evaluateUnitPracticeGate({
      practiceKind: "quick-check",
      alreadyCompleted: false,
      selectedOptionIsCorrect: null,
      labSolved: false,
    });

    expect(gate.unlocked).toBe(false);
    expect(gate.status).toBe("locked-unanswered");
    expect(gate.helperMessage.trim().length).toBeGreaterThan(0);
    expect(canAdvanceModuleBeat(2, gate)).toBe(false);
    expect(canCompleteUnit(gate)).toBe(false);
  });

  it("keeps Beat 3->4 and completion locked with calm, non-punitive retry guidance when quick-check answer is wrong", () => {
    const gate = evaluateUnitPracticeGate({
      practiceKind: "quick-check",
      alreadyCompleted: false,
      selectedOptionIsCorrect: false,
      labSolved: false,
    });

    expect(gate.unlocked).toBe(false);
    expect(gate.status).toBe("locked-retry");
    expect(gate.helperMessage.trim().length).toBeGreaterThan(0);
    expect(PUNITIVE_WORDING_PATTERN.test(gate.helperMessage)).toBe(false);
    expect(canAdvanceModuleBeat(2, gate)).toBe(false);
    expect(canCompleteUnit(gate)).toBe(false);
  });

  it("unlocks Beat 3->4 and unit completion when quick-check answer is correct", () => {
    const gate = evaluateUnitPracticeGate({
      practiceKind: "quick-check",
      alreadyCompleted: false,
      selectedOptionIsCorrect: true,
      labSolved: false,
    });

    expect(gate.unlocked).toBe(true);
    expect(gate.status).toBe("unlocked-solved");
    expect(canAdvanceModuleBeat(2, gate)).toBe(true);
    expect(canCompleteUnit(gate)).toBe(true);
  });

  it("enforces explicit solved signal across all interactive lab kinds", () => {
    for (const practiceKind of INTERACTIVE_LAB_KINDS) {
      const lockedGate = evaluateUnitPracticeGate({
        practiceKind,
        alreadyCompleted: false,
        selectedOptionIsCorrect: null,
        labSolved: false,
      });

      expect(lockedGate.unlocked).toBe(false);
      expect(lockedGate.status).toBe("locked-unanswered");
      expect(lockedGate.helperMessage.trim().length).toBeGreaterThan(0);
      expect(canAdvanceModuleBeat(2, lockedGate)).toBe(false);
      expect(canCompleteUnit(lockedGate)).toBe(false);

      const solvedGate = evaluateUnitPracticeGate({
        practiceKind,
        alreadyCompleted: false,
        selectedOptionIsCorrect: null,
        labSolved: true,
      });

      expect(solvedGate.unlocked).toBe(true);
      expect(solvedGate.status).toBe("unlocked-solved");
      expect(canAdvanceModuleBeat(2, solvedGate)).toBe(true);
      expect(canCompleteUnit(solvedGate)).toBe(true);
    }
  });

  it("allows free review of already-completed units even before re-answering or re-solving", () => {
    const quickCheckReview = evaluateUnitPracticeGate({
      practiceKind: "quick-check",
      alreadyCompleted: true,
      selectedOptionIsCorrect: null,
      labSolved: false,
    });

    expect(quickCheckReview.unlocked).toBe(true);
    expect(quickCheckReview.status).toBe("unlocked-reviewed");
    expect(canAdvanceModuleBeat(2, quickCheckReview)).toBe(true);
    expect(canCompleteUnit(quickCheckReview)).toBe(true);

    const labReview = evaluateUnitPracticeGate({
      practiceKind: "defect-spotter",
      alreadyCompleted: true,
      selectedOptionIsCorrect: null,
      labSolved: false,
    });

    expect(labReview.unlocked).toBe(true);
    expect(labReview.status).toBe("unlocked-reviewed");
    expect(canAdvanceModuleBeat(2, labReview)).toBe(true);
    expect(canCompleteUnit(labReview)).toBe(true);
  });

  it("always allows advancing Beat 0 (Situasi) and Beat 1 (Konsep) regardless of practice gate status", () => {
    const lockedUnanswered = evaluateUnitPracticeGate({
      practiceKind: "quick-check",
      alreadyCompleted: false,
      selectedOptionIsCorrect: null,
      labSolved: false,
    });
    const lockedRetry = evaluateUnitPracticeGate({
      practiceKind: "quick-check",
      alreadyCompleted: false,
      selectedOptionIsCorrect: false,
      labSolved: false,
    });

    expect(canAdvanceModuleBeat(0, lockedUnanswered)).toBe(true);
    expect(canAdvanceModuleBeat(1, lockedUnanswered)).toBe(true);
    expect(canAdvanceModuleBeat(2, lockedUnanswered)).toBe(false);

    expect(canAdvanceModuleBeat(0, lockedRetry)).toBe(true);
    expect(canAdvanceModuleBeat(1, lockedRetry)).toBe(true);
    expect(canAdvanceModuleBeat(2, lockedRetry)).toBe(false);
  });

  it("blocks Beat 4 and unit completion for mini-role-sort until solved", () => {
    const locked = evaluateUnitPracticeGate({
      practiceKind: "mini-role-sort",
      alreadyCompleted: false,
      selectedOptionIsCorrect: null,
      labSolved: false,
    });

    expect(locked.unlocked).toBe(false);
    expect(locked.status).toBe("locked-unanswered");
    expect(canAdvanceModuleBeat(2, locked)).toBe(false);
    expect(canCompleteUnit(locked)).toBe(false);

    const solved = evaluateUnitPracticeGate({
      practiceKind: "mini-role-sort",
      alreadyCompleted: false,
      selectedOptionIsCorrect: null,
      labSolved: true,
    });

    expect(solved.unlocked).toBe(true);
    expect(solved.status).toBe("unlocked-solved");
    expect(canAdvanceModuleBeat(2, solved)).toBe(true);
    expect(canCompleteUnit(solved)).toBe(true);
  });

  it("blocks Beat 4 and unit completion for artifact-spot until solved", () => {
    const locked = evaluateUnitPracticeGate({
      practiceKind: "artifact-spot",
      alreadyCompleted: false,
      selectedOptionIsCorrect: null,
      labSolved: false,
    });

    expect(locked.unlocked).toBe(false);
    expect(locked.status).toBe("locked-unanswered");
    expect(canAdvanceModuleBeat(2, locked)).toBe(false);
    expect(canCompleteUnit(locked)).toBe(false);

    const solved = evaluateUnitPracticeGate({
      practiceKind: "artifact-spot",
      alreadyCompleted: false,
      selectedOptionIsCorrect: null,
      labSolved: true,
    });

    expect(solved.unlocked).toBe(true);
    expect(solved.status).toBe("unlocked-solved");
    expect(canAdvanceModuleBeat(2, solved)).toBe(true);
    expect(canCompleteUnit(solved)).toBe(true);
  });

  it("blocks Beat 4 and unit completion for data-shelf-matcher until solved", () => {
    const locked = evaluateUnitPracticeGate({
      practiceKind: "data-shelf-matcher",
      alreadyCompleted: false,
      selectedOptionIsCorrect: null,
      labSolved: false,
    });

    expect(locked.unlocked).toBe(false);
    expect(locked.status).toBe("locked-unanswered");
    expect(canAdvanceModuleBeat(2, locked)).toBe(false);
    expect(canCompleteUnit(locked)).toBe(false);

    const solved = evaluateUnitPracticeGate({
      practiceKind: "data-shelf-matcher",
      alreadyCompleted: false,
      selectedOptionIsCorrect: null,
      labSolved: true,
    });

    expect(solved.unlocked).toBe(true);
    expect(solved.status).toBe("unlocked-solved");
    expect(canAdvanceModuleBeat(2, solved)).toBe(true);
    expect(canCompleteUnit(solved)).toBe(true);
  });

  it("blocks Beat 4 and unit completion for live-table-sandbox until solved", () => {
    const locked = evaluateUnitPracticeGate({
      practiceKind: "live-table-sandbox",
      alreadyCompleted: false,
      selectedOptionIsCorrect: null,
      labSolved: false,
    });

    expect(locked.unlocked).toBe(false);
    expect(locked.status).toBe("locked-unanswered");
    expect(canAdvanceModuleBeat(2, locked)).toBe(false);
    expect(canCompleteUnit(locked)).toBe(false);

    const solved = evaluateUnitPracticeGate({
      practiceKind: "live-table-sandbox",
      alreadyCompleted: false,
      selectedOptionIsCorrect: null,
      labSolved: true,
    });

    expect(solved.unlocked).toBe(true);
    expect(solved.status).toBe("unlocked-solved");
    expect(canAdvanceModuleBeat(2, solved)).toBe(true);
    expect(canCompleteUnit(solved)).toBe(true);
  });
});
