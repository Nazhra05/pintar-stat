import { describe, expect, it } from "vitest";
import {
  evaluateMasteryGate,
  evaluateTransferChoice,
  evaluateTwoSlotMatch,
  type TransferChoiceCheckSpec,
  type TwoSlotMatchCheckSpec,
} from "./mastery-loop";

const SAMPLE_TRANSFER_CHOICE: TransferChoiceCheckSpec = {
  kind: "transfer-choice",
  context:
    "Dinas Pertanian perlu data luas panen padi tingkat nagari minggu ini, sedangkan di Portal INDAH hanya tersedia total tingkat kabupaten tahun lalu.",
  question: "Langkah mana yang paling tepat dilakukan sebelum turun lapangan?",
  options: [
    {
      id: "use-indah-only",
      label: "Pakai saja angka kabupaten di INDAH tanpa mengumpulkan data nagari.",
      isCorrect: false,
      feedback:
        "Belum tepat karena cakupan wilayah dan waktu belum menjawab kebutuhan data tingkat nagari minggu ini.",
    },
    {
      id: "collect-nagari-with-ref",
      label:
        "Tetap kumpulkan data tingkat nagari yang dibutuhkan sambil memakai data kabupaten sebagai pembanding.",
      isCorrect: true,
      feedback:
        "Tepat. Cek ketersediaan data selalu menilai kecocokan topik, tingkat wilayah, dan periode waktu.",
    },
  ],
};

const SAMPLE_TWO_SLOT_MATCH: TwoSlotMatchCheckSpec = {
  kind: "two-slot-match",
  context:
    "Dinas Sosial menyusun indikator Jumlah Keluarga Penerima Bantuan menurut Desil Kesejahteraan.",
  prompt: "Pasangkan masing-masing bagian ke kolom yang tepat.",
  slots: [
    { id: "satuan", label: "Satuan" },
    { id: "klasifikasi", label: "Klasifikasi" },
  ],
  items: [
    {
      id: "keluarga",
      label: "Keluarga",
      correctSlotId: "satuan",
      wrongHint: "Keluarga adalah unit hitung angka, bukan pengelompokan kategori.",
    },
    {
      id: "desil",
      label: "Desil 1-4",
      correctSlotId: "klasifikasi",
      wrongHint: "Desil 1-4 adalah kelompok kategori penerima, bukan satuan hitung.",
    },
  ],
  solvedFeedback:
    "Tepat. Satuan menampung unit ukur angka (Keluarga), sedangkan Klasifikasi menampung kategori (Desil 1-4).",
};

