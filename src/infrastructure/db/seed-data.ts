import { and, count, eq, gt, inArray } from "drizzle-orm";
import type { Database } from "@/infrastructure/db/client";
import {
  courses,
  courseSteps,
  learnerProfiles,
  opds,
  stepCompletions,
  users,
} from "@/infrastructure/db/schema";

const DEV_OPD = {
  slug: "diskominfo-solsel",
  name: "Dinas Komunikasi dan Informatika Kabupaten Solok Selatan",
} as const;

export const DEV_USER = {
  fullName: "Rahmi",
  email: "rahmi@pintar-stat.local",
} as const;

const COURSE_0 = {
  position: 0,
  name: "Alur Kerja Data OPD & Satu Data",
  title: "Melek Data",
  steps: [
    "Kenapa Data Tidak Bisa Langsung Jadi?",
    "Siapa Bermain di Panggung Data?",
    "Dua Jalur Data: Rekap Rutin vs Survei",
    "Paruh Awal Peta: Persiapan hingga Pengumpulan (Fase 1-4)",
    "Paruh Akhir Peta: Dari Angka Mentah ke Siklus Baru (Fase 5-8)",
    "Pekerjaan Saya Ada di Fase Mana?",
  ],
} as const;

// Provisional dummy data (D-23). `done` = number of steps the fictional agent completed.
const OPD_SEED: { slug: string; name: string; agents: { name: string; done: number }[] }[] = [
  { slug: "disdik-solsel", name: "Dinas Pendidikan Kabupaten Solok Selatan", agents: [{ name: "Agen Delta", done: 6 }, { name: "Agen Echo", done: 5 }] },
  { slug: "dinkes-solsel", name: "Dinas Kesehatan Kabupaten Solok Selatan", agents: [{ name: "Agen Foxtrot", done: 6 }, { name: "Agen Golf", done: 4 }, { name: "Agen Hotel", done: 5 }] },
  { slug: "bappeda-solsel", name: "Badan Perencanaan Pembangunan Daerah Kabupaten Solok Selatan", agents: [{ name: "Agen India", done: 5 }, { name: "Agen Juliet", done: 4 }] },
  { slug: "pupr-solsel", name: "Dinas Pekerjaan Umum dan Penataan Ruang Kabupaten Solok Selatan", agents: [{ name: "Agen Kilo", done: 4 }, { name: "Agen Lima", done: 4 }] },
  { slug: "dinsos-solsel", name: "Dinas Sosial Kabupaten Solok Selatan", agents: [{ name: "Agen Mike", done: 3 }, { name: "Agen November", done: 4 }, { name: "Agen Oscar", done: 2 }] },
  { slug: "distan-solsel", name: "Dinas Pertanian Kabupaten Solok Selatan", agents: [{ name: "Agen Papa", done: 3 }, { name: "Agen Quebec", done: 2 }] },
  { slug: DEV_OPD.slug, name: DEV_OPD.name, agents: [{ name: "Agen Romeo", done: 4 }] },
  { slug: "dishub-solsel", name: "Dinas Perhubungan Kabupaten Solok Selatan", agents: [{ name: "Agen Sierra", done: 2 }, { name: "Agen Tango", done: 1 }] },
  { slug: "dlh-solsel", name: "Dinas Lingkungan Hidup Kabupaten Solok Selatan", agents: [{ name: "Agen Uniform", done: 1 }, { name: "Agen Victor", done: 1 }] },
  { slug: "bpbd-solsel", name: "Badan Penanggulangan Bencana Daerah Kabupaten Solok Selatan", agents: [{ name: "Agen Whiskey", done: 1 }, { name: "Agen Xray", done: 0 }] },
];

export const DEV_STATES = ["new", "step-3", "returning", "course-done"] as const;
export type DevState = (typeof DEV_STATES)[number];

const DAY_MS = 24 * 60 * 60 * 1000;

async function stepIdsInOrder(db: Database): Promise<string[]> {
  const rows = await db
    .select({ id: courseSteps.id })
    .from(courseSteps)
    .innerJoin(courses, eq(courseSteps.courseId, courses.id))
    .where(eq(courses.position, COURSE_0.position))
    .orderBy(courseSteps.position);
  return rows.map((r) => r.id);
}

