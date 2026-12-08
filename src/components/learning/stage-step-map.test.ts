import { describe, expect, it } from "vitest";
import { buildStageStepMapItems } from "@/components/learning/stage-step-map";
import { STAGE_1_2_MODULES } from "@/domain/learning/modules-stage-1-2";

const SAMPLE_UNITS = [
  { unitId: "MOD-01-U1", unitNumber: 1, title: "Cek Data Tersedia", estMinutes: 2 },
  { unitId: "MOD-01-U2", unitNumber: 2, title: "Susun Standar Data", estMinutes: 3 },
  { unitId: "MOD-01-U3", unitNumber: 3, title: "Tentukan Jalur Survei", estMinutes: 2 },
  { unitId: "MOD-01-U4", unitNumber: 4, title: "Siapkan Metadata Awal", estMinutes: 3 },
  { unitId: "MOD-01-U5", unitNumber: 5, title: "Uji Templat Tabel", estMinutes: 2 },
] as const;

describe("buildStageStepMapItems", () => {
  it("marks step 01 as current and remaining steps as upcoming when nothing is completed", () => {
    const result = buildStageStepMapItems(SAMPLE_UNITS, []);

    expect(result.doneCount).toBe(0);
    expect(result.totalCount).toBe(5);
    expect(result.nextUnitId).toBe("MOD-01-U1");
    expect(result.nextStepNumber).toBe(1);
    expect(result.isStageComplete).toBe(false);
    expect(result.items.map((item) => item.paddedNumber)).toEqual([
      "01",
      "02",
      "03",
      "04",
      "05",
    ]);
    expect(result.items.map((item) => item.status)).toEqual([
      "current",
      "upcoming",
      "upcoming",
      "upcoming",
      "upcoming",
    ]);
    expect(result.items[0]?.href).toBe("/belajar/MOD-01/MOD-01-U1");
    expect(result.items[4]?.href).toBe("/belajar/MOD-01/MOD-01-U5");
  });

  it("advances current pointer to the first incomplete step after sequential progress", () => {
    const result = buildStageStepMapItems(SAMPLE_UNITS, [
      "MOD-01-U1",
      "MOD-01-U2",
    ]);

    expect(result.doneCount).toBe(2);
    expect(result.totalCount).toBe(5);
    expect(result.nextUnitId).toBe("MOD-01-U3");
    expect(result.nextStepNumber).toBe(3);
    expect(result.isStageComplete).toBe(false);
    expect(result.items.map((item) => item.status)).toEqual([
      "done",
      "done",
      "current",
      "upcoming",
      "upcoming",
    ]);
  });

  it("handles out-of-order completion by pointing current to the earliest incomplete step", () => {
    const result = buildStageStepMapItems(SAMPLE_UNITS, ["MOD-01-U3"]);

    expect(result.doneCount).toBe(1);
    expect(result.nextUnitId).toBe("MOD-01-U1");
    expect(result.nextStepNumber).toBe(1);
    expect(result.isStageComplete).toBe(false);
    expect(result.items.map((item) => item.status)).toEqual([
      "current",
      "upcoming",
      "done",
      "upcoming",
      "upcoming",
    ]);
  });

  it("deduplicates repeated or foreign unitIds when counting doneCount", () => {
    const result = buildStageStepMapItems(SAMPLE_UNITS, [
      "MOD-01-U1",
      "MOD-01-U1",
      "MOD-02-U1",
    ]);

    expect(result.doneCount).toBe(1);
    expect(result.totalCount).toBe(5);
    expect(result.nextUnitId).toBe("MOD-01-U2");
    expect(result.nextStepNumber).toBe(2);
    expect(result.isStageComplete).toBe(false);
  });

  it("marks stage complete when every step is done", () => {
    const result = buildStageStepMapItems(
      SAMPLE_UNITS,
      SAMPLE_UNITS.map((unit) => unit.unitId),
    );

    expect(result.doneCount).toBe(5);
    expect(result.totalCount).toBe(5);
    expect(result.nextUnitId).toBeNull();
    expect(result.nextStepNumber).toBeNull();
    expect(result.isStageComplete).toBe(true);
    expect(result.items.every((item) => item.status === "done")).toBe(true);
  });

  it("resolves canonical MOD-01 module units with 2-argument call", () => {
    const mod01Units = STAGE_1_2_MODULES["MOD-01"].units;
    const result = buildStageStepMapItems(mod01Units, ["MOD-01-U1"]);

    expect(result.totalCount).toBe(mod01Units.length);
    expect(result.doneCount).toBe(1);
    expect(result.nextUnitId).toBe("MOD-01-U2");
    expect(result.nextStepNumber).toBe(2);
    expect(result.items[1]?.href).toBe("/belajar/MOD-01/MOD-01-U2");
  });

  it("returns empty non-complete state when units array is empty", () => {
    const result = buildStageStepMapItems([], ["MOD-01-U1"]);

    expect(result).toEqual({
      items: [],
      doneCount: 0,
      totalCount: 0,
      nextUnitId: null,
      nextStepNumber: null,
      isStageComplete: false,
    });
  });
});
