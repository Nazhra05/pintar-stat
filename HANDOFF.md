# HANDOFF: state of the last session

Updated: 2026-12-07. Active working branch: `feat/research-v2-app` (branched from `main` `095f68d` so previous UI on `main` stays intact).

## Current state (verified 2026-12-07)
- **Research-backed app build on `feat/research-v2-app` (8/12 tickets complete, all pushed to `origin/feat/research-v2-app`):**
  - **`B-05` (`Done`, `c0853e5`):** Pure TS curriculum & 38-EPSS SSOT domain + deterministic `IP-05` `FT+FP+FR` & `Gate 1` validator (Tier 2 reviewed).
  - **`B-06` (`Done`, `ab3fde7`):** 5 additive PostgreSQL tables (`drizzle/0002`), `learning-repository.ts`, idempotent seed, browser-safe offline store with SHA-256 packet & string/numeric 16-digit NIK guard, `ARCHITECTURE.md` updated (Tier 2 reviewed; Vault inbox candidate appended).
  - **`U-23` (`Done`, `85e54bc`):** App shell 4 SDI routes (`/`, `/belajar`, `/alat-bantu`, `/kesiapan`) + `/saya`, Stormlikes circular base + `@supports (corner-shape: squircle)` G2 progressive curves, `SdiWorkflowRibbon`, `GlossaryTermTrigger`, `FtFpFrFeedbackCard`.
  - **`U-24` (`Done`, `ecaeb90`):** `MOD-00` adaptive diagnostic router (`IP-01`), `/mulai` triage + Server Action, zero-quiz `Tier 5` `JA-08` Executive View with verbatim `DEC-008` banner, and role-differentiated Stormlikes Beranda.
  - **`L-02` (`Done`, `0125030`):** Synthetic `CASE-BANK-08` (6 OPD scenarios), `IP-03` defect-spotter domain + RFC-4180 formula-safe CSV export, `CaseWorkbench` (`IP-02` States A/B/C), and `DefectSpotterLab` (`IP-03`).
  - **`L-03` (`Done`, `95bbe70`):** `IP-04` `ROMANTIK` & `Gate 1` (quarantined `L507`) simulators, `MOD-01` & `MOD-02`, reusable `ModuleRunner`, and `/belajar/[moduleId]`.
  - **`L-04` (`Done`, `1aaf5b7`):** `MOD-03` & `MOD-04` (SDI Stages 3-4), `/belajar` module catalog (with `Tier 1..5` resolver tests), and cleanup of 40 dead legacy `kelas-0`/`langkah-1..6` files (owner-approved).
  - **`L-05` (`Done`, `3d18338`):** Conditional `MOD-05` Survei/Big Data (`IP-04C` Yamane/RSE + `5.3.3` gates) and `MOD-06` Governance + `SIMBATIK`/`N-2` Adjudicator (`IP-07`), unlocked in `/belajar`.
- **Visual design rule locked by owner:** `https://stormlikes.com/` & `references/Dashboard_Ref/Stormlikes.jpeg` with **Progressive G2 Curve Rule** (circular reference `border-radius` fallback outside `@supports`; `corner-shape: squircle` + optical scaling strictly inside `@supports (corner-shape: squircle)`).
- **Last verified (2026-12-07):** `npm test` (16 files, 117 tests), `npm run type-check`, `npm run lint`, and `npm run build` all exited 0.

## Workflow & pitfalls
- **Direct Execution (`D-29`, `D-30`):** sequential execution on `feat/research-v2-app`; run heavy npm commands sequentially on Windows.
- **Owner UI rules:** zero middots (`·`), zero em dashes in docs, zero `"OPD-mu"`, zero public leaderboards, streaks, XP, cartoon mascots, confetti, or `FS` ego praise.

## Next step (start here)
1. Remaining 4 tickets in `TODO.md` Execution order: **`L-06`** (`IP-06` Spaced Retrieval 24 drills + `Tier 3A` Capstone) -> **`B-07`** (`/alat-bantu` `JA-01..08` + Tier 2 Privacy Guard) -> **`U-25`** (`/kesiapan` + `/saya`, Tier 2) -> **`U-26`** (Playwright Edge E2E, `<= 5 MB` PWA, `WCAG 2.1 AA`).

## Browser verification status
- `U-23`, `U-24`, `L-02`..`L-05` passed `npm test`, `type-check`, `lint`, and `next build`; live Microsoft Edge dual-viewport (`1440x900` & `390x844`) visual + E2E check runs in `U-26`.
