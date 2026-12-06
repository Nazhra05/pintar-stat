import { describe, expect, it } from "vitest";
import {
  CIRCUIT_ACTIVITIES,
  evaluateKomprominCircuit,
  evaluatePlanAuditTap,
  evaluateScreen1Path,
  evaluateScreen2Path,
  evaluateTriageChoice,
  INITIAL_CIRCUIT_STATE,
  PLAN_AUDIT_ROWS,
  SCREEN_1_OPTIONS,
  SCREEN_2_OPTIONS,
  TAKEAWAY_CARD,
  TRACK_COMPARISONS,
  TRIAGE_CASES,
  type CircuitActivityId,
  type CircuitState,
} from "./langkah-3";

describe("Kelas 0 Langkah 3 domain logic", () => {
  describe("Screen 1: Catatan Sudah Ada di Lapangan", () => {
    it("marks routine puskesmas reports as passed and introduces Kompromin", () => {
      const result = evaluateScreen1Path("puskesmas-report");
      expect(result.passed).toBe(true);
      expect(result.trackRevealed).toBe("kompromin");
      expect(result.tone).toBe("success");
      expect(result.metrics.every((m) => m.tone === "good")).toBe(true);
      expect(result.feedback).toContain("Kompromin");
    });

    it("flags door-to-door collection with high resource spikes", () => {
      const result = evaluateScreen1Path("door-to-door");
      expect(result.passed).toBe(false);
      expect(result.trackRevealed).toBeNull();
      expect(result.tone).toBe("alert");
      expect(result.metrics.every((m) => m.tone === "danger" && m.level >= 80)).toBe(true);
    });

    it("keeps option labels neutral without spoiler terms", () => {
      for (const option of SCREEN_1_OPTIONS) {
        expect(option.label.toLowerCase()).not.toContain("kompromin");
        expect(option.label.toLowerCase()).not.toContain("survei");
      }
    });
  });

  describe("Screen 2: Kapan Catatan Saja Tidak Cukup?", () => {
    it("reveals missing cancellation reason when using hotel records", () => {
      const result = evaluateScreen2Path("hotel-records");
      expect(result.passed).toBe(false);
      expect(result.trackRevealed).toBeNull();
      expect(result.rows).toEqual([
        { field: "Jumlah tamu", value: "420", isMissing: false },
        { field: "Alasan batal", value: "[Tidak tercatat]", isMissing: true },
      ]);
    });

    it("captures cancellation reasons and introduces Survei when asking visitor sample", () => {
      const result = evaluateScreen2Path("visitor-sample");
      expect(result.passed).toBe(true);
      expect(result.trackRevealed).toBe("survei");
      expect(result.rows.every((row) => !row.isMissing)).toBe(true);
      expect(result.feedback).toContain("Survei");
    });

    it("keeps option labels neutral without spoiler terms", () => {
      for (const option of SCREEN_2_OPTIONS) {
        expect(option.label.toLowerCase()).not.toContain("kompromin");
        expect(option.label.toLowerCase()).not.toContain("survei");
      }
    });
  });

  describe("Screen 3: Exhaustive 64-combination Kompromin circuit evaluator", () => {
    const ids: CircuitActivityId[] = CIRCUIT_ACTIVITIES.map((a) => a.id);

    it("starts with all 6 switches ON and fails with extra-survey status", () => {
      expect(Object.values(INITIAL_CIRCUIT_STATE).every(Boolean)).toBe(true);
      const result = evaluateKomprominCircuit(INITIAL_CIRCUIT_STATE);
      expect(result.passed).toBe(false);
      expect(result.status).toBe("extra-survey");
      expect(result.extraSurveyIds).toEqual([
        "kerangka-sampel",
        "pemilihan-sampel",
        "penimbang",
      ]);
      expect(result.missingCoreIds).toEqual([]);
    });

    it("evaluates all 64 toggle combinations deterministically with exactly 1 passing state", () => {
      let passingStates = 0;
      let extraSurveyOnlyCount = 0;
      let missingCoreOnlyCount = 0;
      let mixedErrorCount = 0;

      for (let mask = 0; mask < 64; mask++) {
        const state = Object.fromEntries(
          ids.map((id, idx) => [id, Boolean((mask >> idx) & 1)]),
        ) as CircuitState;

        const evaluation = evaluateKomprominCircuit(state);
        expect(evaluation.feedback.length).toBeGreaterThan(15);

        const expectedExtra = CIRCUIT_ACTIVITIES.filter(
          (a) => !a.requiredForKompromin && state[a.id],
        ).map((a) => a.id);
        const expectedMissing = CIRCUIT_ACTIVITIES.filter(
          (a) => a.requiredForKompromin && !state[a.id],
        ).map((a) => a.id);

        expect(evaluation.extraSurveyIds).toEqual(expectedExtra);
        expect(evaluation.missingCoreIds).toEqual(expectedMissing);
        expect(evaluation.misconfiguredIds).toEqual([...expectedExtra, ...expectedMissing]);

        if (evaluation.passed) {
          passingStates += 1;
          expect(evaluation.status).toBe("passed");
          expect(state).toEqual({
            identifikasi: true,
            "kerangka-sampel": false,
            "dummy-table": true,
            "pemilihan-sampel": false,
            penimbang: false,
            pemeriksaan: true,
          });
        } else if (expectedExtra.length > 0 && expectedMissing.length > 0) {
          mixedErrorCount += 1;
          expect(evaluation.status).toBe("mixed-error");
        } else if (expectedExtra.length > 0) {
          extraSurveyOnlyCount += 1;
          expect(evaluation.status).toBe("extra-survey");
        } else {
          missingCoreOnlyCount += 1;
          expect(evaluation.status).toBe("missing-core");
        }
      }

      // 2^3 - 1 = 7 extra-only, 2^3 - 1 = 7 missing-only, 7 * 7 = 49 mixed, 1 passing => 64 total
      expect(passingStates).toBe(1);
      expect(extraSurveyOnlyCount).toBe(7);
      expect(missingCoreOnlyCount).toBe(7);
      expect(mixedErrorCount).toBe(49);
      expect(passingStates + extraSurveyOnlyCount + missingCoreOnlyCount + mixedErrorCount).toBe(
        64,
      );
    });
  });

  describe("Screen 4: Plan audit (spot the mismatch)", () => {
    it("identifies instrumen row as the sole mismatch", () => {
      const mismatched = PLAN_AUDIT_ROWS.filter((r) => r.isMismatch);
      expect(mismatched.map((r) => r.id)).toEqual(["instrumen"]);
      expect(mismatched[0]?.fixedText).toContain("Template Daftar Isian Rekap");
      expect(mismatched[0]?.fixedText).toContain("Dummy Table");
    });

    it("passes only when instrumen is tapped", () => {
      expect(evaluatePlanAuditTap("sumber").passed).toBe(false);
      expect(evaluatePlanAuditTap("output").passed).toBe(false);
      const hit = evaluatePlanAuditTap("instrumen");
      expect(hit.passed).toBe(true);
      expect(hit.tone).toBe("success");
      expect(hit.feedback).toContain("Dummy Table");
    });
  });

  describe("Screen 5: Rapid triage for 3 OPD cases", () => {
    it("routes each case to the exact expected track", () => {
      const expected = ["kompromin", "survei", "kompromin"] as const;
      expect(TRIAGE_CASES).toHaveLength(3);

      expected.forEach((track, idx) => {
        const other = track === "kompromin" ? "survei" : "kompromin";
        const ok = evaluateTriageChoice(idx, track);
        expect(ok.passed).toBe(true);
        expect(ok.tone).toBe("success");

        const wrong = evaluateTriageChoice(idx, other);
        expect(wrong.passed).toBe(false);
        expect(wrong.tone).toBe("alert");
      });
    });

    it("throws on out-of-range case index", () => {
      expect(() => evaluateTriageChoice(3, "kompromin")).toThrow(RangeError);
    });
  });

  describe("Screen 6: Comparison table & Takeaway copy", () => {
    it("gives every circuit activity a non-numeric code (A-F) and plain-Indonesian hint", () => {
      expect(CIRCUIT_ACTIVITIES.map((a) => a.code)).toEqual(["A", "B", "C", "D", "E", "F"]);
      for (const activity of CIRCUIT_ACTIVITIES) {
        expect(activity.hint.length).toBeGreaterThan(15);
      }
    });

    it("provides 4 crisp comparison rows (including Standar & Rekomendasi) for both Kompromin and Survei", () => {
      expect(TRACK_COMPARISONS.kompromin.rows).toHaveLength(4);
      expect(TRACK_COMPARISONS.survei.rows).toHaveLength(4);
      expect(TAKEAWAY_CARD.title).toBe("Dua Jalur: Kompromin vs Survei");
      expect(TAKEAWAY_CARD.rule).toContain("dummy table");
    });

    it("contains no middot or OPD-mu across exported UI copy", () => {
      const serialized = JSON.stringify({
        SCREEN_1_OPTIONS,
        SCREEN_2_OPTIONS,
        CIRCUIT_ACTIVITIES,
        PLAN_AUDIT_ROWS,
        TRIAGE_CASES,
        TRACK_COMPARISONS,
        TAKEAWAY_CARD,
      });
      expect(serialized).not.toContain("·");
      expect(serialized).not.toContain("OPD-mu");
    });
  });
});
