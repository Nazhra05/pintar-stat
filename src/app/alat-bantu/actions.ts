"use server";

import { revalidatePath } from "next/cache";
import { evaluateTier3bRubric } from "@/domain/job-aids/job-aids";
import { assertPrivacyGuardClean } from "@/domain/job-aids/privacy-guard";
import { db } from "@/infrastructure/db/client";
import { getDevAccount } from "@/infrastructure/db/dev-account";
import { saveWorkplacePortfolio } from "@/infrastructure/db/learning-repository";

export interface SaveTier3bPortfolioInput {
  roleTier: number;
  opdAnonymizedUnit: string;
  scores: number[];
  coachingClinicVerdict: string;
}

export interface SavedWorkplacePortfolioSummary {
  id: string;
  roleTier: number;
  opdAnonymizedUnit: string;
  artifactChecklistScores: number[];
  privacyFailGatePassed: boolean;
  coachingClinicVerdict: string;
  jpCreditEligible: boolean;
  createdAtIso: string;
}

const ALLOWED_CLINIC_VERDICTS = new Set([
  "MENUNGGU_KLINIK",
  "PERLU_REVISI",
  "LULUS_VERIFIKASI_KLINIK",
]);

const FORBIDDEN_MICRODATA_KEYS = new Set([
  "sampleRows",
  "sampleCsvPreview",
  "rawCsv",
  "csvBody",
  "nik",
  "no_kk",
  "microdata",
]);

export async function saveTier3bPortfolioAction(
  input: SaveTier3bPortfolioInput,
): Promise<SavedWorkplacePortfolioSummary> {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new Error("Payload portofolio Tier 3B tidak valid.");
  }

  const record = input as unknown as Record<string, unknown>;
  for (const key of Object.keys(record)) {
    if (FORBIDDEN_MICRODATA_KEYS.has(key)) {
      throw new Error(
        "Server hanya menerima metadata rubrik anonim. Mikrodata warga dilarang dikirim ke server.",
      );
    }
  }

  const roleTier = input.roleTier;
  if (
    typeof roleTier !== "number" ||
    !Number.isInteger(roleTier) ||
    roleTier < 1 ||
    roleTier > 5
  ) {
    throw new Error("Role Tier wajib berupa bilangan bulat 1 sampai 5.");
  }

  if (typeof input.opdAnonymizedUnit !== "string") {
    throw new Error("Kode unit OPD anonim wajib diisi.");
  }
  const opdAnonymizedUnit = input.opdAnonymizedUnit.trim();
  if (opdAnonymizedUnit.length < 2 || opdAnonymizedUnit.length > 120) {
    throw new Error("Kode unit OPD anonim wajib 2 sampai 120 karakter.");
  }

  if (
    typeof input.coachingClinicVerdict !== "string" ||
    !ALLOWED_CLINIC_VERDICTS.has(input.coachingClinicVerdict)
  ) {
    throw new Error("Status verifikasi Coaching Clinic tidak dikenali.");
  }

  if (
    !Array.isArray(input.scores) ||
    input.scores.length !== 5 ||
    input.scores.some(
      (score) =>
        typeof score !== "number" ||
        !Number.isInteger(score) ||
        score < 1 ||
        score > 4,
    )
  ) {
    throw new Error(
      "Skor rubrik Tier 3B wajib terdiri dari 5 bilangan bulat 1 sampai 4.",
    );
  }

  assertPrivacyGuardClean({
    opdAnonymizedUnit,
    coachingClinicVerdict: input.coachingClinicVerdict,
  });

  const rubric = evaluateTier3bRubric(input.scores);

  const account = await getDevAccount();
  if (!account) {
    throw new Error(
      "Dev account not found. Run npm run db:migrate and npm run db:seed.",
    );
  }

  const saved = await saveWorkplacePortfolio(db, {
    userId: account.id,
    roleTier,
    opdAnonymizedUnit,
    artifactChecklistScores: rubric.scores,
    privacyFailGatePassed: rubric.privacyFailGatePassed,
    coachingClinicVerdict: input.coachingClinicVerdict,
    jpCreditEligible: rubric.jpCreditEligible,
  });

  revalidatePath("/alat-bantu");

  return {
    id: saved.id,
    roleTier: saved.roleTier,
    opdAnonymizedUnit: saved.opdAnonymizedUnit,
    artifactChecklistScores: saved.artifactChecklistScores,
    privacyFailGatePassed: saved.privacyFailGatePassed,
    coachingClinicVerdict: saved.coachingClinicVerdict,
    jpCreditEligible: saved.jpCreditEligible,
    createdAtIso: saved.createdAt.toISOString(),
  };
}
