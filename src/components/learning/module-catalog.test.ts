import { describe, expect, it } from "vitest";
import {
  resolveProgressForModule,
  resolveTrackForModule,
} from "@/components/learning/module-catalog";
import type {
  DiagnosticPathwayMode,
  RoleTierNumber,
} from "@/domain/assessment/diagnostic-router";
import type { ModuleId } from "@/domain/curriculum/types";

const ALL_MODULES: readonly ModuleId[] = [
  "MOD-00",
  "MOD-01",
  "MOD-02",
  "MOD-03",
  "MOD-04",
  "MOD-05",
  "MOD-06",
];

const NON_SURVEY_MODULES: readonly ModuleId[] = [
  "MOD-00",
  "MOD-01",
  "MOD-02",
  "MOD-03",
  "MOD-04",
  "MOD-06",
];

const ALL_TIERS: readonly RoleTierNumber[] = [1, 2, 3, 4, 5];
const ALL_PATHWAYS: readonly DiagnosticPathwayMode[] = [
  "novice",
  "intermediate",
  "bypass",
  "executive",
];

describe("resolveTrackForModule", () => {
  it("never labels any module Jalur Utama for Pimpinan (roleTier 5) across all pathway modes and survey flags", () => {
    for (const pathwayMode of ALL_PATHWAYS) {
      for (const runsSurvey of [false, true]) {
        for (const moduleId of NON_SURVEY_MODULES) {
          const track = resolveTrackForModule({
            moduleId,
            roleTier: 5,
            pathwayMode,
            runsSurvey,
          });
          expect(track).toEqual({
            trackKind: "reference",
            trackLabel: "Referensi Pimpinan",
          });
          expect(track.trackLabel).not.toBe("Jalur Utama");
        }

        const surveyTrack = resolveTrackForModule({
          moduleId: "MOD-05",
          roleTier: 5,
          pathwayMode,
          runsSurvey,
        });
        expect(surveyTrack).toEqual({
          trackKind: "survey",
          trackLabel: "Topik Tambahan",
        });
        expect(surveyTrack.trackLabel).not.toBe("Jalur Utama");
      }
    }
  });

  it("applies executive reference tracks when pathwayMode is executive regardless of tier", () => {
    for (const roleTier of ALL_TIERS) {
      for (const runsSurvey of [false, true]) {
        for (const moduleId of ALL_MODULES) {
          const track = resolveTrackForModule({
            moduleId,
            roleTier,
            pathwayMode: "executive",
            runsSurvey,
          });
          expect(track.trackKind).not.toBe("recommended");
          expect(track.trackLabel).not.toBe("Jalur Utama");
          if (moduleId === "MOD-05") {
            expect(track).toEqual({
              trackKind: "survey",
              trackLabel: "Topik Tambahan",
            });
          } else {
            expect(track).toEqual({
              trackKind: "reference",
              trackLabel: "Referensi Pimpinan",
            });
          }
        }
      }
    }
  });

  it("differentiates survey topic labels by runsSurvey for roles 1..4", () => {
    for (const roleTier of [1, 2, 3, 4] as const) {
      for (const pathwayMode of ["novice", "intermediate", "bypass"] as const) {
        expect(
          resolveTrackForModule({
            moduleId: "MOD-05",
            roleTier,
            pathwayMode,
            runsSurvey: true,
          }),
        ).toEqual({
          trackKind: "survey",
          trackLabel: "Topik Survei (Aktif)",
        });

        expect(
          resolveTrackForModule({
            moduleId: "MOD-05",
            roleTier,
            pathwayMode,
            runsSurvey: false,
          }),
        ).toEqual({
          trackKind: "survey",
          trackLabel: "Topik Tambahan",
        });
      }
    }
  });

  it("maps novice, intermediate, and bypass tracks with plain Bahasa Indonesia labels across roles 1..4", () => {
    for (const roleTier of [1, 2, 3, 4] as const) {
      // novice: core 1..4 recommended; governance optional for role 1 only
      for (const moduleId of ["MOD-00", "MOD-01", "MOD-02", "MOD-03", "MOD-04"] as const) {
        expect(
          resolveTrackForModule({
            moduleId,
            roleTier,
            pathwayMode: "novice",
            runsSurvey: false,
          }),
        ).toEqual({
          trackKind: "recommended",
          trackLabel: "Jalur Utama",
        });
      }
      expect(
        resolveTrackForModule({
          moduleId: "MOD-06",
          roleTier,
          pathwayMode: "novice",
          runsSurvey: false,
        }),
      ).toEqual(
        roleTier === 1
          ? { trackKind: "reference", trackLabel: "Referensi Opsional" }
          : { trackKind: "recommended", trackLabel: "Jalur Utama" },
      );

      // intermediate: onboarding optional; core 1..4 recommended; governance optional for role 1 only
      expect(
        resolveTrackForModule({
          moduleId: "MOD-00",
          roleTier,
          pathwayMode: "intermediate",
          runsSurvey: false,
        }),
      ).toEqual({
        trackKind: "reference",
        trackLabel: "Referensi Opsional",
      });
      for (const moduleId of ["MOD-01", "MOD-02", "MOD-03", "MOD-04"] as const) {
        expect(
          resolveTrackForModule({
            moduleId,
            roleTier,
            pathwayMode: "intermediate",
            runsSurvey: false,
          }),
        ).toEqual({
          trackKind: "recommended",
          trackLabel: "Jalur Utama",
        });
      }
      expect(
        resolveTrackForModule({
          moduleId: "MOD-06",
          roleTier,
          pathwayMode: "intermediate",
          runsSurvey: false,
        }),
      ).toEqual(
        roleTier === 1
          ? { trackKind: "reference", trackLabel: "Referensi Opsional" }
          : { trackKind: "recommended", trackLabel: "Jalur Utama" },
      );

      // bypass: core 1..4 optional reference; governance primary for roles 1..4
      for (const moduleId of ["MOD-00", "MOD-01", "MOD-02", "MOD-03", "MOD-04"] as const) {
        expect(
          resolveTrackForModule({
            moduleId,
            roleTier,
            pathwayMode: "bypass",
            runsSurvey: false,
          }),
        ).toEqual({
          trackKind: "reference",
          trackLabel: "Referensi Opsional",
        });
      }
      expect(
        resolveTrackForModule({
          moduleId: "MOD-06",
          roleTier,
          pathwayMode: "bypass",
          runsSurvey: false,
        }),
      ).toEqual({
        trackKind: "recommended",
        trackLabel: "Jalur Utama",
      });
    }
  });
});

