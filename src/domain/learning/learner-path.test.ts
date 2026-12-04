import { describe, expect, it } from "vitest";
import { buildLearnerPath } from "@/domain/learning/learner-path";

const course0 = {
  position: 0,
  name: "Kelas Nol",
  title: "Melek Data",
  steps: [
    { id: "a", position: 1, name: "Satu" },
    { id: "b", position: 2, name: "Dua" },
    { id: "c", position: 3, name: "Tiga" },
  ],
};
const course1 = {
  position: 1,
  name: "Kelas Satu",
  title: "Pengelola Data",
  steps: [
    { id: "d", position: 1, name: "Empat" },
    { id: "e", position: 2, name: "Lima" },
  ],
};

const day1 = new Date("2026-11-01T03:00:00Z");
const day2 = new Date("2026-11-02T03:00:00Z");

describe("buildLearnerPath", () => {
  it("zero progress: first step of the first course is current, no title", () => {
    const path = buildLearnerPath([course1, course0], []);
    expect(path.title).toBeNull();
    expect(path.lastCompletedAt).toBeNull();
    expect(path.course?.position).toBe(0);
    expect(path.course?.steps.map((s) => s.status)).toEqual(["current", "upcoming", "upcoming"]);
  });

  it("middle of the course: done, current, upcoming", () => {
    const path = buildLearnerPath([course0], [
      { stepId: "a", completedAt: day1 },
      { stepId: "b", completedAt: day2 },
    ]);
    expect(path.title).toBeNull();
    expect(path.course?.steps.map((s) => s.status)).toEqual(["done", "done", "current"]);
    expect(path.lastCompletedAt).toEqual(day2);
  });

  it("course done with no next course: title set, course null, completedCourse preserved for replay", () => {
    const path = buildLearnerPath([course0], [
      { stepId: "a", completedAt: day1 },
      { stepId: "b", completedAt: day1 },
      { stepId: "c", completedAt: day2 },
    ]);
    expect(path.title).toBe("Melek Data");
    expect(path.course).toBeNull();
    expect(path.completedCourse?.position).toBe(0);
    expect(path.completedCourse?.steps.map((s) => s.status)).toEqual(["done", "done", "done"]);
    expect(path.lastCompletedAt).toEqual(day2);
  });

  it("first course done: title of the first, path of the second", () => {
    const path = buildLearnerPath([course0, course1], [
      { stepId: "a", completedAt: day1 },
      { stepId: "b", completedAt: day1 },
      { stepId: "c", completedAt: day1 },
    ]);
    expect(path.title).toBe("Melek Data");
    expect(path.course?.name).toBe("Kelas Satu");
    expect(path.course?.steps.map((s) => s.status)).toEqual(["current", "upcoming"]);
  });

  it("two courses done: title of the highest finished course", () => {
    const path = buildLearnerPath([course1, course0], [
      { stepId: "a", completedAt: day1 },
      { stepId: "b", completedAt: day1 },
      { stepId: "c", completedAt: day1 },
      { stepId: "d", completedAt: day2 },
      { stepId: "e", completedAt: day2 },
    ]);
    expect(path.title).toBe("Pengelola Data");
    expect(path.course).toBeNull();
  });
});
