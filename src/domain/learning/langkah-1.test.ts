import { describe, expect, it } from "vitest";
import {
  CASES,
  GSBPM_PHASES,
  checkCases,
  evaluateRecommendation,
  type Bucket,
  type CaseId,
} from "@/domain/learning/langkah-1";

const right = Object.fromEntries(CASES.map((c) => [c.id, c.expected])) as Record<CaseId, Bucket>;

describe("checkCases", () => {
  it("every case matched to its counting office(s): complete, nothing wrong", () => {
    expect(checkCases(right)).toEqual({ complete: true, wrong: [] });
  });

  it("a mismatched case is reported in wrong and not complete", () => {
    const answers = { ...right, "lintas-tahun": "dinkes" as const };
    expect(checkCases(answers)).toEqual({ complete: false, wrong: ["lintas-tahun"] });
  });

  it("an unanswered case is neither complete nor wrong", () => {
    const answers: Partial<Record<CaseId, Bucket>> = { ...right };
    delete answers["belum-akta"];
    expect(checkCases(answers)).toEqual({ complete: false, wrong: [] });
  });

  it("covers all three answer categories across the three cases", () => {
    expect(CASES).toHaveLength(3);
    expect(CASES.map((c) => c.expected).sort()).toEqual(["both", "dinkes", "dukcapil"]);
  });
});

describe("evaluateRecommendation", () => {
  it("fits the posyandu & newborn service allocation need only with 412", () => {
    expect(evaluateRecommendation("412")).toEqual({ fitsNeed: true, key: "412" });
    expect(evaluateRecommendation("389")).toEqual({ fitsNeed: false, key: "389" });
    expect(evaluateRecommendation("both")).toEqual({ fitsNeed: false, key: "both" });
  });
});

describe("GSBPM_PHASES", () => {
  it("lists all 8 official GSBPM phases starting with Identifikasi Kebutuhan", () => {
    expect(GSBPM_PHASES).toHaveLength(8);
    expect(GSBPM_PHASES[0]).toBe("Identifikasi Kebutuhan");
    expect(GSBPM_PHASES[7]).toBe("Evaluasi");
  });
});
