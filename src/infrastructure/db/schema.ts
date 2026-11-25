import {
  boolean,
  date,
  index,
  integer,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";

export const userRoleEnum = pgEnum("user_role", ["participant", "coach", "admin"]);

export const epssDomainIdEnum = pgEnum("epss_domain_id", [
  "sdi",
  "kualitas-data",
  "proses-bisnis",
  "kelembagaan",
  "statistik-nasional",
]);

export const interactionArchetypeEnum = pgEnum("interaction_archetype", [
  "reveal",
  "manipulate",
  "compare",
  "construct",
  "diagnose",
  "predict",
]);

export const progressStatusEnum = pgEnum("progress_status", [
  "not_started",
  "in_progress",
  "completed",
]);

export const opds = pgTable("opds", {
  id: uuid("id").defaultRandom().primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  shortName: text("short_name").notNull(),
  warkopCohortCode: text("warkop_cohort_code").unique(),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const users = pgTable(
  "users",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    opdId: uuid("opd_id").references(() => opds.id, { onDelete: "set null" }),
    warkopUserId: text("warkop_user_id").unique(),
    nip: text("nip").unique(),
    fullName: text("full_name").notNull(),
    email: text("email").notNull().unique(),
    role: userRoleEnum("role").notNull().default("participant"),
    pdpConsentAt: timestamp("pdp_consent_at", { withTimezone: true }),
    weeklyTargetMinutes: integer("weekly_target_minutes").notNull().default(15),
    lastActiveAt: timestamp("last_active_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("users_opd_id_idx").on(table.opdId)],
);

export const concepts = pgTable(
  "concepts",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    slug: text("slug").notNull().unique(),
    domainId: epssDomainIdEnum("domain_id").notNull(),
    title: text("title").notNull(),
    summary: text("summary").notNull(),
    archetype: interactionArchetypeEnum("archetype").notNull(),
    estimatedMinutes: integer("estimated_minutes").notNull().default(4),
    orderIndex: integer("order_index").notNull(),
    isPublished: boolean("is_published").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("concepts_domain_order_idx").on(table.domainId, table.orderIndex)],
);

export const progress = pgTable(
  "progress",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    conceptId: uuid("concept_id")
      .notNull()
      .references(() => concepts.id, { onDelete: "cascade" }),
    status: progressStatusEnum("status").notNull().default("not_started"),
    bestScore: integer("best_score").notNull().default(0),
    attemptCount: integer("attempt_count").notNull().default(0),
    completedAt: timestamp("completed_at", { withTimezone: true }),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex("progress_user_concept_uidx").on(table.userId, table.conceptId),
    index("progress_concept_id_idx").on(table.conceptId),
  ],
);

export const activityDays = pgTable(
  "activity_days",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    activityDate: date("activity_date", { mode: "string" }).notNull(),
    completedConcepts: integer("completed_concepts").notNull().default(1),
    minutesSpent: integer("minutes_spent").notNull().default(4),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex("activity_days_user_date_uidx").on(table.userId, table.activityDate),
  ],
);

export const credentials = pgTable(
  "credentials",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    code: text("code").notNull(),
    title: text("title").notNull(),
    skillDescription: text("skill_description").notNull(),
    domainId: epssDomainIdEnum("domain_id"),
    awardedAt: timestamp("awarded_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex("credentials_user_code_uidx").on(table.userId, table.code),
  ],
);
