import {
  type CompareManipulateStepState,
  type ConceptLabAction,
  type ConceptLabDefinition,
  type ConceptLabSession,
  type ConceptLabStep,
  type ConceptLabStepState,
  type ConceptLabSummary,
  type ConceptualFeedback,
  type DiagnoseStepState,
  type LabTransitionResult,
  type LearningLoopStage,
  type MascotCue,
  type MascotMood,
  type RevealStepState,
} from "@/domain/concept-lab/types";
import { validateConceptLabDefinition } from "@/domain/concept-lab/validation";

function getMascotForStage(
  stage: LearningLoopStage,
  isCompleted: boolean,
  moodOverride?: MascotMood,
): MascotCue {
  if (isCompleted) {
    return { character: "susi", mood: moodOverride ?? "celebrate" };
  }

  switch (stage) {
    case "trigger":
      return { character: "pandu", mood: moodOverride ?? "greeting" };
    case "explore":
      return { character: "pandu", mood: moodOverride ?? "point" };
    case "observe":
      return { character: "jojo", mood: moodOverride ?? "present" };
    case "understand":
      return { character: "jojo", mood: moodOverride ?? "calm" };
    case "transfer":
      return { character: "susi", mood: moodOverride ?? "guidance" };
  }
}

function makeFeedback(
  stage: LearningLoopStage,
  isCompleted: boolean,
  tone: ConceptualFeedback["tone"],
  title: string,
  explanation: string,
  moodOverride?: MascotMood,
): ConceptualFeedback {
  const cue = getMascotForStage(stage, isCompleted, moodOverride);
  return {
    tone,
    title,
    explanation,
    mascotCharacter: cue.character,
    mascotMood: cue.mood,
  };
}

function buildInitialStepState(step: ConceptLabStep): ConceptLabStepState {
  switch (step.kind) {
    case "reveal":
      return {
        kind: "reveal",
        revealedLayerIds: [],
        isCompleted: false,
      };
    case "compare_manipulate":
      return {
        kind: "compare_manipulate",
        activeParameterIds: [],
        toggledParameterIds: [],
        selectedOptionId: null,
        isCompleted: false,
      };
    case "diagnose":
      return {
        kind: "diagnose",
        foundDefectIds: [],
        isCompleted: false,
      };
    case "formal_concept":
      return {
        kind: "formal_concept",
        acknowledged: false,
        isCompleted: false,
      };
  }
}

/** Computes non-punitive score: 0 while in progress, 60..100 once completed. */
export function computeLabScore(wrongAttempts: number, isCompleted: boolean): number {
  if (!isCompleted) {
    return 0;
  }
  const normalizedWrong = Number.isFinite(wrongAttempts)
    ? Math.max(0, Math.floor(wrongAttempts))
    : 0;
  return Math.max(60, 100 - normalizedWrong * 10);
}

/** Creates a fresh immutable Concept Lab session after validating the 4-layer definition. */
export function createConceptLabSession(
  definition: ConceptLabDefinition,
): ConceptLabSession {
  const validation = validateConceptLabDefinition(definition);
  if (!validation.valid) {
    throw new Error(
      `Invalid ConceptLabDefinition "${definition.concept?.slug ?? "unknown"}": ${validation.errors.join("; ")}`,
    );
  }

  const stepStates: Record<string, ConceptLabStepState> = {};
  for (const step of definition.steps) {
    stepStates[step.id] = buildInitialStepState(step);
  }

  return {
    labSlug: definition.concept.slug,
    conceptId: definition.concept.id,
    status: "in_progress",
    currentStepIndex: 0,
    wrongAttempts: 0,
    score: 0,
    stepStates,
  };
}

function withUpdatedStepState(
  session: ConceptLabSession,
  stepId: string,
  nextStepState: ConceptLabStepState,
  wrongAttempts: number = session.wrongAttempts,
): ConceptLabSession {
  return {
    ...session,
    wrongAttempts,
    stepStates: {
      ...session.stepStates,
      [stepId]: nextStepState,
    },
  };
}

