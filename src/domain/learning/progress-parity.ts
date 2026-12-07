import type { ModuleId } from "@/domain/curriculum/types";
import { STAGE_1_2_MODULES } from "@/domain/learning/modules-stage-1-2";
import { STAGE_3_4_MODULES } from "@/domain/learning/modules-stage-3-4";
import { STAGE_5_6_MODULES } from "@/domain/learning/modules-stage-5-6";

export interface ModuleProgressInput {
  moduleId: string;
  unitId: string;
  status: string;
}

export interface ModuleCompletionEntry {
  completedUnitIds: string[];
  completedUnits: number;
  totalUnits: number;
  isComplete: boolean;
  progressPercent: number;
}

export interface ModuleCompletionSummary {
  byModule: Record<ModuleId, ModuleCompletionEntry>;
  completedModuleIds: Set<ModuleId>;
}

const CANONICAL_MODULE_IDS: readonly ModuleId[] = [
  "MOD-00",
  "MOD-01",
  "MOD-02",
  "MOD-03",
  "MOD-04",
  "MOD-05",
  "MOD-06",
];

function isCompletedUnitStatus(status: string): boolean {
  return status === "completed" || status === "done";
}

/**
 * Returns the canonical micro-unit counts for MOD-00..MOD-06 derived from
 * the single-source module definitions so /beranda, /belajar, and /saya stay in sync.
 */
export function getCanonicalModuleUnitCounts(): Record<ModuleId, number> {
  return {
    "MOD-00": 0,
    "MOD-01": STAGE_1_2_MODULES["MOD-01"]?.units.length ?? 0,
    "MOD-02": STAGE_1_2_MODULES["MOD-02"]?.units.length ?? 0,
    "MOD-03": STAGE_3_4_MODULES["MOD-03"]?.units.length ?? 0,
    "MOD-04": STAGE_3_4_MODULES["MOD-04"]?.units.length ?? 0,
    "MOD-05": STAGE_5_6_MODULES["MOD-05"]?.units.length ?? 0,
    "MOD-06": STAGE_5_6_MODULES["MOD-06"]?.units.length ?? 0,
  };
}

/**
 * Computes deduplicated unit completion and strict module completion parity across
 * all canonical modules. Multi-unit modules are complete only when all N distinct units finish.
 */
export function computeModuleCompletionSummary(
  records: readonly ModuleProgressInput[],
  unitCounts?: Partial<Record<ModuleId, number>>,
): ModuleCompletionSummary {
  const resolvedCounts: Record<ModuleId, number> = {
    ...getCanonicalModuleUnitCounts(),
    ...unitCounts,
  };

  const completedUnitsByModule = new Map<ModuleId, Set<string>>();
  for (const moduleId of CANONICAL_MODULE_IDS) {
    completedUnitsByModule.set(moduleId, new Set<string>());
  }

  for (const record of records) {
    if (!isCompletedUnitStatus(record.status)) {
      continue;
    }
    const bucket = completedUnitsByModule.get(record.moduleId as ModuleId);
    if (!bucket || !record.unitId) {
      continue;
    }
    bucket.add(record.unitId);
  }

  const byModule = {} as Record<ModuleId, ModuleCompletionEntry>;
  const completedModuleIds = new Set<ModuleId>();

  for (const moduleId of CANONICAL_MODULE_IDS) {
    const completedUnitIds = Array.from(completedUnitsByModule.get(moduleId) ?? []);
    const completedUnits = completedUnitIds.length;
    const rawTotal = resolvedCounts[moduleId] ?? 0;
    const totalUnits = rawTotal > 0 ? rawTotal : 0;
    const isComplete = totalUnits > 0 && completedUnits >= totalUnits;
    const progressPercent =
      totalUnits > 0
        ? Math.min(100, Math.round((completedUnits / totalUnits) * 100))
        : 0;

    byModule[moduleId] = {
      completedUnitIds,
      completedUnits,
      totalUnits,
      isComplete,
      progressPercent,
    };

    if (isComplete) {
      completedModuleIds.add(moduleId);
    }
  }

  return {
    byModule,
    completedModuleIds,
  };
}
