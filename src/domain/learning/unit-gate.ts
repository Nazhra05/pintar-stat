export type UnitPracticeKind =
  | "quick-check"
  | "case-workbench"
  | "defect-spotter"
  | "romantik-simulator"
  | "gate1-simulator"
  | "survey-precision-lab"
  | "simbatik-adjudicator-lab"
  | "mini-role-sort"
  | "artifact-spot"
  | "data-shelf-matcher"
  | "live-table-sandbox";

export type UnitPracticeGateStatus =
  | "locked-unanswered"
  | "locked-retry"
  | "unlocked-solved"
  | "unlocked-reviewed";

export interface UnitPracticeGateInput {
  practiceKind: UnitPracticeKind;
  alreadyCompleted: boolean;
  selectedOptionIsCorrect: boolean | null;
  labSolved: boolean;
}

export interface UnitPracticeGateResult {
  unlocked: boolean;
  status: UnitPracticeGateStatus;
  helperMessage: string;
}

/**
 * Evaluates whether Beat 3 (Praktik Langsung) is satisfied for advancing
 * to Beat 4 (Meja Kerja) and marking a learning unit complete.
 * Already-completed units remain freely reviewable.
 */
export function evaluateUnitPracticeGate(
  input: UnitPracticeGateInput,
): UnitPracticeGateResult {
  if (input.alreadyCompleted) {
    return {
      unlocked: true,
      status: "unlocked-reviewed",
      helperMessage:
        "Unit ini sudah selesai. Anda bebas meninjau kembali materi atau melanjutkan ke langkah berikutnya.",
    };
  }

  if (input.practiceKind === "quick-check") {
    if (input.selectedOptionIsCorrect === true) {
      return {
        unlocked: true,
        status: "unlocked-solved",
        helperMessage:
          "Jawaban Anda tepat. Silakan lanjut ke langkah menerapkan di meja kerja.",
      };
    }

    if (input.selectedOptionIsCorrect === false) {
      return {
        unlocked: false,
        status: "locked-retry",
        helperMessage:
          "Jawaban belum tepat. Silakan baca umpan balik dan coba pilih jawaban lain hingga tepat agar langkah berikutnya terbuka.",
      };
    }

    return {
      unlocked: false,
      status: "locked-unanswered",
      helperMessage:
        "Selesaikan praktik ini terlebih dahulu agar langkah berikutnya terbuka.",
    };
  }

  if (input.labSolved) {
    return {
      unlocked: true,
      status: "unlocked-solved",
      helperMessage:
        "Praktik langsung selesai dengan tepat. Silakan lanjut ke langkah menerapkan di meja kerja.",
    };
  }

  return {
    unlocked: false,
    status: "locked-unanswered",
    helperMessage:
      "Selesaikan praktik ini terlebih dahulu agar langkah berikutnya terbuka.",
  };
}

/**
 * Returns true if the learner may advance from the current Beat index (0..2).
 * Beat 0 (Situasi) and Beat 1 (Konsep) are always open; Beat 2 (Praktik)
 * requires the practice gate to be unlocked.
 */
export function canAdvanceModuleBeat(
  activeBeat: number,
  gate: UnitPracticeGateResult,
): boolean {
  if (activeBeat < 2) {
    return true;
  }
  if (activeBeat === 2) {
    return gate.unlocked;
  }
  return gate.unlocked;
}

/**
 * Guards unit completion persistence so an unsolved unit can never be marked Selesai.
 */
export function canCompleteUnit(gate: UnitPracticeGateResult): boolean {
  return gate.unlocked;
}
