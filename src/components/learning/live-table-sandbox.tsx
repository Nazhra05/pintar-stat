"use client";

import { useState } from "react";
import {
  computeLiveTableState,
  evaluateLiveTableBeat1,
  inspectLiveTableCell,
  type LiveTableBeat1Spec,
  type LiveTableCellSpec,
  type LiveTableRepairChoice,
  type LiveTableSandboxSpec,
} from "@/domain/learning/live-table-engine";

export interface LiveTableBreakBeat1Props {
  spec: LiveTableBeat1Spec;
  alreadyTriggered?: boolean;
  onTriggered?: () => void;
}

export function LiveTableBreakBeat1({
  spec,
  alreadyTriggered = false,
  onTriggered,
}: LiveTableBreakBeat1Props) {
  const [triggered, setTriggered] = useState(alreadyTriggered);
  const evaluation = evaluateLiveTableBeat1(spec, triggered);

  function handleTrigger() {
    if (triggered) return;
    setTriggered(true);
    onTriggered?.();
  }

  return (
    <div className="ps-lts-stage">
      <div className="ps-lts-card">
        <div className="ps-lts-head">
          <div>
            <span className="ps-lts-office">{spec.office}</span>
            <h2 className="ps-lts-title">{spec.tableTitle}</h2>
          </div>
          <span
            className={`ps-lts-total-pill${
              evaluation.status === "error" ? " is-error" : ""
            }`}
            role="status"
          >
            {spec.totalLabel}: {evaluation.totalDisplay}
          </span>
        </div>

        <div className="ps-lts-table-wrap">
          <table className="ps-lts-table">
            <thead>
              <tr>
                {spec.columns.map((col) => (
                  <th key={col} scope="col">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {spec.rows.map((row) => (
                <tr key={row.id}>
                  {row.cells.map((cellText, idx) => (
                    <td key={`${row.id}-${idx}`}>{cellText}</td>
                  ))}
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th scope="row" colSpan={Math.max(1, spec.columns.length - 1)}>
                  {spec.totalLabel}
                </th>
                <td
                  className={`ps-lts-total-cell${
                    evaluation.status === "error" ? " is-error" : ""
                  }`}
                >
                  {evaluation.totalDisplay}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        <div className="ps-lts-actions">
          <button
            type="button"
            className="ps-btn"
            disabled={triggered}
            onClick={handleTrigger}
          >
            {triggered ? "Total Sudah Diuji" : spec.actionLabel}
          </button>
        </div>

        {evaluation.formulaBarMessage ? (
          <div className="ps-lts-formula-bar is-error" role="status" aria-live="polite">
            <span className="ps-lts-fx" aria-hidden="true">
              fx
            </span>
            <span className="ps-lts-formula-text">
              {evaluation.formulaBarMessage}
            </span>
          </div>
        ) : null}
      </div>
    </div>
  );
}

interface LiveTableSandboxInteractiveProps {
  spec: LiveTableSandboxSpec;
  alreadySolved?: boolean;
  onSolved?: () => void;
  onMistake?: () => void;
}

function buildInitialRepairs(
  spec: LiveTableSandboxSpec,
  alreadySolved: boolean,
): Record<string, string> {
  if (!alreadySolved) return {};
  const map: Record<string, string> = {};
  for (const row of spec.rows) {
    for (const cell of row.cells) {
      if (cell.correctRepairId) {
        map[cell.id] = cell.correctRepairId;
      }
    }
  }
  return map;
}

function findCellById(
  spec: LiveTableSandboxSpec,
  cellId: string | null,
): LiveTableCellSpec | null {
  if (!cellId) return null;
  for (const row of spec.rows) {
    for (const cell of row.cells) {
      if (cell.id === cellId) return cell;
    }
  }
  return null;
}

function LiveTableSandboxInteractive({
  spec,
  alreadySolved = false,
  onSolved,
  onMistake,
}: LiveTableSandboxInteractiveProps) {
  const [appliedRepairs, setAppliedRepairs] = useState<Record<string, string>>(
    () => buildInitialRepairs(spec, alreadySolved),
  );
  const [activeCellId, setActiveCellId] = useState<string | null>(null);
  const [calmNotice, setCalmNotice] = useState<{
    cellId: string;
    message: string;
  } | null>(null);
  const [mismatchFeedback, setMismatchFeedback] = useState<string | null>(null);
  const [didNotifySolved, setDidNotifySolved] = useState(alreadySolved);

  const state = computeLiveTableState(spec, appliedRepairs);
  const activeCell = findCellById(spec, activeCellId);
  const isGuided = spec.mode === "guided";

  function handleCellTap(cell: LiveTableCellSpec) {
    if (state.solved) return;
    const inspection = inspectLiveTableCell(spec, cell.id, appliedRepairs);

    if (inspection.kind === "clean" || inspection.kind === "repaired") {
      setActiveCellId(null);
      setMismatchFeedback(null);
      setCalmNotice({
        cellId: cell.id,
        message: inspection.message,
      });
      return;
    }

    setCalmNotice(null);
    setMismatchFeedback(null);
    setActiveCellId(cell.id);
  }

  function handleApplyRepair(
    cell: LiveTableCellSpec,
    choice: LiveTableRepairChoice,
  ) {
    if (state.solved) return;

    const nextRepairs = {
      ...appliedRepairs,
      [cell.id]: choice.id,
    };
    setAppliedRepairs(nextRepairs);
    const nextState = computeLiveTableState(spec, nextRepairs);

    if (choice.id === cell.correctRepairId) {
      setMismatchFeedback(null);
      setCalmNotice(null);
      setActiveCellId(null);

      if (nextState.solved && !didNotifySolved) {
        setDidNotifySolved(true);
        onSolved?.();
      }
      return;
    }

    setMismatchFeedback(
      choice.mismatchFeedback ||
        "Pilihan perbaikan ini belum sesuai. Coba opsi lain.",
    );
    onMistake?.();
  }

  return (
    <div className="ps-lts-stage">
      {isGuided && spec.prompt ? (
        <p className="ps-lts-prompt">{spec.prompt}</p>
      ) : null}

      <div className="ps-lts-card">
        <div className="ps-lts-head">
          <h2 className="ps-lts-title">{spec.tableTitle}</h2>
          <span
            className={`ps-lts-total-pill${
              state.formulaStatus === "valid" ? " is-valid" : " is-error"
            }`}
            role="status"
          >
            {spec.totalLabel}: {state.totalDisplay}
          </span>
        </div>

        <div className="ps-lts-table-wrap">
          <table className="ps-lts-table">
            <thead>
              <tr>
                {spec.columns.map((col) => (
                  <th key={col} scope="col">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {spec.rows.map((row) => (
                <tr key={row.id}>
                  {row.cells.map((cell) => {
                    const display = state.cellDisplayById[cell.id] ?? cell.display;
                    const cellStatus = state.cellStatusById[cell.id] ?? "clean";
                    const isSelected = activeCellId === cell.id;
                    const isCalmSelected = calmNotice?.cellId === cell.id;
                    const showGuidedTarget =
                      isGuided && cellStatus === "needs-repair";
                    const showWrongState = cellStatus === "wrong-repair";
                    const showRepairedState = cellStatus === "repaired";

                    const btnClass = [
                      "ps-lts-cell-btn",
                      isSelected ? "is-selected" : "",
                      isCalmSelected ? "is-calm" : "",
                      showGuidedTarget ? "is-guided-target" : "",
                      showWrongState ? "is-wrong" : "",
                      showRepairedState ? "is-repaired" : "",
                    ]
                      .filter(Boolean)
                      .join(" ");

                    return (
                      <td key={cell.id} className="ps-lts-td-interactive">
                        <button
                          type="button"
                          className={btnClass}
                          disabled={state.solved}
                          aria-pressed={isSelected}
                          onClick={() => handleCellTap(cell)}
                        >
                          <span>{display}</span>
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th scope="row" colSpan={Math.max(1, spec.columns.length - 1)}>
                  {spec.totalLabel}
                </th>
                <td
                  className={`ps-lts-total-cell${
                    state.formulaStatus === "valid" ? " is-valid" : " is-error"
                  }`}
                >
                  {state.totalDisplay}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Live formula bar */}
        <div
          className={`ps-lts-formula-bar${
            state.formulaStatus === "valid" ? " is-valid" : " is-error"
          }`}
          role="status"
          aria-live="polite"
        >
          <span className="ps-lts-fx" aria-hidden="true">
            fx
          </span>
          <span className="ps-lts-formula-text">{state.formulaMessage}</span>
        </div>

        {/* Calm confirmation for clean cell taps */}
        {calmNotice && !state.solved ? (
          <div className="ps-lts-calm-note" role="status" aria-live="polite">
            {calmNotice.message}
          </div>
        ) : null}

        {/* Inline repair picker when a broken cell is tapped */}
        {activeCell && activeCell.repairChoices && !state.solved ? (
          <div
            className="ps-lts-picker"
            role="region"
            aria-label={`Perbaiki sel ${state.cellDisplayById[activeCell.id] ?? activeCell.display}`}
          >
            <div className="ps-lts-picker-head">
              <span className="ps-lts-picker-label">
                Pilih perbaikan untuk{" "}
                <strong>
                  {state.cellDisplayById[activeCell.id] ?? activeCell.display}
                </strong>
                :
              </span>
            </div>

            <div className="ps-lts-picker-options">
              {activeCell.repairChoices.map((choice) => {
                const isChosen = appliedRepairs[activeCell.id] === choice.id;
                const isWrongChosen =
                  isChosen && choice.id !== activeCell.correctRepairId;
                return (
                  <button
                    key={choice.id}
                    type="button"
                    className={`ps-lts-choice-btn${
                      isWrongChosen ? " is-wrong" : ""
                    }`}
                    onClick={() => handleApplyRepair(activeCell, choice)}
                  >
                    {choice.label}
                  </button>
                );
              })}
            </div>

            {mismatchFeedback ? (
              <p className="ps-lts-mismatch" role="status" aria-live="polite">
                {mismatchFeedback}
              </p>
            ) : null}
          </div>
        ) : null}

        {/* Inline 1-line concept anchor revealed only after table solves */}
        {state.solved && state.inlineTerm ? (
          <div className="ps-lts-inline-term" role="status">
            <strong className="ps-lts-term-name">{state.inlineTerm.term}</strong>
            <p className="ps-lts-term-meaning">{state.inlineTerm.meaning}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export interface LiveTableGuidedBeat2Props {
  spec: LiveTableSandboxSpec;
  alreadySolved?: boolean;
  onSolved?: () => void;
  onMistake?: () => void;
}

export function LiveTableGuidedBeat2({
  spec,
  alreadySolved = false,
  onSolved,
  onMistake,
}: LiveTableGuidedBeat2Props) {
  return (
    <LiveTableSandboxInteractive
      spec={spec}
      alreadySolved={alreadySolved}
      onSolved={onSolved}
      onMistake={onMistake}
    />
  );
}

export interface LiveTablePracticeBeat3Props {
  spec: LiveTableSandboxSpec;
  alreadySolved?: boolean;
  onSolved?: () => void;
  onMistake?: () => void;
}

export function LiveTablePracticeBeat3({
  spec,
  alreadySolved = false,
  onSolved,
  onMistake,
}: LiveTablePracticeBeat3Props) {
  return (
    <LiveTableSandboxInteractive
      spec={spec}
      alreadySolved={alreadySolved}
      onSolved={onSolved}
      onMistake={onMistake}
    />
  );
}
