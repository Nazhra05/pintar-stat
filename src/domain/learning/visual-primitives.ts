import type { JobAidId } from "@/domain/job-aids/job-aids";

export interface VisualHookSnippetRow {
  readonly label: string;
  readonly value: string;
  readonly tone?: "neutral" | "warn" | "accent";
}

export interface VisualHookChoice {
  readonly id: string;
  readonly label: string;
  readonly reaction: string;
  readonly isExpected?: boolean;
}

export interface VisualHookInlineTerm {
  readonly term: string;
  readonly meaning: string;
}

export interface VisualHookSpec {
  readonly kind: "visual-hook";
  readonly officeLabel: string;
  readonly visualTitle: string;
  readonly rows: readonly VisualHookSnippetRow[];
  readonly question: string;
  readonly choices: readonly VisualHookChoice[];
  readonly inlineTerm?: VisualHookInlineTerm;
}

export interface VisualHookEvaluation {
  readonly choiceId: string;
  readonly reaction: string;
  readonly isExpected: boolean;
  readonly inlineTerm: VisualHookInlineTerm | null;
}

export interface ArtifactSpotItem {
  readonly id: string;
  readonly tag: string;
  readonly text: string;
  readonly subtext?: string;
  readonly isTarget: boolean;
  readonly fixedText?: string;
  readonly wrongHint: string;
}

export interface ArtifactSpotPracticeSpec {
  readonly kind: "artifact-spot";
  readonly artifactTitle: string;
  readonly prompt: string;
  readonly items: readonly ArtifactSpotItem[];
  readonly solvedSummary: string;
  readonly solvedBanner: string;
}

export interface ArtifactSpotItemFeedback {
  readonly state: "correct" | "wrong" | "missed";
  readonly message: string;
}

export interface ArtifactSpotEvaluation {
  readonly solved: boolean;
  readonly correctTargetCount: number;
  readonly totalTargetCount: number;
  readonly falsePositiveCount: number;
  readonly missedCount: number;
  readonly itemFeedback: Record<string, ArtifactSpotItemFeedback>;
  readonly summaryMessage: string;
}

export interface TakeawayCuePair {
  readonly avoid: string;
  readonly doInstead: string;
}

export interface TakeawayCardSpec {
  readonly headline: string;
  readonly cues: readonly TakeawayCuePair[];
  readonly toolCta?: { readonly label: string; readonly jobAidCode: JobAidId };
  readonly nextBridge: string;
}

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

/**
 * Evaluates a low-stakes Beat 1 visual hook tap, returning an illuminating
 * reaction and optional inline term without any punitive score.
 */
export function evaluateVisualHook(
  spec: VisualHookSpec,
  choiceId: string,
): VisualHookEvaluation | null {
  const chosen = spec.choices.find((choice) => choice.id === choiceId);
  if (!chosen) {
    return null;
  }

  return {
    choiceId: chosen.id,
    reaction: chosen.reaction,
    isExpected: Boolean(chosen.isExpected),
    inlineTerm: spec.inlineTerm ?? null,
  };
}

/**
 * Evaluates Beat 3 artifact-spotting selections deterministically with
 * non-spoiler feedback and strict all-target / zero-false-positive gating.
 */
export function evaluateArtifactSpot(
  spec: ArtifactSpotPracticeSpec,
  selectedIds: readonly string[],
): ArtifactSpotEvaluation {
  const validItemIds = new Set(spec.items.map((item) => item.id));
  const selectedSet = new Set(
    selectedIds.filter((id) => validItemIds.has(id)),
  );

  let totalTargetCount = 0;
  let correctTargetCount = 0;
  let falsePositiveCount = 0;
  let missedCount = 0;
  const itemFeedback: Record<string, ArtifactSpotItemFeedback> = {};

  for (const item of spec.items) {
    const isSelected = selectedSet.has(item.id);
    if (item.isTarget) {
      totalTargetCount += 1;
      if (isSelected) {
        correctTargetCount += 1;
        itemFeedback[item.id] = {
          state: "correct",
          message: "Tepat, bagian ini memang perlu dirapikan.",
        };
      } else {
        missedCount += 1;
        itemFeedback[item.id] = {
          state: "missed",
          message:
            item.wrongHint.trim().length > 0
              ? item.wrongHint
              : "Masih ada bagian yang perlu diperiksa ulang.",
        };
      }
    } else if (isSelected) {
      falsePositiveCount += 1;
      itemFeedback[item.id] = {
        state: "wrong",
        message:
          item.wrongHint.trim().length > 0
            ? item.wrongHint
            : "Bagian ini sudah rapi dan tidak perlu dipilih.",
      };
    }
  }

  const solved =
    totalTargetCount > 0 &&
    correctTargetCount === totalTargetCount &&
    falsePositiveCount === 0 &&
    missedCount === 0;

  let summaryMessage: string;
  if (solved) {
    summaryMessage = spec.solvedSummary;
  } else if (totalTargetCount === 0) {
    summaryMessage = "Belum ada sasaran pemeriksaan pada latihan ini.";
  } else if (selectedSet.size === 0) {
    summaryMessage =
      "Pilih bagian yang bermasalah terlebih dahulu sebelum memeriksa.";
  } else if (falsePositiveCount > 0 && missedCount > 0) {
    summaryMessage = `${correctTargetCount} dari ${totalTargetCount} temuan sudah tepat, namun ada ${falsePositiveCount} pilihan yang sudah rapi dan ${missedCount} yang masih terlewat.`;
  } else if (falsePositiveCount > 0) {
    summaryMessage = `${correctTargetCount} dari ${totalTargetCount} temuan sudah tepat, namun ${falsePositiveCount} pilihan sebenarnya sudah rapi. Tinjau catatan pada baris yang ditandai.`;
  } else {
    summaryMessage = `${correctTargetCount} dari ${totalTargetCount} temuan sudah tepat, masih ada ${missedCount} bagian bermasalah yang belum dipilih.`;
  }

  return {
    solved,
    correctTargetCount,
    totalTargetCount,
    falsePositiveCount,
    missedCount,
    itemFeedback,
    summaryMessage,
  };
}
