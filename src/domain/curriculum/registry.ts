import { EPSS_INDICATORS } from "@/domain/curriculum/epss-indicators";
import {
  GLOSSARY_TERMS,
  MISCONCEPTIONS,
} from "@/domain/curriculum/misconceptions-and-glossary";
import {
  LEARNING_MODULES,
  LEARNING_OBJECTIVES,
} from "@/domain/curriculum/modules-and-los";
import type { EPSSIndicatorRef, ValidationResult } from "@/domain/curriculum/types";

export {
  EPSS_INDICATORS,
  GLOSSARY_TERMS,
  LEARNING_MODULES,
  LEARNING_OBJECTIVES,
  MISCONCEPTIONS,
};

const EXPECTED_DOMAIN_WEIGHTS: Readonly<Record<number, number>> = {
  1: 28,
  2: 24,
  3: 19,
  4: 17,
  5: 12,
};

const EXPECTED_JOB_AIDS = [
  "JA-01",
  "JA-02",
  "JA-03",
  "JA-04",
  "JA-05",
  "JA-06",
  "JA-07",
  "JA-08",
] as const;

function checkStandingCopyHygiene(
  label: string,
  text: string,
  errors: string[],
): void {
  if (/[\u00B7\u2022]/.test(text)) {
    errors.push(`${label} contains disallowed middot.`);
  }
  if (/opd-mu/i.test(text)) {
    errors.push(`${label} contains disallowed 'OPD-mu'.`);
  }
}

/**
 * Verifies that indicators sharing an aspect code declare identical
 * aspect_weight values and that each domain's aspect weights sum to 100.
 */
export function validateAspectWeightConsistency(
  indicators: readonly EPSSIndicatorRef[],
): ValidationResult {
  const errors: string[] = [];
  const aspectWeightsByDomain = new Map<number, Map<string, number>>();

  for (const ind of indicators) {
    const aspectCode = ind.indicator_code.split(".").slice(0, 2).join(".");
    const domainAspects =
      aspectWeightsByDomain.get(ind.domain_id) ?? new Map<string, number>();

    if (domainAspects.has(aspectCode)) {
      const existingWeight = domainAspects.get(aspectCode)!;
      if (existingWeight !== ind.aspect_weight) {
        errors.push(
          `Indicator ${ind.indicator_code} aspect_weight ${ind.aspect_weight} conflicts with aspect ${aspectCode} weight ${existingWeight}.`,
        );
      }
    } else {
      domainAspects.set(aspectCode, ind.aspect_weight);
      aspectWeightsByDomain.set(ind.domain_id, domainAspects);
    }
  }

  for (const [domainId, aspectMap] of aspectWeightsByDomain.entries()) {
    const aspectSum = Array.from(aspectMap.values()).reduce(
      (sum, weight) => sum + weight,
      0,
    );
    if (aspectSum !== 100) {
      errors.push(`Domain ${domainId} aspect weights sum to ${aspectSum}, expected 100.`);
    }
  }

  return { ok: errors.length === 0, errors };
}

/**
 * Verifies canonical curriculum SSOT parity across all 7 modules, 19 learning
 * objectives, 38 EPSS indicators, 15 misconceptions, 8 job aids, and plain
 * Bahasa Indonesia glossary terms.
 */
