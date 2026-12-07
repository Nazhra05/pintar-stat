import { describe, expect, it } from "vitest";
import { validateFeedbackPayload } from "@/domain/assessment/feedback-validator";
import { getCaseById } from "@/domain/learning/case-bank";
import {
  DEFAULT_DEFECT_LAB,
  DEFECT_VIOLATION_OPTIONS,
  buildCleanCsv,
  evaluateDefectTag,
} from "@/domain/learning/defect-lab";
import {
  MOD_01_DEFINITION,
  MOD_02_DEFINITION,
  type InteractiveModuleDefinition,
} from "@/domain/learning/modules-stage-1-2";
import {
  MOD_03_DEFINITION,
  MOD_04_DEFINITION,
} from "@/domain/learning/modules-stage-3-4";
import {
  evaluateGate1Tolerance,
  evaluateRomantikBranch,
} from "@/domain/learning/simulators-ip04";

export interface JargonPatternRule {
  readonly label: string;
  readonly pattern: RegExp;
}

export const BANNED_LEARNER_JARGON_PATTERNS: readonly JargonPatternRule[] = [
  { label: "EPSS numeric code", pattern: /\b[1-5]\.[1-5]\.[1-9]\b/ },
  { label: "GSBPM numeric reference", pattern: /\bGSBPM\s*\d/i },
  {
    label: "internal taxonomy or research code",
    pattern:
      /\b(MOD-0\d|JA-0\d|IP-0\d|M-0[1-9]|M-1[0-5]|DEC-00[89]|KUC-USDS|7%\s*IPS|State\s+[ABC]|Tier\s+[1-5])\b/i,
  },
  { label: "middot character", pattern: /·/ },
  { label: "informal OPD-mu phrasing", pattern: /OPD-mu/i },
];

export const DEFAULT_EXCLUDED_METADATA_KEYS: ReadonlySet<string> = new Set([
  "epssIndicators",
  "epssCodes",
  "epssCoverage",
  "epssCode",
  "coachReference",
  "unitId",
  "moduleId",
  "caseId",
  "misconceptionId",
  "misconceptionIds",
  "misconceptionsAddressed",
  "loIds",
  "learningObjectiveIds",
  "termId",
  "id",
  "kind",
  "correctBucketId",
  "targetId",
  "jobAidCode",
  "nextModuleId",
  "sdiStageTag",
  "activeRail",
  "slotId",
  "labId",
  "tabId",
  "fieldId",
  "archetype",
  "locationKind",
  "expectedTag",
  "tag",
  "defectId",
  "correctness_state",
  "validator_flag",
  "activeRuleIds",
  "status",
  "scaffoldingLevel",
  "opdSector",
  "code",
]);

export interface CollectedLearnerString {
  readonly path: string;
  readonly value: string;
}

export interface JargonViolation {
  readonly path: string;
  readonly rule: string;
  readonly value: string;
}

/**
 * Recursively collects all learner-facing string values from an object tree,
 * skipping metadata-only property keys.
 */
export function collectLearnerFacingStrings(
  root: unknown,
  rootPath = "root",
  excludedKeys: ReadonlySet<string> = DEFAULT_EXCLUDED_METADATA_KEYS,
): CollectedLearnerString[] {
  const results: CollectedLearnerString[] = [];

  function visit(node: unknown, currentPath: string): void {
    if (typeof node === "string") {
      results.push({ path: currentPath, value: node });
      return;
    }
    if (Array.isArray(node)) {
      for (let i = 0; i < node.length; i += 1) {
        visit(node[i], `${currentPath}[${i}]`);
      }
      return;
    }
    if (node !== null && typeof node === "object") {
      for (const [key, value] of Object.entries(node)) {
        if (excludedKeys.has(key)) continue;
        visit(value, `${currentPath}.${key}`);
      }
    }
  }

  visit(root, rootPath);
  return results;
}

export function findLearnerJargonViolations(
  root: unknown,
  rootPath = "root",
  excludedKeys: ReadonlySet<string> = DEFAULT_EXCLUDED_METADATA_KEYS,
): JargonViolation[] {
  const strings = collectLearnerFacingStrings(root, rootPath, excludedKeys);
  const violations: JargonViolation[] = [];

  for (const entry of strings) {
    for (const rule of BANNED_LEARNER_JARGON_PATTERNS) {
      if (rule.pattern.test(entry.value)) {
        violations.push({
          path: entry.path,
          rule: rule.label,
          value: entry.value,
        });
      }
    }
  }

  return violations;
}

