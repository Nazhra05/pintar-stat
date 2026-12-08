"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import type {
  DiagnosticPathwayMode,
  RoleTierNumber,
} from "@/domain/assessment/diagnostic-router";
import { scanCitizenMicrodata } from "@/domain/job-aids/privacy-guard";
import { db } from "@/infrastructure/db/client";
import { getDevAccount } from "@/infrastructure/db/dev-account";
import {
  getLearnerProfile,
  upsertLearnerProfile,
} from "@/infrastructure/db/learning-repository";
import { opds, users } from "@/infrastructure/db/schema";

export interface UpdatePersonalProfileInput {
  roleTier: RoleTierNumber;
  runsSurvey: boolean;
  isPostMutasi: boolean;
  fullName?: string;
  opdId?: string;
}

export interface UpdatePersonalProfileResult {
  roleTier: RoleTierNumber;
  runsSurvey: boolean;
  isPostMutasi: boolean;
  pathwayMode: DiagnosticPathwayMode;
  diagnosticScore: number;
  fullName: string;
  opdId: string;
  opdName: string;
}

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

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

  let nextFullName = account.fullName;
  if (input.fullName !== undefined) {
    if (typeof input.fullName !== "string") {
      throw new Error("Nama tampilan harus berupa teks.");
    }
    const trimmedName = input.fullName.trim();
    if (trimmedName.length < 2 || trimmedName.length > 80) {
      throw new Error("Nama tampilan harus antara 2 sampai 80 karakter.");
    }
    const privacyCheck = scanCitizenMicrodata({ fullName: trimmedName });
    if (!privacyCheck.clean) {
      throw new Error(
        "Nama tampilan ditolak oleh Penjaga Privasi Data: dilarang memasukkan NIK 16 digit atau nomor ponsel.",
      );
    }
    nextFullName = trimmedName;
  }

  let nextOpdId = account.opdId;
  let nextOpdName = account.opdName;
  if (input.opdId !== undefined) {
    if (typeof input.opdId !== "string" || !UUID_PATTERN.test(input.opdId.trim())) {
      throw new Error("Pilihan OPD tidak valid.");
    }
    const targetOpdId = input.opdId.trim();
    const [opdRow] = await db
      .select({ id: opds.id, name: opds.name })
      .from(opds)
      .where(eq(opds.id, targetOpdId))
      .limit(1);
    if (!opdRow) {
      throw new Error("OPD yang dipilih tidak ditemukan di daftar instansi.");
    }
    nextOpdId = opdRow.id;
    nextOpdName = opdRow.name;
  }

  if (nextFullName !== account.fullName || nextOpdId !== account.opdId) {
    await db
      .update(users)
      .set({
        fullName: nextFullName,
        opdId: nextOpdId,
        updatedAt: new Date(),
      })
      .where(eq(users.id, account.id));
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
  revalidatePath("/alat-bantu");
  revalidatePath("/mulai");
  revalidatePath("/kesiapan");
  revalidatePath("/saya");

  return {
    roleTier: input.roleTier,
    runsSurvey: saved.runsSurvey,
    isPostMutasi: saved.isPostMutasi,
    pathwayMode,
    diagnosticScore: saved.diagnosticScore,
    fullName: nextFullName,
    opdId: nextOpdId,
    opdName: nextOpdName,
  };
}