describe("Within-Lesson Mastery Loop (L-17)", () => {
  it("evaluates transfer-choice for empty/unknown, wrong, and correct selections", () => {
    const emptyResult = evaluateTransferChoice(SAMPLE_TRANSFER_CHOICE, "");
    expect(emptyResult.valid).toBe(false);
    expect(emptyResult.passed).toBe(false);

    const unknownResult = evaluateTransferChoice(
      SAMPLE_TRANSFER_CHOICE,
      "non-existent",
    );
    expect(unknownResult.valid).toBe(false);
    expect(unknownResult.passed).toBe(false);

    const wrongResult = evaluateTransferChoice(
      SAMPLE_TRANSFER_CHOICE,
      "use-indah-only",
    );
    expect(wrongResult.valid).toBe(true);
    expect(wrongResult.passed).toBe(false);
    expect(wrongResult.feedback).toContain("cakupan wilayah");

    const passResult = evaluateTransferChoice(
      SAMPLE_TRANSFER_CHOICE,
      "collect-nagari-with-ref",
    );
    expect(passResult.valid).toBe(true);
    expect(passResult.passed).toBe(true);
    expect(passResult.feedback).toContain("kecocokan topik");
  });

  it("evaluates two-slot-match for partial, swapped, and exact assignments", () => {
    const partial = evaluateTwoSlotMatch(SAMPLE_TWO_SLOT_MATCH, {
      keluarga: "satuan",
    });
    expect(partial.allAssigned).toBe(false);
    expect(partial.passed).toBe(false);
    expect(partial.itemResults.desil.assignedSlotId).toBeNull();

    const swapped = evaluateTwoSlotMatch(SAMPLE_TWO_SLOT_MATCH, {
      keluarga: "klasifikasi",
      desil: "satuan",
    });
    expect(swapped.allAssigned).toBe(true);
    expect(swapped.passed).toBe(false);
    expect(swapped.itemResults.keluarga.isCorrect).toBe(false);
    expect(swapped.itemResults.desil.isCorrect).toBe(false);
    expect(swapped.itemResults.keluarga.message).toContain("unit hitung");
    expect(swapped.itemResults.desil.message).toContain("kelompok kategori");

    const solved = evaluateTwoSlotMatch(SAMPLE_TWO_SLOT_MATCH, {
      keluarga: "satuan",
      desil: "klasifikasi",
    });
    expect(solved.allAssigned).toBe(true);
    expect(solved.passed).toBe(true);
    expect(solved.itemResults.keluarga.isCorrect).toBe(true);
    expect(solved.itemResults.desil.isCorrect).toBe(true);
    expect(solved.feedback).toBe(SAMPLE_TWO_SLOT_MATCH.solvedFeedback);
  });

  it("ignores unknown slot IDs in two-slot-match assignments", () => {
    const invalidSlot = evaluateTwoSlotMatch(SAMPLE_TWO_SLOT_MATCH, {
      keluarga: "unknown-slot",
      desil: "klasifikasi",
    });
    expect(invalidSlot.allAssigned).toBe(false);
    expect(invalidSlot.passed).toBe(false);
    expect(invalidSlot.itemResults.keluarga.assignedSlotId).toBeNull();
  });

  it("unlocks immediately when unit has no mastery spec or is already completed", () => {
    const noSpec = evaluateMasteryGate({
      hasMasterySpec: false,
      hasRequeueSpec: false,
      alreadyCompleted: false,
      mistakeCount: 2,
      requeuePassed: false,
      transferPassed: false,
    });
    expect(noSpec).toEqual({
      requiresRequeue: false,
      activeStage: "unlocked",
      unlocked: true,
      helperMessage: null,
    });

    const completedUnit = evaluateMasteryGate({
      hasMasterySpec: true,
      hasRequeueSpec: true,
      alreadyCompleted: true,
      mistakeCount: 3,
      requeuePassed: false,
      transferPassed: false,
    });
    expect(completedUnit).toEqual({
      requiresRequeue: false,
      activeStage: "unlocked",
      unlocked: true,
      helperMessage: null,
    });
  });

  it("routes zero-mistake learners directly to transfer check and unlocks once passed", () => {
    const lockedTransfer = evaluateMasteryGate({
      hasMasterySpec: true,
      hasRequeueSpec: true,
      alreadyCompleted: false,
      mistakeCount: 0,
      requeuePassed: false,
      transferPassed: false,
    });
    expect(lockedTransfer.requiresRequeue).toBe(false);
    expect(lockedTransfer.activeStage).toBe("transfer");
    expect(lockedTransfer.unlocked).toBe(false);
    expect(lockedTransfer.helperMessage).toBeTruthy();

    const unlocked = evaluateMasteryGate({
      hasMasterySpec: true,
      hasRequeueSpec: true,
      alreadyCompleted: false,
      mistakeCount: 0,
      requeuePassed: false,
      transferPassed: true,
    });
    expect(unlocked).toEqual({
      requiresRequeue: false,
      activeStage: "unlocked",
      unlocked: true,
      helperMessage: null,
    });
  });

  it("enforces mistake requeue before transfer check when mistakeCount > 0 and requeue exists", () => {
    const step1Requeue = evaluateMasteryGate({
      hasMasterySpec: true,
      hasRequeueSpec: true,
      alreadyCompleted: false,
      mistakeCount: 1,
      requeuePassed: false,
      transferPassed: false,
    });
    expect(step1Requeue.requiresRequeue).toBe(true);
    expect(step1Requeue.activeStage).toBe("requeue");
    expect(step1Requeue.unlocked).toBe(false);

    // Even if transferPassed were true somehow, requeue must pass first
    const transferCannotBypassRequeue = evaluateMasteryGate({
      hasMasterySpec: true,
      hasRequeueSpec: true,
      alreadyCompleted: false,
      mistakeCount: 2,
      requeuePassed: false,
      transferPassed: true,
    });
    expect(transferCannotBypassRequeue.activeStage).toBe("requeue");
    expect(transferCannotBypassRequeue.unlocked).toBe(false);

    // After requeue passes, learner moves to transfer check
    const step2Transfer = evaluateMasteryGate({
      hasMasterySpec: true,
      hasRequeueSpec: true,
      alreadyCompleted: false,
      mistakeCount: 1,
      requeuePassed: true,
      transferPassed: false,
    });
    expect(step2Transfer.requiresRequeue).toBe(true);
    expect(step2Transfer.activeStage).toBe("transfer");
    expect(step2Transfer.unlocked).toBe(false);

    // After both requeue and transfer pass, Beat 4B unlocks
    const step3Unlocked = evaluateMasteryGate({
      hasMasterySpec: true,
      hasRequeueSpec: true,
      alreadyCompleted: false,
      mistakeCount: 1,
      requeuePassed: true,
      transferPassed: true,
    });
    expect(step3Unlocked).toEqual({
      requiresRequeue: true,
      activeStage: "unlocked",
      unlocked: true,
      helperMessage: null,
    });
  });

  it("skips requeue stage if mistakeCount > 0 but unit has no mistakeRequeue spec", () => {
    const transferOnly = evaluateMasteryGate({
      hasMasterySpec: true,
      hasRequeueSpec: false,
      alreadyCompleted: false,
      mistakeCount: 2,
      requeuePassed: false,
      transferPassed: false,
    });
    expect(transferOnly.requiresRequeue).toBe(false);
    expect(transferOnly.activeStage).toBe("transfer");
    expect(transferOnly.unlocked).toBe(false);
  });
});
