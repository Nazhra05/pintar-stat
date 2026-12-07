# HANDOFF: state of the last session

Updated: 2026-12-07. Active working branch: `feat/research-v2-app` (branched from `main` `095f68d` so previous UI on `main` stays safely recoverable; all committed work pushed to `origin/feat/research-v2-app`).

## Current state (verified 2026-12-07)
- **Research-backed app build on `feat/research-v2-app` (11/12 tickets DONE, 1 remaining):**
  - **Done & pushed (`11` tickets):** `B-05` (`c0853e5`), `B-06` (`ab3fde7`), `U-23` (`85e54bc`), `U-24` (`ecaeb90`), `L-02` (`0125030`), `L-03` (`95bbe70`), `L-04` (`1aaf5b7`), `L-05` (`3d18338`), `L-06` (`573b101`), `B-07` (`0c92382`), `U-25` (`27897fc`, `/kesiapan` full `n < 3` Tier 1-3 privacy masking + verbatim `DEC-008` banner + Coaching Clinic agenda, and `/saya` personal mastery + SHA-256/NIK-guarded `.json` sync, 7/7 mutants killed, round-2 `inherit` APPROVE).
  - **Remaining (`1` ticket):** `U-26` (Tier 1 Microsoft Edge E2E at `1440x900` & `390x844`, `<= 5 MB` offline PWA budget, `WCAG 2.1 AA`, progressive G2 fallback check, and anti-pattern compliance audit).
- **Visual rule locked by owner:** Reference `https://stormlikes.com/` & `references/Dashboard_Ref/Stormlikes.jpeg` with **Progressive G2 Curve Rule** (circular reference base `border-radius` fallback outside `@supports`; `corner-shape: squircle` + ~1.5x optical scaling strictly inside `@supports (corner-shape: squircle)`).
- **Last verified commit (`27897fc`):** `npm test` (21 files), `npm run type-check`, `npm run lint`, and `npm run build` all exited 0.

## Workflow & pitfalls
- **Direct Execution (`D-29`, `D-30`):** sequential execution on `feat/research-v2-app`; run heavy npm commands sequentially on Windows; invoke shell scripts via `& "C:\Program Files\Git\bin\bash.exe" tools/<script>.sh ...`.
- **Owner UI rules:** zero middots (`·`), zero em dashes in docs, zero `"OPD-mu"`, zero public leaderboards, streaks, XP, cartoon mascots, confetti, or `FS` ego praise.

## Next step (start here)
1. **Execute `U-26` (Tier 1):** Playwright Microsoft Edge E2E (`1440x900` & `390x844` with red evidence per new assertion), `<= 5 MB` offline PWA budget (`public/sw.js`, `manifest.ts`, `offline-register.tsx`), `WCAG 2.1 AA`, progressive G2 fallback check, and anti-pattern compliance audit.
2. **Optional Vault inbox candidates (ask owner before calling `vault.sh inbox`):**
   - From `L-06`: pin just-submitted items in filtered interactive queues until dismissed or filter change.
   - From `B-07`: never interpolate raw user keys/headers into thrown validation errors on server actions enforcing PII/secret isolation, and support `\t` + title-row headers in CSV scanners.
   - From `U-25`: cohort privacy thresholds (`n >= 3`) must mask all derived breakdown cards (pathway splits, accuracy waves, pass/fail counts), not only the primary hotspot list.

## Browser verification status
- All committed UI tickets (`U-23`, `U-24`, `L-02`..`L-06`, `B-07`, `U-25`) passed `npm test`, `type-check`, `lint`, and `next build`; live Edge dual-viewport (`1440x900` & `390x844`) visual + E2E audit runs now in `U-26`.
