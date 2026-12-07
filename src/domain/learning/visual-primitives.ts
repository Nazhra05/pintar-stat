export interface BeforeAfterItem {
  readonly label: string;
  readonly value: string;
  readonly issueNote?: string;
}

export interface BeforeAfterBenefitItem {
  readonly label: string;
  readonly value: string;
  readonly benefitNote?: string;
}

export interface BeforeAfterSpec {
  readonly kind: "before-after";
  readonly title: string;
  readonly beforeLabel: string;
  readonly afterLabel: string;
  readonly beforeItems: readonly BeforeAfterItem[];
  readonly afterItems: readonly BeforeAfterBenefitItem[];
  readonly panduNote: string;
}

export interface LiveRuleOption {
  readonly id: string;
  readonly label: string;
  readonly defaultOn?: boolean;
}

export type LiveRuleStatus = "bermasalah" | "perlu-perbaikan" | "rapi";

export interface LiveRuleState {
  readonly activeRuleIds: readonly string[];
  readonly headline: string;
  readonly metricLabel: string;
  readonly metricValue: string;
  readonly status: LiveRuleStatus;
  readonly consequence: string;
}

export interface LiveRuleToggleSpec {
  readonly kind: "live-rule-toggle";
  readonly title: string;
  readonly prompt: string;
  readonly rules: readonly LiveRuleOption[];
  readonly states: readonly LiveRuleState[];
  readonly fallbackConsequence: string;
}

export interface MiniRoleBucket {
  readonly id: string;
  readonly label: string;
  readonly hint?: string;
}

export interface MiniRoleSortItem {
  readonly id: string;
  readonly text: string;
  readonly correctBucketId: string;
  readonly wrongHint: string;
}

export interface MiniRoleSortSpec {
  readonly kind: "mini-role-sort";
  readonly title: string;
  readonly prompt: string;
  readonly buckets: readonly MiniRoleBucket[];
  readonly items: readonly MiniRoleSortItem[];
  readonly solvedFeedback: string;
}

export type UnitVisualCue = BeforeAfterSpec | LiveRuleToggleSpec;

export interface UnitCoachReference {
  readonly epssIndicators: readonly string[];
  readonly coachNote?: string;
}

export interface MiniRoleSortItemFeedback {
  readonly isCorrect: boolean;
  readonly message: string;
}

export interface MiniRoleSortEvaluation {
  readonly allAssigned: boolean;
  readonly allCorrect: boolean;
  readonly correctCount: number;
  readonly totalCount: number;
  readonly itemFeedback: Record<string, MiniRoleSortItemFeedback>;
}

function normalizeRuleIds(ids: readonly string[]): string[] {
  return Array.from(new Set(ids)).sort();
}

function areSortedSetsEqual(a: readonly string[], b: readonly string[]): boolean {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i += 1) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}

export function getDefaultActiveRuleIds(spec: LiveRuleToggleSpec): string[] {
  return spec.rules.filter((rule) => Boolean(rule.defaultOn)).map((rule) => rule.id);
}

/**
 * Resolves the live state matching the exact sorted set of active rule IDs,
 * falling back gracefully to the nearest or default state when an exact
 * combination is not explicitly listed.
 */
export function resolveLiveRuleState(
  spec: LiveRuleToggleSpec,
  activeIds: readonly string[],
): LiveRuleState {
  const knownRuleIds = new Set(spec.rules.map((rule) => rule.id));
  const filteredActive =
    knownRuleIds.size > 0
      ? activeIds.filter((id) => knownRuleIds.has(id))
      : activeIds;
  const normalizedActive = normalizeRuleIds(filteredActive);

  for (const state of spec.states) {
    const normalizedStateIds = normalizeRuleIds(state.activeRuleIds);
    if (areSortedSetsEqual(normalizedActive, normalizedStateIds)) {
      return state;
    }
  }

  if (spec.states.length === 0) {
    return {
      activeRuleIds: normalizedActive,
      headline: spec.title,
      metricLabel: "Status aturan",
      metricValue: `${normalizedActive.length} dari ${spec.rules.length} aktif`,
      status: "perlu-perbaikan",
      consequence: spec.fallbackConsequence,
    };
  }

  const activeSet = new Set(normalizedActive);
  const defaultIds = normalizeRuleIds(getDefaultActiveRuleIds(spec));
  let bestState = spec.states[0];
  let bestDistance = Number.POSITIVE_INFINITY;
  let bestOverlap = -1;
  let bestMatchesDefault = false;

  for (const candidate of spec.states) {
    const candidateIds = normalizeRuleIds(candidate.activeRuleIds);
    let overlap = 0;
    for (const id of candidateIds) {
      if (activeSet.has(id)) overlap += 1;
    }
    const distance =
      normalizedActive.length - overlap + (candidateIds.length - overlap);
    const matchesDefault = areSortedSetsEqual(candidateIds, defaultIds);

    const isCloser = distance < bestDistance;
    const isSameDistBetterOverlap =
      distance === bestDistance && overlap > bestOverlap;
    const isSameScoreDefault =
      distance === bestDistance &&
      overlap === bestOverlap &&
      matchesDefault &&
      !bestMatchesDefault;

    if (isCloser || isSameDistBetterOverlap || isSameScoreDefault) {
      bestState = candidate;
      bestDistance = distance;
      bestOverlap = overlap;
      bestMatchesDefault = matchesDefault;
    }
  }

  return {
    ...bestState,
    consequence:
      spec.fallbackConsequence.trim().length > 0
        ? spec.fallbackConsequence
        : bestState.consequence,
  };
}

/**
 * Evaluates learner bucket assignments deterministically without penalties.
 */
export function evaluateMiniRoleSort(
  spec: MiniRoleSortSpec,
  assignments: Record<string, string>,
): MiniRoleSortEvaluation {
  const bucketLabels = new Map<string, string>();
  for (const bucket of spec.buckets) {
    bucketLabels.set(bucket.id, bucket.label);
  }

  const itemFeedback: Record<string, MiniRoleSortItemFeedback> = {};
  let allAssigned = true;
  let correctCount = 0;
  const totalCount = spec.items.length;

  for (const item of spec.items) {
    const assignedBucketId = assignments[item.id];
    const hasValidBucket =
      typeof assignedBucketId === "string" && bucketLabels.has(assignedBucketId);

    if (!hasValidBucket) {
      allAssigned = false;
      itemFeedback[item.id] = {
        isCorrect: false,
        message: "Pilih kelompok yang paling sesuai untuk kartu ini.",
      };
      continue;
    }

    if (assignedBucketId === item.correctBucketId) {
      correctCount += 1;
      const bucketLabel = bucketLabels.get(assignedBucketId) ?? assignedBucketId;
      itemFeedback[item.id] = {
        isCorrect: true,
        message: `Tepat, tugas ini termasuk kelompok ${bucketLabel}.`,
      };
    } else {
      itemFeedback[item.id] = {
        isCorrect: false,
        message: item.wrongHint,
      };
    }
  }

  const allCorrect =
    totalCount > 0 && allAssigned && correctCount === totalCount;

  return {
    allAssigned,
    allCorrect,
    correctCount,
    totalCount,
    itemFeedback,
  };
}
