import { describe, expect, it } from "vitest";
import {
  aggregateCohortReadiness,
  buildCoachingClinicAgenda,
  computePersonalMasterySummary,
  DEC_008_STRUCTURAL_NOTICE,
  exportCoachingClinicAgendaMarkdown,
  MIN_COHORT_PRIVACY_THRESHOLD,
  type CohortLearnerTelemetryRecord,
  type CohortReadinessInput,
  type Tier4TransferLogRecord,
} from "./readiness-telemetry";

const EXPECTED_VERBATIM_DEC_008 =
  "Kesiapan modul dan bukti dukung teknis di platform ini mengukur peningkatan kapabilitas staf serta kerapian dokumen kerja OPD (Kirkpatrick Level 2-3). Kenaikan skor Indeks Pembangunan Statistik (IPS) Daerah secara menyeluruh (Level 4) tetap mensyaratkan keputusan struktural di luar jangkauan diklat: penegakan Perkada SDI / SK Tim, perlindungan anggaran APBD, pemenuhan formasi JF Statistisi, kendali serah terima saat mutasi (JA-01), dan keselarasan sistem pusat (INDAH <-> SIPD-RI e-Walidata).";

const BANNED_VANITY_AND_PII_KEYS = new Set([
  "rank",
  "ranking",
  "leaderboard",
  "streak",
  "xp",
  "screenTime",
  "peringkat",
  "userName",
  "fullName",
  "email",
  "nik",
]);

function collectObjectKeys(value: unknown, keys: Set<string> = new Set()): Set<string> {
  if (Array.isArray(value)) {
    for (const item of value) {
      collectObjectKeys(item, keys);
    }
    return keys;
  }
  if (value !== null && typeof value === "object") {
    for (const [key, entry] of Object.entries(value)) {
      keys.add(key);
      collectObjectKeys(entry, keys);
    }
  }
  return keys;
}

function makeLearner(
  learnerKey: string,
  overrides: Partial<CohortLearnerTelemetryRecord> = {},
): CohortLearnerTelemetryRecord {
  return {
    learnerKey,
    pathwayMode: "novice",
    flaggedMisconceptions: [],
    spacedItems: [
      { wave: "H7", firstAttemptCorrect: true, remediated: true },
      { wave: "H21", firstAttemptCorrect: true, remediated: true },
      { wave: "H60", firstAttemptCorrect: true, remediated: true },
    ],
    capstone3AScore: 80,
    portfolio3B: {
      totalScore: 17,
      privacyCriteriaScore: 3,
      privacyFailGatePassed: true,
      coachingClinicSessionsAttended: 2,
    },
    ...overrides,
  };
}

function makeTransferLog(
  overrides: Partial<Tier4TransferLogRecord> = {},
): Tier4TransferLogRecord {
  return {
    opdSlug: "dinas-kesehatan",
    measurementWindow: "60-180d",
    firstPassWalidataRate: 80,
    log44Complete: true,
    arcPublished: true,
    annualReviewMinutesDate: "2026-10-15T00:00:00.000Z",
    mutasiHandoverExecuted: true,
    ...overrides,
  };
}

