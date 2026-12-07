# HANDOFF: state of the last session

Updated: 2026-12-07. Active working branch: `feat/research-v2-app` (branched from `main` `095f68d`).

## Current state (verified 2026-12-07)
- **Completed tickets on `feat/research-v2-app`:**
  - `U-27` (`cbee398`): Stormlikes UI/UX foundation across all 10 routes + BPS characters.
  - `L-07` (`966098b`): Tier 2 practice & lab completion gating (`unit-gate.ts`, 6/6 labs wired, 6/6 mutants killed, `inherit` APPROVE).
  - `L-08` (`0010fde`): Reusable visual microlearning primitives (`BeforeAfterCard`, `LiveRuleToggle`, `MiniRoleSort`, `PanduInlineHint`) + collapsed Beat 4 `"Referensi Pembina (Opsional)"`.
  - `L-09` (`56f52af`): Plain-language & visual rewrite of `MOD-01`, `MOD-02`, `CASE-01/02`, `simulators-ip04.ts`, `defect-lab.ts` + recursive `plain-language-guard.test.ts`.
  - `L-10` (`dbdd695`): Plain-language & visual rewrite of `MOD-03`, `MOD-04`, and `CASE-03/04` + extended `plain-language-guard.test.ts`.
- **Last verified build (`dbdd695`):** `npm test` (`24` files, `189` tests), `npm run type-check`, `npm run lint`, and `npm run build` all exited 0.
- **Active queue (`TODO.md`):** `L-11` (`In progress`) -> `U-28` -> `U-29` -> `U-30`.

## Workflow & pitfalls
- **Direct Execution (`D-29`, `D-30`):** sequential execution on `feat/research-v2-app`; run heavy npm commands sequentially on Windows; invoke shell scripts via `& "C:\Program Files\Git\bin\bash.exe" tools/<script>.sh ...`.
- **Owner UI rules:** zero middots (`·`), zero em dashes in docs, zero `"OPD-mu"`, zero public leaderboards/streaks/XP/confetti/`FS` ego praise, zero raw EPSS numeric codes in learner-facing copy (hidden inside optional Beat 4 coach disclosure), Progressive G2 curve rule (`@supports (corner-shape: squircle)`).

## Next step
- Execute `L-11` (Plain-language & visual rewrite of `MOD-05`, `MOD-06`, `CASE-05/06`, `MOD-00` diagnostic, `24` Spaced Retrieval drills, and `10`-defect Capstone Audit to reach 100% jargon-guard coverage).
