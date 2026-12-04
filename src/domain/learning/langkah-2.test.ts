import { describe, expect, it } from "vitest";
import {
  ACTOR_DUTIES,
  ACTOR_STATIONS,
  DATA_VS_STAT_DOCS,
  ECOSYSTEM_ACTOR_CARDS,
  evaluateMeetingDoc,
  evaluateOfficeCase,
  evaluateStatisticBuckets,
  OFFICE_CASES,
  SHUFFLED_DUTY_IDS,
  simulateActorRoles,
  STATISTIC_BUCKETS,
  STATISTIC_ITEMS,
  TAKEAWAY_CARD,
  TASK_CONTEXT_S1,
  TASK_CONTEXT_S2,
  type ActorId,
  type DutyId,
  type StatisticBucketId,
  type StatisticItemId,
} from "@/domain/learning/langkah-2";

describe("Kelas 0 Langkah 2: Ecosystem roles & statistical types simulator", () => {
  it("defines the 3 official regional SDI actors and non-trivial initial deck", () => {
    expect(ACTOR_STATIONS.map((a) => a.id)).toEqual(["produsen", "walidata", "pembina"]);
    for (const actor of ACTOR_STATIONS) {
      expect(actor.roleLabel.length).toBeGreaterThan(5);
      expect(actor.institution.length).toBeGreaterThan(2);
      expect(actor.actionHint.length).toBeGreaterThan(10);
    }
    expect(TASK_CONTEXT_S1).toContain("Posyandu");
    expect(TASK_CONTEXT_S2).toContain("Portal Satu Data");
    expect(SHUFFLED_DUTY_IDS).toHaveLength(3);
    expect([...SHUFFLED_DUTY_IDS].sort()).toEqual(ACTOR_DUTIES.map((d) => d.id).sort());
  });

  describe("Screen 1: Data vs Statistik meeting desk", () => {
    it("offers 3 office documents contrasting raw data against processed statistics", () => {
      expect(DATA_VS_STAT_DOCS).toHaveLength(3);
      expect(DATA_VS_STAT_DOCS.filter((d) => d.kind === "data")).toHaveLength(2);
      expect(DATA_VS_STAT_DOCS.filter((d) => d.kind === "statistik")).toHaveLength(1);
    });

    it("rejects raw fact documents with clear Data vs Statistik consequence", () => {
      const logResult = evaluateMeetingDoc("catatan-harian");
      expect(logResult.passed).toBe(false);
      expect(logResult.classifiedAs).toBe("data");
      expect(logResult.feedback).toContain("Data");

      const rosterResult = evaluateMeetingDoc("daftar-kader");
      expect(rosterResult.passed).toBe(false);
      expect(rosterResult.classifiedAs).toBe("data");
      expect(rosterResult.feedback).toContain("Data");
    });

    it("passes only when the processed statistical summary is sent to the meeting", () => {
      const statResult = evaluateMeetingDoc("ringkasan-capaian");
      expect(statResult.passed).toBe(true);
      expect(statResult.classifiedAs).toBe("statistik");
      expect(statResult.headlineMetric).toContain("87,5%");
      expect(statResult.feedback).toContain("Statistik");
    });
  });

  describe("Screen 2: simulateActorRoles (all 6 role permutations evaluated honestly)", () => {
    it("succeeds only when OPD=collect-meta, Diskominfo=verify-publish, BPS=guide-recommend", () => {
      const ok = simulateActorRoles({
        produsen: "himpun-metadata",
        walidata: "periksa-rilis",
        pembina: "bina-rekomendasi",
      });
      expect(ok.passed).toBe(true);
      expect(ok.wrongActors).toEqual([]);
      expect(ok.feedback).toContain("Produsen Data");
      expect(ok.feedback).toContain("Walidata");
      expect(ok.feedback).toContain("Pembina Data");
    });

    it("rejects every single non-canonical permutation of the 3 actor duties", () => {
      const duties: DutyId[] = ["himpun-metadata", "periksa-rilis", "bina-rekomendasi"];
      const perms: [DutyId, DutyId, DutyId][] = [];
      for (const a of duties) {
        for (const b of duties) {
          for (const c of duties) {
            if (a !== b && b !== c && a !== c) perms.push([a, b, c]);
          }
        }
      }
      expect(perms).toHaveLength(6);

      const passing = perms.filter(([p, w, b]) =>
        simulateActorRoles({ produsen: p, walidata: w, pembina: b }).passed,
      );
      expect(passing).toEqual([["himpun-metadata", "periksa-rilis", "bina-rekomendasi"]]);

      for (const [p, w, b] of perms) {
        const res = simulateActorRoles({ produsen: p, walidata: w, pembina: b });
        if (!res.passed) {
          expect(res.wrongActors.length).toBeGreaterThanOrEqual(2);
          expect(res.bottleneckNote.length).toBeGreaterThan(15);
        }
      }
    });
  });

  describe("Screen 3: Office coordination switchboard", () => {
    it("routes all 3 realistic OPD cases to their proper SDI actor", () => {
      expect(OFFICE_CASES).toHaveLength(3);
      expect(evaluateOfficeCase(0, "walidata").correct).toBe(false);
      expect(evaluateOfficeCase(0, "pembina")).toMatchObject({ correct: true, isFinalItem: false });

      expect(evaluateOfficeCase(1, "produsen").correct).toBe(false);
      expect(evaluateOfficeCase(1, "walidata")).toMatchObject({ correct: true, isFinalItem: false });

      expect(evaluateOfficeCase(2, "pembina").correct).toBe(false);
      expect(evaluateOfficeCase(2, "produsen")).toMatchObject({ correct: true, isFinalItem: true });
    });

    it("throws on invalid case index", () => {
      expect(() => evaluateOfficeCase(99, "produsen")).toThrow();
    });
  });

  describe("Screen 4: 3-bucket statistical ownership classifier (UU 16/1997)", () => {
    it("defines Statistik Dasar, Statistik Sektoral, and Statistik Khusus with 4 concrete items", () => {
      expect(STATISTIC_BUCKETS.map((b) => b.id)).toEqual(["dasar", "sektoral", "khusus"]);
      expect(STATISTIC_ITEMS).toHaveLength(4);
    });

    it("passes when all 4 items are placed into their official statistical types", () => {
      const result = evaluateStatisticBuckets({
        "kemiskinan-inflasi": "dasar",
        "posyandu-aktif": "sektoral",
        "ruang-kelas": "sektoral",
        "survei-kedai-kopi": "khusus",
      });
      expect(result.passed).toBe(true);
      expect(result.wrongItemIds).toEqual([]);
      expect(result.feedback).toContain("Statistik Sektoral");
    });

    it("flags misplaced items accurately and explains why", () => {
      const placements: Record<StatisticItemId, StatisticBucketId> = {
        "kemiskinan-inflasi": "sektoral",
        "posyandu-aktif": "dasar",
        "ruang-kelas": "sektoral",
        "survei-kedai-kopi": "khusus",
      };
      const result = evaluateStatisticBuckets(placements);
      expect(result.passed).toBe(false);
      expect(result.wrongItemIds).toEqual(["kemiskinan-inflasi", "posyandu-aktif"]);
      expect(result.feedback.length).toBeGreaterThan(20);
    });
  });

  describe("Screen 5: Ecosystem map & Pustaka takeaway", () => {
    it("provides interactive cards for all 3 actors and a concise Pustaka rule", () => {
      const ids: ActorId[] = ECOSYSTEM_ACTOR_CARDS.map((c) => c.id);
      expect(ids).toEqual(["produsen", "walidata", "pembina"]);
      for (const card of ECOSYSTEM_ACTOR_CARDS) {
        expect(card.scopeBadge.length).toBeGreaterThan(3);
        expect(card.summary.length).toBeGreaterThan(15);
        expect(card.forumTouchpoint.length).toBeGreaterThan(10);
      }
      expect(TAKEAWAY_CARD.title).toContain("Ekosistem");
      expect(TAKEAWAY_CARD.rule).toContain("Produsen Data");
      expect(TAKEAWAY_CARD.rule).toContain("Walidata");
      expect(TAKEAWAY_CARD.rule).toContain("Pembina Data");
    });
  });
});