function assertCleanLearnerCopy(root: unknown, label: string): void {
  const violations = findLearnerJargonViolations(root, label);
  expect(violations, `Jargon leaks found in ${label}`).toEqual([]);
}

describe("plain-language-guard checker helper", () => {
  it("detects every banned jargon category in learner-facing fields while skipping excluded metadata", () => {
    const sample = {
      unitId: "MOD-01-U1",
      epssCodes: ["1.1.1"],
      coachReference: {
        epssIndicators: ["1.1.1"],
        coachNote: "GSBPM 3.1.5 KUC-USDS JA-02 M-14 State A Tier 1 DEC-008",
      },
      title: "Cek 1.1.1 dan GSBPM 4 di OPD-mu · panduan JA-02",
      narrative: "Ikuti M-09, IP-04, KUC-USDS, 7% IPS, State B, Tier 2, MOD-01, DEC-009.",
    };

    const violations = findLearnerJargonViolations(sample, "sample");
    const violatedRules = new Set(violations.map((v) => v.rule));
    expect(violatedRules).toEqual(
      new Set([
        "EPSS numeric code",
        "GSBPM numeric reference",
        "internal taxonomy or research code",
        "middot character",
        "informal OPD-mu phrasing",
      ]),
    );
    expect(violations.some((v) => v.path.includes("coachReference"))).toBe(false);
    expect(violations.some((v) => v.path.includes("unitId"))).toBe(false);
  });
});

