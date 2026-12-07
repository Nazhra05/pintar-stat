"use server";

import { revalidatePath } from "next/cache";
import {
  CAPSTONE_3A_DOSSIER,
  evaluateCapstone3A,
  type CapstoneDefectSubmission,
  type CapstoneEvaluationResult,
} from "@/domain/assessment/capstone-3a";
import { db } from "@/infrastructure/db/client";
import { getDevAccount } from "@/infrastructure/db/dev-account";
import {
  listModuleProgress,
  upsertModuleProgress,
} from "@/infrastructure/db/learning-repository";

export interface SubmitCapstone3AInput {
  submissions: CapstoneDefectSubmission[];
}

export interface SubmitCapstone3AResult {
  evaluation: CapstoneEvaluationResult;
  attempts: number;
  completedAtIso: string | null;
}

const VALID_DEFECT_IDS = new Set(
  CAPSTONE_3A_DOSSIER.defects.map((d) => d.defectId),
);

function sanitizeSubmissions(raw: unknown): CapstoneDefectSubmission[] {
  if (!Array.isArray(raw)) {
    throw new Error("Invalid capstone submissions array.");
  }

  const sanitized: CapstoneDefectSubmission[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object" || Array.isArray(item)) continue;
    const record = item as Record<string, unknown>;
    const defectId = record.defectId;
    const epssKey = record.epssKey;
    const remediationKey = record.remediationKey;

    if (
      typeof defectId === "string" &&
      VALID_DEFECT_IDS.has(defectId) &&
      typeof epssKey === "string" &&
      typeof remediationKey === "string"
    ) {
      sanitized.push({
        defectId,
        epssKey,
        remediationKey,
      });
    }
  }
  return sanitized;
}

export async function submitCapstone3AAction(
  input: SubmitCapstone3AInput,
): Promise<SubmitCapstone3AResult> {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new Error("Invalid capstone submission payload.");
  }

  const submissions = sanitizeSubmissions(input.submissions);
  const evaluation = evaluateCapstone3A(submissions);

  const account = await getDevAccount();
  if (!account) {
    throw new Error(
      "Dev account not found. Run npm run db:migrate and npm run db:seed.",
    );
  }

  const progressRows = await listModuleProgress(db, account.id);
  const existing = progressRows.find(
    (row) => row.moduleId === "TIER-3A" && row.unitId === "capstone-3a",
  );

  const nextAttempts = (existing?.attempts ?? 0) + 1;
  const now = new Date();
  const alreadyPassed =
    existing?.status === "completed" || existing?.completedAt != null;
  const completedAtDate =
    existing?.completedAt ?? (evaluation.passed ? now : null);

  const saved = await upsertModuleProgress(db, {
    userId: account.id,
    moduleId: "TIER-3A",
    unitId: "capstone-3a",
    status: alreadyPassed || evaluation.passed ? "completed" : "in_progress",
    attempts: nextAttempts,
    completedAt: completedAtDate,
  });

  revalidatePath("/belajar");
  revalidatePath("/belajar/kapston");

  return {
    evaluation,
    attempts: saved.attempts,
    completedAtIso: saved.completedAt ? saved.completedAt.toISOString() : null,
  };
}
