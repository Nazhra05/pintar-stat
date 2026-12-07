import { describe, expect, it } from "vitest";
import {
  assertValidFeedbackPayload,
  validateGate1Advisory,
} from "@/domain/assessment/feedback-validator";
import {
  buildInitialSpacedSchedule,
  evaluateSpacedDrillAnswer,
  selectPendingSpacedTray,
  SPACED_DRILLS,
  type SpacedScheduleEntry,
} from "@/domain/assessment/spaced-retrieval";

const RAW_NIK_REGEX = /(?<!\d)\d{16}(?!\d)/;

describe("SPACED_DRILLS & IP-06 Spaced Retrieval Engine", () => {
  it("encodes all 24 drills with 12/4/4/4 wave distribution and valid FT+FP+FR copy", () => {
    expect(SPACED_DRILLS).toHaveLength(24);

    const h0 = SPACED_DRILLS.filter((d) => d.wave === "H0");
    const h7 = SPACED_DRILLS.filter((d) => d.wave === "H7");
    const h21 = SPACED_DRILLS.filter((d) => d.wave === "H21");
    const h60 = SPACED_DRILLS.filter((d) => d.wave === "H60");

    expect(h0).toHaveLength(12);
    expect(h7).toHaveLength(4);
    expect(h21).toHaveLength(4);
    expect(h60).toHaveLength(4);

    const uniqueIds = new Set(SPACED_DRILLS.map((d) => d.drillId));
    expect(uniqueIds.size).toBe(24);

    for (const drill of SPACED_DRILLS) {
      assertValidFeedbackPayload(drill.correctFeedback);
      assertValidFeedbackPayload(drill.incorrectFeedback);
      expect(drill.options).toHaveLength(3);
      expect(
        drill.options.some((opt) => opt.key === drill.correctOptionKey),
      ).toBe(true);

      const allCopy = [
        drill.title,
        drill.prompt,
        ...drill.options.map((o) => o.label),
      ].join(" ");
      expect(allCopy).not.toMatch(/[\u00B7\u2022]/);
      expect(allCopy).not.toMatch(/opd-mu/i);
      expect(allCopy).not.toMatch(RAW_NIK_REGEX);
    }

    const gate1Drill = SPACED_DRILLS.find((d) => d.drillId === "H21-03");
    expect(gate1Drill).toBeDefined();
    expect(
      validateGate1Advisory(gate1Drill!.correctFeedback.task_correction_ft).ok,
    ).toBe(true);
  });

  it("computes Hari 0/+7/+21/+60 dates, interleaves categories, and prioritizes flagged misconceptions", () => {
    const completedAt = new Date("2026-12-01T08:00:00.000Z");
    const schedule = buildInitialSpacedSchedule(completedAt, ["M-10", "M-14"]);

    expect(schedule).toHaveLength(24);

    const h0 = schedule.filter((item) => item.wave === "H0");
    const h7 = schedule.filter((item) => item.wave === "H7");
    const h21 = schedule.filter((item) => item.wave === "H21");
    const h60 = schedule.filter((item) => item.wave === "H60");

    expect(h0[0]!.dueAt.toISOString()).toBe("2026-12-01T08:00:00.000Z");
    expect(h7[0]!.dueAt.toISOString()).toBe("2026-12-08T08:00:00.000Z");
    expect(h21[0]!.dueAt.toISOString()).toBe("2026-12-22T08:00:00.000Z");
    expect(h60[0]!.dueAt.toISOString()).toBe("2027-01-30T08:00:00.000Z");

    // Flagged misconception M-10 should be prioritized at start of H0 and H21
    expect(h0[0]!.itemId).toBe("H0-06");
    expect(h21[0]!.itemId).toBe("H21-02");
    expect(h21[1]!.itemId).toBe("H21-03"); // M-14 prioritized second in H21

    // Check interleaving in H0: Kompromin/Survei/Lintas and Production/Privacy/Governance are mixed
    const h0Drills = h0.map(
      (entry) => SPACED_DRILLS.find((d) => d.drillId === entry.itemId)!,
    );
    const hasMixedTransitions = h0Drills.some(
      (drill, idx) =>
        idx > 0 &&
        (drill.category.workflow !== h0Drills[idx - 1]!.category.workflow ||
          drill.category.focus !== h0Drills[idx - 1]!.category.focus),
    );
    expect(hasMixedTransitions).toBe(true);
  });

  it("adaptively re-queues missed drills into the next wave with linked JA-0x and records remediatedAt on pass", () => {
    const start = new Date("2026-12-01T08:00:00.000Z");
    const schedule = buildInitialSpacedSchedule(start);
    const h7Item = schedule.find((item) => item.itemId === "H7-02")!;
    const h7Time = new Date("2026-12-08T09:00:00.000Z");

    const wrongEval = evaluateSpacedDrillAnswer(h7Item, "H7-02", "C", h7Time);
    expect(wrongEval.isCorrect).toBe(false);
    expect(wrongEval.linkedJobAid).toBe("JA-01");
    expect(wrongEval.feedback.correctness_state).toBe("incorrect");
    expect(wrongEval.updatedItem.wave).toBe("H21");
    expect(wrongEval.updatedItem.requeueCount).toBe(1);
    expect(wrongEval.updatedItem.remediatedAt).toBeNull();
    expect(wrongEval.updatedItem.dueAt.getTime()).toBeGreaterThan(
      h7Time.getTime(),
    );

    const h21Time = new Date("2026-12-22T09:00:00.000Z");
    const rightEval = evaluateSpacedDrillAnswer(
      wrongEval.updatedItem,
      "H7-02",
      "A",
      h21Time,
    );
    expect(rightEval.isCorrect).toBe(true);
    expect(rightEval.feedback.correctness_state).toBe("correct");
    expect(rightEval.updatedItem.remediatedAt?.toISOString()).toBe(
      h21Time.toISOString(),
    );
    expect(rightEval.updatedItem.requeueCount).toBe(1);
  });

  it("handles 45-day overdue items non-punitively without resetting prior completions or locking modules", () => {
    const start = new Date("2026-12-01T08:00:00.000Z");
    const schedule = buildInitialSpacedSchedule(start);

    // Mark first 3 H0 drills completed
    const mutated: SpacedScheduleEntry[] = schedule.map((item, index) =>
      index < 3
        ? {
            ...item,
            lastResult: "correct",
            remediatedAt: new Date("2026-12-01T10:00:00.000Z"),
          }
        : item,
    );

    // Fast forward 45 days later
    const day45 = new Date("2027-01-15T08:00:00.000Z");
    const tray = selectPendingSpacedTray(mutated, day45);

    expect(tray.trayLabel).toBe("Penyegaran Menunggu (2 mnt)");
    expect(tray.completedCount).toBe(3);
    expect(tray.progressPreserved).toBe(true);
    expect(tray.modulesLocked).toBe(false);
    // Remaining H0 (9) + H7 (4) + H21 (4) = 17 due items; H60 (4) still upcoming
    expect(tray.dueItems).toHaveLength(17);
    expect(tray.upcomingItems).toHaveLength(4);
    expect(tray.overdueCount).toBe(17);
  });
});