/** Applies one learner action to a ConceptLabSession purely without mutating input state. */
export function applyLabAction(
  session: ConceptLabSession,
  definition: ConceptLabDefinition,
  action: ConceptLabAction,
): LabTransitionResult {
  if (action.type === "restart_lab") {
    const freshSession = createConceptLabSession(definition);
    return {
      session: freshSession,
      changed: true,
      feedback: makeFeedback(
        "trigger",
        false,
        "neutral",
        "Lab dimulai ulang",
        "Mari kita jalani ulang langkah demi langkah dengan tenang.",
        "greeting",
      ),
    };
  }

  const activeStep = definition.steps[session.currentStepIndex];
  const activeState = activeStep ? session.stepStates[activeStep.id] : undefined;

  if (!activeStep || !activeState) {
    return {
      session,
      changed: false,
      feedback: makeFeedback(
        "trigger",
        session.status === "completed",
        "hint",
        "Tahap tidak ditemukan",
        "Sesi saat ini tidak merujuk ke tahap yang valid.",
        "guidance",
      ),
    };
  }

  if (session.status === "completed") {
    return {
      session,
      changed: false,
      feedback: makeFeedback(
        activeStep.stage,
        true,
        "neutral",
        "Lab sudah selesai",
        "Anda sudah menyelesaikan seluruh 5 ketukan. Anda dapat mengulang lab kapan saja.",
        "celebrate",
      ),
    };
  }

  switch (action.type) {
    case "reveal_layer": {
      if (activeStep.kind !== "reveal" || activeState.kind !== "reveal") {
        return {
          session,
          changed: false,
          feedback: makeFeedback(
            activeStep.stage,
            false,
            "hint",
            "Aksi tidak sesuai tahap",
            "Tahap ini bukan tahap membuka lapisan informasi.",
            "guidance",
          ),
        };
      }

      const targetLayer = activeStep.layers.find((layer) => layer.id === action.layerId);
      if (!targetLayer) {
        return {
          session,
          changed: false,
          feedback: makeFeedback(
            activeStep.stage,
            false,
            "hint",
            "Lapisan tidak ditemukan",
            "Pilih lapisan konteks yang tersedia pada layar tahap ini.",
            "guidance",
          ),
        };
      }

      const alreadyRevealed = activeState.revealedLayerIds.includes(targetLayer.id);
      if (alreadyRevealed) {
        return {
          session,
          changed: false,
          feedback: makeFeedback(
            activeStep.stage,
            false,
            "neutral",
            targetLayer.label,
            targetLayer.impactExplanation,
            "point",
          ),
        };
      }

      const nextRevealedIds = [...activeState.revealedLayerIds, targetLayer.id];
      const completedNow = nextRevealedIds.length >= activeStep.requiredRevealCount;
      const nextStepState: RevealStepState = {
        kind: "reveal",
        revealedLayerIds: nextRevealedIds,
        isCompleted: completedNow,
      };

      return {
        session: withUpdatedStepState(session, activeStep.id, nextStepState),
        changed: true,
        feedback: makeFeedback(
          activeStep.stage,
          false,
          completedNow || targetLayer.isKeyInsight ? "correct" : "neutral",
          targetLayer.label,
          targetLayer.impactExplanation,
          completedNow ? "celebrate" : "point",
        ),
      };
    }

    case "toggle_parameter": {
      if (
        activeStep.kind !== "compare_manipulate" ||
        activeState.kind !== "compare_manipulate"
      ) {
        return {
          session,
          changed: false,
          feedback: makeFeedback(
            activeStep.stage,
            false,
            "hint",
            "Parameter tidak tersedia",
            "Tahap ini tidak memiliki parameter yang bisa diubah.",
            "guidance",
          ),
        };
      }

      const param = activeStep.parameters?.find((item) => item.id === action.parameterId);
      if (!param) {
        return {
          session,
          changed: false,
          feedback: makeFeedback(
            activeStep.stage,
            false,
            "hint",
            "Parameter tidak dikenali",
            "Pilih parameter simulasi yang tersedia pada tahap aktif.",
            "guidance",
          ),
        };
      }

      const isActive = activeState.activeParameterIds.includes(param.id);
      const nextActiveIds = isActive
        ? activeState.activeParameterIds.filter((id) => id !== param.id)
        : [...activeState.activeParameterIds, param.id];
      const nextToggledIds = activeState.toggledParameterIds.includes(param.id)
        ? activeState.toggledParameterIds
        : [...activeState.toggledParameterIds, param.id];

      const nextStepState: CompareManipulateStepState = {
        ...activeState,
        activeParameterIds: nextActiveIds,
        toggledParameterIds: nextToggledIds,
      };

      return {
        session: withUpdatedStepState(session, activeStep.id, nextStepState),
        changed: true,
        feedback: makeFeedback(
          activeStep.stage,
          false,
          "neutral",
          param.effectLabel,
          param.effectExplanation,
          "point",
        ),
      };
    }

    case "select_compare_option": {
      if (
        activeStep.kind !== "compare_manipulate" ||
        activeState.kind !== "compare_manipulate"
      ) {
        return {
          session,
          changed: false,
          feedback: makeFeedback(
            activeStep.stage,
            false,
            "hint",
            "Pilihan tidak sesuai tahap",
            "Tahap ini tidak menggunakan pilihan perbandingan.",
            "guidance",
          ),
        };
      }

      const option = activeStep.options.find((item) => item.id === action.optionId);
      if (!option) {
        return {
          session,
          changed: false,
          feedback: makeFeedback(
            activeStep.stage,
            false,
            "hint",
            "Pilihan tidak ditemukan",
            "Silakan pilih salah satu jawaban yang tersedia pada tahap ini.",
            "guidance",
          ),
        };
      }

      if (
        activeStep.archetype === "manipulate" &&
        activeStep.parameters &&
        activeStep.parameters.length > 0 &&
        activeState.toggledParameterIds.length === 0
      ) {
        return {
          session,
          changed: false,
          feedback: makeFeedback(
            activeStep.stage,
            false,
            "hint",
            "Coba ubah parameter dulu",
            "Aktifkan atau ubah minimal satu parameter di atas terlebih dahulu agar Anda melihat perubahan angkanya sebelum menyimpulkan.",
            "guidance",
          ),
        };
      }

      if (activeState.isCompleted && activeState.selectedOptionId === option.id) {
        return {
          session,
          changed: false,
          feedback: makeFeedback(
            activeStep.stage,
            false,
            "correct",
            "Kesimpulan sudah tercatat",
            option.conceptualFeedback,
            "celebrate",
          ),
        };
      }

      if (!option.isCorrect) {
        if (activeState.isCompleted) {
          return {
            session,
            changed: false,
            feedback: makeFeedback(
              activeStep.stage,
              false,
              "hint",
              "Kesimpulan benar sudah tercatat",
              option.conceptualFeedback,
              "guidance",
            ),
          };
        }

        const nextStepState: CompareManipulateStepState = {
          ...activeState,
          selectedOptionId: option.id,
        };
        return {
          session: withUpdatedStepState(
            session,
            activeStep.id,
            nextStepState,
            session.wrongAttempts + 1,
          ),
          changed: true,
          feedback: makeFeedback(
            activeStep.stage,
            false,
            "hint",
            "Belum tepat, mari tinjau bersama",
            option.conceptualFeedback,
            "guidance",
          ),
        };
      }

      const nextStepState: CompareManipulateStepState = {
        ...activeState,
        selectedOptionId: option.id,
        isCompleted: true,
      };
      return {
        session: withUpdatedStepState(session, activeStep.id, nextStepState),
        changed: true,
        feedback: makeFeedback(
          activeStep.stage,
          false,
          "correct",
          "Kesimpulan tepat",
          option.conceptualFeedback,
          "celebrate",
        ),
      };
    }

    case "flag_item": {
      if (activeStep.kind !== "diagnose" || activeState.kind !== "diagnose") {
        return {
          session,
          changed: false,
          feedback: makeFeedback(
            activeStep.stage,
            false,
            "hint",
            "Pemeriksaan tidak sesuai tahap",
            "Penandaan temuan hanya dilakukan pada tahap diagnosis.",
            "guidance",
          ),
        };
      }

      const item = activeStep.items.find((entry) => entry.id === action.itemId);
      if (!item) {
        return {
          session,
          changed: false,
          feedback: makeFeedback(
            activeStep.stage,
            false,
            "hint",
            "Item tidak ditemukan",
            "Pilih baris pemeriksaan yang tersedia pada dokumen tahap ini.",
            "guidance",
          ),
        };
      }

      if (!item.isDefect) {
        if (activeState.isCompleted) {
          return {
            session,
            changed: false,
            feedback: makeFeedback(
              activeStep.stage,
              false,
              "hint",
              "Bagian ini sudah memadai",
              item.conceptualFeedback,
              "guidance",
            ),
          };
        }

        return {
          session: withUpdatedStepState(
            session,
            activeStep.id,
            activeState,
            session.wrongAttempts + 1,
          ),
          changed: true,
          feedback: makeFeedback(
            activeStep.stage,
            false,
            "hint",
            "Bagian ini sudah memadai",
            item.conceptualFeedback,
            "guidance",
          ),
        };
      }

      if (activeState.foundDefectIds.includes(item.id)) {
        return {
          session,
          changed: false,
          feedback: makeFeedback(
            activeStep.stage,
            false,
            "correct",
            "Temuan sudah dicatat",
            item.conceptualFeedback,
            "point",
          ),
        };
      }

      const nextFoundIds = [...activeState.foundDefectIds, item.id];
      const completedNow = nextFoundIds.length >= activeStep.requiredDefectCount;
      const nextStepState: DiagnoseStepState = {
        kind: "diagnose",
        foundDefectIds: nextFoundIds,
        isCompleted: completedNow,
      };

      return {
        session: withUpdatedStepState(session, activeStep.id, nextStepState),
        changed: true,
        feedback: makeFeedback(
          activeStep.stage,
          false,
          "correct",
          completedNow ? "Semua celah berhasil ditemukan" : "Temuan tepat",
          item.conceptualFeedback,
          completedNow ? "celebrate" : "point",
        ),
      };
    }

    case "acknowledge_concept": {
      if (activeStep.kind !== "formal_concept" || activeState.kind !== "formal_concept") {
        return {
          session,
          changed: false,
          feedback: makeFeedback(
            activeStep.stage,
            false,
            "hint",
            "Konfirmasi tidak sesuai tahap",
            "Ringkasan konsep formal berada pada tahap Understand.",
            "guidance",
          ),
        };
      }

      if (activeState.isCompleted) {
        return {
          session,
          changed: false,
          feedback: makeFeedback(
            activeStep.stage,
            false,
            "correct",
            activeStep.term,
            activeStep.plainDefinition,
            "calm",
          ),
        };
      }

      return {
        session: withUpdatedStepState(session, activeStep.id, {
          kind: "formal_concept",
          acknowledged: true,
          isCompleted: true,
        }),
        changed: true,
        feedback: makeFeedback(
          activeStep.stage,
          false,
          "correct",
          activeStep.term,
          activeStep.plainDefinition,
          "celebrate",
        ),
      };
    }

    case "advance_stage": {
      if (!activeState.isCompleted) {
        return {
          session,
          changed: false,
          feedback: makeFeedback(
            activeStep.stage,
            false,
            "hint",
            "Selesaikan tahap ini terlebih dahulu",
            "Selesaikan interaksi pada tahap aktif sebelum melangkah ke ketukan berikutnya.",
            "guidance",
          ),
        };
      }

      const nextIndex = session.currentStepIndex + 1;
      if (nextIndex >= definition.steps.length) {
        const finalScore = computeLabScore(session.wrongAttempts, true);
        return {
          session: {
            ...session,
            status: "completed",
            score: finalScore,
          },
          changed: true,
          feedback: makeFeedback(
            activeStep.stage,
            true,
            "correct",
            "Concept Lab selesai",
            `Anda menuntaskan "${definition.concept.title}" dengan skor ${finalScore}. Progres siap disinkronkan ke Warkop.`,
            "celebrate",
          ),
        };
      }

      const nextStep = definition.steps[nextIndex];
      return {
        session: {
          ...session,
          currentStepIndex: nextIndex,
        },
        changed: true,
        feedback: makeFeedback(
          nextStep.stage,
          false,
          "neutral",
          nextStep.headline,
          nextStep.kind === "formal_concept" ? nextStep.plainDefinition : nextStep.prompt,
          nextStep.stage === "explore" ? "point" : undefined,
        ),
      };
    }
  }
}

/** Returns UI-ready summary state and mascot guidance for the current Concept Lab session. */
export function getConceptLabSummary(
  session: ConceptLabSession,
  definition: ConceptLabDefinition,
): ConceptLabSummary {
  const totalSteps = definition.steps.length;
  const clampedIndex = Math.max(0, Math.min(session.currentStepIndex, totalSteps - 1));
  const currentStep = definition.steps[clampedIndex];
  const isCompleted = session.status === "completed";

  const completedCount = definition.steps.reduce((count, step) => {
    return session.stepStates[step.id]?.isCompleted ? count + 1 : count;
  }, 0);

  const progressPercent = isCompleted
    ? 100
    : Math.round((completedCount / Math.max(1, totalSteps)) * 100);

  const activeState = currentStep ? session.stepStates[currentStep.id] : undefined;
  const canAdvance = !isCompleted && Boolean(activeState?.isCompleted);

  return {
    currentStage: currentStep.stage,
    stepIndex: clampedIndex,
    totalSteps,
    progressPercent,
    canAdvance,
    isCompleted,
    score: isCompleted ? computeLabScore(session.wrongAttempts, true) : 0,
    mascotCue: getMascotForStage(currentStep.stage, isCompleted),
  };
}
