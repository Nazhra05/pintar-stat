"use server";

import { revalidatePath } from "next/cache";
import type {
  DiagnosticPathwayMode,
  RoleTierNumber,
} from "@/domain/assessment/diagnostic-router";
import { db } from "@/infrastructure/db/client";
import { getDevAccount } from "@/infrastructure/db/dev-account";
import {
  getLearnerProfile,
  upsertLearnerProfile,
} from "@/infrastructure/db/learning-repository";

export interface UpdatePersonalProfileInput {
  roleTier: RoleTierNumber;
  runsSurvey: boolean;
  isPostMutasi: boolean;
}

export interface UpdatePersonalProfileResult {
  roleTier: RoleTierNumber;
  runsSurvey: boolean;
  isPostMutasi: boolean;
  pathwayMode: DiagnosticPathwayMode;
  diagnosticScore: number;
}

function isValidRoleTier(value: unknown): value is RoleTierNumber {
  return value === 1 || value === 2 || value === 3 || value === 4 || value === 5;
}

function resolvePathwayMode(
  roleTier: RoleTierNumber,
  existingPathway: string | undefined,
  diagnosticScore: number,
): DiagnosticPathwayMode {
  if (roleTier === 5) {
    return "executive";
  }
  if (
    existingPathway === "novice" ||
    existingPathway === "intermediate" ||
    existingPathway === "bypass"
  ) {
    return existingPathway;
  }
  if (existingPathway === "Bypass-Target" || diagnosticScore >= 80) {
    return "bypass";
  }
  if (diagnosticScore >= 60) {
    return "intermediate";
  }
  return "novice";
}

export async function updatePersonalProfileAction(
  input: UpdatePersonalProfileInput,
): Promise<UpdatePersonalProfileResult> {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new Error("Payload pembaruan profil tidak valid.");
  }

  if (!isValidRoleTier(input.roleTier)) {
    throw new Error("Role Tier harus bilangan bulat antara 1 sampai 5.");
  }

  if (
    typeof input.runsSurvey !== "boolean" ||
    typeof input.isPostMutasi !== "boolean"
  ) {
    throw new Error("Status survei dan status mutasi harus berupa boolean.");
  }

  const account = await getDevAccount();
  if (!account) {
    throw new Error(
      "Akun pengelola data lokal tidak ditemukan. Jalankan npm run db:migrate dan npm run db:seed.",
    );
  }

  const existing = await getLearnerProfile(db, account.id);
  const diagnosticScore = existing?.diagnosticScore ?? 0;
  const pathwayMode = resolvePathwayMode(
    input.roleTier,
    existing?.pathwayMode,
    diagnosticScore,
  );

  const saved = await upsertLearnerProfile(db, {
    userId: account.id,
    roleTier: input.roleTier,
    runsSurvey: input.runsSurvey,
    isPostMutasi: input.isPostMutasi,
    diagnosticScore,
    pathwayMode,
    flaggedMisconceptions: existing?.flaggedMisconceptions ?? [],
  });

  revalidatePath("/");
  revalidatePath("/beranda");
  revalidatePath("/belajar");
  revalidatePath("/mulai");
  revalidatePath("/kesiapan");
  revalidatePath("/saya");

  return {
    roleTier: input.roleTier,
    runsSurvey: saved.runsSurvey,
    isPostMutasi: saved.isPostMutasi,
    pathwayMode,
    diagnosticScore: saved.diagnosticScore,
  };
}
