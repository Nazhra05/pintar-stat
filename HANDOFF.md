# HANDOFF: state of the last session

Updated: 2026-12-07. Active working branch: `feat/research-v2-app` (branched from `main` `095f68d`).

## Current state (verified 2026-12-07)
- **Completed tickets on `feat/research-v2-app` (7/9 of release plan):**
  - `U-27` (`cbee398`): Stormlikes UI/UX foundation across all 10 routes + BPS characters.
  - `L-07` (`966098b`): Tier 2 practice & lab completion gating (`unit-gate.ts`, 6/6 labs wired, 6/6 mutants killed, `inherit` APPROVE).
  - `L-08` (`0010fde`): Reusable visual microlearning primitives (`BeforeAfterCard`, `LiveRuleToggle`, `MiniRoleSort`, `PanduInlineHint`) + collapsed Beat 4 `"Referensi Pembina (Opsional)"`.
  - `L-09` (`56f52af`), `L-10` (`dbdd695`), `L-11` (`2cbb1e7`): Full plain-language & visual rewrite of all 24 units (`MOD-01..06`), all 6 cases, all simulators, `MOD-00` diagnostic, `24` Spaced Retrieval drills, and `10`-defect Capstone Audit with 21 automated jargon-guard tests.
  - `U-28` (`dd1688c`): Stormlikes lab UI polish, `>= 44px` mobile hit targets, leftover UI jargon removal across all 6 labs, and dead `title-pill.tsx` cleanup.
- **Last verified build (`dd1688c`):** `npm test` (`24` files, `198` tests), `npm run type-check`, `npm run lint`, and `npm run build` all exited 0.
- **Active queue (`TODO.md`):** `U-29` (`In progress`) -> `U-30`.

## Workflow & pitfalls
- **Direct Execution (`D-29`, `D-30`):** sequential execution on `feat/research-v2-app`; run heavy npm commands sequentially on Windows; invoke shell scripts via `& "C:\Program Files\Git\bin\bash.exe" tools/<script>.sh ...`.
- **Owner UI rules:** zero middots (`·`), zero em dashes in docs, zero `"OPD-mu"`, zero public leaderboards/streaks/XP/confetti/`FS` ego praise, zero raw EPSS numeric codes in learner-facing copy (hidden inside optional Beat 4 coach disclosure), Progressive G2 curve rule (`@supports (corner-shape: squircle)`).

## Next step
- Execute `U-29` (Rewrite Playwright Microsoft Edge E2E suite `e2e/*.spec.ts` with red evidence per new assertion, covering all 10 routes, practice gating, plain copy, WCAG 2.1 AA, and offline PWA).