describe("resolveProgressForModule (L-12 parity)", () => {
  it("reports Sedang Dipelajari when only 1 of N units or repeated same-unit rows exist, and Selesai only when all N distinct units finish", () => {
    expect(
      resolveProgressForModule({
        moduleId: "MOD-02",
        hasProfile: true,
        isExecutive: false,
        moduleProgress: [
          { moduleId: "MOD-02", unitId: "MOD-02-U1", status: "completed" },
        ],
      }),
    ).toEqual({
      progressKind: "in_progress",
      progressLabel: "Sedang Dipelajari 1/4",
    });

    expect(
      resolveProgressForModule({
        moduleId: "MOD-02",
        hasProfile: true,
        isExecutive: false,
        moduleProgress: [
          { moduleId: "MOD-02", unitId: "MOD-02-U1", status: "completed" },
          { moduleId: "MOD-02", unitId: "MOD-02-U1", status: "done" },
          { moduleId: "MOD-02", unitId: "MOD-02-U1", status: "completed" },
          { moduleId: "MOD-02", unitId: "MOD-02-U1", status: "completed" },
        ],
      }),
    ).toEqual({
      progressKind: "in_progress",
      progressLabel: "Sedang Dipelajari 1/4",
    });

    expect(
      resolveProgressForModule({
        moduleId: "MOD-02",
        hasProfile: true,
        isExecutive: false,
        moduleProgress: [
          { moduleId: "MOD-02", unitId: "MOD-02-U1", status: "completed" },
          { moduleId: "MOD-02", unitId: "MOD-02-U2", status: "done" },
          { moduleId: "MOD-02", unitId: "MOD-02-U3", status: "completed" },
          { moduleId: "MOD-02", unitId: "MOD-02-U4", status: "completed" },
        ],
      }),
    ).toEqual({
      progressKind: "done",
      progressLabel: "Selesai",
    });
  });
});
