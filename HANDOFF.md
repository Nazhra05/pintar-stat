# HANDOFF: state of the last session

Updated: 2026-12-07. Active working branch: `feat/research-v2-app` (branched from `main` `095f68d` so previous UI on `main` remains safely recoverable).

## Current state (verified 2026-12-07)
- **Research-backed app build in progress on `feat/research-v2-app` (12-ticket queue in `TODO.md`):**
  - **`B-05` (`Done`, `c0853e5`):** Pure TS curriculum & 38-EPSS SSOT domain (`src/domain/curriculum/`, `src/domain/assessment/feedback-validator.ts`) covering 38/38 EPSS indicators (`28/24/19/17/12` weights, Domain 4 `35/30/35`, Domain 2 `minimal 1 (satu) kali dalam setahun`), `MOD-00..06`, `LO-01..19`, `M-01..15`, 16 glossary terms (`DEC-016`), and deterministic `IP-05` `FT+FP+FR` + `Gate 1` erratum validator. Tier 2 reviewed and verified (`131` tests).
  - **`B-06` (`Done`, `ab3fde7`):** Extended PostgreSQL Drizzle schema (`learner_profiles`, `module_progress`, `spaced_retrieval_items`, `workplace_portfolios`, `transfer_evidence_logs`) via additive migration `drizzle/0002_dark_rawhide_kid.sql` (rollback/up proved clean), `learning-repository.ts`, idempotent seed, browser-safe offline store + SHA-256 `.json` verification packet rejecting string/numeric 16-digit NIKs (`src/infrastructure/offline/local-store.ts`), and updated `ARCHITECTURE.md`. Tier 2 reviewed and verified (`14` test files, `144` tests).
- **Visual design direction locked by owner:** Reference `https://stormlikes.com/` and `references/Dashboard_Ref/Stormlikes.jpeg` (White/Soft Lavender/Ink `#FFFFFF`/`#F4F2F8`/`#161321`, lime/yellow/sky/magenta accents, Anton + Poppins). **Progressive G2 Curve Rule:** always start with Stormlikes circular base `border-radius` fallback so non-G2 devices remain safe, then apply `corner-shape: squircle` + optical radius compensation only inside `@supports (corner-shape: squircle)`.
- **Last verified (2026-12-07):** `npm run db:migrate`, double `npm run db:seed`, `npm test` (14 files, 144 tests), `npm run type-check`, and `npm run lint` all exited 0.

## Workflow & pitfalls
- **Direct Execution (`D-29`, `D-30`):** sequential ticket execution on `feat/research-v2-app`; run heavy npm commands sequentially on Windows.
- **Owner UI rules:** screen terms `Kelas`/`Modul` per ticket; zero middots (`·`) in UI text; zero em dashes in docs; zero `"OPD-mu"`; zero public leaderboards, streaks, XP, or `FS` ego praise.

## Next step (start here)
1. Continue `TODO.md` Execution order on `feat/research-v2-app`: **`U-23`** (App shell + `SdiWorkflowRibbon` + glossary + `FtFpFrFeedbackCard`) -> **`U-24`** (`MOD-00` diagnostic router `IP-01`, `Tier 5` `JA-08`, adaptive Beranda) -> **`L-02`..`L-06`** -> **`B-07`** -> **`U-25`** -> **`U-26`**.
2. Review proposed Vault inbox candidate from `B-06` (`string` + `number` PII checks & `JSON.stringify`-matched `canonicalStringify`).

## Browser verification status
- `B-05` and `B-06` are pure domain/DB/offline layers (no UI changes yet); next browser checks (`1440x900` & `390x844` in Edge) begin in `U-23` / `U-24` and full E2E in `U-26`.
