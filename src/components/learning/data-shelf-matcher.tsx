"use client";

import { useState } from "react";
import {
  evaluateBeat1Collision,
  evaluatePracticeCaseDecision,
  evaluateShelfMatch,
  NEW_COLLECTION_CHOICE_ID,
  summarizeShelfPractice,
  type DataShelfBeat1Spec,
  type DataShelfBeat2Spec,
  type DataShelfBeat3Spec,
  type ShelfCaseEvaluation,
  type ShelfMatchEvaluation,
} from "@/domain/learning/data-shelf-engine";

export interface DataShelfCollisionBeat1Props {
  spec: DataShelfBeat1Spec;
  alreadyTriggered?: boolean;
  onTriggered?: () => void;
}

export function DataShelfCollisionBeat1({
  spec,
  alreadyTriggered = false,
  onTriggered,
}: DataShelfCollisionBeat1Props) {
  const [triggered, setTriggered] = useState(alreadyTriggered);
  const evaluation = evaluateBeat1Collision(spec, triggered);

  function handleTrigger() {
    if (triggered) return;
    setTriggered(true);
    onTriggered?.();
  }

  return (
    <div className="ps-dsm-stage">
      <div
        className={`ps-dsm-plan-card${
          evaluation.status === "collision" ? " is-collision" : ""
        }`}
      >
        <div className="ps-dsm-card-head">
          <span className="ps-dsm-office">{spec.office}</span>
          {evaluation.wasteHighlight ? (
            <span className="ps-dsm-waste-pill" role="status">
              {evaluation.wasteHighlight}
            </span>
          ) : null}
        </div>

        <p className="ps-dsm-plan-title">{spec.planTitle}</p>

        <div className="ps-dsm-meta-row">
          <span className="ps-dsm-meta-chip">Biaya: {spec.costLabel}</span>
          <span className="ps-dsm-meta-chip">Waktu: {spec.timeLabel}</span>
        </div>

        <div className="ps-dsm-plan-actions">
          <button
            type="button"
            className="ps-btn"
            disabled={triggered}
            onClick={handleTrigger}
          >
            {triggered ? "Rencana Dijalankan" : spec.actionLabel}
          </button>
        </div>
      </div>

      {evaluation.triggered ? (
        <div className="ps-dsm-collision-panel" role="status" aria-live="polite">
          <div className="ps-dsm-collision-banner">
            <span className="ps-dsm-collision-source">
              {spec.collisionSource}
            </span>
            <p className="ps-dsm-collision-title">
              {evaluation.collisionBanner}
            </p>
          </div>

          {evaluation.inlineTerm ? (
            <div className="ps-dsm-inline-term">
              <strong className="ps-dsm-term-name">
                {evaluation.inlineTerm.term}
              </strong>
              <p className="ps-dsm-term-meaning">
                {evaluation.inlineTerm.meaning}
              </p>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export interface DataShelfGuidedBeat2Props {
  spec: DataShelfBeat2Spec;
  alreadySolved?: boolean;
  onSolved?: () => void;
  onMistake?: () => void;
}

export function DataShelfGuidedBeat2({
  spec,
  alreadySolved = false,
  onSolved,
  onMistake,
}: DataShelfGuidedBeat2Props) {
  const [selectedChoiceId, setSelectedChoiceId] = useState(
    alreadySolved ? spec.expectedChoiceId : "",
  );
  const [evaluation, setEvaluation] = useState<ShelfMatchEvaluation | null>(
    alreadySolved ? evaluateShelfMatch(spec, spec.expectedChoiceId) : null,
  );
  const [solved, setSolved] = useState(alreadySolved);

  function handleSelect(choiceId: string) {
    if (solved) return;
    const nextEval = evaluateShelfMatch(spec, choiceId);
    setSelectedChoiceId(choiceId);
    setEvaluation(nextEval);
    if (nextEval.matched) {
      setSolved(true);
      onSolved?.();
    } else {
      onMistake?.();
    }
  }

  return (
    <div className="ps-dsm-stage">
      <p className="ps-dsm-prompt">{spec.prompt}</p>

      <div className="ps-dsm-shelf-section">
        <div className="ps-dsm-section-head">
          <span className="ps-dsm-section-label">
            Rak Data Resmi ({spec.shelfItems.length} data tersedia)
          </span>
          {evaluation?.savingsBadge ? (
            <span className="ps-dsm-savings-pill" role="status">
              {evaluation.savingsBadge}
            </span>
          ) : null}
        </div>

        <div className="ps-dsm-shelf-grid ps-dsm-shelf-grid--2">
          {spec.shelfItems.map((item, index) => {
            const isSelected = selectedChoiceId === item.id;
            const isMatched =
              Boolean(evaluation?.matched) &&
              evaluation?.matchedShelfItemId === item.id;
            const isWrong =
              Boolean(evaluation) && !evaluation?.matched && isSelected;

            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isSelected}
                disabled={solved && !isMatched}
                className={`ps-dsm-shelf-btn${isMatched ? " is-matched" : ""}${
                  isWrong ? " is-wrong" : ""
                }`}
                onClick={() => handleSelect(item.id)}
              >
                <span className="ps-dsm-shelf-num">Rak 0{index + 1}</span>
                <span className="ps-dsm-shelf-title">{item.title}</span>
                <span className="ps-dsm-shelf-meta">
                  <span>{item.source}</span>
                  <span>{item.scope}</span>
                  <span>{item.period}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        className={`ps-dsm-connector${evaluation?.matched ? " is-matched" : ""}`}
        aria-hidden="true"
      >
        <span>
          {evaluation?.matched
            ? "Terhubung ke Rak Data Resmi"
            : "Pilih sumber yang tepat di rak atas"}
        </span>
      </div>

      <div
        className={`ps-dsm-request-card${
          evaluation?.matched ? " is-matched" : ""
        }`}
      >
        <span className="ps-dsm-office">{spec.requestOffice}</span>
        <p className="ps-dsm-request-title">{spec.requestTitle}</p>

        <div className="ps-dsm-request-actions">
          <button
            type="button"
            disabled={solved}
            className={`ps-dsm-new-btn${
              selectedChoiceId === NEW_COLLECTION_CHOICE_ID &&
              evaluation &&
              !evaluation.matched
                ? " is-wrong"
                : ""
            }`}
            onClick={() => handleSelect(NEW_COLLECTION_CHOICE_ID)}
          >
            {spec.newCollectionLabel}
          </button>
        </div>
      </div>

      {evaluation ? (
        <div
          className={`ps-dsm-feedback ${
            evaluation.matched ? "is-matched" : "is-wrong"
          }`}
          role="status"
          aria-live="polite"
        >
          <p className="ps-dsm-feedback-text">{evaluation.feedback}</p>
          {evaluation.matched && spec.inlineTerm ? (
            <div className="ps-dsm-inline-term">
              <strong className="ps-dsm-term-name">{spec.inlineTerm.term}</strong>
              <p className="ps-dsm-term-meaning">{spec.inlineTerm.meaning}</p>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export interface DataShelfPracticeBeat3Props {
  spec: DataShelfBeat3Spec;
  alreadySolved?: boolean;
  onSolved?: () => void;
  onMistake?: () => void;
}

export function DataShelfPracticeBeat3({
  spec,
  alreadySolved = false,
  onSolved,
  onMistake,
}: DataShelfPracticeBeat3Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [solvedCaseIds, setSolvedCaseIds] = useState<string[]>(
    alreadySolved ? spec.cases.map((item) => item.id) : [],
  );
  const [mistakeCount, setMistakeCount] = useState(0);
  const [lastChoiceId, setLastChoiceId] = useState<string | null>(null);
  const [lastEvaluation, setLastEvaluation] =
    useState<ShelfCaseEvaluation | null>(null);

  const currentCase = spec.cases[activeIndex] ?? spec.cases[0];
  const summary = summarizeShelfPractice(spec, solvedCaseIds, mistakeCount);
  const isCurrentCaseSolved = currentCase
    ? solvedCaseIds.includes(currentCase.id)
    : false;
  const hasNextCase = activeIndex < spec.cases.length - 1;

  function handleRouteChoice(choiceId: string) {
    if (!currentCase || isCurrentCaseSolved) return;

    const evaluation = evaluatePracticeCaseDecision(
      spec,
      currentCase.id,
      choiceId,
    );
    setLastChoiceId(choiceId);
    setLastEvaluation(evaluation);

    if (evaluation.isCorrect) {
      const nextSolved = solvedCaseIds.includes(currentCase.id)
        ? solvedCaseIds
        : [...solvedCaseIds, currentCase.id];
      setSolvedCaseIds(nextSolved);

      const nextSummary = summarizeShelfPractice(spec, nextSolved, mistakeCount);
      if (nextSummary.allSolved) {
        onSolved?.();
      }
      return;
    }

    setMistakeCount((prev) => prev + 1);
    onMistake?.();
  }

  function handleNextCase() {
    if (!hasNextCase) return;
    setActiveIndex((prev) => prev + 1);
    setLastChoiceId(null);
    setLastEvaluation(null);
  }

  if (!currentCase) {
    return null;
  }

  return (
    <div className="ps-dsm-stage">
      {/* Live efficiency & progress meter */}
      <div className="ps-dsm-meter" aria-label="Ringkasan efisiensi rencana OPD">
        <div className="ps-dsm-meter-cell">
          <span className="ps-dsm-meter-label">Progres Kasus</span>
          <strong className="ps-dsm-meter-value">
            {summary.solvedCount} dari {summary.totalCases} selesai
          </strong>
        </div>
        <div className="ps-dsm-meter-cell">
          <span className="ps-dsm-meter-label">Anggaran Dihemat</span>
          <strong
            className={`ps-dsm-meter-value${
              summary.savedCostJuta > 0 ? " is-saved" : ""
            }`}
          >
            {summary.savedCostJuta > 0 ? `Rp ${summary.savedCostJuta} jt` : "Rp 0"}
          </strong>
        </div>
        <div className="ps-dsm-meter-cell">
          <span className="ps-dsm-meter-label">Waktu Dihemat</span>
          <strong
            className={`ps-dsm-meter-value${
              summary.savedWeeks > 0 ? " is-saved" : ""
            }`}
          >
            {summary.savedWeeks} minggu
          </strong>
        </div>
      </div>

      {/* 3-item Rak Data Resmi */}
      <div className="ps-dsm-shelf-section">
        <div className="ps-dsm-section-head">
          <span className="ps-dsm-section-label">{spec.shelfTitle}</span>
          <span className="ps-dsm-section-sub">
            Ketuk data yang cocok untuk pakai data resmi
          </span>
        </div>

        <div className="ps-dsm-shelf-grid ps-dsm-shelf-grid--3">
          {spec.shelfItems.map((item, index) => {
            const isSelected = lastChoiceId === item.id;
            const isMatched =
              isCurrentCaseSolved &&
              currentCase.expectedAction === "use-official" &&
              currentCase.expectedShelfItemId === item.id;
            const isWrong =
              Boolean(lastEvaluation) &&
              !lastEvaluation?.isCorrect &&
              isSelected;

            return (
              <button
                key={item.id}
                type="button"
                disabled={isCurrentCaseSolved}
                aria-pressed={isMatched || isSelected}
                className={`ps-dsm-shelf-btn${isMatched ? " is-matched" : ""}${
                  isWrong ? " is-wrong" : ""
                }`}
                onClick={() => handleRouteChoice(item.id)}
              >
                <span className="ps-dsm-shelf-num">Rak 0{index + 1}</span>
                <span className="ps-dsm-shelf-title">{item.title}</span>
                <span className="ps-dsm-shelf-meta">
                  <span>{item.source}</span>
                  <span>{item.scope}</span>
                  <span>{item.period}</span>
                </span>
                <span className="ps-dsm-shelf-cta">Pakai Data Resmi</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Single incoming neutral OPD proposal card */}
      <div
        className={`ps-dsm-request-card${
          isCurrentCaseSolved ? " is-matched" : ""
        }`}
      >
        <div className="ps-dsm-card-head">
          <span className="ps-dsm-case-badge">
            Kasus {activeIndex + 1} dari {spec.cases.length}
          </span>
          <span className="ps-dsm-office">{currentCase.office}</span>
        </div>

        <p className="ps-dsm-request-title">{currentCase.proposalText}</p>

        {currentCase.scopeNote ? (
          <p className="ps-dsm-scope-note">{currentCase.scopeNote}</p>
        ) : null}

        <div className="ps-dsm-request-actions">
          <button
            type="button"
            disabled={isCurrentCaseSolved}
            className={`ps-dsm-new-btn${
              isCurrentCaseSolved &&
              currentCase.expectedAction === "new-collection"
                ? " is-matched"
                : lastChoiceId === NEW_COLLECTION_CHOICE_ID &&
                    lastEvaluation &&
                    !lastEvaluation.isCorrect
                  ? " is-wrong"
                  : ""
            }`}
            onClick={() => handleRouteChoice(NEW_COLLECTION_CHOICE_ID)}
          >
            {spec.newCollectionButtonLabel}
          </button>
        </div>
      </div>

      {/* Honest feedback & progression */}
      {lastEvaluation ? (
        <div
          className={`ps-dsm-feedback ${
            lastEvaluation.isCorrect ? "is-matched" : "is-wrong"
          }`}
          role="status"
          aria-live="polite"
        >
          <p className="ps-dsm-feedback-text">{lastEvaluation.feedback}</p>
          {lastEvaluation.isCorrect && hasNextCase ? (
            <button
              type="button"
              className="ps-btn ps-btn--sm"
              onClick={handleNextCase}
            >
              Kasus Berikutnya →
            </button>
          ) : null}
        </div>
      ) : null}

      {summary.allSolved ? (
        <div className="ps-dsm-complete-strip" role="status">
          <strong>Semua 3 usulan selesai diperiksa.</strong>{" "}
          <span>
            {summary.reusedCount} usulan memakai data resmi (hemat Rp{" "}
            {summary.savedCostJuta} jt dan {summary.savedWeeks} minggu),{" "}
            {summary.newCollectionsCount} usulan dibuat pendataan baru.
          </span>
        </div>
      ) : null}
    </div>
  );
}
