export const NEW_COLLECTION_CHOICE_ID = "new-collection";

export interface ShelfDatasetItem {
  readonly id: string;
  readonly title: string;
  readonly source: string;
  readonly scope: string;
  readonly period: string;
}

export interface DataShelfInlineTerm {
  readonly term: string;
  readonly meaning: string;
}

export interface DataShelfBeat1Spec {
  readonly kind: "data-shelf-collision";
  readonly office: string;
  readonly planTitle: string;
  readonly costLabel: string;
  readonly timeLabel: string;
  readonly actionLabel: string;
  readonly collisionSource: string;
  readonly collisionTitle: string;
  readonly wasteSummary: string;
  readonly inlineTerm: DataShelfInlineTerm;
}

export interface DataShelfBeat1Evaluation {
  readonly triggered: boolean;
  readonly status: "planned" | "collision";
  readonly wasteHighlight: string | null;
  readonly collisionBanner: string | null;
  readonly inlineTerm: DataShelfInlineTerm | null;
}

export interface DataShelfBeat2Spec {
  readonly kind: "data-shelf-guided";
  readonly prompt: string;
  readonly shelfItems: readonly ShelfDatasetItem[];
  readonly requestOffice: string;
  readonly requestTitle: string;
  readonly expectedChoiceId: string;
  readonly newCollectionLabel: string;
  readonly matchedMessage: string;
  readonly savingsBadge: string;
  readonly mismatchFeedbackByChoice: Readonly<Record<string, string>>;
  readonly inlineTerm?: DataShelfInlineTerm;
}

export interface ShelfMatchEvaluation {
  readonly valid: boolean;
  readonly matched: boolean;
  readonly choiceId: string;
  readonly feedback: string;
  readonly savingsBadge: string | null;
  readonly matchedShelfItemId: string | null;
}

export interface DataShelfPracticeCase {
  readonly id: string;
  readonly office: string;
  readonly proposalText: string;
  readonly scopeNote?: string;
  readonly expectedAction: "use-official" | "new-collection";
  readonly expectedShelfItemId: string | null;
  readonly estimatedCostJuta: number;
  readonly estimatedWeeks: number;
  readonly correctFeedback: string;
  readonly wrongActionFeedback: string;
  readonly wrongShelfFeedback: Readonly<Record<string, string>>;
}

export interface DataShelfBeat3Spec {
  readonly kind: "data-shelf-matcher";
  readonly shelfTitle: string;
  readonly shelfItems: readonly ShelfDatasetItem[];
  readonly cases: readonly DataShelfPracticeCase[];
  readonly newCollectionButtonLabel: string;
}

export interface ShelfCaseEvaluation {
  readonly valid: boolean;
  readonly isCorrect: boolean;
  readonly caseId: string;
  readonly choiceId: string;
  readonly action: "use-official" | "new-collection" | "none";
  readonly feedback: string;
  readonly savedCostJuta: number;
  readonly savedWeeks: number;
  readonly matchedShelfItemId: string | null;
}

export interface ShelfPracticeSummary {
  readonly solvedCount: number;
  readonly totalCases: number;
  readonly allSolved: boolean;
  readonly savedCostJuta: number;
  readonly savedWeeks: number;
  readonly reusedCount: number;
  readonly newCollectionsCount: number;
  readonly mistakeCount: number;
}

/**
 * Simulates Beat 1 collision check when an OPD clicks Jalankan Rencana
 * against an already-published official dataset.
 */
export function evaluateBeat1Collision(
  spec: DataShelfBeat1Spec,
  triggered: boolean,
): DataShelfBeat1Evaluation {
  if (!triggered) {
    return {
      triggered: false,
      status: "planned",
      wasteHighlight: null,
      collisionBanner: null,
      inlineTerm: null,
    };
  }

  return {
    triggered: true,
    status: "collision",
    wasteHighlight: spec.wasteSummary,
    collisionBanner: spec.collisionTitle,
    inlineTerm: spec.inlineTerm,
  };
}

/**
 * Evaluates Beat 2 guided shelf cross-check against a 2-item official shelf.
 */
