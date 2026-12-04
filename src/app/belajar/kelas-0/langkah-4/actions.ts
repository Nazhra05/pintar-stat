"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/infrastructure/db/client";
import { getDevAccount } from "@/infrastructure/db/dev-account";
import { completeCourseStep } from "@/infrastructure/db/learner-progress";

export async function completeKelas0Langkah4(): Promise<{ ok: true }> {
  const account = await getDevAccount();
  if (!account) {
    throw new Error(
      "Dev account not found. Run npm run db:migrate and npm run db:seed.",
    );
  }
  await completeCourseStep(db, account.id, 0, 4);
  revalidatePath("/");
  return { ok: true };
}
