import { describe, expect, it } from "vitest";
import {
  DOKUMENTASI_PILOT_LAB,
  METADATA_PILOT_LAB,
  applyLabAction,
  computeLabScore,
  createConceptLabSession,
  getConceptLabSummary,
} from "@/domain/concept-lab";
import type { ConceptLabDefinition, ConceptLabSession } from "@/domain/concept-lab";

function deepFreeze<T>(value: T): T {
  if (value !== null && typeof value === "object") {
    Object.freeze(value);
    for (const key of Object.keys(value as Record<string, unknown>)) {
      deepFreeze((value as Record<string, unknown>)[key]);
    }
  }
  return value;
}

function runCompletePilotLab(
  lab: ConceptLabDefinition,
  options: { makeMistakes?: boolean } = {},
): ConceptLabSession {
  let session = createConceptLabSession(lab);
  let madeCompareMistake = false;

  for (let idx = 0; idx < lab.steps.length; idx += 1) {
    const step = lab.steps[idx];

    if (step.kind === "reveal") {
      for (const layer of step.layers.slice(0, step.requiredRevealCount)) {
        const res = applyLabAction(deepFreeze(session), lab, {
          type: "reveal_layer",
          layerId: layer.id,
        });
        session = res.session;
      }
    } else if (step.kind === "compare_manipulate") {
      if (step.archetype === "manipulate" && step.parameters && step.parameters.length > 0) {
        const toggleRes = applyLabAction(deepFreeze(session), lab, {
          type: "toggle_parameter",
          parameterId: step.parameters[0].id,
        });
        session = toggleRes.session;
      }

      if (options.makeMistakes && !madeCompareMistake) {
        const wrongOption = step.options.find((o) => !o.isCorrect);
        if (wrongOption) {
          const wrongRes = applyLabAction(deepFreeze(session), lab, {
            type: "select_compare_option",
            optionId: wrongOption.id,
          });
          session = wrongRes.session;
          madeCompareMistake = true;
        }
      }

      const correctOption = step.options.find((o) => o.isCorrect);
      if (!correctOption) {
        throw new Error(`No correct option found in step ${step.id}`);
      }
      const correctRes = applyLabAction(deepFreeze(session), lab, {
        type: "select_compare_option",
        optionId: correctOption.id,
      });
      session = correctRes.session;
    } else if (step.kind === "formal_concept") {
      const ackRes = applyLabAction(deepFreeze(session), lab, {
        type: "acknowledge_concept",
      });
      session = ackRes.session;
    } else if (step.kind === "diagnose") {
      if (options.makeMistakes) {
        const cleanItem = step.items.find((item) => !item.isDefect);
        if (cleanItem) {
          const falseAlarmRes = applyLabAction(deepFreeze(session), lab, {
            type: "flag_item",
            itemId: cleanItem.id,
          });
          session = falseAlarmRes.session;
        }
      }

      for (const defect of step.items.filter((item) => item.isDefect)) {
        const flagRes = applyLabAction(deepFreeze(session), lab, {
          type: "flag_item",
          itemId: defect.id,
        });
        session = flagRes.session;
      }
    }

    const advanceRes = applyLabAction(deepFreeze(session), lab, {
      type: "advance_stage",
    });
    session = advanceRes.session;
  }

  return session;
}

