export interface TransferChoiceOption {
  id: string;
  label: string;
  isCorrect: boolean;
  feedback: string;
}

export interface TransferChoiceCheckSpec {
  kind: "transfer-choice";
  context: string;
  question: string;
  options: readonly TransferChoiceOption[];
}

export interface TwoSlotDefinition {
  id: string;
  label: string;
}

export interface TwoSlotMatchItem {
  id: string;
  label: string;
  correctSlotId: string;
  wrongHint: string;
}

export interface TwoSlotMatchCheckSpec {
  kind: "two-slot-match";
  context: string;
  prompt: string;
  slots: readonly [TwoSlotDefinition, TwoSlotDefinition];
  items: readonly [TwoSlotMatchItem, TwoSlotMatchItem];
  solvedFeedback: string;
}

export type MasteryCheckSpec = TransferChoiceCheckSpec | TwoSlotMatchCheckSpec;

export interface UnitMasteryConfig {
  transferCheck: MasteryCheckSpec;
  mistakeRequeue?: MasteryCheckSpec;
}

export interface TransferChoiceEvaluation {
  valid: boolean;
  passed: boolean;
  feedback: string;
}

export interface TwoSlotItemResult {
  assignedSlotId: string | null;
  isCorrect: boolean;
  message: string;
}

export interface TwoSlotMatchEvaluation {
  allAssigned: boolean;
  passed: boolean;
  itemResults: Record<string, TwoSlotItemResult>;
  feedback: string;
}

export type MasteryGateStage = "requeue" | "transfer" | "unlocked";

export interface MasteryGateInput {
  hasMasterySpec: boolean;
  hasRequeueSpec: boolean;
  alreadyCompleted: boolean;
  mistakeCount: number;
  requeuePassed: boolean;
  transferPassed: boolean;
}

export interface MasteryGateResult {
  requiresRequeue: boolean;
  activeStage: MasteryGateStage;
  unlocked: boolean;
  helperMessage: string | null;
}

/**
 * Evaluates a single-choice Beat 4A transfer or mistake-requeue scenario.
 * Unknown or empty selections return an invalid, non-passing result.
 */
export function evaluateTransferChoice(
  spec: TransferChoiceCheckSpec,
  optionId: string,
): TransferChoiceEvaluation {
  const chosen = spec.options.find((opt) => opt.id === optionId);
  if (!chosen) {
    return {
      valid: false,
      passed: false,
      feedback: "Pilih salah satu jawaban terlebih dahulu sebelum memeriksa.",
    };
  }

  return {
    valid: true,
    passed: Boolean(chosen.isCorrect),
    feedback: chosen.feedback,
  };
}

/**
 * Evaluates a 2-slot conceptual assignment check (for example Satuan vs Klasifikasi).
 */
export function evaluateTwoSlotMatch(
  spec: TwoSlotMatchCheckSpec,
  assignments: Record<string, string>,
): TwoSlotMatchEvaluation {
  const slotLabels = new Map(spec.slots.map((slot) => [slot.id, slot.label]));
  const itemResults: Record<string, TwoSlotItemResult> = {};
  let allAssigned = true;
  let allCorrect = true;

  for (const item of spec.items) {
    const rawSlotId = assignments[item.id];
    const assignedSlotId =
      typeof rawSlotId === "string" && slotLabels.has(rawSlotId)
        ? rawSlotId
        : null;

    if (!assignedSlotId) {
      allAssigned = false;
      allCorrect = false;
      itemResults[item.id] = {
        assignedSlotId: null,
        isCorrect: false,
        message: "Pilih salah satu kolom untuk bagian ini.",
      };
      continue;
    }

    const isCorrect = assignedSlotId === item.correctSlotId;
    if (!isCorrect) {
      allCorrect = false;
    }

    itemResults[item.id] = {
      assignedSlotId,
      isCorrect,
      message: isCorrect
        ? `Tepat, ${item.label} masuk ke ${slotLabels.get(assignedSlotId) ?? assignedSlotId}.`
        : item.wrongHint,
    };
  }

  if (!allAssigned) {
    return {
      allAssigned: false,
      passed: false,
      itemResults,
      feedback: "Pasangkan kedua bagian ke kolom yang tersedia terlebih dahulu.",
    };
  }

  return {
    allAssigned: true,
    passed: allCorrect,
    itemResults,
    feedback: allCorrect
      ? spec.solvedFeedback
      : "Masih ada bagian yang tertukar kolom. Tinjau petunjuk lalu coba ubah pilihannya.",
  };
}

/**
 * Evaluates Beat 4A -> Beat 4B mastery gating:
 * - Units without mastery config or already completed units are immediately unlocked.
 * - Learners with >= 1 earlier mistake must pass the mistake requeue first when configured.
 * - All learners must pass the transfer check before Beat 4B and unit completion unlock.
 */
export function evaluateMasteryGate(
  input: MasteryGateInput,
): MasteryGateResult {
  if (!input.hasMasterySpec || input.alreadyCompleted) {
    return {
      requiresRequeue: false,
      activeStage: "unlocked",
      unlocked: true,
      helperMessage: null,
    };
  }

  const requiresRequeue = input.mistakeCount > 0 && input.hasRequeueSpec;

  if (requiresRequeue && !input.requeuePassed) {
    return {
      requiresRequeue: true,
      activeStage: "requeue",
      unlocked: false,
      helperMessage:
        "Ada titik rawan dari latihan sebelumnya. Selesaikan 1 cek ulang cepat ini terlebih dahulu.",
    };
  }

  if (!input.transferPassed) {
    return {
      requiresRequeue,
      activeStage: "transfer",
      unlocked: false,
      helperMessage:
        "Selesaikan 1 cek paham kasus baru ini untuk membuka kartu pegangan.",
    };
  }

  return {
    requiresRequeue,
    activeStage: "unlocked",
    unlocked: true,
    helperMessage: null,
  };
}
