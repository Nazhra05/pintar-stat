# HANDOFF: state of the last session

Updated: 2026-12-07. Active working branch: `feat/research-v2-app` (branched from `main` `095f68d`).

## Current state (verified 2026-12-07)
- **`U-27` DONE (`cbee398`):** Stormlikes UI/UX foundation across all 10 routes, 3-mode shell, plain display copy map, 5 transparent BPS character WebPs (`public/karakter/*.webp`), and Tier 1 reviewer crop fixes committed cleanly.
- **`L-07` DONE (`966098b`):** Tier 2 practice & lab completion gating (`unit-gate.ts`, all 6 labs wired with non-passing defaults and active-tab/dossier checks, `validateDiagnosticAnswers`, 6/6 mutants killed, Tier 2 `inherit` APPROVE).
- **Last verified build (`966098b`):** `npm test` (`22` files, `168` tests), `npm run type-check`, `npm run lint`, and `npm run build` all exited 0.
- **Active queue (`TODO.md`):** `L-08` (`In progress`) -> `L-09` -> `L-10` -> `L-11` -> `U-28` -> `U-29` -> `U-30`.

## Workflow & pitfalls
- **Direct Execution (`D-29`, `D-30`):** sequential execution on `feat/research-v2-app`; run heavy npm commands sequentially on Windows; invoke shell scripts via `& "C:\Program Files\Git\bin\bash.exe" tools/<script>.sh ...`.
- **Owner UI rules:** zero middots (`·`), zero em dashes in docs, zero `"OPD-mu"`, zero public leaderboards/streaks/XP/confetti/`FS` ego praise, zero raw EPSS numeric codes in learner-facing copy (hidden in optional coach disclosure), Progressive G2 curve rule (`@supports (corner-shape: squircle)`).
- **Interactive lab gating:** every simulator tab and sub-dossier must start in a non-passing state and gate `onSolved` strictly on the unit's active tab/part.

## Next step
- Execute `L-08` (Tier 1: reusable interactive visual microlearning primitives `BeforeAfterCard`, `LiveRuleToggle`, `MiniRoleSort`, `PanduInlineHint`, and collapsed optional `"Referensi Pembina"` disclosure in `ModuleRunner`).
