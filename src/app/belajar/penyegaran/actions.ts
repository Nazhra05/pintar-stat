"use server";

import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import {
  evaluateSpacedDrillAnswer,
  getSpacedDrillById,
  type DrillOptionKey,
  type JobAidCode,
  type SpacedScheduleEntry,
  type SpacedWave,
} from "@/domain/assessment/spaced-retrieval";
import type { FeedbackPayload } from "@/domain/curriculum/types";
import { db } from "@/infrastructure/db/client";
import { getDevAccount } from "@/infrastructure/db/dev-account";
import { upsertSpacedRetrievalItem } from "@/infrastructure/db/learning-repository";
import { spacedRetrievalItems } from "@/infrastructure/db/schema";

export interface SubmitSpacedDrillAnswerInput {
  drillId: string;
  chosenOptionKey: DrillOptionKey;
  currentWave: SpacedWave;
  currentDueAtIso: string;
  currentRequeueCount: number;
}

export interface SerializedSpacedScheduleEntry {
  itemId: string;
  wave: SpacedWave;
  dueAtIso: string;
  lastResult: "correct" | "incorrect" | null;
  remediatedAtIso: string | null;
  requeueCount: number;
}

export interface SubmitSpacedDrillAnswerResult {
  isCorrect: boolean;
  feedback: FeedbackPayload;
  linkedJobAid: JobAidCode;
  updatedItem: SerializedSpacedScheduleEntry;
}

function isValidWave(value: unknown): value is SpacedWave {
  return value === "H0" || value === "H7" || value === "H21" || value === "H60";
}

function isValidOptionKey(value: unknown): value is DrillOptionKey {
  return value === "A" || value === "B" || value === "C";
}

function parseIsoDateOrFallback(raw: unknown, fallback: Date): Date {
  if (typeof raw !== "string") return fallback;
  const parsed = new Date(raw);
  return Number.isNaN(parsed.getTime()) ? fallback : parsed;
}

export async function submitSpacedDrillAnswerAction(
  input: SubmitSpacedDrillAnswerInput,
): Promise<SubmitSpacedDrillAnswerResult> {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new Error("Invalid spaced drill submission payload.");
  }

  if (typeof input.drillId !== "string" || !getSpacedDrillById(input.drillId)) {
    throw new Error("Unknown spaced retrieval drillId.");
  }

  if (!isValidOptionKey(input.chosenOptionKey)) {
    throw new Error("Invalid drill option key.");
  }

  if (!isValidWave(input.currentWave)) {
    throw new Error("Invalid spaced retrieval wave.");
  }

  const safeRequeueCount =
    typeof input.currentRequeueCount === "number" &&
    Number.isInteger(input.currentRequeueCount) &&
    input.currentRequeueCount >= 0
      ? input.currentRequeueCount
      : 0;

  const account = await getDevAccount();
  if (!account) {
    throw new Error(
      "Dev account not found. Run npm run db:migrate and npm run db:seed.",
    );
  }

  const [existing] = await db
    .select()
    .from(spacedRetrievalItems)
    .where(
      and(
        eq(spacedRetrievalItems.userId, account.id),
        eq(spacedRetrievalItems.itemId, input.drillId),
      ),
    )
    .limit(1);

  const now = new Date();
  const baseItem: SpacedScheduleEntry = existing
    ? {
        itemId: existing.itemId,
        wave: isValidWave(existing.wave) ? existing.wave : input.currentWave,
        dueAt: existing.dueAt,
        lastResult:
          existing.lastResult === "correct" || existing.lastResult === "incorrect"
            ? existing.lastResult
            : null,
        remediatedAt: existing.remediatedAt,
        requeueCount: existing.requeueCount,
      }
    : {
        itemId: input.drillId,
        wave: input.currentWave,
        dueAt: parseIsoDateOrFallback(input.currentDueAtIso, now),
        lastResult: null,
        remediatedAt: null,
        requeueCount: safeRequeueCount,
      };

  const evaluated = evaluateSpacedDrillAnswer(
    baseItem,
    input.drillId,
    input.chosenOptionKey,
    now,
  );

  const saved = await upsertSpacedRetrievalItem(db, {
    userId: account.id,
    itemId: evaluated.updatedItem.itemId,
    wave: evaluated.updatedItem.wave,
    dueAt: evaluated.updatedItem.dueAt,
    lastResult: evaluated.updatedItem.lastResult,
    remediatedAt: evaluated.updatedItem.remediatedAt,
    requeueCount: evaluated.updatedItem.requeueCount,
  });

  revalidatePath("/belajar");
  revalidatePath("/belajar/penyegaran");

  return {
    isCorrect: evaluated.isCorrect,
    feedback: evaluated.feedback,
    linkedJobAid: evaluated.linkedJobAid,
    updatedItem: {
      itemId: saved.itemId,
      wave: evaluated.updatedItem.wave,
      dueAtIso: saved.dueAt.toISOString(),
      lastResult:
        saved.lastResult === "correct" || saved.lastResult === "incorrect"
          ? saved.lastResult
          : null,
      remediatedAtIso: saved.remediatedAt
        ? saved.remediatedAt.toISOString()
        : null,
      requeueCount: saved.requeueCount,
    },
  };
}
