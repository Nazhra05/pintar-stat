# HANDOFF: state of the last session

Updated: 2026-12-07. Active working branch: `feat/research-v2-app` (branched from `main` `095f68d` so previous UI on `main` stays safely recoverable; all committed work pushed to `origin/feat/research-v2-app`).

## Current state (verified 2026-12-07)
- **Research-backed app build on `feat/research-v2-app`: 12/12 tickets DONE & pushed (Execution order queue empty):**
  - `B-05` (`c0853e5`), `B-06` (`ab3fde7`), `U-23` (`85e54bc`), `U-24` (`ecaeb90`), `L-02` (`0125030`), `L-03` (`95bbe70`), `L-04` (`1aaf5b7`), `L-05` (`3d18338`), `L-06` (`573b101`), `B-07` (`0c92382`), `U-25` (`27897fc`), `U-26` (`fdbd2e5`).
- **Last verified commit (`fdbd2e5`):** `npm test` (21 files, 157 tests), `npm run type-check`, `npm run lint`, `npm run build` (`.next/static/` = `1.329 MB <= 5 MB`), and `npm run test:e2e` (`22/22` passed in Microsoft Edge at `1440x900` and `390x844`) all exited 0.
- **Visual rule locked by owner:** Reference `https://stormlikes.com/` & `references/Dashboard_Ref/Stormlikes.jpeg` with **Progressive G2 Curve Rule** (circular base `border-radius` fallback outside `@supports`; `corner-shape: squircle` + ~1.5x optical scaling strictly inside `@supports (corner-shape: squircle)`).

## Workflow & pitfalls
- **Direct Execution (`D-29`, `D-30`):** sequential execution on `feat/research-v2-app`; run heavy npm commands sequentially on Windows; invoke shell scripts via `& "C:\Program Files\Git\bin\bash.exe" tools/<script>.sh ...`.
- **Owner UI rules:** zero middots (`·`), zero em dashes in docs, zero `"OPD-mu"`, zero public leaderboards, streaks, XP, cartoon mascots, confetti, or `FS` ego praise.

## Next step (awaiting owner decision)
1. **Owner review & merge decision:** Inspect the completed app on `feat/research-v2-app` (`npm run dev`), decide whether to merge `feat/research-v2-app` into `main` or address any Inbox polish items first (`TODO.md` `## Inbox`).
2. **Optional Agent Vault inbox candidates (run `tools/vault.sh inbox` only after owner approval):**
   - `L-06`: Pin just-submitted items in filtered interactive queues until dismissed or filter change so inline feedback never unmounts immediately.
   - `B-07`: Never interpolate raw user keys/headers into thrown validation errors on server actions enforcing PII/secret isolation, and support `\t` + title-row headers in CSV scanners.
   - `U-25`: Cohort privacy thresholds (`n >= 3`) must mask all derived breakdown cards (pathway splits, accuracy waves, pass/fail counts), not only the primary hotspot list.
   - `U-26`: Never wrap E2E bundle-size or artifact assertions in `if (fs.existsSync(...))`, because a missing artifact silently bypasses the gate instead of failing.

## Browser verification status
- Verified live in Microsoft Edge via Playwright (`22/22` tests passing at both `1440x900` desktop and `390x844` mobile) across all 5 core user flows, offline Service Worker reload, WCAG 2.1 AA contrast & keyboard navigation, `prefers-reduced-motion: reduce`, progressive G2 fallback, and anti-pattern compliance.
