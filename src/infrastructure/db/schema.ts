import { boolean, integer, jsonb, pgTable, text, timestamp, unique, uuid } from "drizzle-orm/pg-core";

export const opds = pgTable("opds", {
  id: uuid("id").defaultRandom().primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  opdId: uuid("opd_id")
    .notNull()
    .references(() => opds.id, { onDelete: "restrict" }),
  fullName: text("full_name").notNull(),
  email: text("email").notNull().unique(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const courses = pgTable("courses", {
  id: uuid("id").defaultRandom().primaryKey(),
  position: integer("position").notNull().unique(),
  name: text("name").notNull(),
  title: text("title").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const courseSteps = pgTable(
  "course_steps",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    courseId: uuid("course_id")
      .notNull()
      .references(() => courses.id, { onDelete: "restrict" }),
    position: integer("position").notNull(),
    name: text("name").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [unique().on(t.courseId, t.position)],
);

export const stepCompletions = pgTable(
  "step_completions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    stepId: uuid("step_id")
      .notNull()
      .references(() => courseSteps.id, { onDelete: "restrict" }),
    completedAt: timestamp("completed_at", { withTimezone: true }).notNull(),
  },
  (t) => [unique().on(t.userId, t.stepId)],
);

export const learnerProfiles = pgTable("learner_profiles", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .unique()
    .references(() => users.id, { onDelete: "cascade" }),
  roleTier: integer("role_tier").notNull(),
  runsSurvey: boolean("runs_survey").notNull().default(false),
  isPostMutasi: boolean("is_post_mutasi").notNull().default(false),
  diagnosticScore: integer("diagnostic_score").notNull(),
  pathwayMode: text("pathway_mode").notNull(),
  flaggedMisconceptions: jsonb("flagged_misconceptions").$type<string[]>().notNull().default([]),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const moduleProgress = pgTable(
  "module_progress",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    moduleId: text("module_id").notNull(),
    unitId: text("unit_id").notNull(),
    status: text("status").notNull(),
    attempts: integer("attempts").notNull().default(0),
    completedAt: timestamp("completed_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [unique().on(t.userId, t.moduleId, t.unitId)],
);

export const spacedRetrievalItems = pgTable(
  "spaced_retrieval_items",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    itemId: text("item_id").notNull(),
    wave: text("wave").notNull(),
    dueAt: timestamp("due_at", { withTimezone: true }).notNull(),
    lastResult: text("last_result"),
    remediatedAt: timestamp("remediated_at", { withTimezone: true }),
    requeueCount: integer("requeue_count").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [unique().on(t.userId, t.itemId)],
);

export const workplacePortfolios = pgTable("workplace_portfolios", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  roleTier: integer("role_tier").notNull(),
  opdAnonymizedUnit: text("opd_anonymized_unit").notNull(),
  artifactChecklistScores: jsonb("artifact_checklist_scores").$type<number[]>().notNull(),
  privacyFailGatePassed: boolean("privacy_fail_gate_passed").notNull(),
  coachingClinicVerdict: text("coaching_clinic_verdict").notNull(),
  jpCreditEligible: boolean("jp_credit_eligible").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const transferEvidenceLogs = pgTable("transfer_evidence_logs", {
  id: uuid("id").defaultRandom().primaryKey(),
  opdId: uuid("opd_id")
    .notNull()
    .references(() => opds.id, { onDelete: "restrict" }),
  measurementWindow: text("measurement_window").notNull(),
  firstPassWalidataRate: integer("first_pass_walidata_rate").notNull(),
  log44Complete: boolean("log_44_complete").notNull(),
  arcPublished: boolean("arc_published").notNull(),
  romanticStatus: text("romantic_status").notNull(),
  annualReviewMinutesDate: timestamp("annual_review_minutes_date", { withTimezone: true }),
  mutasiHandoverExecuted: boolean("mutasi_handover_executed").notNull(),
  sourceType: text("source_type").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
