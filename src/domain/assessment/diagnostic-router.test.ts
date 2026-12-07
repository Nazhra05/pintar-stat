import { describe, expect, it } from "vitest";
import {
  ALL_DIAGNOSTIC_SCENARIOS,
  buildBerandaModules,
  CORE_DIAGNOSTIC_SCENARIOS,
  evaluateDiagnosticAnswer,
  evaluateDiagnosticRoute,
  getDiagnosticScenarios,
  POST_MUTASI_SCENARIOS,
  validateDiagnosticAnswers,
  type DiagnosticOptionKey,
} from "./diagnostic-router";
import { assertValidFeedbackPayload } from "@/domain/assessment/feedback-validator";

function buildAnswers(
  scenarios: readonly { id: string; correctKey: DiagnosticOptionKey }[],
  correctCount: number,
): Record<string, DiagnosticOptionKey> {
  const answers: Record<string, DiagnosticOptionKey> = {};
  scenarios.forEach((s, idx) => {
    if (idx < correctCount) {
      answers[s.id] = s.correctKey;
    } else {
      answers[s.id] = s.correctKey === "A" ? "B" : "A";
    }
  });
  return answers;
}

describe("MOD-00 Diagnostic Router (IP-01)", () => {
  it("encodes 5 core scenarios and 3 post-mutasi alternate scenarios with valid FT+FP+FR payloads", () => {
    expect(CORE_DIAGNOSTIC_SCENARIOS).toHaveLength(5);
    expect(POST_MUTASI_SCENARIOS).toHaveLength(3);
    expect(POST_MUTASI_SCENARIOS.map((s) => s.id)).toEqual([
      "D-Alt-01",
      "D-Alt-02",
      "D-Alt-03",
    ]);

    for (const scenario of ALL_DIAGNOSTIC_SCENARIOS) {
      expect(/[\u00B7\u2022]/.test(scenario.prompt)).toBe(false);
      expect(/opd-mu/i.test(scenario.prompt)).toBe(false);

      const correctEval = evaluateDiagnosticAnswer(scenario.id, scenario.correctKey);
      expect(correctEval.isCorrect).toBe(true);
      expect(correctEval.flaggedMisconceptions).toEqual([]);
      expect(() => assertValidFeedbackPayload(correctEval.feedback)).not.toThrow();

      const wrongKey: DiagnosticOptionKey = scenario.correctKey === "A" ? "B" : "A";
      const wrongEval = evaluateDiagnosticAnswer(scenario.id, wrongKey);
      expect(wrongEval.isCorrect).toBe(false);
      expect(wrongEval.flaggedMisconceptions.length).toBeGreaterThan(0);
      expect(() => assertValidFeedbackPayload(wrongEval.feedback)).not.toThrow();
    }
  });

  it("selects D-Alt-01..03 when isPostMutasi is true and 5 core scenarios otherwise", () => {
    expect(getDiagnosticScenarios(false).map((s) => s.id)).toEqual([
      "D-01",
      "D-02",
      "D-03",
      "D-04",
      "D-05",
    ]);
    expect(getDiagnosticScenarios(true).map((s) => s.id)).toEqual([
      "D-Alt-01",
      "D-Alt-02",
      "D-Alt-03",
    ]);
  });

  it("routes Tier 5 executives straight to JA-08 with zero quizzes and zero modules", () => {
    const route = evaluateDiagnosticRoute({
      roleTier: 5,
      runsSurvey: true,
      isPostMutasi: false,
      answers: {},
    });

    expect(route.pathwayMode).toBe("executive");
    expect(route.initialScaffoldingState).toBe("executive-non-coursework");
    expect(route.totalQuestions).toBe(0);
    expect(route.correctCount).toBe(0);
    expect(route.recommendedModules).toEqual([]);
    expect(route.referenceModules).toEqual([]);
    expect(route.flaggedMisconceptions).toEqual([]);
    expect(route.directTargetHref).toBe("/beranda");
  });

  it("routes < 60% score to novice State A Worked Examples and gates MOD-05 by runsSurvey", () => {
    const answers = buildAnswers(CORE_DIAGNOSTIC_SCENARIOS, 2); // 40%
    const komprominOnly = evaluateDiagnosticRoute({
      roleTier: 1,
      runsSurvey: false,
      isPostMutasi: false,
      answers,
    });

    expect(komprominOnly.scorePercent).toBe(40);
    expect(komprominOnly.pathwayMode).toBe("novice");
    expect(komprominOnly.initialScaffoldingState).toBe("state-a-worked");
    expect(komprominOnly.recommendedModules).toEqual([
      "MOD-00",
      "MOD-01",
      "MOD-02",
      "MOD-03",
      "MOD-04",
    ]);
    expect(komprominOnly.recommendedModules).not.toContain("MOD-05");
    expect(komprominOnly.flaggedMisconceptions).toEqual(["M-07", "M-10", "M-13"]);

    const withSurvey = evaluateDiagnosticRoute({
      roleTier: 1,
      runsSurvey: true,
      isPostMutasi: false,
      answers,
    });
    expect(withSurvey.recommendedModules).toContain("MOD-05");
  });

  it("routes 60-79% score to intermediate State B Completion and adds MOD-06 for Tier 2..4 only", () => {
    const answers = buildAnswers(CORE_DIAGNOSTIC_SCENARIOS, 3); // 60%

    const tier1 = evaluateDiagnosticRoute({
      roleTier: 1,
      runsSurvey: false,
      isPostMutasi: false,
      answers,
    });
    expect(tier1.scorePercent).toBe(60);
    expect(tier1.pathwayMode).toBe("intermediate");
    expect(tier1.initialScaffoldingState).toBe("state-b-completion");
    expect(tier1.recommendedModules).toEqual([
      "MOD-01",
      "MOD-02",
      "MOD-03",
      "MOD-04",
    ]);
    expect(tier1.referenceModules).toEqual(["MOD-00"]);

    const tier2WithSurvey = evaluateDiagnosticRoute({
      roleTier: 2,
      runsSurvey: true,
      isPostMutasi: false,
      answers,
    });
    expect(tier2WithSurvey.recommendedModules).toEqual([
      "MOD-01",
      "MOD-02",
      "MOD-03",
      "MOD-04",
      "MOD-05",
      "MOD-06",
    ]);
  });

  it("routes >= 80% score to Expertise Reversal bypass spotlighting MOD-06 with MOD-01..04 as optional reference", () => {
    const answers = buildAnswers(CORE_DIAGNOSTIC_SCENARIOS, 4); // 80%

    const bypassNoSurvey = evaluateDiagnosticRoute({
      roleTier: 3,
      runsSurvey: false,
      isPostMutasi: false,
      answers,
    });
    expect(bypassNoSurvey.scorePercent).toBe(80);
    expect(bypassNoSurvey.pathwayMode).toBe("bypass");
    expect(bypassNoSurvey.initialScaffoldingState).toBe("state-c-audit");
    expect(bypassNoSurvey.recommendedModules).toEqual(["MOD-06"]);
    expect(bypassNoSurvey.referenceModules).toEqual([
      "MOD-00",
      "MOD-01",
      "MOD-02",
      "MOD-03",
      "MOD-04",
    ]);
    expect(bypassNoSurvey.directTargetHref).toBe("/belajar/MOD-06");
    expect(bypassNoSurvey.flaggedMisconceptions).toEqual(["M-13"]);

    const bypassWithSurvey = evaluateDiagnosticRoute({
      roleTier: 4,
      runsSurvey: true,
      isPostMutasi: false,
      answers: buildAnswers(CORE_DIAGNOSTIC_SCENARIOS, 5),
    });
    expect(bypassWithSurvey.recommendedModules).toEqual(["MOD-06", "MOD-05"]);
    expect(bypassWithSurvey.flaggedMisconceptions).toEqual([]);
  });

  it("evaluates post-mutasi D-Alt-01..03 pathways accurately", () => {
    const noviceMutasi = evaluateDiagnosticRoute({
      roleTier: 1,
      runsSurvey: false,
      isPostMutasi: true,
      answers: buildAnswers(POST_MUTASI_SCENARIOS, 1), // 33%
    });
    expect(noviceMutasi.totalQuestions).toBe(3);
    expect(noviceMutasi.pathwayMode).toBe("novice");
    expect(noviceMutasi.flaggedMisconceptions).toEqual(["M-05", "M-11", "M-13"]);

    const bypassMutasi = evaluateDiagnosticRoute({
      roleTier: 3,
      runsSurvey: false,
      isPostMutasi: true,
      answers: buildAnswers(POST_MUTASI_SCENARIOS, 3), // 100%
    });
    expect(bypassMutasi.pathwayMode).toBe("bypass");
    expect(bypassMutasi.flaggedMisconceptions).toEqual([]);
  });

  it("builds Beranda modules without MOD-05 for Kompromin-only Tier 1 and surfaces MOD-06 in bypass", () => {
    const tier1Cards = buildBerandaModules({
      roleTier: 1,
      runsSurvey: false,
      pathwayMode: "novice",
      completedModuleIds: new Set<string>(),
      diagnosticCompleted: false,
    });
    expect(tier1Cards.map((c) => c.moduleId)).toEqual([
      "MOD-00",
      "MOD-01",
      "MOD-02",
      "MOD-03",
      "MOD-04",
    ]);
    expect(tier1Cards[0]?.status).toBe("current");

    const bypassCards = buildBerandaModules({
      roleTier: 3,
      runsSurvey: false,
      pathwayMode: "bypass",
      completedModuleIds: new Set<string>(),
      diagnosticCompleted: true,
    });
    expect(bypassCards.map((c) => c.moduleId)).toEqual([
      "MOD-06",
      "MOD-00",
      "MOD-01",
      "MOD-02",
      "MOD-03",
      "MOD-04",
    ]);
    expect(bypassCards[0]?.status).toBe("current");
    expect(bypassCards.find((c) => c.moduleId === "MOD-01")?.status).toBe("reference");
  });

  it("returns an empty Beranda module list when roleTier === 5", () => {
    expect(
      buildBerandaModules({
        roleTier: 5,
        runsSurvey: true,
        pathwayMode: "executive",
        completedModuleIds: new Set<string>(),
        diagnosticCompleted: true,
      }),
    ).toEqual([]);
  });

  it("builds intermediate Beranda modules with MOD-00 as reference and MOD-06 gated on roleTier >= 2", () => {
    const tier1Intermediate = buildBerandaModules({
      roleTier: 1,
      runsSurvey: false,
      pathwayMode: "intermediate",
      completedModuleIds: new Set<string>(),
      diagnosticCompleted: true,
    });
    expect(tier1Intermediate.map((c) => c.moduleId)).toEqual([
      "MOD-01",
      "MOD-02",
      "MOD-03",
      "MOD-04",
      "MOD-00",
    ]);
    expect(tier1Intermediate[0]?.status).toBe("current");
    expect(tier1Intermediate[0]?.isFocus).toBe(true);
    expect(tier1Intermediate.find((c) => c.moduleId === "MOD-00")?.status).toBe(
      "done",
    );

    const tier2Intermediate = buildBerandaModules({
      roleTier: 2,
      runsSurvey: false,
      pathwayMode: "intermediate",
      completedModuleIds: new Set<string>(["MOD-01"]),
      diagnosticCompleted: true,
    });
    expect(tier2Intermediate.map((c) => c.moduleId)).toEqual([
      "MOD-01",
      "MOD-02",
      "MOD-03",
      "MOD-04",
      "MOD-06",
      "MOD-00",
    ]);
    expect(tier2Intermediate[0]?.status).toBe("done");
    expect(tier2Intermediate[1]?.status).toBe("current");
    expect(tier2Intermediate[1]?.isFocus).toBe(true);
  });

  it("includes MOD-05 across novice, intermediate, and bypass Beranda lists when runsSurvey is true", () => {
    const noviceSurvey = buildBerandaModules({
      roleTier: 1,
      runsSurvey: true,
      pathwayMode: "novice",
      completedModuleIds: new Set<string>(),
      diagnosticCompleted: false,
    });
    expect(noviceSurvey.map((c) => c.moduleId)).toEqual([
      "MOD-00",
      "MOD-01",
      "MOD-02",
      "MOD-03",
      "MOD-04",
      "MOD-05",
    ]);

    const intermediateSurvey = buildBerandaModules({
      roleTier: 3,
      runsSurvey: true,
      pathwayMode: "intermediate",
      completedModuleIds: new Set<string>(),
      diagnosticCompleted: true,
    });
    expect(intermediateSurvey.map((c) => c.moduleId)).toEqual([
      "MOD-01",
      "MOD-02",
      "MOD-03",
      "MOD-04",
      "MOD-05",
      "MOD-06",
      "MOD-00",
    ]);

    const bypassSurvey = buildBerandaModules({
      roleTier: 4,
      runsSurvey: true,
      pathwayMode: "bypass",
      completedModuleIds: new Set<string>(),
      diagnosticCompleted: true,
    });
    expect(bypassSurvey.map((c) => c.moduleId)).toEqual([
      "MOD-06",
      "MOD-05",
      "MOD-00",
      "MOD-01",
      "MOD-02",
      "MOD-03",
      "MOD-04",
    ]);
  });

  describe("validateDiagnosticAnswers (L-07)", () => {
    it("reports missing or empty answers with exact missingScenarioIds and counts", () => {
      const partialResult = validateDiagnosticAnswers(CORE_DIAGNOSTIC_SCENARIOS, {
        "D-01": "B",
        "D-02": undefined,
        "D-03": "C",
        "D-04": "",
      });

      expect(partialResult.valid).toBe(false);
      expect(partialResult.missingScenarioIds).toEqual(["D-02", "D-04", "D-05"]);
      expect(partialResult.answeredCount).toBe(2);
      expect(partialResult.totalCount).toBe(5);

      const emptyPostMutasi = validateDiagnosticAnswers(POST_MUTASI_SCENARIOS, {});
      expect(emptyPostMutasi.valid).toBe(false);
      expect(emptyPostMutasi.missingScenarioIds).toEqual([
        "D-Alt-01",
        "D-Alt-02",
        "D-Alt-03",
      ]);
      expect(emptyPostMutasi.answeredCount).toBe(0);
      expect(emptyPostMutasi.totalCount).toBe(3);
    });

    it("treats unknown/invalid option IDs and whitespace-only values as unanswered", () => {
      const coreInvalid = validateDiagnosticAnswers(CORE_DIAGNOSTIC_SCENARIOS, {
        "D-01": "B",
        "D-02": "Z",
        "D-03": "   ",
        "D-04": "B",
        "D-05": "\t\n",
      });

      expect(coreInvalid.valid).toBe(false);
      expect(coreInvalid.missingScenarioIds).toEqual(["D-02", "D-03", "D-05"]);
      expect(coreInvalid.answeredCount).toBe(2);
      expect(coreInvalid.totalCount).toBe(5);

      // Post-mutasi scenarios only define options A, B, and C (not D)
      const postMutasiOutOfRangeOption = validateDiagnosticAnswers(
        POST_MUTASI_SCENARIOS,
        {
          "D-Alt-01": "D",
          "D-Alt-02": "C",
          "D-Alt-03": "B",
        },
      );

      expect(postMutasiOutOfRangeOption.valid).toBe(false);
      expect(postMutasiOutOfRangeOption.missingScenarioIds).toEqual(["D-Alt-01"]);
      expect(postMutasiOutOfRangeOption.answeredCount).toBe(2);
      expect(postMutasiOutOfRangeOption.totalCount).toBe(3);
    });

    it("returns valid=true with zero missing IDs when all scenarios have valid option IDs", () => {
      const coreComplete = validateDiagnosticAnswers(CORE_DIAGNOSTIC_SCENARIOS, {
        "D-01": "A",
        "D-02": "C",
        "D-03": "D",
        "D-04": "B",
        "D-05": "B",
      });

      expect(coreComplete.valid).toBe(true);
      expect(coreComplete.missingScenarioIds).toEqual([]);
      expect(coreComplete.answeredCount).toBe(5);
      expect(coreComplete.totalCount).toBe(5);

      const postMutasiComplete = validateDiagnosticAnswers(POST_MUTASI_SCENARIOS, {
        "D-Alt-01": "B",
        "D-Alt-02": "C",
        "D-Alt-03": "A",
      });

      expect(postMutasiComplete.valid).toBe(true);
      expect(postMutasiComplete.missingScenarioIds).toEqual([]);
      expect(postMutasiComplete.answeredCount).toBe(3);
      expect(postMutasiComplete.totalCount).toBe(3);
    });
  });

  describe("Anti-Spoiler Option Length Balance (L-12)", () => {
    it("ensures the correct option never exceeds 1.30x the average distractor length across all scenarios", () => {
      for (const scenario of ALL_DIAGNOSTIC_SCENARIOS) {
        const correctOption = scenario.options.find(
          (option) => option.key === scenario.correctKey,
        );
        const distractors = scenario.options.filter(
          (option) => option.key !== scenario.correctKey,
        );

        expect(correctOption).toBeDefined();
        expect(distractors.length).toBeGreaterThan(0);

        const correctLength = correctOption!.label.trim().length;
        const avgDistractorLength =
          distractors.reduce((sum, d) => sum + d.label.trim().length, 0) /
          distractors.length;

        expect(
          correctLength / avgDistractorLength,
          `${scenario.id} correct option (${correctLength} chars) exceeds 1.30x distractor average (${avgDistractorLength.toFixed(1)} chars)`,
        ).toBeLessThanOrEqual(1.3);
      }
    });

    it("ensures the correct option is not the single strictly longest option in more than 2 of the 5 core scenarios", () => {
      let strictlyLongestCount = 0;

      for (const scenario of CORE_DIAGNOSTIC_SCENARIOS) {
        const correctOption = scenario.options.find(
          (option) => option.key === scenario.correctKey,
        );
        const distractors = scenario.options.filter(
          (option) => option.key !== scenario.correctKey,
        );

        const correctLength = correctOption!.label.trim().length;
        const maxDistractorLength = Math.max(
          ...distractors.map((d) => d.label.trim().length),
        );

        if (correctLength > maxDistractorLength) {
          strictlyLongestCount += 1;
        }
      }

      expect(strictlyLongestCount).toBeLessThanOrEqual(2);
    });
  });
});
