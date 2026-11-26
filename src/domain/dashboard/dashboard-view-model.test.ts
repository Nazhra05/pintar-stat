import { describe, expect, it } from "vitest";
import {
  CHECKLIST_ITEMS,
  CREDENTIAL_CATALOG,
  DEMO_PROFILE,
  EXCEL_TEMPLATES,
  LEARNING_UNITS,
  OPD_STANDINGS_BY_PERIOD,
  computeChecklistReadiness,
  computeUnitProgress,
  computeWeeklyRhythm,
  evaluateClinicTicketEligibility,
  rankOpdStandings,
  type LearningNode,
  type LearningVectorName,
} from "@/domain/dashboard/dashboard-view-model";

const EXPECTED_VECTORS: readonly LearningVectorName[] = [
  "desk-data",
  "decision-compass",
  "metric-lens",
  "metadata-tag",
  "gsbpm-flow",
  "romantik-seal",
  "sdi-bridge",
  "quality-gate",
  "period-slider",
  "walidata-sync",
];

describe("dashboard-view-model structured seed data", () => {
  it("provides the active demo profile for Rani Puspita at Diskominfo", () => {
    expect(DEMO_PROFILE).toEqual({
      fullName: "Rani Puspita",
      opdShortName: "Diskominfo",
      opdSlug: "diskominfo-solsel",
      initials: "RP",
      activeDaysThisWeek: 2,
      weeklyTargetDays: 3,
      totalPoints: 170,
    });
  });

  it("defines 3 progressive units totaling 10 nodes mapped to all 10 LearningVectorName keys", () => {
    expect(LEARNING_UNITS).toHaveLength(3);
    expect(LEARNING_UNITS[0].nodes).toHaveLength(3);
    expect(LEARNING_UNITS[1].nodes).toHaveLength(3);
    expect(LEARNING_UNITS[2].nodes).toHaveLength(4);

    const allNodes = LEARNING_UNITS.flatMap((unit) => unit.nodes);
    expect(allNodes).toHaveLength(10);
    expect(allNodes.map((node) => node.vectorName)).toEqual(EXPECTED_VECTORS);

    for (const node of allNodes) {
      expect(node.oneMinuteHook.length).toBeGreaterThan(20);
      expect(node.quickCheck.options).toHaveLength(3);
      expect(node.quickCheck.options.filter((o) => o.isCorrect)).toHaveLength(1);
    }
  });

  it("includes 6 Solok Selatan OPDs for both week and all periods, with a neutral 0% OPD", () => {
    expect(OPD_STANDINGS_BY_PERIOD.week).toHaveLength(6);
    expect(OPD_STANDINGS_BY_PERIOD.all).toHaveLength(6);

    const zeroOpd = OPD_STANDINGS_BY_PERIOD.week.find(
      (entry) => entry.averageMasteryPercent === 0,
    );
    expect(zeroOpd).toBeDefined();
  });

  it("provides 4 credentials (1 unlocked), 6 checklist items, and 3 Excel templates", () => {
    expect(CREDENTIAL_CATALOG).toHaveLength(4);
    expect(CREDENTIAL_CATALOG.filter((item) => item.isUnlocked)).toHaveLength(1);
    expect(CREDENTIAL_CATALOG.find((item) => item.isUnlocked)?.title).toBe(
      "Praktisi Metadata Statistik Sektoral",
    );
    expect(CHECKLIST_ITEMS).toHaveLength(6);
    expect(EXCEL_TEMPLATES).toHaveLength(3);
  });
});

describe("computeWeeklyRhythm", () => {
  it("calculates progress percentage and supportive message without punitive wording", () => {
    const result = computeWeeklyRhythm(2, 3);
    expect(result.percent).toBe(67);
    expect(result.isTargetMet).toBe(false);
    expect(result.remainingDays).toBe(1);
    expect(result.supportiveMessage).toContain("1");
    expect(result.supportiveMessage.toLowerCase()).not.toContain("gagal");
    expect(result.supportiveMessage.toLowerCase()).not.toContain("hangus");
  });

  it("caps percentage at 100 and marks target met when active days reach or exceed target", () => {
    expect(computeWeeklyRhythm(3, 3)).toMatchObject({
      percent: 100,
      isTargetMet: true,
      remainingDays: 0,
    });
    expect(computeWeeklyRhythm(5, 3)).toMatchObject({
      percent: 100,
      isTargetMet: true,
      remainingDays: 0,
    });
  });

  it("handles zero active days gently and guards invalid targetDays", () => {
    const zeroResult = computeWeeklyRhythm(0, 3);
    expect(zeroResult.percent).toBe(0);
    expect(zeroResult.isTargetMet).toBe(false);
    expect(zeroResult.remainingDays).toBe(3);

    expect(() => computeWeeklyRhythm(1, 0)).toThrow(RangeError);
    expect(() => computeWeeklyRhythm(0, 0.5)).toThrow(RangeError);
    expect(() => computeWeeklyRhythm(-1, 3)).toThrow(RangeError);
  });
});

