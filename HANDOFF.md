# HANDOFF: state of the last session

Updated: 2026-12-07. Active working branch: `feat/research-v2-app` (branched from `main` `095f68d` so previous UI on `main` remains safely recoverable).

## Current state (verified 2026-12-07)
- **Research-backed app build in progress on `feat/research-v2-app` (4/12 tickets completed):**
  - **`B-05` (`Done`, `c0853e5`):** Pure TS curriculum & 38-EPSS SSOT domain (`src/domain/curriculum/`, `src/domain/assessment/feedback-validator.ts`) + deterministic `IP-05` `FT+FP+FR` & `Gate 1` validator (Tier 2 reviewed).
  - **`B-06` (`Done`, `ab3fde7`):** 5 additive PostgreSQL tables (`learner_profiles`, `module_progress`, `spaced_retrieval_items`, `workplace_portfolios`, `transfer_evidence_logs`), migration `drizzle/0002`, `learning-repository.ts`, idempotent seed, browser-safe offline store with SHA-256 packet & string/numeric 16-digit NIK guard (`src/infrastructure/offline/local-store.ts`), and `ARCHITECTURE.md` update (Tier 2 reviewed).
  - **`U-23` (`Done`, `85e54bc`):** Replaced `/peringkat`/`/pustaka` in app shell with 4 SDI routes (`/`, `/belajar`, `/alat-bantu`, `/kesiapan`) + `/saya`, enforced Stormlikes circular base `border-radius` + `@supports (corner-shape: squircle)` G2 progressive curves, and built `SdiWorkflowRibbon`, `GlossaryTermTrigger`, and `FtFpFrFeedbackCard`.
  - **`U-24` (`Done`, `ecaeb90`):** Built `MOD-00` adaptive diagnostic router (`IP-01`, `D-01..05` + `D-Alt-01..03`), `/mulai` triage + Server Action, zero-quiz `Tier 5` `JA-08` Executive View with verbatim `DEC-008` banner, and role-differentiated Stormlikes Beranda.
- **Visual direction locked by owner:** `https://stormlikes.com/` & `references/Dashboard_Ref/Stormlikes.jpeg` with **Progressive G2 Curve Rule** (circular reference `border-radius` fallback outside `@supports`, `corner-shape: squircle` + optical scaling strictly inside `@supports (corner-shape: squircle)`).
- **Last verified (2026-12-07):** `npm test` (16 files, 160 tests), `npm run type-check`, `npm run lint`, and `npm run build` all exited 0.

## Workflow & pitfalls
- **Direct Execution (`D-29`, `D-30`):** sequential ticket execution on `feat/research-v2-app`; run heavy npm commands sequentially on Windows.
- **Owner UI rules:** zero middots (`·`), zero em dashes in docs, zero `"OPD-mu"`, zero public leaderboards, streaks, XP, cartoon mascots, confetti, or `FS` ego praise.

## Next step (start here)
1. Continue `TODO.md` Execution order on `feat/research-v2-app`: **`L-02`** (`4C/ID` Case Workbench `IP-02` & Dirty Spreadsheet/Metadata Defect-Spotter Lab `IP-03`) -> **`L-03`** (`IP-04` + `MOD-01..02`) -> **`L-04`** (`MOD-03..04`, `/belajar`, legacy cleanup) -> **`L-05`** (`MOD-05..06`, `IP-07`) -> **`L-06`** (`IP-06` + `Tier 3A`) -> **`B-07`** (`IP-08` + Privacy Guard) -> **`U-25`** (`/kesiapan` + `/saya`) -> **`U-26`** (Playwright Edge E2E, `<= 5 MB` PWA, `WCAG 2.1 AA`).

## Browser verification status
- `U-23` and `U-24` verified via `npm test`, `type-check`, `lint`, and `next build` (not yet visually checked in a live Edge browser; full dual-viewport visual & E2E verification runs in `U-26`).
