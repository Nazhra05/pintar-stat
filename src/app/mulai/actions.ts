"use server";

import { revalidatePath } from "next/cache";
import {
  evaluateDiagnosticRoute,
  type DiagnosticOptionKey,
  type DiagnosticRouteResult,
  type RoleTierNumber,
} from "@/domain/assessment/diagnostic-router";
import { db } from "@/infrastructure/db/client";
import { getDevAccount } from "@/infrastructure/db/dev-account";
import { upsertLearnerProfile } from "@/infrastructure/db/learning-repository";

export interface SaveDiagnosticTriageInput {
  roleTier: RoleTierNumber;
  runsSurvey: boolean;
  isPostMutasi: boolean;
  answers: Record<string, DiagnosticOptionKey | undefined>;
}

function isValidRoleTier(value: unknown): value is RoleTierNumber {
  return value === 1 || value === 2 || value === 3 || value === 4 || value === 5;
}

function isValidOptionKey(value: unknown): value is DiagnosticOptionKey {
  return value === "A" || value === "B" || value === "C" || value === "D";
}

function sanitizeAnswers(
  raw: unknown,
): Record<string, DiagnosticOptionKey> {
  const sanitized: Record<string, DiagnosticOptionKey> = {};
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return sanitized;
  }

  for (const [key, value] of Object.entries(raw)) {
    if (
      key !== "__proto__" &&
      key !== "constructor" &&
      key !== "prototype" &&
      isValidOptionKey(value)
    ) {
      sanitized[key] = value;
    }
  }
  return sanitized;
}

export async function saveDiagnosticTriageAction(
  input: SaveDiagnosticTriageInput,
): Promise<DiagnosticRouteResult> {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new Error("Invalid diagnostic triage input.");
  }

  if (!isValidRoleTier(input.roleTier)) {
    throw new Error("Role tier must be between 1 and 5.");
  }

  const account = await getDevAccount();
  if (!account) {
    throw new Error(
      "Dev account not found. Run npm run db:migrate and npm run db:seed.",
    );
  }

  const route = evaluateDiagnosticRoute({
    roleTier: input.roleTier,
    runsSurvey: Boolean(input.runsSurvey),
    isPostMutasi: Boolean(input.isPostMutasi),
    answers: sanitizeAnswers(input.answers),
  });

  await upsertLearnerProfile(db, {
    userId: account.id,
    roleTier: route.roleTier,
    runsSurvey: route.runsSurvey,
    isPostMutasi: route.isPostMutasi,
    diagnosticScore: route.scorePercent,
    pathwayMode: route.pathwayMode,
    flaggedMisconceptions: route.flaggedMisconceptions,
  });

  revalidatePath("/");
  revalidatePath("/beranda");
  revalidatePath("/mulai");

  return route;
}
