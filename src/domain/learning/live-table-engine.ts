export interface LiveTableInlineTerm {
  readonly term: string;
  readonly meaning: string;
}

export interface LiveTableBeat1Row {
  readonly id: string;
  readonly cells: readonly string[];
}

export interface LiveTableBeat1Spec {
  readonly kind: "live-table-break";
  readonly tableTitle: string;
  readonly office: string;
  readonly columns: readonly string[];
  readonly rows: readonly LiveTableBeat1Row[];
  readonly totalLabel: string;
  readonly initialTotalDisplay: string;
  readonly actionLabel: string;
  readonly errorTotalDisplay: string;
  readonly errorFormulaBar: string;
}

export interface LiveTableBeat1Evaluation {
  readonly triggered: boolean;
  readonly status: "idle" | "error";
  readonly totalDisplay: string;
  readonly formulaBarMessage: string | null;
}

export interface LiveTableRepairChoice {
  readonly id: string;
  readonly label: string;
  readonly repairedDisplay: string;
  readonly repairedNumericValue: number | null;
  readonly repairedCompanionCell?: {
    readonly cellId: string;
    readonly display: string;
  };
  readonly mismatchFeedback: string;
}

export interface LiveTableCellSpec {
  readonly id: string;
  readonly display: string;
  readonly isSumTarget?: boolean;
  readonly numericValue?: number | null;
  readonly correctRepairId?: string;
  readonly repairChoices?: readonly LiveTableRepairChoice[];
}

export interface LiveTableRowSpec {
  readonly id: string;
  readonly cells: readonly LiveTableCellSpec[];
}

export interface LiveTableSandboxSpec {
  readonly kind: "live-table-sandbox";
  readonly mode: "guided" | "practice";
  readonly tableTitle: string;
  readonly prompt: string;
  readonly columns: readonly string[];
  readonly rows: readonly LiveTableRowSpec[];
  readonly totalLabel: string;
  readonly unitLabel: string;
  readonly errorFormulaMessage: string;
  readonly solvedFormulaMessage: string;
  readonly inlineTerm?: LiveTableInlineTerm;
}

export type LiveTableCellRuntimeStatus =
  | "clean"
  | "needs-repair"
  | "repaired"
  | "wrong-repair";

export interface LiveTableComputedState {
  readonly solved: boolean;
  readonly formulaStatus: "error" | "valid";
  readonly totalDisplay: string;
  readonly formulaMessage: string;
  readonly remainingBrokenCount: number;
  readonly totalBrokenCount: number;
  readonly cellDisplayById: Readonly<Record<string, string>>;
  readonly cellStatusById: Readonly<Record<string, LiveTableCellRuntimeStatus>>;
  readonly inlineTerm: LiveTableInlineTerm | null;
}

export interface LiveTableCellInspection {
  readonly found: boolean;
  readonly kind: "clean" | "needs-repair" | "repaired";
  readonly cellId: string;
  readonly currentDisplay: string;
  readonly message: string;
  readonly repairChoices: readonly LiveTableRepairChoice[];
  readonly appliedRepairId: string | null;
}

function formatIndonesianSum(value: number, unitLabel: string): string {
  const rounded = Math.round(value * 100) / 100;
  const formatted = Number.isInteger(rounded)
    ? String(rounded)
    : String(rounded).replace(".", ",");
  return `${formatted} ${unitLabel}`;
}

/**
 * Evaluates Beat 1 live breakdown when the learner clicks Hitung Total
 * on the uncleaned PUPR road table.
 */
export function evaluateLiveTableBeat1(
  spec: LiveTableBeat1Spec,
  triggered: boolean,
): LiveTableBeat1Evaluation {
  if (!triggered) {
    return {
      triggered: false,
      status: "idle",
      totalDisplay: spec.initialTotalDisplay,
      formulaBarMessage: null,
    };
  }

  return {
    triggered: true,
    status: "error",
    totalDisplay: spec.errorTotalDisplay,
    formulaBarMessage: spec.errorFormulaBar,
  };
}

/**
 * Computes live spreadsheet state, cell display overrides (including companion
 * split cells), and live =SUM output from the currently applied cell repairs.
 */