describe("computeUnitProgress", () => {
  it("counts completed nodes, percentage, and finds the active current node", () => {
    const nodes: LearningNode[] = [
      { ...LEARNING_UNITS[1].nodes[0], status: "completed" },
      { ...LEARNING_UNITS[1].nodes[1], status: "current" },
      { ...LEARNING_UNITS[1].nodes[2], status: "upcoming" },
    ];

    expect(computeUnitProgress(nodes)).toEqual({
      completedCount: 1,
      totalCount: 3,
      percent: 33,
      activeNodeId: nodes[1].id,
    });
  });

  it("returns 100% and null activeNodeId when all nodes are completed", () => {
    const nodes = LEARNING_UNITS[0].nodes.map((node) => ({
      ...node,
      status: "completed" as const,
    }));

    expect(computeUnitProgress(nodes)).toEqual({
      completedCount: 3,
      totalCount: 3,
      percent: 100,
      activeNodeId: null,
    });
  });

  it("returns 0% safely for empty unit node lists", () => {
    expect(computeUnitProgress([])).toEqual({
      completedCount: 0,
      totalCount: 0,
      percent: 0,
      activeNodeId: null,
    });
  });
});

describe("rankOpdStandings", () => {
  it("sorts deterministically by mastery desc, activeParticipants desc, then shortName asc", () => {
    const ranked = rankOpdStandings([
      {
        opdSlug: "disparbud-solsel",
        shortName: "Disparbud",
        fullName: "Dinas Pariwisata dan Kebudayaan",
        averageMasteryPercent: 0,
        activeParticipants: 0,
      },
      {
        opdSlug: "dinkes-solsel",
        shortName: "Dinkes",
        fullName: "Dinas Kesehatan",
        averageMasteryPercent: 64,
        activeParticipants: 3,
      },
      {
        opdSlug: "bappeda-solsel",
        shortName: "Bappeda",
        fullName: "Badan Perencanaan Pembangunan Daerah",
        averageMasteryPercent: 64,
        activeParticipants: 5,
      },
      {
        opdSlug: "diskominfo-solsel",
        shortName: "Diskominfo",
        fullName: "Dinas Komunikasi dan Informatika",
        averageMasteryPercent: 82,
        activeParticipants: 4,
      },
      {
        opdSlug: "disdik-solsel",
        shortName: "Disdik",
        fullName: "Dinas Pendidikan",
        averageMasteryPercent: 64,
        activeParticipants: 3,
      },
    ]);

    expect(ranked.map((item) => item.shortName)).toEqual([
      "Diskominfo",
      "Bappeda",
      "Dinkes",
      "Disdik",
      "Disparbud",
    ]);
    expect(ranked.map((item) => item.rank)).toEqual([1, 2, 3, 4, 5]);
    expect(ranked[4].hasStarted).toBe(false);
    expect(ranked[4].statusLabel).toBe("Belum mulai minggu ini");

    const allTimeRanked = rankOpdStandings(
      [
        {
          opdSlug: "diskominfo-solsel",
          shortName: "Diskominfo",
          fullName: "Dinas Komunikasi dan Informatika",
          averageMasteryPercent: 88,
          activeParticipants: 6,
        },
        {
          opdSlug: "disparbud-solsel",
          shortName: "Disparbud",
          fullName: "Dinas Pariwisata dan Kebudayaan",
          averageMasteryPercent: 0,
          activeParticipants: 0,
        },
      ],
      "all",
    );
    expect(allTimeRanked[0].statusLabel).toBe("Aktif berpartisipasi");
    expect(allTimeRanked[1].statusLabel).toBe("Belum ada sesi");
  });
});

describe("computeChecklistReadiness", () => {
  it("computes checked count, percentage, and readiness label", () => {
    expect(
      computeChecklistReadiness([
        { id: "a", checked: true },
        { id: "b", checked: true },
        { id: "c", checked: true },
        { id: "d", checked: false },
      ]),
    ).toEqual({
      checkedCount: 3,
      totalCount: 4,
      percent: 75,
      isReady: false,
      readinessLabel: "3 dari 4 butir siap kirim",
    });

    expect(
      computeChecklistReadiness([
        { id: "a", checked: true },
        { id: "b", checked: true },
      ]),
    ).toEqual({
      checkedCount: 2,
      totalCount: 2,
      percent: 100,
      isReady: true,
      readinessLabel: "Siap dikirim ke Walidata",
    });
  });

  it("handles empty checklist safely", () => {
    expect(computeChecklistReadiness([])).toEqual({
      checkedCount: 0,
      totalCount: 0,
      percent: 0,
      isReady: false,
      readinessLabel: "Belum ada butir ceklis",
    });
  });
});

describe("evaluateClinicTicketEligibility", () => {
  it("locks clinic ticket until all 3 Unit 1 nodes AND at least 2 core concepts are completed", () => {
    expect(evaluateClinicTicketEligibility(2, 2)).toEqual({
      isUnlocked: false,
      unit1Remaining: 1,
      coreRemaining: 0,
      statusSummary: "Selesaikan 1 materi Sadar Data lagi untuk membuka tiket konsultasi.",
    });

    expect(evaluateClinicTicketEligibility(3, 1)).toEqual({
      isUnlocked: false,
      unit1Remaining: 0,
      coreRemaining: 1,
      statusSummary: "Selesaikan 1 konsep inti lagi untuk membuka tiket konsultasi.",
    });

    expect(evaluateClinicTicketEligibility(3, 2)).toEqual({
      isUnlocked: true,
      unit1Remaining: 0,
      coreRemaining: 0,
      statusSummary: "Terbuka · Siap jadwalkan sesi 15 menit bersama Pembina BPS.",
    });
  });
});
