import { eq } from "drizzle-orm";
import { db } from "@/infrastructure/db/client";
import { opds, users } from "@/infrastructure/db/schema";
import { DEV_USER } from "@/infrastructure/db/seed-data";

export async function getDevAccount() {
  const [row] = await db
    .select({ id: users.id, opdId: users.opdId, fullName: users.fullName, opdName: opds.name })
    .from(users)
    .innerJoin(opds, eq(users.opdId, opds.id))
    .where(eq(users.email, DEV_USER.email))
    .limit(1);
  return row;
}
