# ARCHITECTURE.md: technical boundaries for PINTAR-STAT

Last updated: 2026-12-07. Short on purpose (W-09). This document locks **how parts fit together** between `PRD.md` (what and why) and `tickets/` (per-task implementation). No status numbers here.

Architectural contracts change only with the owner's agreement, and each change gets a line in History (and a `D-xx` entry in `DECISIONS.md` when a trade-off was made). Anything undecided is written as `TBD (see DECISIONS.md)` and never invented by agents.

## 1. Module and layer map
Folder layout and responsibility boundaries (which layer may depend on which):
- `src/domain/`: pure business logic and domain rules (`beranda/`, `curriculum/`, `learning/`, `mascot/`; `dashboard/` is legacy code queued for cleanup). Must not import Next.js, React, or `src/infrastructure/`.
- `src/application/`: use-case orchestration (`curriculum/get-foundation-overview.ts`). Depends on `src/domain/` and repository interfaces, not UI components.
- `src/infrastructure/`: PostgreSQL + Drizzle ORM database client, schema, migrations, seed scripts, and query modules (`src/infrastructure/db/`), static data adapters (`src/infrastructure/curriculum/`), and offline local storage + verification packet helpers (`src/infrastructure/offline/`).
- `src/components/`: React UI components (`home/`, `langkah/`, `shell/`), including Three.js 3D desk scene and Web Audio sound helpers for interactive Langkah sessions.
- `src/app/`: Next.js App Router entry points, layout, PWA manifest, and server pages (`/` Beranda, `/belajar/kelas-0/langkah-1`). Note: `src/app/page.tsx` currently queries `src/infrastructure/db/*` directly (partial layering; unify through use cases only when a ticket calls for it).

## 2. Core data model and canonical schema
Canonical schema: `src/infrastructure/db/schema.ts` (PostgreSQL via `pg` + Drizzle ORM; migrations generated into `drizzle/` via `drizzle.config.ts`, applied by `src/infrastructure/db/migrate.ts`, seeded by `src/infrastructure/db/seed.ts`).
- `opds` (`id`, `slug`, `name`, timestamps): Solok Selatan OPDs.
- `users` (`id`, `opd_id` -> `opds.id`, `full_name`, `email`, timestamps): sectoral statistics agents (provisional dev schema; auth fields, approval status, opt-in leaderboard flag, and role columns are `TBD (see DECISIONS.md)` per D-21).
- `courses` (`id`, `position`, `name`, `title`, timestamps): ordered Kelas chain (Kelas 0 through Kelas 8, D-22).
- `course_steps` (`id`, `course_id` -> `courses.id`, `position`, `name`, timestamps; unique `(course_id, position)`): Langkah inside each Kelas.
- `step_completions` (`id`, `user_id` -> `users.id`, `step_id` -> `course_steps.id`, `completed_at`; unique `(user_id, step_id)`): per-agent step completion log.
- `learner_profiles` (`id`, `user_id` -> `users.id` unique, `role_tier`, `runs_survey`, `is_post_mutasi`, `diagnostic_score`, `pathway_mode`, `flagged_misconceptions`, timestamps): `MOD-00` diagnostic routing and misconception profile.
- `module_progress` (`id`, `user_id` -> `users.id`, `module_id`, `unit_id`, `status`, `attempts`, `completed_at`, timestamps; unique `(user_id, module_id, unit_id)`): `MOD-00`..`MOD-06` unit completion state.
- `spaced_retrieval_items` (`id`, `user_id` -> `users.id`, `item_id`, `wave`, `due_at`, `last_result`, `remediated_at`, `requeue_count`, timestamps; unique `(user_id, item_id)`): non-punitive `H0/H7/H21/H60` spaced retrieval state (strictly zero streak or XP columns).
- `workplace_portfolios` (`id`, `user_id` -> `users.id`, `role_tier`, `opd_anonymized_unit`, `artifact_checklist_scores`, `privacy_fail_gate_passed`, `coaching_clinic_verdict`, `jp_credit_eligible`, timestamps): `Tier 3B` anonymized workplace portfolio rubric metadata (strictly zero citizen NIK or personal microdata).
- `transfer_evidence_logs` (`id`, `opd_id` -> `opds.id`, `measurement_window`, `first_pass_walidata_rate`, `log_44_complete`, `arc_published`, `romantic_status`, `annual_review_minutes_date`, `mutasi_handover_executed`, `source_type`, `created_at`): `Tier 4` non-ranked OPD workplace transfer indicators.
- Monthly OPD ranking archives, OPD registration codes, and parked test/certificate/prize tables: `TBD (see DECISIONS.md)`.

## 3. API contracts and error convention
- No HTTP JSON API routes (`src/app/api/`) exist yet; Beranda (`/`) reads server-side via Next.js Server Components (`src/app/page.tsx` using `connection()`), and `/belajar/kelas-0/langkah-1` runs client-side without persistence yet.
- Standard JSON response envelope, mutation route / Server Action contract, and error format for sign-in, progress saving, and admin approval: `TBD (see DECISIONS.md)`.

## 4. Auth and RBAC boundaries
- Current state: no sign-in or session middleware yet; `/` loads a provisional seeded dev account via `src/infrastructure/db/dev-account.ts` (D-23).
- Target contract (`PRD.md` v5.1, D-21): Google sign-in, OPD registration via OPD code plus single-admin approval, public landing page and public OPD ranking without login, and personal data limited to name, Google email, and OPD.
- Session library, middleware/server-guard enforcement layer, and CSRF/authorization checks: `TBD (see DECISIONS.md)` (every ticket introducing auth, session, or RBAC is Tier 2 with red-green + mutation tests).

## 5. Non-negotiable constraints
- Standalone PWA deployed to a Hostinger VPS; no LMS (Warkop) integration (D-04).
- Separate test database discipline: integration and migration tests must never touch production data; destructive schema changes wait for owner approval (`WORKFLOW.md`).
- Shared local test resources: only one ticket at a time may use the local PostgreSQL database (`*.integration.test.ts`, E2E) or Playwright dev server port `3100`.
- Browser target for verification: Microsoft Edge (`1440x900` desktop and `390x844` mobile) because Chrome is not installed on the owner's Windows machine (`AGENTS.md`).
- Peer dependencies must be declared explicitly in `package.json` because user-level `~/.npmrc` sets `legacy-peer-deps=true`.
- Keep `.env` secret files out of git and agent reads (`.agents/hooks.json` + `tools/env-guard.js`).

## 6. History
- 2026-12-01: First concise version drafted from the observed codebase and `PRD.md` v5.1 / `DECISIONS.md` during the Super-set upgrade to Antigravity 0.5.1 (awaiting owner confirmation on open `TBD` contracts).
- 2026-12-07: Added 5 learner progress, spaced retrieval, Tier 3B portfolio, and Tier 4 transfer evidence tables to Section 2 (`B-06`).
