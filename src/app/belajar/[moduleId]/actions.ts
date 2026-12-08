"use server";

import { revalidatePath } from "next/cache";
import {
  getStage12Module,
  STAGE_1_2_MODULES,
} from "@/domain/learning/modules-stage-1-2";
import {
  getStage34Module,
  STAGE_3_4_MODULES,
} from "@/domain/learning/modules-stage-3-4";
import {
  getStage56Module,
  STAGE_5_6_MODULES,
} from "@/domain/learning/modules-stage-5-6";
import { db } from "@/infrastructure/db/client";
import { getDevAccount } from "@/infrastructure/db/dev-account";
import {
  listModuleProgress,
  upsertModuleProgress,
} from "@/infrastructure/db/learning-repository";

export type ModuleUnitProgressStatus = "in_progress" | "completed";

export interface SaveModuleUnitProgressInput {
  moduleId: string;
  unitId: string;
  status: ModuleUnitProgressStatus;
}

export interface SaveModuleUnitProgressResult {
  moduleId: string;
  unitId: string;
  status: ModuleUnitProgressStatus;
  attempts: number;
  completedAt: string | null;
}

const INTERACTIVE_MODULE_REGISTRY = {
  ...STAGE_1_2_MODULES,
  ...STAGE_3_4_MODULES,
  ...STAGE_5_6_MODULES,
} as const;

function getInteractiveModule(moduleId: string) {
  return (
    getStage12Module(moduleId) ??
    getStage34Module(moduleId) ??
    getStage56Module(moduleId)
  );
}

function isValidStatus(value: unknown): value is ModuleUnitProgressStatus {
  return value === "in_progress" || value === "completed";
}

export async function saveModuleUnitProgressAction(
  input: SaveModuleUnitProgressInput,
): Promise<SaveModuleUnitProgressResult> {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new Error("Invalid module unit progress payload.");
  }

  const rawModuleId = input.moduleId;
  if (
    typeof rawModuleId !== "string" ||
    !Object.hasOwn(INTERACTIVE_MODULE_REGISTRY, rawModuleId)
  ) {
    throw new Error("Unsupported moduleId for interactive module progress update.");
  }

  const mod = getInteractiveModule(rawModuleId);
  if (!mod) {
    throw new Error("Module definition not found.");
  }

  const rawUnitId = input.unitId;
  if (
    typeof rawUnitId !== "string" ||
    !mod.units.some((unit) => unit.unitId === rawUnitId)
  ) {
    throw new Error("Invalid unitId for the specified module.");
  }

  if (!isValidStatus(input.status)) {
    throw new Error("Invalid module progress status.");
  }

  const account = await getDevAccount();
  if (!account) {
    throw new Error(
      "Dev account not found. Run npm run db:migrate and npm run db:seed.",
    );
  }

  const existingRows = await listModuleProgress(db, account.id);
  const existing = existingRows.find(
    (row) => row.moduleId === mod.moduleId && row.unitId === rawUnitId,
  );

  const nextAttempts = (existing?.attempts ?? 0) + 1;
  const completedAtDate =
    input.status === "completed" ? new Date() : (existing?.completedAt ?? null);

  const saved = await upsertModuleProgress(db, {
    userId: account.id,
    moduleId: mod.moduleId,
    unitId: rawUnitId,
    status: input.status,
    attempts: nextAttempts,
    completedAt: completedAtDate,
  });

  revalidatePath("/beranda");
  revalidatePath("/belajar");
  revalidatePath(`/belajar/${mod.moduleId}`);
  revalidatePath(`/belajar/${mod.moduleId}/${saved.unitId}`);
  revalidatePath("/saya");

  return {
    moduleId: saved.moduleId,
    unitId: saved.unitId,
    status: input.status,
    attempts: saved.attempts,
    completedAt: saved.completedAt ? saved.completedAt.toISOString() : null,
  };
}