export function computeLiveTableState(
  spec: LiveTableSandboxSpec,
  appliedRepairs: Readonly<Record<string, string>>,
): LiveTableComputedState {
  const cellDisplayById: Record<string, string> = {};
  const cellStatusById: Record<string, LiveTableCellRuntimeStatus> = {};
  let totalBrokenCount = 0;
  let remainingBrokenCount = 0;
  let sumTotal = 0;
  let firstWrongFeedback: string | null = null;

  for (const row of spec.rows) {
    for (const cell of row.cells) {
      cellDisplayById[cell.id] = cell.display;
      cellStatusById[cell.id] = cell.correctRepairId ? "needs-repair" : "clean";
    }
  }

  for (const row of spec.rows) {
    for (const cell of row.cells) {
      if (cell.correctRepairId) {
        totalBrokenCount += 1;
        const appliedId = appliedRepairs[cell.id];
        const chosen = cell.repairChoices?.find((opt) => opt.id === appliedId);

        if (chosen) {
          cellDisplayById[cell.id] = chosen.repairedDisplay;
          if (chosen.repairedCompanionCell) {
            cellDisplayById[chosen.repairedCompanionCell.cellId] =
              chosen.repairedCompanionCell.display;
          }
        }

        if (appliedId === cell.correctRepairId && chosen) {
          cellStatusById[cell.id] = "repaired";
          if (
            cell.isSumTarget &&
            typeof chosen.repairedNumericValue === "number" &&
            Number.isFinite(chosen.repairedNumericValue)
          ) {
            sumTotal += chosen.repairedNumericValue;
          }
        } else {
          remainingBrokenCount += 1;
          if (chosen) {
            cellStatusById[cell.id] = "wrong-repair";
            if (!firstWrongFeedback && chosen.mismatchFeedback.trim().length > 0) {
              firstWrongFeedback = chosen.mismatchFeedback;
            }
          }
        }
      } else if (
        cell.isSumTarget &&
        typeof cell.numericValue === "number" &&
        Number.isFinite(cell.numericValue)
      ) {
        sumTotal += cell.numericValue;
      }
    }
  }

  const solved = totalBrokenCount > 0 && remainingBrokenCount === 0;

  if (!solved) {
    return {
      solved: false,
      formulaStatus: "error",
      totalDisplay: "#ERROR",
      formulaMessage: firstWrongFeedback ?? spec.errorFormulaMessage,
      remainingBrokenCount,
      totalBrokenCount,
      cellDisplayById,
      cellStatusById,
      inlineTerm: null,
    };
  }

  return {
    solved: true,
    formulaStatus: "valid",
    totalDisplay: formatIndonesianSum(sumTotal, spec.unitLabel),
    formulaMessage: spec.solvedFormulaMessage,
    remainingBrokenCount: 0,
    totalBrokenCount,
    cellDisplayById,
    cellStatusById,
    inlineTerm: spec.inlineTerm ?? null,
  };
}

/**
 * Inspects a cell tapped by the learner: clean or already-repaired cells
 * return a calm confirmation ("Sel ini sudah rapi"), while broken cells
 * expose their inline repair options.
 */
export function inspectLiveTableCell(
  spec: LiveTableSandboxSpec,
  cellId: string,
  appliedRepairs: Readonly<Record<string, string>>,
): LiveTableCellInspection {
  const state = computeLiveTableState(spec, appliedRepairs);

  for (const row of spec.rows) {
    for (const cell of row.cells) {
      if (cell.id !== cellId) continue;

      const currentDisplay = state.cellDisplayById[cell.id] ?? cell.display;
      const appliedId = appliedRepairs[cell.id] ?? null;

      if (!cell.correctRepairId) {
        return {
          found: true,
          kind: "clean",
          cellId: cell.id,
          currentDisplay,
          message: "Sel ini sudah rapi",
          repairChoices: [],
          appliedRepairId: null,
        };
      }

      if (appliedId === cell.correctRepairId) {
        return {
          found: true,
          kind: "repaired",
          cellId: cell.id,
          currentDisplay,
          message: "Sel ini sudah rapi",
          repairChoices: cell.repairChoices ?? [],
          appliedRepairId: appliedId,
        };
      }

      return {
        found: true,
        kind: "needs-repair",
        cellId: cell.id,
        currentDisplay,
        message: "Pilih perbaikan langsung untuk sel ini.",
        repairChoices: cell.repairChoices ?? [],
        appliedRepairId: appliedId,
      };
    }
  }

  return {
    found: false,
    kind: "clean",
    cellId,
    currentDisplay: "",
    message: "Sel tidak ditemukan.",
    repairChoices: [],
    appliedRepairId: null,
  };
}
