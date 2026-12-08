"use client";

import { useState } from "react";
import {
  evaluateMasteryGate,
  evaluateTransferChoice,
  evaluateTwoSlotMatch,
  type MasteryCheckSpec,
  type UnitMasteryConfig,
} from "@/domain/learning/mastery-loop";

const OPTION_LETTERS = ["A", "B", "C", "D"] as const;

export interface MasteryCheckCardProps {
  config: UnitMasteryConfig;
  mistakeCount: number;
  alreadyCompleted: boolean;
  onUnlocked?: () => void;
}

export function MasteryCheckCard({
  config,
  mistakeCount,
  alreadyCompleted,
  onUnlocked,
}: MasteryCheckCardProps) {
  const [requeuePassed, setRequeuePassed] = useState(false);
  const [transferPassed, setTransferPassed] = useState(false);
  const [justClearedRequeue, setJustClearedRequeue] = useState(false);
  const [passedFeedback, setPassedFeedback] = useState<string | null>(null);

  const [selectedOptionId, setSelectedOptionId] = useState("");
  const [choiceChecked, setChoiceChecked] = useState(false);

  const [slotAssignments, setSlotAssignments] = useState<
    Record<string, string>
  >({});
  const [slotChecked, setSlotChecked] = useState(false);

  const hasRequeueSpec = Boolean(config.mistakeRequeue);
  const gate = evaluateMasteryGate({
    hasMasterySpec: true,
    hasRequeueSpec,
    alreadyCompleted,
    mistakeCount,
    requeuePassed,
    transferPassed,
  });

  const isRequeueStage =
    gate.activeStage === "requeue" && Boolean(config.mistakeRequeue);
  const activeSpec: MasteryCheckSpec =
    isRequeueStage && config.mistakeRequeue
      ? config.mistakeRequeue
      : config.transferCheck;

  const badgeText = isRequeueStage
    ? "Ulangi Titik Rawan (1 cek cepat)"
    : alreadyCompleted
      ? "Cek Paham di Kasus Baru (Sudah Lulus)"
      : "Cek Paham di Kasus Baru";

  function handleStageSuccess(feedbackText: string) {
    if (isRequeueStage) {
      setRequeuePassed(true);
      setJustClearedRequeue(true);
      setSelectedOptionId("");
      setChoiceChecked(false);
      setSlotAssignments({});
      setSlotChecked(false);
      return;
    }

    const nextGate = evaluateMasteryGate({
      hasMasterySpec: true,
      hasRequeueSpec,
      alreadyCompleted,
      mistakeCount,
      requeuePassed,
      transferPassed: true,
    });

    setTransferPassed(true);
    setPassedFeedback(feedbackText);
    if (nextGate.unlocked) {
      onUnlocked?.();
    }
  }

  function handleCheckChoice() {
    if (activeSpec.kind !== "transfer-choice") return;
    const evaluation = evaluateTransferChoice(activeSpec, selectedOptionId);
    setChoiceChecked(true);
    if (evaluation.passed) {
      handleStageSuccess(evaluation.feedback);
    }
  }

  function handleCheckTwoSlot() {
    if (activeSpec.kind !== "two-slot-match") return;
    const evaluation = evaluateTwoSlotMatch(activeSpec, slotAssignments);
    setSlotChecked(true);
    if (evaluation.passed) {
      handleStageSuccess(evaluation.feedback);
    }
  }

  if (transferPassed) {
    return (
      <section
        className="ps-mastery-card is-solved"
        aria-label="Hasil cek paham kasus baru"
      >
        <div className="ps-mastery-head">
          <span className="ps-mastery-badge is-solved">Cek Paham Lulus</span>
        </div>
        <h1 className="ps-beat-h1">Pemahaman Terverifikasi</h1>
        <p className="ps-mastery-feedback is-ok" role="status">
          {passedFeedback ??
            "Cek paham selesai. Kartu pegangan di bawah sudah terbuka."}
        </p>
      </section>
    );
  }

  const choiceEval =
    activeSpec.kind === "transfer-choice" && choiceChecked
      ? evaluateTransferChoice(activeSpec, selectedOptionId)
      : null;

  const slotEval =
    activeSpec.kind === "two-slot-match"
      ? evaluateTwoSlotMatch(activeSpec, slotAssignments)
      : null;

  return (
    <section className="ps-mastery-card" aria-label={badgeText}>
      <div className="ps-mastery-head">
        <span
          className={`ps-mastery-badge${isRequeueStage ? " is-requeue" : ""}`}
        >
          {badgeText}
        </span>
      </div>

      {justClearedRequeue && !isRequeueStage ? (
        <p className="ps-mastery-transition" role="status">
          Titik rawan sudah lurus. Sekarang selesaikan cek paham kasus baru di
          bawah ini.
        </p>
      ) : null}

      <h1 className="ps-beat-h1">
        {activeSpec.kind === "transfer-choice"
          ? activeSpec.question
          : activeSpec.prompt}
      </h1>

      <p className="ps-beat-instruction">{activeSpec.context}</p>

      {activeSpec.kind === "transfer-choice" ? (
        <div className="ps-mastery-body">
          <div
            className="ps-quick-options"
            role="radiogroup"
            aria-label={activeSpec.question}
          >
            {activeSpec.options.map((opt, idx) => {
              const isSelected = selectedOptionId === opt.id;
              const isWrongChecked =
                choiceChecked && isSelected && !opt.isCorrect;
              const stateClass = isWrongChecked
                ? " is-wrong"
                : isSelected
                  ? " is-selected"
                  : "";

              return (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  className={`ps-option-tile ps-player-option${stateClass}`}
                  onClick={() => {
                    setSelectedOptionId(opt.id);
                    setChoiceChecked(false);
                  }}
                >
                  <span className="ps-player-option-key" aria-hidden="true">
                    {OPTION_LETTERS[idx] ?? idx + 1}
                  </span>
                  <span className="ps-player-option-label">{opt.label}</span>
                </button>
              );
            })}
          </div>

          <div className="ps-mastery-actions">
            <button
              type="button"
              className="ps-btn ps-btn--sm"
              disabled={!selectedOptionId}
              onClick={handleCheckChoice}
            >
              Periksa Jawaban
            </button>
          </div>

          {choiceEval && !choiceEval.passed ? (
            <p className="ps-mastery-feedback is-retry" role="status">
              {choiceEval.feedback}
            </p>
          ) : null}
        </div>
      ) : (
        <div className="ps-mastery-body">
          <div className="ps-mastery-slot-list">
            {activeSpec.items.map((item) => {
              const chosenSlotId = slotAssignments[item.id] ?? "";
              const itemEval = slotChecked
                ? slotEval?.itemResults[item.id]
                : null;
              const itemClass = itemEval
                ? itemEval.isCorrect
                  ? " is-correct"
                  : " is-wrong"
                : "";

              return (
                <div
                  key={item.id}
                  className={`ps-mastery-slot-row${itemClass}`}
                >
                  <div className="ps-mastery-slot-item">
                    <span className="ps-mastery-slot-label">{item.label}</span>
                  </div>

                  <div
                    className="ps-mastery-slot-choices"
                    role="group"
                    aria-label={`Pilih kolom untuk ${item.label}`}
                  >
                    {activeSpec.slots.map((slot) => {
                      const isPicked = chosenSlotId === slot.id;
                      return (
                        <button
                          key={slot.id}
                          type="button"
                          aria-pressed={isPicked}
                          className={`ps-mastery-slot-btn${isPicked ? " is-selected" : ""}`}
                          onClick={() => {
                            setSlotAssignments((prev) => ({
                              ...prev,
                              [item.id]: slot.id,
                            }));
                            setSlotChecked(false);
                          }}
                        >
                          {slot.label}
                        </button>
                      );
                    })}
                  </div>

                  {itemEval && !itemEval.isCorrect ? (
                    <p className="ps-mastery-item-hint">{itemEval.message}</p>
                  ) : null}
                </div>
              );
            })}
          </div>

          <div className="ps-mastery-actions">
            <button
              type="button"
              className="ps-btn ps-btn--sm"
              disabled={!slotEval?.allAssigned}
              onClick={handleCheckTwoSlot}
            >
              Periksa Jawaban
            </button>
          </div>

          {slotChecked && slotEval && !slotEval.passed ? (
            <p className="ps-mastery-feedback is-retry" role="status">
              {slotEval.feedback}
            </p>
          ) : null}
        </div>
      )}
    </section>
  );
}