describe("Concept Lab Engine", () => {
  it("throws when creating a session from an invalid lab definition", () => {
    const invalidLab: ConceptLabDefinition = {
      ...METADATA_PILOT_LAB,
      concept: {
        ...METADATA_PILOT_LAB.concept,
        estimatedMinutes: 0,
      },
    };

    expect(() => createConceptLabSession(invalidLab)).toThrow();
  });

  it("initializes a pure session at trigger stage with Pandu cue and score 0", () => {
    const session = createConceptLabSession(METADATA_PILOT_LAB);
    const summary = getConceptLabSummary(session, METADATA_PILOT_LAB);

    expect(session.status).toBe("in_progress");
    expect(session.currentStepIndex).toBe(0);
    expect(session.wrongAttempts).toBe(0);
    expect(session.score).toBe(0);

    expect(summary).toEqual({
      currentStage: "trigger",
      stepIndex: 0,
      totalSteps: 5,
      progressPercent: 0,
      canAdvance: false,
      isCompleted: false,
      score: 0,
      mascotCue: {
        character: "pandu",
        mood: "greeting",
      },
    });
  });

  it("is strictly immutable and ignores unknown IDs without corrupting state", () => {
    const initial = deepFreeze(createConceptLabSession(METADATA_PILOT_LAB));

    const unknownReveal = applyLabAction(initial, METADATA_PILOT_LAB, {
      type: "reveal_layer",
      layerId: "layer-tidak-ada",
    });
    expect(unknownReveal.changed).toBe(false);
    expect(unknownReveal.feedback.tone).toBe("hint");
    expect(unknownReveal.session).toEqual(initial);

    const wrongActionType = applyLabAction(initial, METADATA_PILOT_LAB, {
      type: "flag_item",
      itemId: "item-tidak-ada",
    });
    expect(wrongActionType.changed).toBe(false);
    expect(wrongActionType.feedback.tone).toBe("hint");
    expect(wrongActionType.session.wrongAttempts).toBe(0);
  });

  it("blocks advance_stage before the active step is completed", () => {
    const initial = deepFreeze(createConceptLabSession(METADATA_PILOT_LAB));
    const blocked = applyLabAction(initial, METADATA_PILOT_LAB, {
      type: "advance_stage",
    });

    expect(blocked.changed).toBe(false);
    expect(blocked.feedback.tone).toBe("hint");
    expect(blocked.session.currentStepIndex).toBe(0);
  });

  it("handles reveal_layer idempotently and unlocks advance once requiredRevealCount is met", () => {
    const triggerStep = METADATA_PILOT_LAB.steps[0];
    if (triggerStep.kind !== "reveal") {
      throw new Error("Expected reveal step");
    }

    let session = createConceptLabSession(METADATA_PILOT_LAB);
    const firstLayer = triggerStep.layers[0];

    const firstOpen = applyLabAction(deepFreeze(session), METADATA_PILOT_LAB, {
      type: "reveal_layer",
      layerId: firstLayer.id,
    });
    expect(firstOpen.changed).toBe(true);
    session = firstOpen.session;

    const repeatOpen = applyLabAction(deepFreeze(session), METADATA_PILOT_LAB, {
      type: "reveal_layer",
      layerId: firstLayer.id,
    });
    expect(repeatOpen.changed).toBe(false);
    expect(repeatOpen.session.stepStates[triggerStep.id]).toEqual(
      session.stepStates[triggerStep.id],
    );

    for (const layer of triggerStep.layers.slice(1, triggerStep.requiredRevealCount)) {
      session = applyLabAction(deepFreeze(session), METADATA_PILOT_LAB, {
        type: "reveal_layer",
        layerId: layer.id,
      }).session;
    }

    const summary = getConceptLabSummary(session, METADATA_PILOT_LAB);
    expect(summary.canAdvance).toBe(true);
    expect(summary.progressPercent).toBe(20);
  });

  it("requires exploring parameter on manipulate step before completing, and allows non-punitive retry on wrong option", () => {
    let session = createConceptLabSession(METADATA_PILOT_LAB);
    const triggerStep = METADATA_PILOT_LAB.steps[0];
    if (triggerStep.kind !== "reveal") throw new Error("Expected reveal step");

    for (const layer of triggerStep.layers.slice(0, triggerStep.requiredRevealCount)) {
      session = applyLabAction(deepFreeze(session), METADATA_PILOT_LAB, {
        type: "reveal_layer",
        layerId: layer.id,
      }).session;
    }
    session = applyLabAction(deepFreeze(session), METADATA_PILOT_LAB, {
      type: "advance_stage",
    }).session;

    const exploreStep = METADATA_PILOT_LAB.steps[1];
    if (exploreStep.kind !== "compare_manipulate" || !exploreStep.parameters) {
      throw new Error("Expected manipulate step with parameters");
    }
    const correctOption = exploreStep.options.find((o) => o.isCorrect)!;
    const wrongOption = exploreStep.options.find((o) => !o.isCorrect)!;

    // Answering before toggling a parameter returns a gentle hint without penalty
    const premature = applyLabAction(deepFreeze(session), METADATA_PILOT_LAB, {
      type: "select_compare_option",
      optionId: correctOption.id,
    });
    expect(premature.changed).toBe(false);
    expect(premature.feedback.tone).toBe("hint");
    expect(premature.session.wrongAttempts).toBe(0);

    // Toggle parameter to observe consequence
    const toggled = applyLabAction(deepFreeze(session), METADATA_PILOT_LAB, {
      type: "toggle_parameter",
      parameterId: exploreStep.parameters[0].id,
    });
    expect(toggled.changed).toBe(true);
    expect(toggled.feedback.explanation).toBe(
      exploreStep.parameters[0].effectExplanation,
    );
    session = toggled.session;

    // Select wrong option -> warm hint, wrongAttempts + 1, still allows retry
    const wrongRes = applyLabAction(deepFreeze(session), METADATA_PILOT_LAB, {
      type: "select_compare_option",
      optionId: wrongOption.id,
    });
    expect(wrongRes.changed).toBe(true);
    expect(wrongRes.feedback.tone).toBe("hint");
    expect(wrongRes.feedback.explanation).toBe(wrongOption.conceptualFeedback);
    expect(wrongRes.session.wrongAttempts).toBe(1);
    session = wrongRes.session;

    // Retry with correct option -> completes step
    const retryRes = applyLabAction(deepFreeze(session), METADATA_PILOT_LAB, {
      type: "select_compare_option",
      optionId: correctOption.id,
    });
    expect(retryRes.changed).toBe(true);
    expect(retryRes.feedback.tone).toBe("correct");
    expect(getConceptLabSummary(retryRes.session, METADATA_PILOT_LAB).canAdvance).toBe(
      true,
    );
  });

  it("maps mascot cues across all 5 LearningLoop stages and completion", () => {
    let session = createConceptLabSession(METADATA_PILOT_LAB);
    expect(getConceptLabSummary(session, METADATA_PILOT_LAB).mascotCue.character).toBe(
      "pandu",
    );

    // Complete trigger -> advance to explore (Pandu)
    const s0 = METADATA_PILOT_LAB.steps[0];
    if (s0.kind !== "reveal") throw new Error("Expected reveal");
    for (const l of s0.layers.slice(0, s0.requiredRevealCount)) {
      session = applyLabAction(session, METADATA_PILOT_LAB, {
        type: "reveal_layer",
        layerId: l.id,
      }).session;
    }
    session = applyLabAction(session, METADATA_PILOT_LAB, {
      type: "advance_stage",
    }).session;
    expect(getConceptLabSummary(session, METADATA_PILOT_LAB).currentStage).toBe("explore");
    expect(getConceptLabSummary(session, METADATA_PILOT_LAB).mascotCue.character).toBe(
      "pandu",
    );

    // Complete explore -> advance to observe (Jojo)
    const s1 = METADATA_PILOT_LAB.steps[1];
    if (s1.kind !== "compare_manipulate" || !s1.parameters) throw new Error("Expected manipulate");
    session = applyLabAction(session, METADATA_PILOT_LAB, {
      type: "toggle_parameter",
      parameterId: s1.parameters[0].id,
    }).session;
    session = applyLabAction(session, METADATA_PILOT_LAB, {
      type: "select_compare_option",
      optionId: s1.options.find((o) => o.isCorrect)!.id,
    }).session;
    session = applyLabAction(session, METADATA_PILOT_LAB, {
      type: "advance_stage",
    }).session;
    expect(getConceptLabSummary(session, METADATA_PILOT_LAB).currentStage).toBe("observe");
    expect(getConceptLabSummary(session, METADATA_PILOT_LAB).mascotCue.character).toBe(
      "jojo",
    );

    // Complete observe -> advance to understand (Jojo)
    const s2 = METADATA_PILOT_LAB.steps[2];
    if (s2.kind !== "compare_manipulate") throw new Error("Expected compare");
    session = applyLabAction(session, METADATA_PILOT_LAB, {
      type: "select_compare_option",
      optionId: s2.options.find((o) => o.isCorrect)!.id,
    }).session;
    session = applyLabAction(session, METADATA_PILOT_LAB, {
      type: "advance_stage",
    }).session;
    expect(getConceptLabSummary(session, METADATA_PILOT_LAB).currentStage).toBe(
      "understand",
    );
    expect(getConceptLabSummary(session, METADATA_PILOT_LAB).mascotCue.character).toBe(
      "jojo",
    );

    // Complete understand -> advance to transfer (Susi)
    session = applyLabAction(session, METADATA_PILOT_LAB, {
      type: "acknowledge_concept",
    }).session;
    session = applyLabAction(session, METADATA_PILOT_LAB, {
      type: "advance_stage",
    }).session;
    expect(getConceptLabSummary(session, METADATA_PILOT_LAB).currentStage).toBe(
      "transfer",
    );
    expect(getConceptLabSummary(session, METADATA_PILOT_LAB).mascotCue.character).toBe(
      "susi",
    );
  });

  it("computes non-punitive score (0 when incomplete, 60..100 when completed)", () => {
    expect(computeLabScore(0, false)).toBe(0);
    expect(computeLabScore(5, false)).toBe(0);
    expect(computeLabScore(0, true)).toBe(100);
    expect(computeLabScore(1, true)).toBe(90);
    expect(computeLabScore(3, true)).toBe(70);
    expect(computeLabScore(4, true)).toBe(60);
    expect(computeLabScore(12, true)).toBe(60);
    expect(computeLabScore(-3, true)).toBe(100);
    expect(computeLabScore(Number.NaN, true)).toBe(100);
    expect(computeLabScore(Number.POSITIVE_INFINITY, true)).toBe(100);
  });

  it("handles diagnose flagging idempotently and simulates both real-world pilot labs end-to-end", () => {
    const metadataCompleted = runCompletePilotLab(METADATA_PILOT_LAB);
    const metadataSummary = getConceptLabSummary(metadataCompleted, METADATA_PILOT_LAB);
    expect(metadataCompleted.status).toBe("completed");
    expect(metadataCompleted.score).toBe(100);
    expect(metadataSummary.isCompleted).toBe(true);
    expect(metadataSummary.progressPercent).toBe(100);
    expect(metadataSummary.canAdvance).toBe(false);
    expect(metadataSummary.mascotCue).toEqual({
      character: "susi",
      mood: "celebrate",
    });

    const dokCompleted = runCompletePilotLab(DOKUMENTASI_PILOT_LAB, {
      makeMistakes: true,
    });
    expect(dokCompleted.status).toBe("completed");
    expect(dokCompleted.wrongAttempts).toBe(2);
    expect(dokCompleted.score).toBe(80);

    // Verify restart_lab produces a clean fresh session
    const restarted = applyLabAction(deepFreeze(dokCompleted), DOKUMENTASI_PILOT_LAB, {
      type: "restart_lab",
    });
    expect(restarted.changed).toBe(true);
    expect(restarted.session).toEqual(createConceptLabSession(DOKUMENTASI_PILOT_LAB));
  });

  it("keeps diagnose defect flagging idempotent when clicking the same defect twice", () => {
    let session = createConceptLabSession(DOKUMENTASI_PILOT_LAB);

    // Advance fast to transfer (index 4, diagnose)
    const s0 = DOKUMENTASI_PILOT_LAB.steps[0];
    if (s0.kind !== "compare_manipulate") throw new Error("Expected compare");
    session = applyLabAction(session, DOKUMENTASI_PILOT_LAB, {
      type: "select_compare_option",
      optionId: s0.options.find((o) => o.isCorrect)!.id,
    }).session;
    session = applyLabAction(session, DOKUMENTASI_PILOT_LAB, {
      type: "advance_stage",
    }).session;

    const s1 = DOKUMENTASI_PILOT_LAB.steps[1];
    if (s1.kind !== "reveal") throw new Error("Expected reveal");
    for (const l of s1.layers.slice(0, s1.requiredRevealCount)) {
      session = applyLabAction(session, DOKUMENTASI_PILOT_LAB, {
        type: "reveal_layer",
        layerId: l.id,
      }).session;
    }
    session = applyLabAction(session, DOKUMENTASI_PILOT_LAB, {
      type: "advance_stage",
    }).session;

    const s2 = DOKUMENTASI_PILOT_LAB.steps[2];
    if (s2.kind !== "compare_manipulate" || !s2.parameters) throw new Error("Expected manipulate");
    session = applyLabAction(session, DOKUMENTASI_PILOT_LAB, {
      type: "toggle_parameter",
      parameterId: s2.parameters[0].id,
    }).session;
    session = applyLabAction(session, DOKUMENTASI_PILOT_LAB, {
      type: "select_compare_option",
      optionId: s2.options.find((o) => o.isCorrect)!.id,
    }).session;
    session = applyLabAction(session, DOKUMENTASI_PILOT_LAB, {
      type: "advance_stage",
    }).session;

    session = applyLabAction(session, DOKUMENTASI_PILOT_LAB, {
      type: "acknowledge_concept",
    }).session;
    session = applyLabAction(session, DOKUMENTASI_PILOT_LAB, {
      type: "advance_stage",
    }).session;

    const s4 = DOKUMENTASI_PILOT_LAB.steps[4];
    if (s4.kind !== "diagnose") throw new Error("Expected diagnose");
    const firstDefect = s4.items.find((item) => item.isDefect)!;

    const firstFlag = applyLabAction(deepFreeze(session), DOKUMENTASI_PILOT_LAB, {
      type: "flag_item",
      itemId: firstDefect.id,
    });
    expect(firstFlag.changed).toBe(true);
    expect(firstFlag.feedback.tone).toBe("correct");

    const secondFlag = applyLabAction(deepFreeze(firstFlag.session), DOKUMENTASI_PILOT_LAB, {
      type: "flag_item",
      itemId: firstDefect.id,
    });
    expect(secondFlag.changed).toBe(false);
    expect(secondFlag.session).toEqual(firstFlag.session);
  });

  it("preserves completed step and session references on post-completion wrong option, non-defect flag, and completed lab actions", () => {
    // 1. Clicking wrong option after compare_manipulate is already completed keeps selectedOptionId & session reference
    let session = createConceptLabSession(DOKUMENTASI_PILOT_LAB);
    const compareStep = DOKUMENTASI_PILOT_LAB.steps[0];
    if (compareStep.kind !== "compare_manipulate") throw new Error("Expected compare step");
    const correctOpt = compareStep.options.find((o) => o.isCorrect)!;
    const wrongOpt = compareStep.options.find((o) => !o.isCorrect)!;

    session = applyLabAction(deepFreeze(session), DOKUMENTASI_PILOT_LAB, {
      type: "select_compare_option",
      optionId: correctOpt.id,
    }).session;

    const afterWrongOnCompleted = applyLabAction(deepFreeze(session), DOKUMENTASI_PILOT_LAB, {
      type: "select_compare_option",
      optionId: wrongOpt.id,
    });
    expect(afterWrongOnCompleted.changed).toBe(false);
    expect(afterWrongOnCompleted.session).toBe(session);
    expect(afterWrongOnCompleted.feedback.explanation).toBe(wrongOpt.conceptualFeedback);
    const compareState = afterWrongOnCompleted.session.stepStates[compareStep.id];
    if (compareState.kind !== "compare_manipulate") throw new Error("Expected compare state");
    expect(compareState.selectedOptionId).toBe(correctOpt.id);
    expect(compareState.isCompleted).toBe(true);

    // 2. Clicking non-defect item after diagnose step is completed returns original session reference
    session = applyLabAction(session, DOKUMENTASI_PILOT_LAB, { type: "advance_stage" }).session;
    const s1 = DOKUMENTASI_PILOT_LAB.steps[1];
    if (s1.kind !== "reveal") throw new Error("Expected reveal");
    for (const l of s1.layers.slice(0, s1.requiredRevealCount)) {
      session = applyLabAction(session, DOKUMENTASI_PILOT_LAB, {
        type: "reveal_layer",
        layerId: l.id,
      }).session;
    }
    session = applyLabAction(session, DOKUMENTASI_PILOT_LAB, { type: "advance_stage" }).session;

    const s2 = DOKUMENTASI_PILOT_LAB.steps[2];
    if (s2.kind !== "compare_manipulate" || !s2.parameters) throw new Error("Expected manipulate");
    session = applyLabAction(session, DOKUMENTASI_PILOT_LAB, {
      type: "toggle_parameter",
      parameterId: s2.parameters[0].id,
    }).session;
    session = applyLabAction(session, DOKUMENTASI_PILOT_LAB, {
      type: "select_compare_option",
      optionId: s2.options.find((o) => o.isCorrect)!.id,
    }).session;
    session = applyLabAction(session, DOKUMENTASI_PILOT_LAB, { type: "advance_stage" }).session;
    session = applyLabAction(session, DOKUMENTASI_PILOT_LAB, { type: "acknowledge_concept" }).session;
    session = applyLabAction(session, DOKUMENTASI_PILOT_LAB, { type: "advance_stage" }).session;

    const diagnoseStep = DOKUMENTASI_PILOT_LAB.steps[4];
    if (diagnoseStep.kind !== "diagnose") throw new Error("Expected diagnose");
    for (const defect of diagnoseStep.items.filter((i) => i.isDefect)) {
      session = applyLabAction(session, DOKUMENTASI_PILOT_LAB, {
        type: "flag_item",
        itemId: defect.id,
      }).session;
    }
    const cleanItem = diagnoseStep.items.find((i) => !i.isDefect)!;
    const nonDefectAfterDone = applyLabAction(deepFreeze(session), DOKUMENTASI_PILOT_LAB, {
      type: "flag_item",
      itemId: cleanItem.id,
    });
    expect(nonDefectAfterDone.changed).toBe(false);
    expect(nonDefectAfterDone.session).toBe(session);

    // 3. Non-restart actions after session.status === "completed" leave session unchanged
    const completedSession = applyLabAction(deepFreeze(session), DOKUMENTASI_PILOT_LAB, {
      type: "advance_stage",
    }).session;
    expect(completedSession.status).toBe("completed");

    const postCompleteAdvance = applyLabAction(
      deepFreeze(completedSession),
      DOKUMENTASI_PILOT_LAB,
      { type: "advance_stage" },
    );
    expect(postCompleteAdvance.changed).toBe(false);
    expect(postCompleteAdvance.session).toBe(completedSession);

    const postCompleteFlag = applyLabAction(
      deepFreeze(completedSession),
      DOKUMENTASI_PILOT_LAB,
      { type: "flag_item", itemId: cleanItem.id },
    );
    expect(postCompleteFlag.changed).toBe(false);
    expect(postCompleteFlag.session).toBe(completedSession);
  });
});
