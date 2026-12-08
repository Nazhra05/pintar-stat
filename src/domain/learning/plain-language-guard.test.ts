import { describe, expect, it } from "vitest";
import {
  CAPSTONE_3A_DOSSIER,
  evaluateCapstone3A,
  type CapstoneDefectSubmission,
} from "@/domain/assessment/capstone-3a";
import {
  ALL_DIAGNOSTIC_SCENARIOS,
  buildBerandaModules,
  CORE_DIAGNOSTIC_SCENARIOS,
  evaluateDiagnosticAnswer,
  evaluateDiagnosticRoute,
  POST_MUTASI_SCENARIOS,
  ROLE_TIERS,
  type DiagnosticOptionKey,
} from "@/domain/assessment/diagnostic-router";
import { validateFeedbackPayload } from "@/domain/assessment/feedback-validator";
import {
  buildInitialSpacedSchedule,
  evaluateSpacedDrillAnswer,
  selectPendingSpacedTray,
  SPACED_DRILLS,
  WAVE_LABELS,
} from "@/domain/assessment/spaced-retrieval";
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
  MOD_05_DEFINITION,
  MOD_06_DEFINITION,
  type Stage56ModuleDefinition,
} from "@/domain/learning/modules-stage-5-6";
import {
  EVIDEN_CLAIM_DOSSIERS,
  evaluateEvidenClaim,
  evaluateN2PortfolioSelection,
  evaluateTpbDefenseAnswer,
  N2_CANDIDATE_ACTIVITIES,
  TPB_DEFENSE_CARDS,
} from "@/domain/learning/simbatik-adjudicator";
import {
  evaluateGate1Tolerance,
  evaluateRomantikBranch,
} from "@/domain/learning/simulators-ip04";
import {
  evaluateBigDataReadiness533,
  BIG_DATA_533_CRITERIA,
  SURVEY_PRECISION_PRESETS,
  calculateYamaneSampleSize,
  classifyRseReliability,
} from "@/domain/learning/survey-bigdata";
import {
  computeLiveTableState,
  evaluateLiveTableBeat1,
} from "@/domain/learning/live-table-engine";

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
  "dossierId",
  "indicatorCode",
  "drillId",
  "itemId",
  "moduleRef",
  "presetId",
  "misconceptionId",
  "misconceptionIds",
  "misconceptionsAddressed",
  "mappedMisconceptions",
  "flaggedMisconceptions",
  "misconceptionTag",
  "loIds",
  "learningObjectiveIds",
  "termId",
  "id",
  "kind",
  "key",
  "correctKey",
  "correctOptionKey",
  "correctEpssKey",
  "correctRemediationKey",
  "correctBucketId",
  "targetId",
  "jobAidCode",
  "linkedJobAid",
  "nextModuleId",
  "recommendedModules",
  "referenceModules",
  "directTargetHref",
  "href",
  "selectedIds",
  "rejectedIds",
  "sdiStageTag",
  "activeRail",
  "slotId",
  "cellId",
  "correctRepairId",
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

  it("attaches a valid visualCue, dataShelfBeat2, or liveTableBeat2 and populated coachReference to all 9 micro-bite units of MOD-01 (5) and MOD-02 (4)", () => {
    expect(MOD_01_DEFINITION.units).toHaveLength(5);
    expect(MOD_02_DEFINITION.units).toHaveLength(4);

    for (const mod of modules) {
      for (const unit of mod.units) {
        expect(unit.estMinutes).toBeGreaterThanOrEqual(2);
        expect(unit.estMinutes).toBeLessThanOrEqual(3);
        const hasInteractiveBeat2 =
          Boolean(unit.visualCue) ||
          Boolean(unit.dataShelfBeat2) ||
          Boolean(unit.liveTableBeat2);
        expect(
          hasInteractiveBeat2,
          `${unit.unitId} must have visualCue, dataShelfBeat2, or liveTableBeat2`,
        ).toBe(true);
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

  it("wires MOD-02-U1 as non-spoiler mini-role-sort and balances MOD-02-U2 quick-check options", () => {
    const mod02U1 = MOD_02_DEFINITION.units.find((u) => u.unitId === "MOD-02-U1");
    expect(mod02U1?.terapanLab.embed.kind, "MOD-02-U1 should be mini-role-sort").toBe(
      "mini-role-sort",
    );
    if (mod02U1?.terapanLab.embed.kind === "mini-role-sort") {
      const { buckets, items } = mod02U1.terapanLab.embed.sortSpec;
      expect(items).toHaveLength(3);
      expect(buckets.length).toBeGreaterThanOrEqual(2);
      for (const item of items) {
        const targetBucket = buckets.find((b) => b.id === item.correctBucketId);
        expect(targetBucket).toBeDefined();
        if (targetBucket) {
          expect(item.wrongHint.toLowerCase()).not.toContain(
            targetBucket.label.toLowerCase(),
          );
        }
      }
    }

    const mod02U2 = MOD_02_DEFINITION.units.find((u) => u.unitId === "MOD-02-U2");
    expect(mod02U2?.terapanLab.embed.kind, "MOD-02-U2 should be quick-check").toBe(
      "quick-check",
    );
    if (mod02U2?.terapanLab.embed.kind === "quick-check") {
      const lengths = mod02U2.terapanLab.embed.options.map((opt) => opt.label.length);
      const minLen = Math.min(...lengths);
      const maxLen = Math.max(...lengths);
      expect(mod02U2.terapanLab.embed.options).toHaveLength(3);
      expect(maxLen / minLen).toBeLessThanOrEqual(1.5);
    }
  });

  it("rebuilds MOD-01-U2 on LiveTableSandbox with #ERROR -> 26,5 Km / 182 Anak, zero Beat 3 spoiler badges, and Beat 4 two-slot mastery (L-19)", () => {
    const u2 = MOD_01_DEFINITION.units.find((u) => u.unitId === "MOD-01-U2");
    expect(u2, "MOD-01-U2 must exist").toBeDefined();
    if (!u2) return;

    expect(u2.liveTableBeat1?.kind).toBe("live-table-break");
    expect(u2.liveTableBeat1?.rows).toHaveLength(3);
    if (u2.liveTableBeat1) {
      const b1After = evaluateLiveTableBeat1(u2.liveTableBeat1, true);
      expect(b1After.totalDisplay).toBe("#ERROR");
      expect(b1After.formulaBarMessage).toBe(
        "#ERROR: Satuan campur & teks tercampur di angka!",
      );
    }

    expect(u2.liveTableBeat2?.kind).toBe("live-table-sandbox");
    expect(u2.liveTableBeat2?.mode).toBe("guided");
    expect(u2.liveTableBeat2?.rows).toHaveLength(2);
    if (u2.liveTableBeat2) {
      expect(computeLiveTableState(u2.liveTableBeat2, {}).totalDisplay).toBe("#ERROR");
      const solvedB2 = computeLiveTableState(u2.liveTableBeat2, {
        "b2-r1-panjang": "split-14-baik",
        "b2-r2-panjang": "convert-12-5",
      });
      expect(solvedB2.solved).toBe(true);
      expect(solvedB2.totalDisplay).toBe("26,5 Km");
      expect(solvedB2.cellDisplayById["b2-r1-kondisi"]).toBe("Baik");
      expect(solvedB2.inlineTerm?.term).toBe("Satuan vs Klasifikasi");
    }

    expect(u2.liveTableBeat3?.kind).toBe("live-table-sandbox");
    expect(u2.liveTableBeat3?.mode).toBe("practice");
    expect(u2.liveTableBeat3?.rows).toHaveLength(4);
    expect(u2.terapanLab.embed.kind).toBe("live-table-sandbox");
    if (u2.liveTableBeat3) {
      for (const row of u2.liveTableBeat3.rows) {
        for (const cell of row.cells) {
          expect(cell.display, `${cell.id} must have no pre-warning spoiler`).not.toMatch(
            /\[!\]|#ERROR|SALAH|PERBAIKI|WARNING/i,
          );
        }
      }
      expect(computeLiveTableState(u2.liveTableBeat3, {}).totalDisplay).toBe("#ERROR");
      const solvedB3 = computeLiveTableState(u2.liveTableBeat3, {
        "u2-b3-r2-jml": "fix-45",
        "u2-b3-r3-sat": "fix-satuan-anak",
      });
      expect(solvedB3.solved).toBe(true);
      expect(solvedB3.totalDisplay).toBe("182 Anak");
    }

    expect(u2.beat4Mastery?.transferCheck.kind).toBe("two-slot-match");
    if (u2.beat4Mastery?.transferCheck.kind === "two-slot-match") {
      expect(u2.beat4Mastery.transferCheck.items.map((i) => i.label)).toEqual([
        "Keluarga",
        "Desil 1-4",
      ]);
      expect(u2.beat4Mastery.transferCheck.slots.map((s) => s.label)).toEqual([
        "Satuan",
        "Klasifikasi",
      ]);
    }
    expect(u2.beat4Mastery?.mistakeRequeue).toBeDefined();
    expect(u2.beat4Takeaway?.cues).toHaveLength(0);
    expect(u2.beat4Takeaway?.toolCta?.jobAidCode).toBe("JA-02");
    expect(u2.coachReference).toBeDefined();
    expect(u2.coachReference?.epssIndicators.length).toBeGreaterThan(0);

    const targetsToAudit = [
      { label: "MOD-01-U2.liveTableBeat1", value: u2.liveTableBeat1 },
      { label: "MOD-01-U2.liveTableBeat2", value: u2.liveTableBeat2 },
      { label: "MOD-01-U2.liveTableBeat3", value: u2.liveTableBeat3 },
      { label: "MOD-01-U2.beat4Mastery", value: u2.beat4Mastery },
    ];
    for (const target of targetsToAudit) {
      assertCleanLearnerCopy(target.value, target.label);
      const allStrings = collectLearnerFacingStrings(target.value, target.label);
      for (const entry of allStrings) {
        expect(entry.value, `${entry.path} must not contain em/en dashes`).not.toMatch(/[—–]/);
      }
    }
  });

  it("rebuilds MOD-01-U1 on DataShelfMatcher with zero Beat 3 keyword giveaways and clean Beat 1-4 mastery copy (L-18)", () => {
    const u1 = MOD_01_DEFINITION.units.find((u) => u.unitId === "MOD-01-U1");
    expect(u1, "MOD-01-U1 must exist").toBeDefined();
    if (!u1) return;

    expect(u1.dataShelfBeat1?.kind).toBe("data-shelf-collision");
    expect(u1.dataShelfBeat2?.kind).toBe("data-shelf-guided");
    expect(u1.dataShelfBeat2?.shelfItems).toHaveLength(2);
    expect(u1.dataShelfBeat3?.kind).toBe("data-shelf-matcher");
    expect(u1.dataShelfBeat3?.shelfItems).toHaveLength(3);
    expect(u1.dataShelfBeat3?.cases).toHaveLength(3);
    expect(u1.terapanLab.embed.kind).toBe("data-shelf-matcher");
    expect(u1.beat4Mastery?.transferCheck).toBeDefined();
    expect(u1.beat4Mastery?.mistakeRequeue).toBeDefined();

    const beat3Cases = u1.dataShelfBeat3?.cases ?? [];
    for (const caseItem of beat3Cases) {
      const cardStrings = collectLearnerFacingStrings(caseItem, `MOD-01-U1.beat3.${caseItem.id}`);
      for (const entry of cardStrings) {
        expect(entry.value, `${entry.path} must not leak 'ulang'`).not.toMatch(/ulang/i);
        expect(entry.value, `${entry.path} must not leak 'INDAH'`).not.toMatch(/indah/i);
      }
    }

    const targetsToAudit = [
      { label: "MOD-01-U1.dataShelfBeat1", value: u1.dataShelfBeat1 },
      { label: "MOD-01-U1.dataShelfBeat2", value: u1.dataShelfBeat2 },
      { label: "MOD-01-U1.dataShelfBeat3", value: u1.dataShelfBeat3 },
      { label: "MOD-01-U1.beat4Mastery", value: u1.beat4Mastery },
    ];
    for (const target of targetsToAudit) {
      assertCleanLearnerCopy(target.value, target.label);
      const allStrings = collectLearnerFacingStrings(target.value, target.label);
      for (const entry of allStrings) {
        expect(entry.value, `${entry.path} must not contain em/en dashes`).not.toMatch(/[—–]/);
      }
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
        const { buckets, items } = unit.terapanLab.embed.sortSpec;
        expect(items).toHaveLength(3);
        expect(buckets.length).toBeGreaterThanOrEqual(2);
        if (unitId === "MOD-03-U1") {
          for (const item of items) {
            const targetBucket = buckets.find((b) => b.id === item.correctBucketId);
            expect(targetBucket).toBeDefined();
            if (targetBucket) {
              expect(item.wrongHint.toLowerCase()).not.toContain(
                targetBucket.label.toLowerCase(),
              );
            }
          }
        }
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

describe("MOD-05 & MOD-06 plain-language & visual cue audit (L-11)", () => {
  const modules: readonly Stage56ModuleDefinition[] = [
    MOD_05_DEFINITION,
    MOD_06_DEFINITION,
  ];

  it("contains zero banned EPSS, GSBPM, internal taxonomy, middot, or 'OPD-mu' strings in MOD-05 and MOD-06", () => {
    assertCleanLearnerCopy(MOD_05_DEFINITION, "MOD_05_DEFINITION");
    assertCleanLearnerCopy(MOD_06_DEFINITION, "MOD_06_DEFINITION");
  });

  it("attaches a valid visualCue and populated coachReference to all 8 units of MOD-05 and MOD-06", () => {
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
      }
    }
  });

  it("upgrades MOD-05-U1 and MOD-06-U1 to interactive mini-role-sort exercises", () => {
    for (const unitId of ["MOD-05-U1", "MOD-06-U1"] as const) {
      const unit = [...MOD_05_DEFINITION.units, ...MOD_06_DEFINITION.units].find(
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
  });
});

describe("CASE-05, CASE-06, survey-bigdata, and simbatik-adjudicator plain-language audit (L-11)", () => {
  it("contains zero banned jargon in CASE-05 and CASE-06 while preserving EPSS metadata", () => {
    const case5 = getCaseById("CASE-05");
    const case6 = getCaseById("CASE-06");

    assertCleanLearnerCopy(case5, "CASE-05");
    assertCleanLearnerCopy(case6, "CASE-06");

    expect(case5.epssCoverage.length).toBeGreaterThan(0);
    expect(case6.epssCoverage.length).toBeGreaterThan(0);
    expect(case5.auditEpssOptions?.length).toBeGreaterThanOrEqual(5);
    expect(case6.auditEpssOptions?.length).toBeGreaterThanOrEqual(6);
    expect(validateFeedbackPayload(case5.caseSummaryFeedback).ok).toBe(true);
    expect(validateFeedbackPayload(case6.caseSummaryFeedback).ok).toBe(true);
  });

  it("contains zero banned jargon across survey-bigdata constants and all Yamane/RSE/BigData outputs", () => {
    assertCleanLearnerCopy(BIG_DATA_533_CRITERIA, "BIG_DATA_533_CRITERIA");
    assertCleanLearnerCopy(SURVEY_PRECISION_PRESETS, "SURVEY_PRECISION_PRESETS");

    const yamaneCases = [
      { populationN: 2400, marginOfError: 0.05, responseRate: 0.9 },
      { populationN: 1000, marginOfError: 0.15, responseRate: 0.9 },
      { populationN: 0, marginOfError: 0.05 },
      { populationN: 500, marginOfError: 1.5 },
      { populationN: 500, marginOfError: 0.05, responseRate: 0 },
    ];
    for (const input of yamaneCases) {
      assertCleanLearnerCopy(
        calculateYamaneSampleSize(input),
        `calculateYamaneSampleSize(${input.populationN},${input.marginOfError})`,
      );
    }

    const rseCases = [
      { estimate: 100, standardError: 20 },
      { estimate: 100, standardError: 35 },
      { estimate: 100, standardError: 60 },
      { estimate: 0, standardError: 5 },
      { estimate: 10, standardError: -1 },
    ];
    for (const input of rseCases) {
      assertCleanLearnerCopy(
        classifyRseReliability(input),
        `classifyRseReliability(${input.estimate},${input.standardError})`,
      );
    }

    const bigDataInputs = [
      {
        hasFormalPolicy: false,
        hasTechnicalSop: false,
        hasDedicatedTeam: false,
        hasQualityEvaluation: false,
        hasPublicOutputAndReview: false,
      },
      {
        hasFormalPolicy: true,
        hasTechnicalSop: true,
        hasDedicatedTeam: false,
        hasQualityEvaluation: false,
        hasPublicOutputAndReview: false,
      },
      {
        hasFormalPolicy: true,
        hasTechnicalSop: true,
        hasDedicatedTeam: true,
        hasQualityEvaluation: true,
        hasPublicOutputAndReview: true,
      },
    ];
    for (const input of bigDataInputs) {
      assertCleanLearnerCopy(
        evaluateBigDataReadiness533(input),
        "evaluateBigDataReadiness533",
      );
    }
  });

  it("contains zero banned jargon across simbatik-adjudicator dossiers, TPB cards, and evaluation outputs", () => {
    assertCleanLearnerCopy(N2_CANDIDATE_ACTIVITIES, "N2_CANDIDATE_ACTIVITIES");
    assertCleanLearnerCopy(EVIDEN_CLAIM_DOSSIERS, "EVIDEN_CLAIM_DOSSIERS");
    assertCleanLearnerCopy(TPB_DEFENSE_CARDS, "TPB_DEFENSE_CARDS");

    const n2Selections: Array<[readonly string[], "lt_2_6" | "gte_2_6"]> = [
      [["ACT-T-SURVEY", "ACT-T2-STUNTING"], "lt_2_6"],
      [["ACT-T1-TRADE"], "lt_2_6"],
      [["ACT-T2-STUNTING", "ACT-T1-TRADE"], "lt_2_6"],
      [["ACT-T2-STUNTING", "ACT-T1-TRADE"], "gte_2_6"],
    ];
    for (const [ids, band] of n2Selections) {
      assertCleanLearnerCopy(
        evaluateN2PortfolioSelection(ids, band),
        `evaluateN2PortfolioSelection(${ids.join(",")},${band})`,
      );
    }

    for (const dossier of EVIDEN_CLAIM_DOSSIERS) {
      assertCleanLearnerCopy(
        evaluateEvidenClaim(dossier.dossierId, dossier.expectedRealisticLevel, dossier.expectedGates),
        `evaluateEvidenClaim.accurate(${dossier.dossierId})`,
      );
      assertCleanLearnerCopy(
        evaluateEvidenClaim(dossier.dossierId, 5, {
          gateA: true,
          gateB: true,
          gateC: true,
          hasLevel5Update: true,
        }),
        `evaluateEvidenClaim.inflated(${dossier.dossierId})`,
      );
    }

    for (const card of TPB_DEFENSE_CARDS) {
      for (const opt of card.options) {
        assertCleanLearnerCopy(
          evaluateTpbDefenseAnswer(card.cardId, opt.id),
          `evaluateTpbDefenseAnswer(${card.cardId},${opt.id})`,
        );
      }
    }
  });
});

describe("Diagnostic, Spaced Retrieval, and Capstone Audit plain-language coverage (L-11)", () => {
  it("contains zero banned jargon across all 8 diagnostic scenarios, ROLE_TIERS, and routing outputs", () => {
    assertCleanLearnerCopy(ROLE_TIERS, "ROLE_TIERS");
    assertCleanLearnerCopy(CORE_DIAGNOSTIC_SCENARIOS, "CORE_DIAGNOSTIC_SCENARIOS");
    assertCleanLearnerCopy(POST_MUTASI_SCENARIOS, "POST_MUTASI_SCENARIOS");

    for (const scenario of ALL_DIAGNOSTIC_SCENARIOS) {
      assertCleanLearnerCopy(
        evaluateDiagnosticAnswer(scenario.id, scenario.correctKey),
        `evaluateDiagnosticAnswer.correct(${scenario.id})`,
      );
      const wrongKey: DiagnosticOptionKey = scenario.correctKey === "A" ? "B" : "A";
      assertCleanLearnerCopy(
        evaluateDiagnosticAnswer(scenario.id, wrongKey),
        `evaluateDiagnosticAnswer.wrong(${scenario.id})`,
      );
    }

    const coreNovice = evaluateDiagnosticRoute({
      roleTier: 1,
      runsSurvey: false,
      isPostMutasi: false,
      answers: { "D-01": "A", "D-02": "A", "D-03": "A", "D-04": "A", "D-05": "A" },
    });
    const coreBypass = evaluateDiagnosticRoute({
      roleTier: 3,
      runsSurvey: true,
      isPostMutasi: false,
      answers: { "D-01": "B", "D-02": "C", "D-03": "C", "D-04": "B", "D-05": "B" },
    });
    const mutasiIntermediate = evaluateDiagnosticRoute({
      roleTier: 2,
      runsSurvey: true,
      isPostMutasi: true,
      answers: { "D-Alt-01": "B", "D-Alt-02": "C", "D-Alt-03": "A" },
    });
    const execRoute = evaluateDiagnosticRoute({
      roleTier: 5,
      runsSurvey: false,
      isPostMutasi: false,
      answers: {},
    });

    assertCleanLearnerCopy(coreNovice, "evaluateDiagnosticRoute.novice");
    assertCleanLearnerCopy(coreBypass, "evaluateDiagnosticRoute.bypass");
    assertCleanLearnerCopy(mutasiIntermediate, "evaluateDiagnosticRoute.mutasi");
    assertCleanLearnerCopy(execRoute, "evaluateDiagnosticRoute.executive");

    assertCleanLearnerCopy(
      buildBerandaModules({
        roleTier: 3,
        runsSurvey: true,
        pathwayMode: "bypass",
        completedModuleIds: new Set<string>(["MOD-06"]),
        diagnosticCompleted: true,
      }),
      "buildBerandaModules.bypass",
    );
  });

  it("contains zero banned jargon across all 24 spaced retrieval drills and tray/evaluation outputs", () => {
    expect(SPACED_DRILLS).toHaveLength(24);
    assertCleanLearnerCopy(WAVE_LABELS, "WAVE_LABELS");
    assertCleanLearnerCopy(SPACED_DRILLS, "SPACED_DRILLS");

    const now = new Date("2026-12-01T08:00:00.000Z");
    const schedule = buildInitialSpacedSchedule(now, ["M-10"]);
    for (const drill of SPACED_DRILLS) {
      const entry = schedule.find((s) => s.itemId === drill.drillId)!;
      assertCleanLearnerCopy(
        evaluateSpacedDrillAnswer(entry, drill.drillId, drill.correctOptionKey, now),
        `evaluateSpacedDrillAnswer.correct(${drill.drillId})`,
      );
      const wrongOpt = drill.correctOptionKey === "A" ? "B" : "A";
      assertCleanLearnerCopy(
        evaluateSpacedDrillAnswer(entry, drill.drillId, wrongOpt, now),
        `evaluateSpacedDrillAnswer.wrong(${drill.drillId})`,
      );
    }

    assertCleanLearnerCopy(
      selectPendingSpacedTray(schedule, new Date("2026-12-10T08:00:00.000Z")),
      "selectPendingSpacedTray.due",
    );
    assertCleanLearnerCopy(selectPendingSpacedTray([], now), "selectPendingSpacedTray.empty");
  });

  it("contains zero banned jargon across CAPSTONE_3A_DOSSIER and evaluateCapstone3A feedback", () => {
    expect(CAPSTONE_3A_DOSSIER.defects).toHaveLength(10);
    assertCleanLearnerCopy(CAPSTONE_3A_DOSSIER, "CAPSTONE_3A_DOSSIER");

    const allCorrect: CapstoneDefectSubmission[] = CAPSTONE_3A_DOSSIER.defects.map((d) => ({
      defectId: d.defectId,
      epssKey: d.correctEpssKey,
      remediationKey: d.correctRemediationKey,
    }));
    const partialMix: CapstoneDefectSubmission[] = CAPSTONE_3A_DOSSIER.defects.map(
      (d, idx) => ({
        defectId: d.defectId,
        epssKey: idx < 8 ? d.correctEpssKey : "WRONG",
        remediationKey: idx < 7 ? d.correctRemediationKey : "WRONG",
      }),
    );

    assertCleanLearnerCopy(evaluateCapstone3A(allCorrect), "evaluateCapstone3A.pass100");
    assertCleanLearnerCopy(evaluateCapstone3A(partialMix), "evaluateCapstone3A.partial75");
    assertCleanLearnerCopy(evaluateCapstone3A([]), "evaluateCapstone3A.fail0");
  });
});

describe("All 6 modules (MOD-01..MOD-06) micro-bite, text-density, anti-spoiler & plain-language guard (L-14)", () => {
  const allModules: ReadonlyArray<InteractiveModuleDefinition | Stage56ModuleDefinition> = [
    MOD_01_DEFINITION,
    MOD_02_DEFINITION,
    MOD_03_DEFINITION,
    MOD_04_DEFINITION,
    MOD_05_DEFINITION,
    MOD_06_DEFINITION,
  ];

  it("enforces micro-bite duration (2-4 min), concise Beat 1 narrative (<= 45 words), anti-spoiler MiniRoleSort hints, and zero banned jargon across all 25 units", () => {
    const allUnits = allModules.flatMap((mod) => mod.units);
    expect(allUnits).toHaveLength(25);

    for (const mod of allModules) {
      assertCleanLearnerCopy(mod, mod.moduleId);

      for (const unit of mod.units) {
        expect(
          unit.estMinutes,
          `${unit.unitId} estMinutes must be within 2..4 min`,
        ).toBeGreaterThanOrEqual(2);
        expect(
          unit.estMinutes,
          `${unit.unitId} estMinutes must be within 2..4 min`,
        ).toBeLessThanOrEqual(4);

        const wordCount = unit.masalahNyata.narrative.trim().split(/\s+/).length;
        expect(
          wordCount,
          `${unit.unitId} Beat 1 narrative has ${wordCount} words (max 45)`,
        ).toBeLessThanOrEqual(45);

        if (unit.terapanLab.embed.kind === "mini-role-sort") {
          const { buckets, items } = unit.terapanLab.embed.sortSpec;
          for (const item of items) {
            const targetBucket = buckets.find((b) => b.id === item.correctBucketId);
            expect(targetBucket, `${unit.unitId}/${item.id} targetBucket`).toBeDefined();
            if (targetBucket) {
              expect(
                item.wrongHint.toLowerCase(),
                `${unit.unitId}/${item.id} wrongHint must not spoil targetBucket.label`,
              ).not.toContain(targetBucket.label.toLowerCase());
            }
          }
        }
      }
    }
  });
});
