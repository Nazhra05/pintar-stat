import { describe, expect, it } from "vitest";
import type {
  EPSSIndicatorRef,
  GlossaryTerm,
  LearningModule,
  LearningObjective,
  MisconceptionRef,
  PathwayMode,
  RoleTier,
  SDIStageTag,
} from "@/domain/curriculum/types";
import {
  EPSS_INDICATORS,
  GLOSSARY_TERMS,
  LEARNING_MODULES,
  LEARNING_OBJECTIVES,
  MISCONCEPTIONS,
  validateAspectWeightConsistency,
  validateCurriculumParity,
} from "@/domain/curriculum/registry";

const EXPECTED_MODULE_IDS = [
  "MOD-00",
  "MOD-01",
  "MOD-02",
  "MOD-03",
  "MOD-04",
  "MOD-05",
  "MOD-06",
] as const;

const EXPECTED_LO_IDS = Array.from(
  { length: 19 },
  (_, index) => `LO-${String(index + 1).padStart(2, "0")}`,
);

const EXPECTED_MISCONCEPTION_IDS = Array.from(
  { length: 15 },
  (_, index) => `M-${String(index + 1).padStart(2, "0")}`,
);

const EXPECTED_JOB_AID_IDS = Array.from(
  { length: 8 },
  (_, index) => `JA-${String(index + 1).padStart(2, "0")}`,
);

const EXPECTED_EPSS_CODES = [
  "1.1.1",
  "1.2.1",
  "1.3.1",
  "1.4.1",
  "2.1.1",
  "2.1.2",
  "2.2.1",
  "2.3.1",
  "2.3.2",
  "2.4.1",
  "2.4.2",
  "2.4.3",
  "2.5.1",
  "2.5.2",
  "3.1.1",
  "3.1.2",
  "3.1.3",
  "3.2.1",
  "3.3.1",
  "3.3.2",
  "3.4.1",
  "4.1.1",
  "4.1.2",
  "4.1.3",
  "4.1.4",
  "4.2.1",
  "4.2.2",
  "4.3.1",
  "4.3.2",
  "4.3.3",
  "4.3.4",
  "5.1.1",
  "5.1.2",
  "5.1.3",
  "5.2.1",
  "5.3.1",
  "5.3.2",
  "5.3.3",
] as const;

const EXPECTED_DOMAIN_WEIGHTS: Record<number, number> = {
  1: 28,
  2: 24,
  3: 19,
  4: 17,
  5: 12,
};

const VALID_ROLE_TIERS: RoleTier[] = [
  "Tier 1",
  "Tier 2",
  "Tier 3",
  "Tier 4",
  "Tier 5",
];

const VALID_STAGE_TAGS: SDIStageTag[] = [
  "Stage 1",
  "Stage 2",
  "Stage 3",
  "Stage 4",
  "Survey Branch",
  "Governance",
];

const VALID_PATHWAY_MODES: PathwayMode[] = [
  "Kompromin-Default",
  "Survey-Branch",
  "Bypass-Target",
];