describe("MOD-01 & MOD-02 plain-language & visual cue audit (L-09)", () => {
  const modules: readonly InteractiveModuleDefinition[] = [
    MOD_01_DEFINITION,
    MOD_02_DEFINITION,
  ];

  it("contains zero banned EPSS, GSBPM, internal taxonomy, middot, or 'OPD-mu' strings in MOD-01 and MOD-02", () => {
    assertCleanLearnerCopy(MOD_01_DEFINITION, "MOD_01_DEFINITION");
    assertCleanLearnerCopy(MOD_02_DEFINITION, "MOD_02_DEFINITION");
  });

  it("attaches a valid visualCue and populated coachReference to all 8 units of MOD-01 and MOD-02", () => {
    for (const mod of modules) {
      expect(mod.units).toHaveLength(4);
      for (const unit of mod.units) {
        expect(unit.visualCue, `${unit.unitId} must have visualCue`).toBeDefined();
        if (unit.visualCue?.kind === "before-after") {
          expect(unit.visualCue.beforeItems.length).toBeGreaterThanOrEqual(2);
          expect(unit.visualCue.afterItems.length).toBeGreaterThanOrEqual(2);
          expect(unit.visualCue.panduNote.trim().length).toBeGreaterThan(0);
        } else if (unit.visualCue?.kind === "live-rule-toggle") {
          expect(unit.visualCue.rules.length).toBeGreaterThanOrEqual(2);
          expect(unit.visualCue.states.length).toBeGreaterThanOrEqual(3);
        }

        expect(
          unit.coachReference,
          `${unit.unitId} must have coachReference`,
        ).toBeDefined();
        expect(unit.coachReference?.epssIndicators.length).toBeGreaterThan(0);
        expect(unit.coachReference?.coachNote?.trim().length).toBeGreaterThan(0);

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

  it("upgrades MOD-01-U1 and MOD-02-U1 to interactive mini-role-sort and balances MOD-02-U2 quick-check options", () => {
    const mod1u1 = MOD_01_DEFINITION.units.find((u) => u.unitId === "MOD-01-U1");
    const mod2u1 = MOD_02_DEFINITION.units.find((u) => u.unitId === "MOD-02-U1");
    const mod2u2 = MOD_02_DEFINITION.units.find((u) => u.unitId === "MOD-02-U2");

    expect(mod1u1?.terapanLab.embed.kind).toBe("mini-role-sort");
    if (mod1u1?.terapanLab.embed.kind === "mini-role-sort") {
      expect(mod1u1.terapanLab.embed.sortSpec.items).toHaveLength(3);
      expect(mod1u1.terapanLab.embed.sortSpec.buckets.length).toBeGreaterThanOrEqual(2);
    }

    expect(mod2u1?.terapanLab.embed.kind).toBe("mini-role-sort");
    if (mod2u1?.terapanLab.embed.kind === "mini-role-sort") {
      expect(mod2u1.terapanLab.embed.sortSpec.items).toHaveLength(3);
      expect(mod2u1.terapanLab.embed.sortSpec.buckets.length).toBeGreaterThanOrEqual(2);
    }

    expect(mod2u2?.terapanLab.embed.kind).toBe("quick-check");
    if (mod2u2?.terapanLab.embed.kind === "quick-check") {
      const lengths = mod2u2.terapanLab.embed.options.map((opt) => opt.label.length);
      const minLen = Math.min(...lengths);
      const maxLen = Math.max(...lengths);
      expect(mod2u2.terapanLab.embed.options).toHaveLength(3);
      expect(maxLen / minLen).toBeLessThanOrEqual(1.5);
    }
  });
});

describe("CASE-01, CASE-02, IP-04 simulators, and defect-lab plain-language audit (L-09)", () => {
  it("contains zero banned jargon in CASE-01 and CASE-02", () => {
    assertCleanLearnerCopy(getCaseById("CASE-01"), "CASE-01");
    assertCleanLearnerCopy(getCaseById("CASE-02"), "CASE-02");
  });

  it("contains zero banned jargon across all evaluateRomantikBranch outputs", () => {
    const bools = [false, true];
    for (const usesSampling of bools) {
      for (const isStrategicMetric of bools) {
        for (const checkedIndah of bools) {
          const result = evaluateRomantikBranch({
            usesSampling,
            isStrategicMetric,
            checkedIndah,
          });
          assertCleanLearnerCopy(
            result,
            `evaluateRomantikBranch(${usesSampling},${isStrategicMetric},${checkedIndah})`,
          );
        }
      }
    }
  });

  it("contains zero banned jargon across all evaluateGate1Tolerance branches", () => {
    const inputs = [
      { missingRatePercent: 0, invalidCodePercent: 0, hasSignOffApproval: true },
      { missingRatePercent: 0, invalidCodePercent: 0, hasSignOffApproval: false },
      { missingRatePercent: 3, invalidCodePercent: 2, hasSignOffApproval: true },
      { missingRatePercent: 12, invalidCodePercent: 1, hasSignOffApproval: true },
      { missingRatePercent: 0, invalidCodePercent: 8, hasSignOffApproval: false },
      { missingRatePercent: Number.NaN, invalidCodePercent: -5, hasSignOffApproval: true },
    ];

    for (const input of inputs) {
      const result = evaluateGate1Tolerance(input);
      assertCleanLearnerCopy(
        result,
        `evaluateGate1Tolerance(${input.missingRatePercent},${input.invalidCodePercent},${input.hasSignOffApproval})`,
      );
    }
  });

  it("contains zero banned jargon across DEFAULT_DEFECT_LAB, evaluateDefectTag, and buildCleanCsv outputs", () => {
    assertCleanLearnerCopy(DEFECT_VIOLATION_OPTIONS, "DEFECT_VIOLATION_OPTIONS");
    assertCleanLearnerCopy(DEFAULT_DEFECT_LAB, "DEFAULT_DEFECT_LAB");

    for (const target of DEFAULT_DEFECT_LAB.targets) {
      const right = evaluateDefectTag(
        DEFAULT_DEFECT_LAB,
        target.targetId,
        target.expectedTag,
      );
      assertCleanLearnerCopy(right, `evaluateDefectTag.right(${target.targetId})`);

      const wrongTag =
        DEFECT_VIOLATION_OPTIONS.find((opt) => opt.tag !== target.expectedTag)?.tag ??
        "RISIKO_PRIVASI_6_4";
      const wrong = evaluateDefectTag(DEFAULT_DEFECT_LAB, target.targetId, wrongTag);
      assertCleanLearnerCopy(wrong, `evaluateDefectTag.wrong(${target.targetId})`);
    }

    const unknown = evaluateDefectTag(
      DEFAULT_DEFECT_LAB,
      "NON_EXISTENT",
      "TABEL_RAPI_1_3_1",
    );
    assertCleanLearnerCopy(unknown, "evaluateDefectTag.unknown");

    const unresolvedCsv = buildCleanCsv(DEFAULT_DEFECT_LAB, []);
    assertCleanLearnerCopy(unresolvedCsv, "buildCleanCsv.unresolved");

    const partialCsv = buildCleanCsv(DEFAULT_DEFECT_LAB, [
      "T-MERGED-SUBTOTAL",
      "T-CODE-PKM01",
    ]);
    assertCleanLearnerCopy(partialCsv, "buildCleanCsv.partial");

    const allResolvedCsv = buildCleanCsv(
      DEFAULT_DEFECT_LAB,
      DEFAULT_DEFECT_LAB.targets.map((t) => t.targetId),
    );
    assertCleanLearnerCopy(allResolvedCsv, "buildCleanCsv.allResolved");
  });
});

describe("MOD-03 & MOD-04 plain-language & visual cue audit (L-10)", () => {
  const modules: readonly InteractiveModuleDefinition[] = [
    MOD_03_DEFINITION,
    MOD_04_DEFINITION,
  ];

  it("contains zero banned EPSS, GSBPM, internal taxonomy, middot, or 'OPD-mu' strings in MOD-03 and MOD-04", () => {
    assertCleanLearnerCopy(MOD_03_DEFINITION, "MOD_03_DEFINITION");
    assertCleanLearnerCopy(MOD_04_DEFINITION, "MOD_04_DEFINITION");
  });

  it("attaches a valid visualCue and populated coachReference to all 8 units of MOD-03 and MOD-04", () => {
    for (const mod of modules) {
      expect(mod.units).toHaveLength(4);
      for (const unit of mod.units) {
        expect(unit.visualCue, `${unit.unitId} must have visualCue`).toBeDefined();
        if (unit.visualCue?.kind === "before-after") {
          expect(unit.visualCue.beforeItems.length).toBeGreaterThanOrEqual(2);
          expect(unit.visualCue.afterItems.length).toBeGreaterThanOrEqual(2);
          expect(unit.visualCue.panduNote.trim().length).toBeGreaterThan(0);
        } else if (unit.visualCue?.kind === "live-rule-toggle") {
          expect(unit.visualCue.rules.length).toBeGreaterThanOrEqual(2);
          expect(unit.visualCue.states.length).toBeGreaterThanOrEqual(3);
        }

        expect(
          unit.coachReference,
          `${unit.unitId} must have coachReference`,
        ).toBeDefined();
        expect(unit.coachReference?.epssIndicators.length).toBeGreaterThan(0);
        expect(unit.coachReference?.coachNote?.trim().length).toBeGreaterThan(0);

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

  it("upgrades MOD-03-U1, MOD-04-U2, and MOD-04-U3 to interactive mini-role-sort and balances remaining quick-check options", () => {
    for (const unitId of ["MOD-03-U1", "MOD-04-U2", "MOD-04-U3"] as const) {
      const unit = [...MOD_03_DEFINITION.units, ...MOD_04_DEFINITION.units].find(
        (u) => u.unitId === unitId,
      );
      expect(unit?.terapanLab.embed.kind, `${unitId} should be mini-role-sort`).toBe(
        "mini-role-sort",
      );
      if (unit?.terapanLab.embed.kind === "mini-role-sort") {
        expect(unit.terapanLab.embed.sortSpec.items).toHaveLength(3);
        expect(unit.terapanLab.embed.sortSpec.buckets.length).toBeGreaterThanOrEqual(2);
      }
    }

    for (const unitId of ["MOD-03-U2", "MOD-04-U4"] as const) {
      const unit = [...MOD_03_DEFINITION.units, ...MOD_04_DEFINITION.units].find(
        (u) => u.unitId === unitId,
      );
      expect(unit?.terapanLab.embed.kind, `${unitId} should stay quick-check`).toBe(
        "quick-check",
      );
      if (unit?.terapanLab.embed.kind === "quick-check") {
        const lengths = unit.terapanLab.embed.options.map((opt) => opt.label.length);
        const minLen = Math.min(...lengths);
        const maxLen = Math.max(...lengths);
        expect(unit.terapanLab.embed.options).toHaveLength(3);
        expect(maxLen / minLen).toBeLessThanOrEqual(1.5);
      }
    }
  });
});

describe("CASE-03 & CASE-04 plain-language audit (L-10)", () => {
  it("contains zero banned jargon in CASE-03 and CASE-04 while preserving EPSS metadata and balanced options", () => {
    const case3 = getCaseById("CASE-03");
    const case4 = getCaseById("CASE-04");

    assertCleanLearnerCopy(case3, "CASE-03");
    assertCleanLearnerCopy(case4, "CASE-04");

    expect(case3.epssCoverage.length).toBeGreaterThan(0);
    expect(case4.epssCoverage.length).toBeGreaterThan(0);
    expect(case4.auditEpssOptions?.length).toBeGreaterThanOrEqual(6);
    expect(validateFeedbackPayload(case3.caseSummaryFeedback).ok).toBe(true);
    expect(validateFeedbackPayload(case4.caseSummaryFeedback).ok).toBe(true);
  });
});
