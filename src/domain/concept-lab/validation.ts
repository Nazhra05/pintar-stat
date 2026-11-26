import { EPSS_DOMAINS } from "@/domain/curriculum/epss-domains";
import {
  INITIAL_LAB_ARCHETYPES,
  LEARNING_LOOP_STAGES,
  type ConceptLabDefinition,
  type ConceptLabStep,
} from "@/domain/concept-lab/types";

export type ConceptLabValidationResult =
  | { readonly valid: true }
  | { readonly valid: false; readonly errors: readonly string[] };

const VALID_DOMAIN_IDS = new Set<string>(EPSS_DOMAINS.map((domain) => domain.id));
const VALID_INITIAL_ARCHETYPES = new Set<string>(INITIAL_LAB_ARCHETYPES);

function isNonEmpty(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function registerUniqueId(
  seen: Set<string>,
  id: unknown,
  label: string,
  errors: string[],
): void {
  if (!isNonEmpty(id)) {
    errors.push(`${label} ID must be a non-empty string.`);
    return;
  }
  if (seen.has(id)) {
    errors.push(`Duplicate ${label} ID "${id}" is not allowed.`);
    return;
  }
  seen.add(id);
}

function collectEmDashErrors(value: unknown, path: string, errors: string[]): void {
  if (typeof value === "string") {
    if (value.includes("\u2014")) {
      errors.push(`Em dash (\\u2014) is forbidden in user-facing text at ${path}.`);
    }
    return;
  }

  if (Array.isArray(value)) {
    value.forEach((item, index) => {
      collectEmDashErrors(item, `${path}[${index}]`, errors);
    });
    return;
  }

  if (value !== null && typeof value === "object") {
    for (const [key, nested] of Object.entries(value as Record<string, unknown>)) {
      collectEmDashErrors(nested, `${path}.${key}`, errors);
    }
  }
}

function validateStepPayload(
  step: ConceptLabStep,
  prefix: string,
  seenIds: {
    layers: Set<string>;
    cases: Set<string>;
    parameters: Set<string>;
    options: Set<string>;
    items: Set<string>;
  },
  errors: string[],
): void {
  switch (step.kind) {
    case "reveal": {
      if (step.archetype !== "reveal") {
        errors.push(`${prefix}: reveal step must have archetype "reveal".`);
      }
      if (!isNonEmpty(step.headline)) errors.push(`${prefix}.headline must be non-empty.`);
      if (!isNonEmpty(step.prompt)) errors.push(`${prefix}.prompt must be non-empty.`);
      if (!isNonEmpty(step.synthesisNote)) {
        errors.push(`${prefix}.synthesisNote must be non-empty.`);
      }
      if (!isNonEmpty(step.baseArtifact?.title)) {
        errors.push(`${prefix}.baseArtifact.title must be non-empty.`);
      }
      if (!Array.isArray(step.baseArtifact?.rawPreview) || step.baseArtifact.rawPreview.length < 1) {
        errors.push(`${prefix}.baseArtifact.rawPreview must have at least 1 row.`);
      } else {
        step.baseArtifact.rawPreview.forEach((row, rIdx) => {
          if (!isNonEmpty(row.label) || !isNonEmpty(row.value)) {
            errors.push(`${prefix}.baseArtifact.rawPreview[${rIdx}] label and value must be non-empty.`);
          }
        });
      }
      if (!Array.isArray(step.layers) || step.layers.length < 2) {
        errors.push(`${prefix}.layers must contain at least 2 layers.`);
      } else {
        step.layers.forEach((layer, lIdx) => {
          registerUniqueId(seenIds.layers, layer.id, `${prefix}.layers[${lIdx}]`, errors);
          if (!isNonEmpty(layer.label)) {
            errors.push(`${prefix}.layers[${lIdx}].label must be non-empty.`);
          }
          if (!isNonEmpty(layer.revealedValue)) {
            errors.push(`${prefix}.layers[${lIdx}].revealedValue must be non-empty.`);
          }
          if (!isNonEmpty(layer.impactExplanation)) {
            errors.push(`${prefix}.layers[${lIdx}].impactExplanation must be non-empty.`);
          }
        });
        if (
          !Number.isInteger(step.requiredRevealCount) ||
          step.requiredRevealCount < 1 ||
          step.requiredRevealCount > step.layers.length
        ) {
          errors.push(
            `${prefix}.requiredRevealCount must be an integer between 1 and layers.length (${step.layers.length}).`,
          );
        }
      }
      break;
    }

    case "compare_manipulate": {
      if (step.archetype !== "compare" && step.archetype !== "manipulate") {
        errors.push(`${prefix}: compare_manipulate step must have archetype "compare" or "manipulate".`);
      }
      if (!isNonEmpty(step.headline)) errors.push(`${prefix}.headline must be non-empty.`);
      if (!isNonEmpty(step.prompt)) errors.push(`${prefix}.prompt must be non-empty.`);
      if (!isNonEmpty(step.question)) errors.push(`${prefix}.question must be non-empty.`);

      if (!Array.isArray(step.cases) || step.cases.length < 2) {
        errors.push(`${prefix}.cases must contain at least 2 comparison cases.`);
      } else {
        step.cases.forEach((c, cIdx) => {
          registerUniqueId(seenIds.cases, c.id, `${prefix}.cases[${cIdx}]`, errors);
          if (!isNonEmpty(c.title)) errors.push(`${prefix}.cases[${cIdx}].title must be non-empty.`);
          if (!isNonEmpty(c.caption)) errors.push(`${prefix}.cases[${cIdx}].caption must be non-empty.`);
          if (!Array.isArray(c.rows) || c.rows.length < 1) {
            errors.push(`${prefix}.cases[${cIdx}].rows must contain at least 1 row.`);
          } else {
            for (let rIdx = 0; rIdx < c.rows.length; rIdx += 1) {
              const row = c.rows[rIdx];
              if (!isNonEmpty(row?.label) || !isNonEmpty(row?.value)) {
                errors.push(`${prefix}.cases[${cIdx}].rows[${rIdx}] label and value must be non-empty.`);
              }
            }
          }
        });
      }

      if (step.archetype === "manipulate") {
        if (!Array.isArray(step.parameters) || step.parameters.length < 1) {
          errors.push(`${prefix}.parameters must contain at least 1 parameter when archetype is "manipulate".`);
        }
      }

      if (Array.isArray(step.parameters)) {
        step.parameters.forEach((param, pIdx) => {
          registerUniqueId(seenIds.parameters, param.id, `${prefix}.parameters[${pIdx}]`, errors);
          if (!isNonEmpty(param.label)) errors.push(`${prefix}.parameters[${pIdx}].label must be non-empty.`);
          if (!isNonEmpty(param.offLabel)) errors.push(`${prefix}.parameters[${pIdx}].offLabel must be non-empty.`);
          if (!isNonEmpty(param.onLabel)) errors.push(`${prefix}.parameters[${pIdx}].onLabel must be non-empty.`);
          if (!isNonEmpty(param.effectLabel)) {
            errors.push(`${prefix}.parameters[${pIdx}].effectLabel must be non-empty.`);
          }
          if (!isNonEmpty(param.effectExplanation)) {
            errors.push(`${prefix}.parameters[${pIdx}].effectExplanation must be non-empty.`);
          }
        });
      }

      if (!Array.isArray(step.options) || step.options.length < 2) {
        errors.push(`${prefix}.options must contain at least 2 options.`);
      } else {
        let correctCount = 0;
        step.options.forEach((option, oIdx) => {
          registerUniqueId(seenIds.options, option.id, `${prefix}.options[${oIdx}]`, errors);
          if (!isNonEmpty(option.label)) errors.push(`${prefix}.options[${oIdx}].label must be non-empty.`);
          if (!isNonEmpty(option.conceptualFeedback)) {
            errors.push(`${prefix}.options[${oIdx}].conceptualFeedback must be non-empty.`);
          }
          if (!isNonEmpty(option.consequenceSummary)) {
            errors.push(`${prefix}.options[${oIdx}].consequenceSummary must be non-empty.`);
          }
          if (option.isCorrect) correctCount += 1;
        });
        if (correctCount < 1) {
          errors.push(`${prefix}.options must have at least 1 correct option.`);
        }
      }
      break;
    }

    case "diagnose": {
      if (step.archetype !== "diagnose") {
        errors.push(`${prefix}: diagnose step must have archetype "diagnose".`);
      }
      if (!isNonEmpty(step.headline)) errors.push(`${prefix}.headline must be non-empty.`);
      if (!isNonEmpty(step.prompt)) errors.push(`${prefix}.prompt must be non-empty.`);
      if (!isNonEmpty(step.artifactTitle)) {
        errors.push(`${prefix}.artifactTitle must be non-empty.`);
      }
      if (!isNonEmpty(step.artifactSubtitle)) {
        errors.push(`${prefix}.artifactSubtitle must be non-empty.`);
      }
      if (!isNonEmpty(step.resolutionSummary)) {
        errors.push(`${prefix}.resolutionSummary must be non-empty.`);
      }

      if (!Array.isArray(step.items) || step.items.length < 2) {
        errors.push(`${prefix}.items must contain at least 2 items.`);
      } else {
        let actualDefectCount = 0;
        step.items.forEach((item, iIdx) => {
          registerUniqueId(seenIds.items, item.id, `${prefix}.items[${iIdx}]`, errors);
          if (!isNonEmpty(item.field)) errors.push(`${prefix}.items[${iIdx}].field must be non-empty.`);
          if (!isNonEmpty(item.value)) errors.push(`${prefix}.items[${iIdx}].value must be non-empty.`);
          if (!isNonEmpty(item.conceptualFeedback)) {
            errors.push(`${prefix}.items[${iIdx}].conceptualFeedback must be non-empty.`);
          }
          if (item.isDefect) actualDefectCount += 1;
        });

        if (actualDefectCount <= 0) {
          errors.push(`${prefix}.items must contain at least 1 defect item.`);
        }
        if (step.requiredDefectCount !== actualDefectCount) {
          errors.push(
            `${prefix}.requiredDefectCount (${step.requiredDefectCount}) must equal actual defect count (${actualDefectCount}).`,
          );
        }
      }
      break;
    }

    case "formal_concept": {
      if (step.archetype !== "formal") {
        errors.push(`${prefix}: formal_concept step must have archetype "formal".`);
      }
      if (!isNonEmpty(step.headline)) errors.push(`${prefix}.headline must be non-empty.`);
      if (!isNonEmpty(step.term)) errors.push(`${prefix}.term must be non-empty.`);
      if (!isNonEmpty(step.plainDefinition)) {
        errors.push(`${prefix}.plainDefinition must be non-empty.`);
      }
      if (!isNonEmpty(step.opdDocumentationAnchor)) {
        errors.push(`${prefix}.opdDocumentationAnchor must be non-empty.`);
      }
      if (!Array.isArray(step.keyTakeaways) || step.keyTakeaways.length < 2) {
        errors.push(`${prefix}.keyTakeaways must contain at least 2 takeaways.`);
      } else {
        step.keyTakeaways.forEach((takeaway, tIdx) => {
          if (!isNonEmpty(takeaway)) {
            errors.push(`${prefix}.keyTakeaways[${tIdx}] must be non-empty.`);
          }
        });
      }
      break;
    }

    default: {
      const unknownKind = String((step as { kind?: unknown }).kind);
      errors.push(`${prefix}.kind "${unknownKind}" is not a supported Concept Lab step kind.`);
      break;
    }
  }
}

/** Validates a 4-layer ConceptLabDefinition against strict domain and pedagogy invariants. */
export function validateConceptLabDefinition(
  definition: ConceptLabDefinition,
): ConceptLabValidationResult {
  const errors: string[] = [];

  // Layer 1: Concept metadata
  if (!isNonEmpty(definition.concept?.id)) errors.push("concept.id must be non-empty.");
  if (!isNonEmpty(definition.concept?.slug)) errors.push("concept.slug must be non-empty.");
  if (!isNonEmpty(definition.concept?.title)) errors.push("concept.title must be non-empty.");
  if (!isNonEmpty(definition.concept?.summary)) errors.push("concept.summary must be non-empty.");
  if (!VALID_DOMAIN_IDS.has(definition.concept?.domainId)) {
    errors.push(`concept.domainId "${String(definition.concept?.domainId)}" is not a valid EPSS domain.`);
  }
  const minutes = definition.concept?.estimatedMinutes;
  if (!Number.isInteger(minutes) || minutes < 1 || minutes > 15) {
    errors.push("concept.estimatedMinutes must be a finite integer between 1 and 15.");
  }

  // Layer 2: Learning objective
  if (!isNonEmpty(definition.learningObjective?.actionVerb)) {
    errors.push("learningObjective.actionVerb must be non-empty.");
  }
  if (!isNonEmpty(definition.learningObjective?.statement)) {
    errors.push("learningObjective.statement must be non-empty.");
  }
  if (!isNonEmpty(definition.learningObjective?.opdContext)) {
    errors.push("learningObjective.opdContext must be non-empty.");
  }

  // Layer 3: Primary archetype
  if (!VALID_INITIAL_ARCHETYPES.has(definition.primaryArchetype)) {
    errors.push(`primaryArchetype "${String(definition.primaryArchetype)}" is not supported.`);
  }

  // Layer 4: Exact 5 LearningLoop steps in order
  if (!Array.isArray(definition.steps) || definition.steps.length !== LEARNING_LOOP_STAGES.length) {
    errors.push(`steps must contain exactly ${LEARNING_LOOP_STAGES.length} ordered LearningLoop steps.`);
  } else {
    const seenStepIds = new Set<string>();
    const seenIds = {
      layers: new Set<string>(),
      cases: new Set<string>(),
      parameters: new Set<string>(),
      options: new Set<string>(),
      items: new Set<string>(),
    };

    definition.steps.forEach((step, index) => {
      const expectedStage = LEARNING_LOOP_STAGES[index];
      const prefix = `steps[${index}]`;

      registerUniqueId(seenStepIds, step.id, `${prefix}.step`, errors);

      if (step.stage !== expectedStage) {
        errors.push(
          `${prefix}.stage must be "${expectedStage}" (found "${String(step.stage)}").`,
        );
      }

      if (expectedStage === "understand" && step.kind !== "formal_concept") {
        errors.push(`${prefix} ("understand") must use kind "formal_concept".`);
      }
      if (expectedStage !== "understand" && step.kind === "formal_concept") {
        errors.push(`${prefix} ("${expectedStage}") cannot use kind "formal_concept".`);
      }

      validateStepPayload(step, prefix, seenIds, errors);
    });
  }

  // Anti-em-dash guard across all user-facing strings
  collectEmDashErrors(definition, "definition", errors);

  return errors.length === 0 ? { valid: true } : { valid: false, errors };
}
