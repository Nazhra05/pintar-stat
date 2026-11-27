import { describe, expect, it } from "vitest";
import { chooseGreeting } from "@/domain/beranda/greeting";
import type { LearnerPath } from "@/domain/learning/learner-path";

const steps = (...statuses: ("done" | "current" | "upcoming")[]) =>
  statuses.map((status, i) => ({ position: i + 1, name: `S${i + 1}`, status }));
const course = (...s: ("done" | "current" | "upcoming")[]): LearnerPath["course"] => ({
  position: 0,
  name: "Kelas Nol",
  steps: steps(...s),
});

// 2026-11-27 at the given Asia/Jakarta hour (UTC+7).
const at = (hour: number, minute = 0) =>
  new Date(Date.UTC(2026, 10, 27, hour - 7, minute));

const inProgress: LearnerPath = {
  title: null,
  course: course("done", "current", "upcoming"),
  lastCompletedAt: new Date("2026-11-26T03:00:00Z"),
};

describe("chooseGreeting", () => {
  it("no course left and a title earned", () => {
    const path: LearnerPath = { title: "Melek Data", course: null, lastCompletedAt: at(9) };
    expect(chooseGreeting(path, "Rahmi Putri", at(9))).toBe("Kelas berikutnya sedang disiapkan.");
  });

  it("no completion yet welcomes, even at night", () => {
    const path: LearnerPath = {
      title: null,
      course: course("current", "upcoming"),
      lastCompletedAt: null,
    };
    expect(chooseGreeting(path, "Rahmi Putri", at(22))).toBe("Selamat datang, Rahmi.");
  });

  it("title earned and the new course has no done step", () => {
    const path: LearnerPath = {
      title: "Melek Data",
      course: course("current", "upcoming"),
      lastCompletedAt: new Date("2026-11-26T03:00:00Z"),
    };
    expect(chooseGreeting(path, "Rahmi Putri", at(9))).toBe("Kelas baru menunggumu, Rahmi.");
  });

  it("last completion more than 7 days ago", () => {
    const path = { ...inProgress, lastCompletedAt: new Date("2026-11-19T16:59:00Z") };
    expect(chooseGreeting(path, "Rahmi Putri", at(9))).toBe("Senang kamu kembali, Rahmi.");
  });

  it("exactly 7 days ago still follows the hour", () => {
    const path = { ...inProgress, lastCompletedAt: new Date(at(9).getTime() - 7 * 86_400_000) };
    expect(chooseGreeting(path, "Rahmi Putri", at(9))).toBe("Selamat pagi, Rahmi.");
  });

  it.each([
    [3, 59, "Selamat malam"],
    [4, 0, "Selamat pagi"],
    [10, 59, "Selamat pagi"],
    [11, 0, "Selamat siang"],
    [14, 59, "Selamat siang"],
    [15, 0, "Selamat sore"],
    [17, 59, "Selamat sore"],
    [18, 0, "Selamat malam"],
  ])("hour %i:%i is %s", (h, m, word) => {
    expect(chooseGreeting(inProgress, "Rahmi Putri", at(h, m))).toBe(`${word}, Rahmi.`);
  });
});
