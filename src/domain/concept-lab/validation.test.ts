import { describe, expect, it } from "vitest";
import {
  DOKUMENTASI_PILOT_LAB,
  METADATA_PILOT_LAB,
  PILOT_CONCEPT_LABS,
  getPilotLabBySlug,
  validateConceptLabDefinition,
} from "@/domain/concept-lab";
import type { ConceptLabDefinition } from "@/domain/concept-lab";

function cloneLab(lab: ConceptLabDefinition): ConceptLabDefinition {
  return JSON.parse(JSON.stringify(lab)) as ConceptLabDefinition;
}

describe("validateConceptLabDefinition", () => {
  it("accepts both real-world pilot labs (metadata-statistik and dokumentasi-proses-data)", () => {
    expect(PILOT_CONCEPT_LABS).toHaveLength(2);
    expect(getPilotLabBySlug("metadata-statistik")).toEqual(METADATA_PILOT_LAB);
    expect(getPilotLabBySlug("dokumentasi-proses-data")).toEqual(DOKUMENTASI_PILOT_LAB);
    expect(getPilotLabBySlug("tidak-ada")).toBeUndefined();

    expect(METADATA_PILOT_LAB.concept.domainId).toBe("sdi");
    expect(DOKUMENTASI_PILOT_LAB.concept.domainId).toBe("proses-bisnis");

    expect(validateConceptLabDefinition(METADATA_PILOT_LAB)).toEqual({ valid: true });
    expect(validateConceptLabDefinition(DOKUMENTASI_PILOT_LAB)).toEqual({ valid: true });
  });

  it("uses OPD and Warkop terminology without generic 'dinas' or em dashes in pilot labs", () => {
    const serialized = JSON.stringify(PILOT_CONCEPT_LABS);
    expect(serialized).not.toContain("\u2014");
    expect(serialized.toLowerCase()).not.toMatch(/\bdinas\b/);
    expect(serialized).toContain("OPD");
    expect(serialized).toContain("Warkop");
  });

  it("rejects invalid Layer 1 concept metadata and estimatedMinutes bounds", () => {
    const emptySlug = cloneLab(METADATA_PILOT_LAB);
    const badSlug = {
      ...emptySlug,
      concept: { ...emptySlug.concept, slug: "   " },
    };
    expect(validateConceptLabDefinition(badSlug).valid).toBe(false);

    const tooLong = {
      ...emptySlug,
      concept: { ...emptySlug.concept, estimatedMinutes: 16 },
    };
    expect(validateConceptLabDefinition(tooLong).valid).toBe(false);

    const fractional = {
      ...emptySlug,
      concept: { ...emptySlug.concept, estimatedMinutes: 3.5 },
    };
    expect(validateConceptLabDefinition(fractional).valid).toBe(false);

    const badDomain = {
      ...emptySlug,
      concept: {
        ...emptySlug.concept,
        domainId: "domain-tidak-valid" as ConceptLabDefinition["concept"]["domainId"],
      },
    };
    expect(validateConceptLabDefinition(badDomain).valid).toBe(false);
  });

  it("rejects empty Layer 2 learningObjective fields", () => {
    const base = cloneLab(METADATA_PILOT_LAB);
    const badObjective: ConceptLabDefinition = {
      ...base,
      learningObjective: {
        ...base.learningObjective,
        opdContext: "",
      },
    };

    const result = validateConceptLabDefinition(badObjective);
    expect(result.valid).toBe(false);
    if (!result.valid) {
      expect(result.errors.some((e) => e.toLowerCase().includes("opdcontext"))).toBe(true);
    }
  });

  it("enforces exact 5 LearningLoop stages in order and formal_concept on understand", () => {
    const base = cloneLab(METADATA_PILOT_LAB);

    const missingStep: ConceptLabDefinition = {
      ...base,
      steps: base.steps.slice(0, 4),
    };
    expect(validateConceptLabDefinition(missingStep).valid).toBe(false);

    const swappedOrder: ConceptLabDefinition = {
      ...base,
      steps: [
        base.steps[1],
        base.steps[0],
        base.steps[2],
        base.steps[3],
        base.steps[4],
      ],
    };
    expect(validateConceptLabDefinition(swappedOrder).valid).toBe(false);

    const wrongUnderstandKind: ConceptLabDefinition = {
      ...base,
      steps: [
        base.steps[0],
        base.steps[1],
        base.steps[2],
        {
          ...base.steps[0],
          id: "step-understand-wrong",
          stage: "understand",
        },
        base.steps[4],
      ],
    };
    expect(validateConceptLabDefinition(wrongUnderstandKind).valid).toBe(false);
  });

  it("rejects duplicate IDs across steps, layers, cases, parameters, options, and items", () => {
    const base = cloneLab(METADATA_PILOT_LAB);
    const dupStepId: ConceptLabDefinition = {
      ...base,
      steps: base.steps.map((step, index) =>
        index === 1 ? { ...step, id: base.steps[0].id } : step,
      ),
    };
    expect(validateConceptLabDefinition(dupStepId).valid).toBe(false);

    const firstStep = base.steps[0];
    if (firstStep.kind !== "reveal") {
      throw new Error("Expected first step of METADATA_PILOT_LAB to be reveal");
    }
    const dupLayerId: ConceptLabDefinition = {
      ...base,
      steps: [
        {
          ...firstStep,
          layers: [
            firstStep.layers[0],
            { ...firstStep.layers[1], id: firstStep.layers[0].id },
            ...firstStep.layers.slice(2),
          ],
        },
        ...base.steps.slice(1),
      ],
    };
    expect(validateConceptLabDefinition(dupLayerId).valid).toBe(false);

    const manipulateStep = base.steps[1];
    if (manipulateStep.kind !== "compare_manipulate" || !manipulateStep.parameters) {
      throw new Error("Expected manipulate step with parameters");
    }
    const dupCaseId: ConceptLabDefinition = {
      ...base,
      steps: [
        base.steps[0],
        {
          ...manipulateStep,
          cases: [
            manipulateStep.cases[0],
            { ...manipulateStep.cases[1], id: manipulateStep.cases[0].id },
          ],
        },
        ...base.steps.slice(2),
      ],
    };
    expect(validateConceptLabDefinition(dupCaseId).valid).toBe(false);

    const dupParamId: ConceptLabDefinition = {
      ...base,
      steps: [
        base.steps[0],
        {
          ...manipulateStep,
          parameters: [
            manipulateStep.parameters[0],
            { ...manipulateStep.parameters[1], id: manipulateStep.parameters[0].id },
          ],
        },
        ...base.steps.slice(2),
      ],
    };
    expect(validateConceptLabDefinition(dupParamId).valid).toBe(false);

    const dupOptionId: ConceptLabDefinition = {
      ...base,
      steps: [
        base.steps[0],
        {
          ...manipulateStep,
          options: [
            manipulateStep.options[0],
            { ...manipulateStep.options[1], id: manipulateStep.options[0].id },
            ...manipulateStep.options.slice(2),
          ],
        },
        ...base.steps.slice(2),
      ],
    };
    expect(validateConceptLabDefinition(dupOptionId).valid).toBe(false);

    const diagnoseStep = base.steps[4];
    if (diagnoseStep.kind !== "diagnose") {
      throw new Error("Expected diagnose step");
    }
    const dupItemId: ConceptLabDefinition = {
      ...base,
      steps: [
        ...base.steps.slice(0, 4),
        {
          ...diagnoseStep,
          items: [
            diagnoseStep.items[0],
            { ...diagnoseStep.items[1], id: diagnoseStep.items[0].id },
            ...diagnoseStep.items.slice(2),
          ],
        },
      ],
    };
    expect(validateConceptLabDefinition(dupItemId).valid).toBe(false);
  });

  it("validates reveal requiredRevealCount bounds and layer count", () => {
    const base = cloneLab(METADATA_PILOT_LAB);
    const revealStep = base.steps[0];
    if (revealStep.kind !== "reveal") {
      throw new Error("Expected reveal step");
    }

    const tooHighRequired: ConceptLabDefinition = {
      ...base,
      steps: [
        {
          ...revealStep,
          requiredRevealCount: revealStep.layers.length + 1,
        },
        ...base.steps.slice(1),
      ],
    };
    expect(validateConceptLabDefinition(tooHighRequired).valid).toBe(false);

    const tooFewLayers: ConceptLabDefinition = {
      ...base,
      steps: [
        {
          ...revealStep,
          layers: [revealStep.layers[0]],
          requiredRevealCount: 1,
        },
        ...base.steps.slice(1),
      ],
    };
    expect(validateConceptLabDefinition(tooFewLayers).valid).toBe(false);
  });

  it("validates compare_manipulate cases, options, correct count, and parameters for manipulate", () => {
    const base = cloneLab(METADATA_PILOT_LAB);
    const manipulateStep = base.steps[1];
    if (manipulateStep.kind !== "compare_manipulate") {
      throw new Error("Expected compare_manipulate step");
    }

    const noParams: ConceptLabDefinition = {
      ...base,
      steps: [
        base.steps[0],
        {
          ...manipulateStep,
          parameters: [],
        },
        ...base.steps.slice(2),
      ],
    };
    expect(validateConceptLabDefinition(noParams).valid).toBe(false);

    const noCorrectOption: ConceptLabDefinition = {
      ...base,
      steps: [
        base.steps[0],
        {
          ...manipulateStep,
          options: manipulateStep.options.map((o) => ({ ...o, isCorrect: false })),
        },
        ...base.steps.slice(2),
      ],
    };
    expect(validateConceptLabDefinition(noCorrectOption).valid).toBe(false);

    const emptyFeedback: ConceptLabDefinition = {
      ...base,
      steps: [
        base.steps[0],
        {
          ...manipulateStep,
          options: manipulateStep.options.map((o, idx) =>
            idx === 0 ? { ...o, conceptualFeedback: "   " } : o,
          ),
        },
        ...base.steps.slice(2),
      ],
    };
    expect(validateConceptLabDefinition(emptyFeedback).valid).toBe(false);
  });

  it("validates diagnose defect counts and formal_concept fields", () => {
    const base = cloneLab(DOKUMENTASI_PILOT_LAB);
    const diagnoseStep = base.steps[4];
    if (diagnoseStep.kind !== "diagnose") {
      throw new Error("Expected diagnose step");
    }

    const mismatchDefectCount: ConceptLabDefinition = {
      ...base,
      steps: [
        ...base.steps.slice(0, 4),
        {
          ...diagnoseStep,
          requiredDefectCount: diagnoseStep.requiredDefectCount + 1,
        },
      ],
    };
    expect(validateConceptLabDefinition(mismatchDefectCount).valid).toBe(false);

    const understandStep = base.steps[3];
    if (understandStep.kind !== "formal_concept") {
      throw new Error("Expected formal_concept step");
    }

    const emptyTerm: ConceptLabDefinition = {
      ...base,
      steps: [
        ...base.steps.slice(0, 3),
        {
          ...understandStep,
          term: "",
        },
        base.steps[4],
      ],
    };
    expect(validateConceptLabDefinition(emptyTerm).valid).toBe(false);

    const zeroDefects: ConceptLabDefinition = {
      ...base,
      steps: [
        ...base.steps.slice(0, 4),
        {
          ...diagnoseStep,
          items: diagnoseStep.items.map((item) => ({ ...item, isDefect: false })),
          requiredDefectCount: 0,
        },
      ],
    };
    expect(validateConceptLabDefinition(zeroDefects).valid).toBe(false);
  });

  it("rejects unknown runtime step.kind via switch default guard", () => {
    const base = cloneLab(METADATA_PILOT_LAB);
    const unknownKindDef = {
      ...base,
      steps: [
        {
          id: "step-unknown-kind",
          stage: "trigger",
          kind: "construct_unknown",
          archetype: "construct",
        } as unknown as ConceptLabDefinition["steps"][number],
        ...base.steps.slice(1),
      ],
    } satisfies ConceptLabDefinition;

    const result = validateConceptLabDefinition(unknownKindDef);
    expect(result.valid).toBe(false);
    if (!result.valid) {
      expect(result.errors.some((e) => e.includes("step.kind") || e.includes(".kind"))).toBe(true);
    }
  });

  it("rejects any Unicode em dash (\\u2014) in user-facing text", () => {
    const base = cloneLab(METADATA_PILOT_LAB);
    const withEmDash: ConceptLabDefinition = {
      ...base,
      concept: {
        ...base.concept,
        summary: "Penjelasan dengan tanda baca terlarang \u2014 em dash.",
      },
    };

    const result = validateConceptLabDefinition(withEmDash);
    expect(result.valid).toBe(false);
    if (!result.valid) {
      expect(result.errors.some((e) => e.toLowerCase().includes("em dash"))).toBe(true);
    }
  });
});