export function evaluateShelfMatch(
  spec: DataShelfBeat2Spec,
  choiceId: string,
): ShelfMatchEvaluation {
  if (!choiceId) {
    return {
      valid: false,
      matched: false,
      choiceId: "",
      feedback: "Pilih salah satu data di rak atau opsi pendataan baru.",
      savingsBadge: null,
      matchedShelfItemId: null,
    };
  }

  if (choiceId === spec.expectedChoiceId) {
    return {
      valid: true,
      matched: true,
      choiceId,
      feedback: spec.matchedMessage,
      savingsBadge: spec.savingsBadge,
      matchedShelfItemId:
        choiceId === NEW_COLLECTION_CHOICE_ID ? null : choiceId,
    };
  }

  return {
    valid: true,
    matched: false,
    choiceId,
    feedback:
      spec.mismatchFeedbackByChoice[choiceId] ??
      "Pilihan belum cocok dengan kebutuhan di kartu. Periksa kembali topik dan cakupannya.",
    savingsBadge: null,
    matchedShelfItemId: null,
  };
}

/**
 * Evaluates a single Beat 3 incoming OPD proposal against the official shelf
 * or new-collection routing decision.
 */
export function evaluatePracticeCaseDecision(
  spec: DataShelfBeat3Spec,
  caseId: string,
  choiceId: string,
): ShelfCaseEvaluation {
  const caseItem = spec.cases.find((item) => item.id === caseId);
  if (!caseItem || !choiceId) {
    return {
      valid: false,
      isCorrect: false,
      caseId,
      choiceId,
      action: "none",
      feedback: "Pilih data di rak atau tentukan pendataan baru terlebih dahulu.",
      savedCostJuta: 0,
      savedWeeks: 0,
      matchedShelfItemId: null,
    };
  }

  const isNewCollectionChoice = choiceId === NEW_COLLECTION_CHOICE_ID;
  const shelfItemExists = spec.shelfItems.some((item) => item.id === choiceId);
  if (!isNewCollectionChoice && !shelfItemExists) {
    return {
      valid: false,
      isCorrect: false,
      caseId,
      choiceId,
      action: "none",
      feedback: "Pilihan rak tidak dikenali.",
      savedCostJuta: 0,
      savedWeeks: 0,
      matchedShelfItemId: null,
    };
  }

  if (caseItem.expectedAction === "use-official") {
    if (choiceId === caseItem.expectedShelfItemId) {
      return {
        valid: true,
        isCorrect: true,
        caseId,
        choiceId,
        action: "use-official",
        feedback: caseItem.correctFeedback,
        savedCostJuta: caseItem.estimatedCostJuta,
        savedWeeks: caseItem.estimatedWeeks,
        matchedShelfItemId: choiceId,
      };
    }

    return {
      valid: true,
      isCorrect: false,
      caseId,
      choiceId,
      action: isNewCollectionChoice ? "new-collection" : "use-official",
      feedback: isNewCollectionChoice
        ? caseItem.wrongActionFeedback
        : (caseItem.wrongShelfFeedback[choiceId] ?? caseItem.wrongActionFeedback),
      savedCostJuta: 0,
      savedWeeks: 0,
      matchedShelfItemId: null,
    };
  }

  if (isNewCollectionChoice) {
    return {
      valid: true,
      isCorrect: true,
      caseId,
      choiceId,
      action: "new-collection",
      feedback: caseItem.correctFeedback,
      savedCostJuta: 0,
      savedWeeks: 0,
      matchedShelfItemId: null,
    };
  }

  return {
    valid: true,
    isCorrect: false,
    caseId,
    choiceId,
    action: "use-official",
    feedback:
      caseItem.wrongShelfFeedback[choiceId] ?? caseItem.wrongActionFeedback,
    savedCostJuta: 0,
    savedWeeks: 0,
    matchedShelfItemId: null,
  };
}

/**
 * Aggregates live cost/time efficiency and completion progress for Beat 3.
 */
export function summarizeShelfPractice(
  spec: DataShelfBeat3Spec,
  solvedCaseIds: readonly string[],
  mistakeCount: number,
): ShelfPracticeSummary {
  const solvedSet = new Set(solvedCaseIds);
  let solvedCount = 0;
  let savedCostJuta = 0;
  let savedWeeks = 0;
  let reusedCount = 0;
  let newCollectionsCount = 0;

  for (const item of spec.cases) {
    if (!solvedSet.has(item.id)) continue;
    solvedCount += 1;
    if (item.expectedAction === "use-official") {
      reusedCount += 1;
      savedCostJuta += item.estimatedCostJuta;
      savedWeeks += item.estimatedWeeks;
    } else {
      newCollectionsCount += 1;
    }
  }

  return {
    solvedCount,
    totalCases: spec.cases.length,
    allSolved: spec.cases.length > 0 && solvedCount === spec.cases.length,
    savedCostJuta,
    savedWeeks,
    reusedCount,
    newCollectionsCount,
    mistakeCount,
  };
}