export function validateCurriculumParity(): ValidationResult {
  const errors: string[] = [];

  if (LEARNING_MODULES.length !== 7) {
    errors.push(`Expected 7 modules, found ${LEARNING_MODULES.length}.`);
  }

  for (const mod of LEARNING_MODULES) {
    checkStandingCopyHygiene(`${mod.module_id} title_id`, mod.title_id, errors);
  }

  if (EPSS_INDICATORS.length !== 38) {
    errors.push(`Expected 38 EPSS indicators, found ${EPSS_INDICATORS.length}.`);
  }

  const epssCodes = new Set(EPSS_INDICATORS.map((ind) => ind.indicator_code));
  if (epssCodes.size !== 38) {
    errors.push(`Expected 38 unique EPSS indicator codes, found ${epssCodes.size}.`);
  }

  const domainWeightsSeen = new Map<number, number>();

  for (const ind of EPSS_INDICATORS) {
    const expectedWeight = EXPECTED_DOMAIN_WEIGHTS[ind.domain_id];
    if (ind.domain_weight !== expectedWeight) {
      errors.push(
        `Indicator ${ind.indicator_code} domain_weight ${ind.domain_weight} !== ${expectedWeight}.`,
      );
    }
    domainWeightsSeen.set(ind.domain_id, ind.domain_weight);

    const indicatorStrings = [
      ind.official_name_id,
      ind.l3_rule,
      ind.l4_annual_rule,
      ind.l5_update_rule,
      ...ind.required_eviden,
      ...ind.regulatory_refs,
    ];
    for (const text of indicatorStrings) {
      checkStandingCopyHygiene(`Indicator ${ind.indicator_code}`, text, errors);
    }

    if (
      ind.domain_id === 2 &&
      !ind.l4_annual_rule.toLowerCase().includes("minimal 1 (satu) kali dalam setahun")
    ) {
      errors.push(
        `Domain 2 indicator ${ind.indicator_code} missing mandatory 'minimal 1 (satu) kali dalam setahun' rule.`,
      );
    }

    if (ind.required_eviden.length === 0 || ind.regulatory_refs.length === 0) {
      errors.push(
        `Indicator ${ind.indicator_code} must declare non-empty required_eviden and regulatory_refs.`,
      );
    }
  }

  const totalDomainWeight = Array.from(domainWeightsSeen.values()).reduce(
    (sum, weight) => sum + weight,
    0,
  );
  if (totalDomainWeight !== 100) {
    errors.push(`Domain weights sum to ${totalDomainWeight}, expected 100.`);
  }

  errors.push(...validateAspectWeightConsistency(EPSS_INDICATORS).errors);

  if (MISCONCEPTIONS.length !== 15) {
    errors.push(`Expected 15 misconceptions, found ${MISCONCEPTIONS.length}.`);
  }
  const misconceptionIds = new Set(
    MISCONCEPTIONS.map((item) => item.misconception_id),
  );
  if (misconceptionIds.size !== 15) {
    errors.push(`Expected 15 unique misconceptions, found ${misconceptionIds.size}.`);
  }
  for (const item of MISCONCEPTIONS) {
    if (
      /[\u00B7\u2022]/.test(item.misconception_claim_id) ||
      /[\u00B7\u2022]/.test(item.authoritative_correction_id)
    ) {
      errors.push(`${item.misconception_id} contains disallowed middot.`);
    }
    if (
      /opd-mu/i.test(item.misconception_claim_id) ||
      /opd-mu/i.test(item.authoritative_correction_id)
    ) {
      errors.push(`${item.misconception_id} contains disallowed 'OPD-mu'.`);
    }
  }

  if (LEARNING_OBJECTIVES.length !== 19) {
    errors.push(`Expected 19 learning objectives, found ${LEARNING_OBJECTIVES.length}.`);
  }

  const loIds = new Set<string>();
  const coveredEpss = new Set<string>();
  const coveredMisconceptions = new Set<string>();
  const coveredJobAids = new Set<string>();

  for (const lo of LEARNING_OBJECTIVES) {
    loIds.add(lo.lo_id);

    if (/[\u00B7\u2022]/.test(lo.competency_statement_id)) {
      errors.push(`${lo.lo_id} competency_statement_id contains disallowed middot.`);
    }
    if (/opd-mu/i.test(lo.competency_statement_id)) {
      errors.push(`${lo.lo_id} competency_statement_id contains disallowed 'OPD-mu'.`);
    }

    for (const code of lo.mapped_epss_codes) {
      if (!epssCodes.has(code)) {
        errors.push(`${lo.lo_id} references unknown EPSS code '${code}'.`);
      }
      coveredEpss.add(code);
    }

    for (const mId of lo.mapped_misconceptions) {
      if (!misconceptionIds.has(mId)) {
        errors.push(`${lo.lo_id} references unknown misconception '${mId}'.`);
      }
      coveredMisconceptions.add(mId);
    }

    for (const jaId of lo.linked_job_aids) {
      if (!EXPECTED_JOB_AIDS.includes(jaId as (typeof EXPECTED_JOB_AIDS)[number])) {
        errors.push(`${lo.lo_id} references unknown job aid '${jaId}'.`);
      }
      coveredJobAids.add(jaId);
    }
  }

  if (loIds.size !== 19) {
    errors.push(`Expected 19 unique LO IDs, found ${loIds.size}.`);
  }
  if (coveredEpss.size !== 38) {
    errors.push(`LOs cover ${coveredEpss.size}/38 EPSS indicators.`);
  }
  if (coveredMisconceptions.size !== 15) {
    errors.push(`LOs cover ${coveredMisconceptions.size}/15 misconceptions.`);
  }
  if (coveredJobAids.size !== 8) {
    errors.push(`LOs cover ${coveredJobAids.size}/8 job aids.`);
  }

  if (GLOSSARY_TERMS.length < 10) {
    errors.push(`Expected >= 10 glossary terms, found ${GLOSSARY_TERMS.length}.`);
  }
  for (const entry of GLOSSARY_TERMS) {
    if (/(?<!\d)[.!?]\s+[A-Z]/.test(entry.plain_gloss_id)) {
      errors.push(`${entry.term_id} plain_gloss_id must be a single sentence.`);
    }
    if (
      /[\u00B7\u2022]/.test(entry.term) ||
      /[\u00B7\u2022]/.test(entry.plain_gloss_id)
    ) {
      errors.push(`${entry.term_id} contains disallowed middot.`);
    }
    if (/opd-mu/i.test(entry.term) || /opd-mu/i.test(entry.plain_gloss_id)) {
      errors.push(`${entry.term_id} contains disallowed 'OPD-mu'.`);
    }
  }

  return { ok: errors.length === 0, errors };
}
