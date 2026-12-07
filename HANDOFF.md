# HANDOFF: state of the last session

Updated: 2026-12-07. Active working branch: `feat/research-v2-app` (branched from `main` `095f68d` so previous UI on `main` stays safely recoverable; all committed work pushed to `origin/feat/research-v2-app`).

## Current state (verified 2026-12-07)
- **Research-backed app build on `feat/research-v2-app` (9/12 tickets DONE, 1 WIP on disk, 2 remaining):**
  - **Done & pushed (`9` tickets):** `B-05` (`c0853e5`, 38-EPSS SSOT + `IP-05` validator), `B-06` (`ab3fde7`, 5 additive DB tables + migration `0002` + offline SHA-256 store + NIK guard), `U-23` (`85e54bc`, 4 SDI routes shell + `SdiWorkflowRibbon` + glossary + `FtFpFrFeedbackCard`), `U-24` (`ecaeb90`, `MOD-00` router `IP-01` + `Tier 5` `JA-08` + adaptive Beranda), `L-02` (`0125030`, `CaseWorkbench` `IP-02` + `DefectSpotterLab` `IP-03`), `L-03` (`95bbe70`, `IP-04` `ROMANTIK`/`Gate 1` + `MOD-01..02`), `L-04` (`1aaf5b7`, `MOD-03..04` + `/belajar` catalog + 40 legacy `kelas-0` files removed with owner approval), `L-05` (`3d18338`, `MOD-05` Survei/Big Data + `MOD-06` `SIMBATIK`/`N-2` `IP-07`), `L-06` (`573b101`, `IP-06` 24 spaced drills + `Tier 3A` `10`-defect Capstone).
  - **`B-07` (`In progress`, uncommitted WIP on disk):** Red tests verified (`guard: OK`, 2 failed suites). All 10 WIP files are already written on disk (`src/domain/job-aids/{privacy-guard,job-aids}.{ts,test.ts}`, `src/components/job-aids/{job-aid-companion,job-aid-builders,tier-3b-packager}.tsx`, `job-aids.css`, `src/app/alat-bantu/{page,actions}.ts`), paused before verification due to 5-hour quota limit.
- **Visual rule locked by owner:** Reference `https://stormlikes.com/` & `references/Dashboard_Ref/Stormlikes.jpeg` with **Progressive G2 Curve Rule** (circular reference base `border-radius` fallback outside `@supports`; `corner-shape: squircle` + ~1.5x optical scaling strictly inside `@supports (corner-shape: squircle)`).
- **Last verified commit (`573b101` / `178d618`):** `npm test` (18 files, 123 tests), `npm run type-check`, `npm run lint`, and `npm run build` all exited 0.

## Workflow & pitfalls
- **Direct Execution (`D-29`, `D-30`):** sequential execution on `feat/research-v2-app`; run heavy npm commands sequentially on Windows; invoke shell scripts via `& "C:\Program Files\Git\bin\bash.exe" tools/<script>.sh ...`.
- **Owner UI rules:** zero middots (`·`), zero em dashes in docs, zero `"OPD-mu"`, zero public leaderboards, streaks, XP, cartoon mascots, confetti, or `FS` ego praise.

## Next step (start here)
1. **Finish `B-07` (Tier 2, 10 WIP files already on disk):** run `guard.sh . HEAD tickets/B-07.md` & `verify.sh . tickets/B-07.md` (fix any failure), run mandatory `tester` **mutation check** on `src/domain/job-aids/privacy-guard.ts`, run Tier 2 `inherit` `reviewer`, then commit & push.
2. **Execute `U-25` (Tier 2):** `/kesiapan` (`n >= 3` privacy threshold with red-green + mutation check + verbatim `DEC-008` banner + Coaching Clinic agenda) and `/saya` offline `.json` sync profile.
3. **Execute `U-26` (Tier 1):** Playwright Microsoft Edge E2E (`1440x900` & `390x844` with red evidence per new assertion), `<= 5 MB` offline PWA budget, `WCAG 2.1 AA`, progressive G2 fallback check, and anti-pattern compliance audit.
4. **Optional Vault inbox candidate from `L-06`:** pin just-submitted items in filtered interactive queues until dismissed or filter change so inline feedback never unmounts immediately (ask owner before calling `vault.sh inbox`).

## Browser verification status
- All committed UI tickets (`U-23`, `U-24`, `L-02`..`L-06`) passed `npm test`, `type-check`, `lint`, and `next build`; live Edge dual-viewport (`1440x900` & `390x844`) visual + E2E audit is queued in `U-26`.
