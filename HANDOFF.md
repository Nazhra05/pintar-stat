# HANDOFF: state of the last session

Updated: 2026-12-07. Active working branch: `feat/research-v2-app` (branched from `main` `095f68d`).

## Current state (verified 2026-12-07)
- **Wave 1 DONE (`U-27` `cbee398`, `L-07` `966098b`, `L-08` `0010fde`):**
  - Stormlikes UI/UX foundation across all 10 routes + BPS characters committed cleanly.
  - Tier 2 practice & lab completion gating (`unit-gate.ts`, all 6 labs wired with non-passing defaults & active-tab/dossier gating, `validateDiagnosticAnswers`, 6/6 mutants killed, Tier 2 `inherit` APPROVE).
  - Reusable interactive visual microlearning primitives (`BeforeAfterCard`, `LiveRuleToggle`, `MiniRoleSort`, `PanduInlineHint`) + collapsed Beat 4 `"Referensi Pembina (Opsional)"` disclosure (Tier 1 `flash` APPROVE).
- **Last verified build (`0010fde`):** `npm test` (`23` files, `177` tests), `npm run type-check`, `npm run lint`, and `npm run build` all exited 0.
- **Active queue (`TODO.md`):** Wave 2 (`L-09` `In progress` -> `L-10` -> `L-11`) -> Wave 3 (`U-28` -> `U-29` -> `U-30`).

## Workflow & pitfalls
- **Direct Execution (`D-29`, `D-30`):** sequential execution on `feat/research-v2-app`; run heavy npm commands sequentially on Windows; invoke shell scripts via `& "C:\Program Files\Git\bin\bash.exe" tools/<script>.sh ...`.
- **Owner UI rules:** zero middots (`·`), zero em dashes in docs, zero `"OPD-mu"`, zero public leaderboards/streaks/XP/confetti/`FS` ego praise, zero raw EPSS numeric codes in learner-facing copy (hidden inside optional Beat 4 coach disclosure), Progressive G2 curve rule (`@supports (corner-shape: squircle)`).

## Next step
- Execute `L-09` (Plain-language & visual rewrite of `MOD-01`, `MOD-02`, `CASE-01/02`, `IP-04` simulators + automated jargon guard test).
