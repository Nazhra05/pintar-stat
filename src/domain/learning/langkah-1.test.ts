import { describe, expect, it } from "vitest";
import { FACTS, checkPlacement, type FactId, type Source } from "@/domain/learning/langkah-1";

const right = Object.fromEntries(FACTS.map((f) => [f.id, f.source])) as Record<FactId, Source>;

describe("checkPlacement", () => {
  it("every fact under the office that counts it: complete, nothing wrong", () => {
    expect(checkPlacement(right)).toEqual({ complete: true, wrong: [] });
  });

  it("a fact under the other office is wrong", () => {
    const placed = { ...right, "kapan-dinkes": "dukcapil" as const };
    expect(checkPlacement(placed)).toEqual({ complete: false, wrong: ["kapan-dinkes"] });
  });

  it("a fact not placed yet is neither complete nor wrong", () => {
    const placed: Partial<Record<FactId, Source>> = { ...right };
    delete placed["apa-dukcapil"];
    expect(checkPlacement(placed)).toEqual({ complete: false, wrong: [] });
  });

  it("each office gets one fact for what, when, and where it counts", () => {
    for (const source of ["dinkes", "dukcapil"] as const) {
      expect(FACTS.filter((f) => f.source === source).map((f) => f.aspect).sort()).toEqual(["apa", "dimana", "kapan"]);
    }
  });
});