describe("Curriculum SSOT registry & EPSS 38-indicator parity", () => {
  it("defines 7 canonical modules MOD-00..MOD-06 with required metadata", () => {
    expect(LEARNING_MODULES).toHaveLength(7);
    expect(LEARNING_MODULES.map((m: LearningModule) => m.module_id)).toEqual([
      ...EXPECTED_MODULE_IDS,
    ]);

    for (const mod of LEARNING_MODULES) {
      expect(mod.title_id.trim().length).toBeGreaterThan(5);
      expect(mod.est_jp).toBeGreaterThan(0);
      expect(VALID_STAGE_TAGS).toContain(mod.sdi_stage_tag);
      expect(VALID_PATHWAY_MODES).toContain(mod.pathway_mode);
      expect(mod.applicable_tiers.length).toBeGreaterThan(0);
      for (const tier of mod.applicable_tiers) {
        expect(VALID_ROLE_TIERS).toContain(tier);
      }
      expect(mod.content_version.trim().length).toBeGreaterThan(0);
      expect(mod.title_id).not.toMatch(/[\u00B7\u2022]/);
      expect(mod.title_id).not.toMatch(/opd-mu/i);
    }
  });

  it("defines 19 unique learning objectives LO-01..LO-19 with full EPSS, misconception, and job-aid coverage", () => {
    expect(LEARNING_OBJECTIVES).toHaveLength(19);
    const loIds = LEARNING_OBJECTIVES.map((lo: LearningObjective) => lo.lo_id);
    expect(new Set(loIds).size).toBe(19);
    expect([...loIds].sort()).toEqual([...EXPECTED_LO_IDS]);

    const coveredEpss = new Set<string>();
    const coveredMisconceptions = new Set<string>();
    const coveredJobAids = new Set<string>();

    for (const lo of LEARNING_OBJECTIVES) {
      expect(lo.competency_statement_id.trim().length).toBeGreaterThan(10);
      expect(lo.competency_statement_id).not.toMatch(/[\u00B7\u2022]/);
      expect(lo.competency_statement_id).not.toMatch(/opd-mu/i);
      expect(Array.isArray(lo.mapped_epss_codes)).toBe(true);
      expect(Array.isArray(lo.mapped_misconceptions)).toBe(true);
      expect(lo.linked_job_aids.length).toBeGreaterThan(0);

      for (const code of lo.mapped_epss_codes) {
        expect(EXPECTED_EPSS_CODES).toContain(code);
        coveredEpss.add(code);
      }
      for (const mId of lo.mapped_misconceptions) {
        expect(EXPECTED_MISCONCEPTION_IDS).toContain(mId);
        coveredMisconceptions.add(mId);
      }
      for (const jaId of lo.linked_job_aids) {
        expect(EXPECTED_JOB_AID_IDS).toContain(jaId);
        coveredJobAids.add(jaId);
      }
    }

    expect(coveredEpss.size).toBe(38);
    expect(coveredMisconceptions.size).toBe(15);
    expect(coveredJobAids.size).toBe(8);
  });

  it("defines all 38 unique EPSS indicators 1.1.1..5.3.3 with exact domain and Domain 4 aspect weights", () => {
    expect(EPSS_INDICATORS).toHaveLength(38);
    const codes = EPSS_INDICATORS.map((ind: EPSSIndicatorRef) => ind.indicator_code);
    expect(new Set(codes).size).toBe(38);
    expect([...codes].sort()).toEqual([...EXPECTED_EPSS_CODES].sort());

    const domainWeightsSeen = new Map<number, number>();
    const domain4AspectWeights = new Map<string, number>();

    for (const ind of EPSS_INDICATORS) {
      expect(ind.domain_id).toBeGreaterThanOrEqual(1);
      expect(ind.domain_id).toBeLessThanOrEqual(5);
      expect(ind.domain_weight).toBe(EXPECTED_DOMAIN_WEIGHTS[ind.domain_id]);
      domainWeightsSeen.set(ind.domain_id, ind.domain_weight);

      expect(ind.official_name_id.trim().length).toBeGreaterThan(5);
      expect(["Activity A", "Institutional I*"]).toContain(ind.scope);
      expect(ind.l3_rule.trim().length).toBeGreaterThan(0);
      expect(ind.l4_annual_rule.trim().length).toBeGreaterThan(0);
      expect(ind.l5_update_rule.trim().length).toBeGreaterThan(0);
      expect(ind.required_eviden.length).toBeGreaterThan(0);
      expect(ind.regulatory_refs.length).toBeGreaterThan(0);

      if (ind.domain_id === 2) {
        expect(ind.l4_annual_rule.toLowerCase()).toContain(
          "minimal 1 (satu) kali dalam setahun",
        );
      }

      if (ind.domain_id === 4) {
        const aspectCode = ind.indicator_code.split(".").slice(0, 2).join(".");
        domain4AspectWeights.set(aspectCode, ind.aspect_weight);
      }
    }

    const totalDomainWeight = Array.from(domainWeightsSeen.values()).reduce(
      (sum, weight) => sum + weight,
      0,
    );
    expect(totalDomainWeight).toBe(100);

    expect(domain4AspectWeights.get("4.1")).toBe(35);
    expect(domain4AspectWeights.get("4.2")).toBe(30);
    expect(domain4AspectWeights.get("4.3")).toBe(35);
    expect(
      (domain4AspectWeights.get("4.1") ?? 0) +
        (domain4AspectWeights.get("4.2") ?? 0) +
        (domain4AspectWeights.get("4.3") ?? 0),
    ).toBe(100);
  });

  it("defines 15 unique misconceptions M-01..M-15 with authoritative corrections", () => {
    expect(MISCONCEPTIONS).toHaveLength(15);
    const ids = MISCONCEPTIONS.map((m: MisconceptionRef) => m.misconception_id);
    expect(new Set(ids).size).toBe(15);
    expect([...ids].sort()).toEqual([...EXPECTED_MISCONCEPTION_IDS]);

    for (const item of MISCONCEPTIONS) {
      expect(item.misconception_claim_id.trim().length).toBeGreaterThan(10);
      expect(item.authoritative_correction_id.trim().length).toBeGreaterThan(10);
      expect(item.misconception_claim_id).not.toMatch(/[\u00B7\u2022]/);
      expect(item.authoritative_correction_id).not.toMatch(/[\u00B7\u2022]/);
      expect(item.misconception_claim_id).not.toMatch(/opd-mu/i);
      expect(item.authoritative_correction_id).not.toMatch(/opd-mu/i);
    }
  });

  it("defines plain Bahasa Indonesia 1-sentence operational glossary terms per DEC-016 with zero middots or OPD-mu", () => {
    expect(GLOSSARY_TERMS.length).toBeGreaterThanOrEqual(10);

    for (const entry of GLOSSARY_TERMS as GlossaryTerm[]) {
      expect(entry.term_id.trim().length).toBeGreaterThan(0);
      expect(entry.term.trim().length).toBeGreaterThan(0);
      expect(entry.plain_gloss_id.trim().length).toBeGreaterThan(10);
      expect(entry.regulatory_source.trim().length).toBeGreaterThan(0);

      // Must be a single sentence in plain Bahasa Indonesia (no multi-sentence break)
      expect(entry.plain_gloss_id).not.toMatch(/(?<!\d)[.!?]\s+[A-Z]/);

      // DEC-016 / standing UI string rules: zero middots, zero "OPD-mu"
      expect(entry.term).not.toMatch(/[\u00B7\u2022]/);
      expect(entry.plain_gloss_id).not.toMatch(/[\u00B7\u2022]/);
      expect(entry.term).not.toMatch(/opd-mu/i);
      expect(entry.plain_gloss_id).not.toMatch(/opd-mu/i);
    }
  });

  it("passes validateCurriculumParity() cleanly on canonical SSOT data", () => {
    expect(validateCurriculumParity()).toEqual({ ok: true, errors: [] });
  });

  it("detects conflicting aspect_weight values across indicators sharing the same aspect code", () => {
    expect(validateAspectWeightConsistency(EPSS_INDICATORS)).toEqual({
      ok: true,
      errors: [],
    });

    const mismatched = EPSS_INDICATORS.map((ind) =>
      ind.indicator_code === "2.4.2" ? { ...ind, aspect_weight: 22 } : ind,
    );
    const result = validateAspectWeightConsistency(mismatched);
    expect(result.ok).toBe(false);
    expect(result.errors.length).toBeGreaterThan(0);
    expect(result.errors[0]).toContain("2.4.2");
    expect(result.errors[0]).toContain("2.4");
  });
});
