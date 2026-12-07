import { describe, expect, it } from "vitest";
import type { ModuleId } from "@/domain/curriculum/types";
import { STAGE_1_2_MODULES } from "./modules-stage-1-2";
import { STAGE_3_4_MODULES } from "./modules-stage-3-4";
import { STAGE_5_6_MODULES } from "./modules-stage-5-6";
import {
  computeModuleCompletionSummary,
  getCanonicalModuleUnitCounts,
} from "./progress-parity";

const LEARNING_MODULE_IDS: readonly ModuleId[] = [
  "MOD-01",
  "MOD-02",
  "MOD-03",
  "MOD-04",
  "MOD-05",
  "MOD-06",
];

describe("Canonical Module Progress Parity (L-12)", () => {
  it("returns positive canonical unit counts for MOD-01..MOD-06 matching stage definitions", () => {
    const counts = getCanonicalModuleUnitCounts();

    for (const moduleId of LEARNING_MODULE_IDS) {
      expect(counts[moduleId]).toBeGreaterThan(0);
    }

    expect(counts["MOD-01"]).toBe(STAGE_1_2_MODULES["MOD-01"].units.length);
    expect(counts["MOD-02"]).toBe(STAGE_1_2_MODULES["MOD-02"].units.length);
    expect(counts["MOD-03"]).toBe(STAGE_3_4_MODULES["MOD-03"].units.length);
    expect(counts["MOD-04"]).toBe(STAGE_3_4_MODULES["MOD-04"].units.length);
    expect(counts["MOD-05"]).toBe(STAGE_5_6_MODULES["MOD-05"].units.length);
    expect(counts["MOD-06"]).toBe(STAGE_5_6_MODULES["MOD-06"].units.length);
  });

  it("never marks a 4-unit module complete when only 1 of 4 units is completed (U-30 /beranda parity guard)", () => {
    const summary = computeModuleCompletionSummary(
      [{ moduleId: "MOD-02", unitId: "MOD-02-U1", status: "completed" }],
      { "MOD-02": 4 },
    );

    expect(summary.byModule["MOD-02"]).toEqual({
      completedUnitIds: ["MOD-02-U1"],
      completedUnits: 1,
      totalUnits: 4,
      isComplete: false,
      progressPercent: 25,
    });
    expect(summary.completedModuleIds.has("MOD-02")).toBe(false);
  });

  it("still reports isComplete=false when 3 of 4 units are completed", () => {
    const summary = computeModuleCompletionSummary(
      [
        { moduleId: "MOD-02", unitId: "MOD-02-U1", status: "completed" },
        { moduleId: "MOD-02", unitId: "MOD-02-U2", status: "completed" },
        { moduleId: "MOD-02", unitId: "MOD-02-U3", status: "completed" },
      ],
      { "MOD-02": 4 },
    );

    expect(summary.byModule["MOD-02"]).toEqual({
      completedUnitIds: ["MOD-02-U1", "MOD-02-U2", "MOD-02-U3"],
      completedUnits: 3,
      totalUnits: 4,
      isComplete: false,
      progressPercent: 75,
    });
    expect(summary.completedModuleIds.has("MOD-02")).toBe(false);
  });

  it("marks a module complete only when all N distinct units are completed (supporting both 'completed' and 'done')", () => {
    const withCompleted = computeModuleCompletionSummary(
      [
        { moduleId: "MOD-02", unitId: "MOD-02-U1", status: "completed" },
        { moduleId: "MOD-02", unitId: "MOD-02-U2", status: "completed" },
        { moduleId: "MOD-02", unitId: "MOD-02-U3", status: "completed" },
        { moduleId: "MOD-02", unitId: "MOD-02-U4", status: "completed" },
      ],
      { "MOD-02": 4 },
    );

    expect(withCompleted.byModule["MOD-02"]).toEqual({
      completedUnitIds: ["MOD-02-U1", "MOD-02-U2", "MOD-02-U3", "MOD-02-U4"],
      completedUnits: 4,
      totalUnits: 4,
      isComplete: true,
      progressPercent: 100,
    });
    expect(withCompleted.completedModuleIds.has("MOD-02")).toBe(true);

    const withDone = computeModuleCompletionSummary(
      [
        { moduleId: "MOD-02", unitId: "MOD-02-U1", status: "done" },
        { moduleId: "MOD-02", unitId: "MOD-02-U2", status: "done" },
        { moduleId: "MOD-02", unitId: "MOD-02-U3", status: "completed" },
        { moduleId: "MOD-02", unitId: "MOD-02-U4", status: "done" },
      ],
      { "MOD-02": 4 },
    );

    expect(withDone.byModule["MOD-02"]).toEqual({
      completedUnitIds: ["MOD-02-U1", "MOD-02-U2", "MOD-02-U3", "MOD-02-U4"],
      completedUnits: 4,
      totalUnits: 4,
      isComplete: true,
      progressPercent: 100,
    });
    expect(withDone.completedModuleIds.has("MOD-02")).toBe(true);
  });

  it("deduplicates repeated completed rows for the same unitId so 4x MOD-02-U1 counts as 1 unit", () => {
    const summary = computeModuleCompletionSummary(
      [
        { moduleId: "MOD-02", unitId: "MOD-02-U1", status: "completed" },
        { moduleId: "MOD-02", unitId: "MOD-02-U1", status: "done" },
        { moduleId: "MOD-02", unitId: "MOD-02-U1", status: "completed" },
        { moduleId: "MOD-02", unitId: "MOD-02-U1", status: "completed" },
      ],
      { "MOD-02": 4 },
    );

    expect(summary.byModule["MOD-02"]).toEqual({
      completedUnitIds: ["MOD-02-U1"],
      completedUnits: 1,
      totalUnits: 4,
      isComplete: false,
      progressPercent: 25,
    });
    expect(summary.completedModuleIds.has("MOD-02")).toBe(false);
  });

  it("ignores non-completed rows ('in_progress', 'not_started') in completedUnits", () => {
    const summary = computeModuleCompletionSummary(
      [
        { moduleId: "MOD-02", unitId: "MOD-02-U1", status: "completed" },
        { moduleId: "MOD-02", unitId: "MOD-02-U2", status: "in_progress" },
        { moduleId: "MOD-02", unitId: "MOD-02-U3", status: "not_started" },
        { moduleId: "MOD-02", unitId: "MOD-02-U4", status: "in_progress" },
      ],
      { "MOD-02": 4 },
    );

    expect(summary.byModule["MOD-02"]).toEqual({
      completedUnitIds: ["MOD-02-U1"],
      completedUnits: 1,
      totalUnits: 4,
      isComplete: false,
      progressPercent: 25,
    });
    expect(summary.completedModuleIds.has("MOD-02")).toBe(false);
  });

  it("adapts dynamically to custom unitCounts such as 5 micro-bites in MOD-01", () => {
    const fourOfFive = computeModuleCompletionSummary(
      [
        { moduleId: "MOD-01", unitId: "MOD-01-U1", status: "completed" },
        { moduleId: "MOD-01", unitId: "MOD-01-U2", status: "completed" },
        { moduleId: "MOD-01", unitId: "MOD-01-U3", status: "completed" },
        { moduleId: "MOD-01", unitId: "MOD-01-U4", status: "completed" },
      ],
      { "MOD-01": 5 },
    );

    expect(fourOfFive.byModule["MOD-01"]).toEqual({
      completedUnitIds: ["MOD-01-U1", "MOD-01-U2", "MOD-01-U3", "MOD-01-U4"],
      completedUnits: 4,
      totalUnits: 5,
      isComplete: false,
      progressPercent: 80,
    });
    expect(fourOfFive.completedModuleIds.has("MOD-01")).toBe(false);

    const fiveOfFive = computeModuleCompletionSummary(
      [
        { moduleId: "MOD-01", unitId: "MOD-01-U1", status: "completed" },
        { moduleId: "MOD-01", unitId: "MOD-01-U2", status: "completed" },
        { moduleId: "MOD-01", unitId: "MOD-01-U3", status: "completed" },
        { moduleId: "MOD-01", unitId: "MOD-01-U4", status: "completed" },
        { moduleId: "MOD-01", unitId: "MOD-01-U5", status: "completed" },
      ],
      { "MOD-01": 5 },
    );

    expect(fiveOfFive.byModule["MOD-01"]).toEqual({
      completedUnitIds: [
        "MOD-01-U1",
        "MOD-01-U2",
        "MOD-01-U3",
        "MOD-01-U4",
        "MOD-01-U5",
      ],
      completedUnits: 5,
      totalUnits: 5,
      isComplete: true,
      progressPercent: 100,
    });
    expect(fiveOfFive.completedModuleIds.has("MOD-01")).toBe(true);
  });

  it("never marks zero-unit modules like MOD-00 complete even with zero completed units", () => {
    const summary = computeModuleCompletionSummary([], { "MOD-00": 0 });

    expect(summary.byModule["MOD-00"]).toEqual({
      completedUnitIds: [],
      completedUnits: 0,
      totalUnits: 0,
      isComplete: false,
      progressPercent: 0,
    });
    expect(summary.completedModuleIds.has("MOD-00")).toBe(false);
  });
});
