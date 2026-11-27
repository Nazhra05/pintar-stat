import type { Database } from "@/infrastructure/db/client";
import { opds, users } from "@/infrastructure/db/schema";

const DEV_OPD = {
  slug: "diskominfo-solsel",
  name: "Dinas Komunikasi dan Informatika Kabupaten Solok Selatan",
} as const;

export const DEV_USER = {
  fullName: "Rahmi",
  email: "rahmi@pintar-stat.local",
} as const;

export async function seedCoreData(db: Database) {
  const [opd] = await db
    .insert(opds)
    .values(DEV_OPD)
    .onConflictDoUpdate({
      target: opds.slug,
      set: { name: DEV_OPD.name, updatedAt: new Date() },
    })
    .returning({ id: opds.id });

  await db
    .insert(users)
    .values({ ...DEV_USER, opdId: opd.id })
    .onConflictDoUpdate({
      target: users.email,
      set: { fullName: DEV_USER.fullName, opdId: opd.id, updatedAt: new Date() },
    });

  return { opds: 1, users: 1 };
}