describe("readiness-telemetry domain (U-25)", () => {
  describe("MIN_COHORT_PRIVACY_THRESHOLD & strict n < 3 suppression", () => {
    it("exports MIN_COHORT_PRIVACY_THRESHOLD === 3", () => {
      expect(MIN_COHORT_PRIVACY_THRESHOLD).toBe(3);
    });

    it.each([0, 1, 2])(
      "suppresses misconception hotspots when distinct cohort size is n = %i (< 3)",
      (count) => {
        const learners = Array.from({ length: count }, (_, idx) =>
          makeLearner(`learner-${idx + 1}`, {
            flaggedMisconceptions: ["M-06", "M-10"],
          }),
        );

        const snapshot = aggregateCohortReadiness({
          cohortId: "opd-small",
          opdLabel: "Dinas Sosial",
          learners,
          transferLogs: [],
        });

        expect(snapshot.distinctLearnerCount).toBe(count);
        expect(snapshot.minPrivacyThreshold).toBe(3);
        expect(snapshot.hotspotsSuppressed).toBe(true);
        expect(snapshot.tier1.misconceptionHotspots).toEqual([]);
        expect(snapshot.privacyExplanation).toMatch(/n\s*>=\s*3/i);
        expect(snapshot.privacyExplanation.toLowerCase()).toMatch(/anonim|privasi|disembunyikan/);
      },
    );

    it("deduplicates learners by learnerKey so 3 rows from 2 distinct learners still suppress (n = 2 < 3)", () => {
      const snapshot = aggregateCohortReadiness({
        cohortId: "opd-dup",
        opdLabel: "Dinas Perhubungan",
        learners: [
          makeLearner("pegawai-a", { flaggedMisconceptions: ["M-06"] }),
          makeLearner("pegawai-a", { flaggedMisconceptions: ["M-06", "M-08"] }),
          makeLearner("pegawai-b", { flaggedMisconceptions: ["M-06"] }),
        ],
        transferLogs: [],
      });

      expect(snapshot.distinctLearnerCount).toBe(2);
      expect(snapshot.hotspotsSuppressed).toBe(true);
      expect(snapshot.tier1.misconceptionHotspots).toEqual([]);
    });

    it("unmasks cohort hotspots at the exact boundary n = 3 while suppressing small cells (< 3)", () => {
      const snapshot = aggregateCohortReadiness({
        cohortId: "opd-boundary-3",
        opdLabel: "Dinas Kesehatan",
        learners: [
          makeLearner("pegawai-1", { flaggedMisconceptions: ["M-06", "M-08"] }),
          makeLearner("pegawai-2", { flaggedMisconceptions: ["M-06", "M-08"] }),
          makeLearner("pegawai-3", { flaggedMisconceptions: ["M-06"] }),
        ],
        transferLogs: [],
      });

      expect(snapshot.distinctLearnerCount).toBe(3);
      expect(snapshot.hotspotsSuppressed).toBe(false);
      expect(snapshot.tier1.misconceptionHotspots).toHaveLength(1);
      expect(snapshot.tier1.misconceptionHotspots[0]).toMatchObject({
        misconceptionId: "M-06",
        affectedCount: 3,
        prevalenceRate: 1,
      });
      // M-08 only affected 2 learners (< 3), so small-cell suppression hides it
      expect(
        snapshot.tier1.misconceptionHotspots.some((h) => h.misconceptionId === "M-08"),
      ).toBe(false);
      expect(snapshot.tier1.suppressedSmallCellCount).toBe(1);
    });

    it("aggregates and sorts M-01..M-15 hotspots descending by prevalence for n = 5 without leaking learner identifiers", () => {
      const snapshot = aggregateCohortReadiness({
        cohortId: "opd-5",
        opdLabel: "Dinas Pertanian",
        learners: [
          makeLearner("Andi-NIP-1990", { flaggedMisconceptions: ["M-06", "M-08", "M-14"] }),
          makeLearner("Budi-NIP-1991", { flaggedMisconceptions: ["M-06", "M-08"] }),
          makeLearner("Citra-NIP-1992", { flaggedMisconceptions: ["M-06", "M-08"] }),
          makeLearner("Dewi-NIP-1993", { flaggedMisconceptions: ["M-06", "M-10"] }),
          makeLearner("Eko-NIP-1994", { flaggedMisconceptions: ["M-08"] }),
        ],
        transferLogs: [],
      });

      expect(snapshot.distinctLearnerCount).toBe(5);
      expect(snapshot.hotspotsSuppressed).toBe(false);
      expect(snapshot.tier1.misconceptionHotspots.map((h) => h.misconceptionId)).toEqual([
        "M-06",
        "M-08",
      ]);
      expect(snapshot.tier1.misconceptionHotspots[0]).toMatchObject({
        misconceptionId: "M-06",
        affectedCount: 4,
        prevalenceRate: 0.8,
      });
      expect(snapshot.tier1.misconceptionHotspots[1]).toMatchObject({
        misconceptionId: "M-08",
        affectedCount: 4,
        prevalenceRate: 0.8,
      });
      // Small cells M-10 (1) and M-14 (1) are suppressed
      expect(snapshot.tier1.suppressedSmallCellCount).toBe(2);

      const serialized = JSON.stringify(snapshot);
      for (const secretId of [
        "Andi-NIP-1990",
        "Budi-NIP-1991",
        "Citra-NIP-1992",
        "Dewi-NIP-1993",
        "Eko-NIP-1994",
      ]) {
        expect(serialized).not.toContain(secretId);
      }
    });

    it.each([1, 2])(
      "masks Tier 1 pathwaySplit and suppressedSmallCellCount, Tier 2 waves and overallRemediationRatePercent, and Tier 3 counts when n = %i (< 3)",
      (count) => {
        const learners = Array.from({ length: count }, (_, idx) =>
          makeLearner(`masked-staff-${idx + 1}`, {
            pathwayMode: idx === 0 ? "novice" : "bypass",
            flaggedMisconceptions: ["M-06", "M-10"],
            spacedItems: [
              { wave: "H7", firstAttemptCorrect: true, remediated: true },
              { wave: "H21", firstAttemptCorrect: false, remediated: true },
              { wave: "H60", firstAttemptCorrect: false, remediated: false },
            ],
            capstone3AScore: 90,
            portfolio3B: {
              totalScore: 18,
              privacyCriteriaScore: 1,
              privacyFailGatePassed: false,
              coachingClinicSessionsAttended: 2,
            },
          }),
        );

        const snapshot = aggregateCohortReadiness({
          cohortId: `opd-masked-${count}`,
          opdLabel: "Dinas Sosial",
          learners,
          transferLogs: [],
        });

        expect(snapshot.distinctLearnerCount).toBe(count);
        expect(snapshot.cohortMetricsSuppressed).toBe(true);
        expect(snapshot.hotspotsSuppressed).toBe(true);

        // Tier 1 masked
        expect(snapshot.tier1.pathwaySplit).toBeNull();
        expect(snapshot.tier1.misconceptionHotspots).toEqual([]);
        expect(snapshot.tier1.suppressedSmallCellCount).toBe(0);

        // Tier 2 masked
        expect(snapshot.tier2.waves).toEqual([]);
        expect(snapshot.tier2.overallRemediationRatePercent).toBeNull();

        // Tier 3 counts masked
        expect(snapshot.tier3.capstone3APassedCount).toBeNull();
        expect(snapshot.tier3.portfolio3BPassedCount).toBeNull();
        expect(snapshot.tier3.privacyGateFailedCount).toBeNull();
        expect(snapshot.tier3.jp20EligibleCount).toBeNull();
      },
    );

    it("unmasks Tier 1-3 cohort metrics when n = 3 and n = 5 and sorts hotspots strictly descending by distinct affectedCount", () => {
      const snapshot3 = aggregateCohortReadiness({
        cohortId: "opd-unmasked-3",
        opdLabel: "Dinas Kesehatan",
        learners: [
          makeLearner("u3-1", {
            pathwayMode: "novice",
            spacedItems: [{ wave: "H7", firstAttemptCorrect: true, remediated: true }],
          }),
          makeLearner("u3-2", {
            pathwayMode: "intermediate",
            spacedItems: [{ wave: "H7", firstAttemptCorrect: false, remediated: true }],
          }),
          makeLearner("u3-3", {
            pathwayMode: "bypass",
            spacedItems: [{ wave: "H7", firstAttemptCorrect: true, remediated: true }],
          }),
        ],
        transferLogs: [],
      });

      expect(snapshot3.distinctLearnerCount).toBe(3);
      expect(snapshot3.cohortMetricsSuppressed).toBe(false);
      expect(snapshot3.hotspotsSuppressed).toBe(false);
      expect(snapshot3.tier1.pathwaySplit).toEqual({
        novice: 1,
        intermediate: 1,
        bypass: 1,
        executive: 0,
      });
      expect(Array.isArray(snapshot3.tier2.waves)).toBe(true);
      expect(snapshot3.tier2.waves.find((w) => w.wave === "H7")).toMatchObject({
        wave: "H7",
        totalAttempts: 3,
        firstAttemptCorrectCount: 2,
        remediatedCount: 3,
      });
      expect(snapshot3.tier2.overallRemediationRatePercent).toBe(100);
      expect(snapshot3.tier3).toMatchObject({
        capstone3APassedCount: 3,
        portfolio3BPassedCount: 3,
        privacyGateFailedCount: 0,
        jp20EligibleCount: 3,
      });

      const snapshot5 = aggregateCohortReadiness({
        cohortId: "opd-unmasked-5",
        opdLabel: "Dinas Pertanian",
        learners: [
          makeLearner("u5-1", {
            pathwayMode: "novice",
            flaggedMisconceptions: ["M-10", "M-08", "M-06"],
            spacedItems: [{ wave: "H7", firstAttemptCorrect: true, remediated: true }],
          }),
          makeLearner("u5-2", {
            pathwayMode: "novice",
            flaggedMisconceptions: ["M-10", "M-08", "M-06"],
            spacedItems: [{ wave: "H7", firstAttemptCorrect: false, remediated: true }],
          }),
          makeLearner("u5-3", {
            pathwayMode: "intermediate",
            flaggedMisconceptions: ["M-10", "M-08", "M-06"],
            spacedItems: [{ wave: "H7", firstAttemptCorrect: false, remediated: true }],
          }),
          makeLearner("u5-4", {
            pathwayMode: "bypass",
            flaggedMisconceptions: ["M-10", "M-08"],
            spacedItems: [{ wave: "H7", firstAttemptCorrect: false, remediated: true }],
          }),
          makeLearner("u5-5", {
            pathwayMode: "executive",
            flaggedMisconceptions: ["M-10"],
            spacedItems: [{ wave: "H7", firstAttemptCorrect: false, remediated: false }],
            capstone3AScore: null,
            portfolio3B: null,
          }),
        ],
        transferLogs: [],
      });

      expect(snapshot5.distinctLearnerCount).toBe(5);
      expect(snapshot5.cohortMetricsSuppressed).toBe(false);
      expect(snapshot5.hotspotsSuppressed).toBe(false);
      expect(snapshot5.tier1.pathwaySplit).toEqual({
        novice: 2,
        intermediate: 1,
        bypass: 1,
        executive: 1,
      });
      // Higher ID M-10 (5) must precede M-08 (4) which must precede lower ID M-06 (3)
      expect(
        snapshot5.tier1.misconceptionHotspots.map((h) => ({
          id: h.misconceptionId,
          count: h.affectedCount,
        })),
      ).toEqual([
        { id: "M-10", count: 5 },
        { id: "M-08", count: 4 },
        { id: "M-06", count: 3 },
      ]);
      expect(snapshot5.tier2.overallRemediationRatePercent).toBe(80);
      expect(snapshot5.tier3).toMatchObject({
        capstone3APassedCount: 4,
        portfolio3BPassedCount: 4,
        privacyGateFailedCount: 0,
        jp20EligibleCount: 4,
      });
    });
  });

  describe("Zero vanity / banned fields & zero ranking invariants", () => {
    it("strips and never emits banned vanity, ranking, or PII keys in the dashboard view model", () => {
      const poisonedLearners = [
        {
          ...makeLearner("u-1", { flaggedMisconceptions: ["M-06"] }),
          rank: 1,
          ranking: 1,
          leaderboard: true,
          streak: 14,
          xp: 9000,
          screenTime: 1200,
          peringkat: 1,
          userName: "budi.santoso",
          fullName: "Budi Santoso",
          email: "budi@solokselatan.go.id",
          nik: "1311021504900001",
        },
        makeLearner("u-2", { flaggedMisconceptions: ["M-06"] }),
        makeLearner("u-3", { flaggedMisconceptions: ["M-06"] }),
      ] as unknown as CohortLearnerTelemetryRecord[];

      const input: CohortReadinessInput = {
        cohortId: "opd-anti-vanity",
        opdLabel: "Diskominfo",
        learners: poisonedLearners,
        transferLogs: [makeTransferLog()],
      };

      const snapshot = aggregateCohortReadiness(input);
      const allKeys = collectObjectKeys(snapshot);
      for (const bannedKey of BANNED_VANITY_AND_PII_KEYS) {
        expect(allKeys.has(bannedKey)).toBe(false);
      }

      const json = JSON.stringify(snapshot);
      expect(json).not.toContain("Budi Santoso");
      expect(json).not.toContain("budi@solokselatan.go.id");
      expect(json).not.toContain("1311021504900001");
      expect(json).not.toMatch(/"(rank|ranking|leaderboard|streak|xp|screenTime|peringkat)"\s*:/i);
    });
  });

  describe("Tier 1-4 Metrics Aggregation", () => {
    it("computes Tier 1 pathway split, Tier 2 Hari +7/+21/+60 retention, Tier 3 20 JP eligibility, and Tier 4 workplace transfer rates", () => {
      const snapshot = aggregateCohortReadiness({
        cohortId: "opd-full",
        opdLabel: "Bappeda & Dinkes",
        learners: [
          makeLearner("l-1", {
            pathwayMode: "novice",
            flaggedMisconceptions: ["M-06"],
            spacedItems: [
              { wave: "H7", firstAttemptCorrect: false, remediated: true },
              { wave: "H21", firstAttemptCorrect: true, remediated: true },
              { wave: "H60", firstAttemptCorrect: true, remediated: true },
            ],
            capstone3AScore: 85,
            portfolio3B: {
              totalScore: 18,
              privacyCriteriaScore: 3,
              privacyFailGatePassed: true,
              coachingClinicSessionsAttended: 2,
            },
          }),
          makeLearner("l-2", {
            pathwayMode: "intermediate",
            flaggedMisconceptions: ["M-06"],
            spacedItems: [
              { wave: "H7", firstAttemptCorrect: true, remediated: true },
              { wave: "H21", firstAttemptCorrect: false, remediated: false },
              { wave: "H60", firstAttemptCorrect: true, remediated: true },
            ],
            capstone3AScore: 75,
            portfolio3B: {
              totalScore: 16,
              privacyCriteriaScore: 1, // Fails privacy gate (< 2)!
              privacyFailGatePassed: false,
              coachingClinicSessionsAttended: 2,
            },
          }),
          makeLearner("l-3", {
            pathwayMode: "bypass",
            flaggedMisconceptions: ["M-06"],
            spacedItems: [
              { wave: "H7", firstAttemptCorrect: true, remediated: true },
              { wave: "H21", firstAttemptCorrect: true, remediated: true },
              { wave: "H60", firstAttemptCorrect: false, remediated: true },
            ],
            capstone3AScore: 90,
            portfolio3B: {
              totalScore: 15,
              privacyCriteriaScore: 2,
              privacyFailGatePassed: true,
              coachingClinicSessionsAttended: 2,
            },
          }),
          makeLearner("l-4", {
            pathwayMode: "executive",
            flaggedMisconceptions: [],
            spacedItems: [],
            capstone3AScore: null,
            portfolio3B: null,
          }),
        ],
        transferLogs: [
          makeTransferLog({
            opdSlug: "dinas-kesehatan",
            firstPassWalidataRate: 80,
            log44Complete: true,
            arcPublished: true,
            annualReviewMinutesDate: "2026-11-01T00:00:00.000Z",
            mutasiHandoverExecuted: true,
          }),
          makeTransferLog({
            opdSlug: "dinas-pendidikan",
            firstPassWalidataRate: 60,
            log44Complete: false,
            arcPublished: true,
            annualReviewMinutesDate: null,
            mutasiHandoverExecuted: false,
          }),
        ],
      });

      // Tier 1
      expect(snapshot.tier1.totalAssessed).toBe(4);
      expect(snapshot.tier1.pathwaySplit).toEqual({
        novice: 1,
        intermediate: 1,
        bypass: 1,
        executive: 1,
      });

      // Tier 2: H7 (2/3 first-attempt, 3/3 remediated), H21 (2/3, 2/3), H60 (2/3, 3/3)
      const h7 = snapshot.tier2.waves.find((w) => w.wave === "H7");
      const h21 = snapshot.tier2.waves.find((w) => w.wave === "H21");
      const h60 = snapshot.tier2.waves.find((w) => w.wave === "H60");
      expect(h7?.totalAttempts).toBe(3);
      expect(h7?.firstAttemptCorrectCount).toBe(2);
      expect(h7?.remediatedCount).toBe(3);
      expect(h21?.remediatedCount).toBe(2);
      expect(h60?.firstAttemptCorrectCount).toBe(2);
      expect(h60?.remediatedCount).toBe(3);

      // Tier 3: l-1 and l-3 pass everything; l-2 fails privacy gate
      expect(snapshot.tier3.capstone3APassedCount).toBe(3);
      expect(snapshot.tier3.portfolio3BPassedCount).toBe(2);
      expect(snapshot.tier3.privacyGateFailedCount).toBe(1);
      expect(snapshot.tier3.coachingClinicCompletedCount).toBe(3);
      expect(snapshot.tier3.jp20EligibleCount).toBe(2);

      // Tier 4: 60-180d transfer indicators
      expect(snapshot.tier4.measurementWindowLabel).toContain("60-180");
      expect(snapshot.tier4.totalOpdRecords).toBe(2);
      expect(snapshot.tier4.firstPassWalidataRate).toBe(70);
      expect(snapshot.tier4.log44CompleteRate).toBe(0.5);
      expect(snapshot.tier4.arcPublishedRate).toBe(1);
      expect(snapshot.tier4.annualReviewMinutesRate).toBe(0.5);
      expect(snapshot.tier4.mutasiHandoverRate).toBe(0.5);
    });
  });

  describe("DEC-008 Verbatim Structural Attribution Banner", () => {
    it("exports the exact verbatim DEC-008 text and attaches it as non-dismissible on the readiness snapshot", () => {
      expect(DEC_008_STRUCTURAL_NOTICE).toBe(EXPECTED_VERBATIM_DEC_008);

      const snapshot = aggregateCohortReadiness({
        cohortId: "opd-dec008",
        opdLabel: "Sekretariat Daerah",
        learners: [],
        transferLogs: [],
      });

      expect(snapshot.structuralNotice).toEqual({
        code: "DEC-008",
        text: EXPECTED_VERBATIM_DEC_008,
        dismissible: false,
      });
    });
  });

  describe("90-Minute Coaching Clinic (Format C) Agenda Generator", () => {
    it("builds a strict 90-minute hotspot-targeted Format C agenda when cohort n >= 3", () => {
      const snapshot = aggregateCohortReadiness({
        cohortId: "opd-clinic-ok",
        opdLabel: "Dinas Kesehatan",
        learners: [
          makeLearner("c-1", { flaggedMisconceptions: ["M-06", "M-10"] }),
          makeLearner("c-2", { flaggedMisconceptions: ["M-06", "M-10"] }),
          makeLearner("c-3", { flaggedMisconceptions: ["M-06", "M-10"] }),
        ],
        transferLogs: [],
      });

      const agenda = buildCoachingClinicAgenda(snapshot);
      expect(agenda.formatCode).toBe("Format C");
      expect(agenda.totalDurationMinutes).toBe(90);
      expect(agenda.usesHotspots).toBe(true);
      const summedMinutes = agenda.segments.reduce((acc, seg) => acc + seg.durationMinutes, 0);
      expect(summedMinutes).toBe(90);

      const allTargetMisconceptions = agenda.segments.flatMap((s) => s.targetMisconceptions);
      expect(allTargetMisconceptions).toContain("M-06");
      expect(allTargetMisconceptions).toContain("M-10");

      const markdown = exportCoachingClinicAgendaMarkdown(agenda);
      expect(markdown).toContain("Format C");
      expect(markdown).toContain("90");
      expect(markdown).toContain("M-06");
      expect(markdown).not.toMatch(/[\u00B7]/);
    });

    it("falls back to a non-identifying baseline SDI/EPSS agenda when n < 3 without leaking suppressed misconceptions", () => {
      const snapshot = aggregateCohortReadiness({
        cohortId: "opd-clinic-small",
        opdLabel: "Dinas Tenaga Kerja",
        learners: [
          makeLearner("secret-staff-rahmat", { flaggedMisconceptions: ["M-14", "M-15"] }),
          makeLearner("secret-staff-sari", { flaggedMisconceptions: ["M-14"] }),
        ],
        transferLogs: [],
      });

      const agenda = buildCoachingClinicAgenda(snapshot);
      expect(agenda.totalDurationMinutes).toBe(90);
      expect(agenda.usesHotspots).toBe(false);
      expect(agenda.segments.reduce((acc, s) => acc + s.durationMinutes, 0)).toBe(90);
      expect(agenda.segments.flatMap((s) => s.targetMisconceptions)).toEqual([]);

      const markdown = exportCoachingClinicAgendaMarkdown(agenda);
      expect(markdown).not.toContain("M-14");
      expect(markdown).not.toContain("M-15");
      expect(markdown).not.toContain("secret-staff-rahmat");
      expect(markdown).not.toContain("secret-staff-sari");
      expect(markdown).not.toMatch(/[\u00B7]/);
    });
  });

  describe("Personal 20 JP (70:20:10) Verification Summary", () => {
    it("computes private module statuses and grants 20 JP eligibility only when Tier 3A, Tier 3B, privacy gate, and 2 Coaching Clinics all pass", () => {
      const eligible = computePersonalMasterySummary({
        pathwayMode: "bypass",
        runsSurvey: false,
        moduleProgress: [
          { moduleId: "MOD-00", status: "completed" },
          { moduleId: "MOD-01", status: "bypassed" },
          { moduleId: "MOD-02", status: "bypassed" },
          { moduleId: "MOD-03", status: "bypassed" },
          { moduleId: "MOD-04", status: "bypassed" },
          { moduleId: "MOD-06", status: "completed" },
        ],
        flaggedMisconceptions: [],
        tier3AScore: 85,
        tier3BScore: 17,
        tier3BPrivacyScore: 3,
        coachingClinicSessionsAttended: 2,
      });

      expect(eligible.modules.find((m) => m.moduleId === "MOD-00")?.status).toBe("Selesai");
      expect(eligible.modules.find((m) => m.moduleId === "MOD-01")?.status).toBe(
        "Dilewati via Bypass",
      );
      expect(eligible.modules.find((m) => m.moduleId === "MOD-06")?.status).toBe("Selesai");
      expect(eligible.tier3APassed).toBe(true);
      expect(eligible.tier3BPassed).toBe(true);
      expect(eligible.privacyGatePassed).toBe(true);
      expect(eligible.coachingClinicPassed).toBe(true);
      expect(eligible.jp20Eligible).toBe(true);
      expect(eligible.jpBreakdown.totalJpEarned).toBe(20);
      expect(eligible.missingRequirements).toEqual([]);
    });

    it("blocks 20 JP eligibility when Tier 3B fails Criteria 4 privacy gate (< 2) or Coaching Clinic < 2, and marks flagged modules Perlu Tinjau", () => {
      const blocked = computePersonalMasterySummary({
        pathwayMode: "novice",
        runsSurvey: true,
        moduleProgress: [
          { moduleId: "MOD-00", status: "completed" },
          { moduleId: "MOD-01", status: "completed" },
          { moduleId: "MOD-02", status: "needs_review" },
          { moduleId: "MOD-03", status: "not_started" },
        ],
        flaggedMisconceptions: ["M-06"],
        tier3AScore: 78,
        tier3BScore: 18,
        tier3BPrivacyScore: 1, // Privacy fail gate!
        coachingClinicSessionsAttended: 1,
      });

      expect(blocked.modules.find((m) => m.moduleId === "MOD-02")?.status).toBe("Perlu Tinjau");
      expect(blocked.modules.find((m) => m.moduleId === "MOD-03")?.status).toBe("Belum Mulai");
      expect(blocked.tier3APassed).toBe(true);
      expect(blocked.privacyGatePassed).toBe(false);
      expect(blocked.tier3BPassed).toBe(false);
      expect(blocked.coachingClinicPassed).toBe(false);
      expect(blocked.jp20Eligible).toBe(false);
      expect(blocked.jpBreakdown.workplace70PercentJp).toBe(0);
      expect(blocked.missingRequirements.length).toBeGreaterThanOrEqual(2);
    });

    it("requires MOD-06 completion (totalJpEarned === 20) for jp20Eligible so 19 JP yields jp20Eligible: false", () => {
      const baseInput = {
        pathwayMode: "bypass",
        runsSurvey: false,
        flaggedMisconceptions: [] as string[],
        tier3AScore: 85,
        tier3BScore: 17,
        tier3BPrivacyScore: 3,
        coachingClinicSessionsAttended: 2,
      };

      const withoutMod06 = computePersonalMasterySummary({
        ...baseInput,
        moduleProgress: [
          { moduleId: "MOD-00", status: "completed" },
          { moduleId: "MOD-01", status: "bypassed" },
          { moduleId: "MOD-02", status: "bypassed" },
          { moduleId: "MOD-03", status: "bypassed" },
          { moduleId: "MOD-04", status: "bypassed" },
          { moduleId: "MOD-06", status: "not_started" },
        ],
      });

      expect(withoutMod06.tier3APassed).toBe(true);
      expect(withoutMod06.tier3BPassed).toBe(true);
      expect(withoutMod06.privacyGatePassed).toBe(true);
      expect(withoutMod06.coachingClinicPassed).toBe(true);
      expect(withoutMod06.jpBreakdown.totalJpEarned).toBe(19);
      expect(withoutMod06.jp20Eligible).toBe(false);
      expect(withoutMod06.missingRequirements.length).toBeGreaterThanOrEqual(1);

      const withMod06 = computePersonalMasterySummary({
        ...baseInput,
        moduleProgress: [
          { moduleId: "MOD-00", status: "completed" },
          { moduleId: "MOD-01", status: "bypassed" },
          { moduleId: "MOD-02", status: "bypassed" },
          { moduleId: "MOD-03", status: "bypassed" },
          { moduleId: "MOD-04", status: "bypassed" },
          { moduleId: "MOD-06", status: "completed" },
        ],
      });

      expect(withMod06.jpBreakdown.totalJpEarned).toBe(20);
      expect(withMod06.jp20Eligible).toBe(true);
      expect(withMod06.missingRequirements).toEqual([]);
    });
  });
});