export async function seedCoreData(db: Database) {
  const [course] = await db
    .insert(courses)
    .values({ position: COURSE_0.position, name: COURSE_0.name, title: COURSE_0.title })
    .onConflictDoUpdate({
      target: courses.position,
      set: { name: COURSE_0.name, title: COURSE_0.title, updatedAt: new Date() },
    })
    .returning({ id: courses.id });

  for (const [index, name] of COURSE_0.steps.entries()) {
    await db
      .insert(courseSteps)
      .values({ courseId: course.id, position: index + 1, name })
      .onConflictDoUpdate({
        target: [courseSteps.courseId, courseSteps.position],
        set: { name, updatedAt: new Date() },
      });
  }

  const staleSteps = await db
    .select({ id: courseSteps.id })
    .from(courseSteps)
    .where(and(eq(courseSteps.courseId, course.id), gt(courseSteps.position, COURSE_0.steps.length)));
  if (staleSteps.length > 0) {
    const staleIds = staleSteps.map((s) => s.id);
    await db.delete(stepCompletions).where(inArray(stepCompletions.stepId, staleIds));
    await db.delete(courseSteps).where(inArray(courseSteps.id, staleIds));
  }

  const stepIds = await stepIdsInOrder(db);

  const now = new Date();
  for (const seed of OPD_SEED) {
    const [opd] = await db
      .insert(opds)
      .values({ slug: seed.slug, name: seed.name })
      .onConflictDoUpdate({
        target: opds.slug,
        set: { name: seed.name, updatedAt: new Date() },
      })
      .returning({ id: opds.id });

    const agents = seed.agents.map((a, i) => ({
      fullName: a.name,
      email: `${seed.slug}-${i + 1}@pintar-stat.local`,
      done: a.done,
    }));
    if (seed.slug === DEV_OPD.slug) agents.unshift({ ...DEV_USER, done: 0 });

    for (const agent of agents) {
      const [user] = await db
        .insert(users)
        .values({ fullName: agent.fullName, email: agent.email, opdId: opd.id })
        .onConflictDoUpdate({
          target: users.email,
          set: { fullName: agent.fullName, opdId: opd.id, updatedAt: new Date() },
        })
        .returning({ id: users.id });
      if (agent.email === DEV_USER.email) {
        await db
          .insert(learnerProfiles)
          .values({
            userId: user.id,
            roleTier: 2,
            runsSurvey: false,
            isPostMutasi: false,
            diagnosticScore: 0,
            pathwayMode: "Kompromin-Default",
            flaggedMisconceptions: [],
          })
          .onConflictDoNothing({ target: learnerProfiles.userId });
      }
      if (agent.done > 0) {
        await db
          .insert(stepCompletions)
          .values(
            stepIds
              .slice(0, agent.done)
              .map((stepId) => ({ userId: user.id, stepId, completedAt: now })),
          )
          .onConflictDoUpdate({
            target: [stepCompletions.userId, stepCompletions.stepId],
            set: { completedAt: now },
          });
      }
    }
  }

  const [opdCount] = await db.select({ n: count() }).from(opds);
  const [userCount] = await db.select({ n: count() }).from(users);
  const [courseCount] = await db.select({ n: count() }).from(courses);
  const [stepCount] = await db.select({ n: count() }).from(courseSteps);
  const [completionCount] = await db.select({ n: count() }).from(stepCompletions);
  const [profileCount] = await db.select({ n: count() }).from(learnerProfiles);
  return {
    opds: opdCount.n,
    users: userCount.n,
    courses: courseCount.n,
    steps: stepCount.n,
    completions: completionCount.n,
    learnerProfiles: profileCount.n,
  };
}

/** Local dev only: replaces Rahmi's completions with the set for `state`. */
export async function seedDevProgress(db: Database, state: DevState) {
  const [rahmi] = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.email, DEV_USER.email));
  const stepIds = await stepIdsInOrder(db);
  await db.delete(stepCompletions).where(eq(stepCompletions.userId, rahmi.id));

  const now = Date.now();
  const plan =
    state === "step-3"
      ? { count: 2, at: new Date(now) }
      : state === "returning"
        ? { count: 2, at: new Date(now - 14 * DAY_MS) }
        : state === "course-done"
          ? { count: stepIds.length, at: new Date(now) }
          : { count: 0, at: new Date(now) };

  if (plan.count > 0) {
    await db
      .insert(stepCompletions)
      .values(
        stepIds.slice(0, plan.count).map((stepId) => ({
          userId: rahmi.id,
          stepId,
          completedAt: plan.at,
        })),
      );
  }
  return { state, rahmiCompletions: plan.count };
}
