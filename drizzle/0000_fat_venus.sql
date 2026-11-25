CREATE TYPE "public"."epss_domain_id" AS ENUM('sdi', 'kualitas-data', 'proses-bisnis', 'kelembagaan', 'statistik-nasional');--> statement-breakpoint
CREATE TYPE "public"."interaction_archetype" AS ENUM('reveal', 'manipulate', 'compare', 'construct', 'diagnose', 'predict');--> statement-breakpoint
CREATE TYPE "public"."progress_status" AS ENUM('not_started', 'in_progress', 'completed');--> statement-breakpoint
CREATE TYPE "public"."user_role" AS ENUM('participant', 'coach', 'admin');--> statement-breakpoint
CREATE TABLE "activity_days" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"activity_date" date NOT NULL,
	"completed_concepts" integer DEFAULT 1 NOT NULL,
	"minutes_spent" integer DEFAULT 4 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "concepts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"slug" text NOT NULL,
	"domain_id" "epss_domain_id" NOT NULL,
	"title" text NOT NULL,
	"summary" text NOT NULL,
	"archetype" "interaction_archetype" NOT NULL,
	"estimated_minutes" integer DEFAULT 4 NOT NULL,
	"order_index" integer NOT NULL,
	"is_published" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "concepts_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "credentials" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"code" text NOT NULL,
	"title" text NOT NULL,
	"skill_description" text NOT NULL,
	"domain_id" "epss_domain_id",
	"awarded_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "opds" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"slug" text NOT NULL,
	"name" text NOT NULL,
	"short_name" text NOT NULL,
	"warkop_cohort_code" text,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "opds_slug_unique" UNIQUE("slug"),
	CONSTRAINT "opds_warkop_cohort_code_unique" UNIQUE("warkop_cohort_code")
);
--> statement-breakpoint
CREATE TABLE "progress" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"concept_id" uuid NOT NULL,
	"status" "progress_status" DEFAULT 'not_started' NOT NULL,
	"best_score" integer DEFAULT 0 NOT NULL,
	"attempt_count" integer DEFAULT 0 NOT NULL,
	"completed_at" timestamp with time zone,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"opd_id" uuid,
	"warkop_user_id" text,
	"nip" text,
	"full_name" text NOT NULL,
	"email" text NOT NULL,
	"role" "user_role" DEFAULT 'participant' NOT NULL,
	"pdp_consent_at" timestamp with time zone,
	"weekly_target_minutes" integer DEFAULT 15 NOT NULL,
	"last_active_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "users_warkop_user_id_unique" UNIQUE("warkop_user_id"),
	CONSTRAINT "users_nip_unique" UNIQUE("nip"),
	CONSTRAINT "users_email_unique" UNIQUE("email")
);
--> statement-breakpoint
ALTER TABLE "activity_days" ADD CONSTRAINT "activity_days_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "credentials" ADD CONSTRAINT "credentials_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "progress" ADD CONSTRAINT "progress_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "progress" ADD CONSTRAINT "progress_concept_id_concepts_id_fk" FOREIGN KEY ("concept_id") REFERENCES "public"."concepts"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "users" ADD CONSTRAINT "users_opd_id_opds_id_fk" FOREIGN KEY ("opd_id") REFERENCES "public"."opds"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "activity_days_user_date_uidx" ON "activity_days" USING btree ("user_id","activity_date");--> statement-breakpoint
CREATE INDEX "concepts_domain_order_idx" ON "concepts" USING btree ("domain_id","order_index");--> statement-breakpoint
CREATE UNIQUE INDEX "credentials_user_code_uidx" ON "credentials" USING btree ("user_id","code");--> statement-breakpoint
CREATE UNIQUE INDEX "progress_user_concept_uidx" ON "progress" USING btree ("user_id","concept_id");--> statement-breakpoint
CREATE INDEX "progress_concept_id_idx" ON "progress" USING btree ("concept_id");--> statement-breakpoint
CREATE INDEX "users_opd_id_idx" ON "users" USING btree ("opd_id");