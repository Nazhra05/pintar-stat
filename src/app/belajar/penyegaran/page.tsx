import { eq } from "drizzle-orm";
import { connection } from "next/server";
import type { SerializedSpacedScheduleEntry } from "@/app/belajar/penyegaran/actions";
import { SpacedRetrievalRunner } from "@/components/learning/spaced-retrieval-runner";
import { BottomBar } from "@/components/shell/bottom-bar";
import { Navbar } from "@/components/shell/navbar";
import {
  buildInitialSpacedSchedule,
  type SpacedWave,
} from "@/domain/assessment/spaced-retrieval";
import { db } from "@/infrastructure/db/client";
import { getDevAccount } from "@/infrastructure/db/dev-account";
import {
  getLearnerProfile,
  listModuleProgress,
} from "@/infrastructure/db/learning-repository";
import { spacedRetrievalItems } from "@/infrastructure/db/schema";

function normalizeWave(value: string): SpacedWave {
  if (value === "H0" || value === "H7" || value === "H21" || value === "H60") {
    return value;
  }
  return "H0";
}

export default async function PenyegaranPage() {
  await connection();
  const account = await getDevAccount();
  if (!account) {
    throw new Error(
      "Dev account not found. Run npm run db:migrate and npm run db:seed.",
    );
  }

  const [profile, progressRows, existingRows] = await Promise.all([
    getLearnerProfile(db, account.id),
    listModuleProgress(db, account.id),
    db
      .select()
      .from(spacedRetrievalItems)
      .where(eq(spacedRetrievalItems.userId, account.id)),
  ]);

  const completedDates = progressRows
    .map((row) => row.completedAt)
    .filter((date): date is Date => date !== null);
  const latestModuleCompletedAt =
    completedDates.length > 0
      ? new Date(Math.max(...completedDates.map((date) => date.getTime())))
      : null;
  const scheduleAnchorDate =
    latestModuleCompletedAt ?? profile?.updatedAt ?? new Date();

  const flaggedMisconceptions = profile?.flaggedMisconceptions ?? [];
  const baseSchedule = buildInitialSpacedSchedule(
    scheduleAnchorDate,
    flaggedMisconceptions,
  );
  const existingById = new Map(existingRows.map((row) => [row.itemId, row]));

  const mergedSchedule: SerializedSpacedScheduleEntry[] = baseSchedule.map(
    (item) => {
      const existing = existingById.get(item.itemId);
      if (!existing) {
        return {
          itemId: item.itemId,
          wave: item.wave,
          dueAtIso: item.dueAt.toISOString(),
          lastResult: null,
          remediatedAtIso: null,
          requeueCount: 0,
        };
      }
      return {
        itemId: existing.itemId,
        wave: normalizeWave(existing.wave),
        dueAtIso: existing.dueAt.toISOString(),
        lastResult:
          existing.lastResult === "correct" || existing.lastResult === "incorrect"
            ? existing.lastResult
            : null,
        remediatedAtIso: existing.remediatedAt
          ? existing.remediatedAt.toISOString()
          : null,
        requeueCount: existing.requeueCount,
      };
    },
  );

  return (
    <div className="screen">
      <div className="app-frame">
        <Navbar fullName={account.fullName} opdName={account.opdName} />
        <main className="board-panel">
          <SpacedRetrievalRunner
            initialSchedule={mergedSchedule}
            flaggedMisconceptions={flaggedMisconceptions}
            opdName={account.opdName}
          />
        </main>
      </div>
      <BottomBar fullName={account.fullName} />
    </div>
  );
}
