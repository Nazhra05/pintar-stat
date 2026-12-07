# HANDOFF: state of the last session

Updated: 2026-12-07. Active working branch: `feat/research-v2-app` (branched from `main` `095f68d`).

## Current state (verified 2026-12-07)
- **Completed tickets on `feat/research-v2-app` (8/9 of release plan):**
  - `U-27` (`cbee398`): Stormlikes UI/UX foundation across all 10 routes + BPS characters.
  - `L-07` (`966098b`): Tier 2 practice & lab completion gating (`unit-gate.ts`, 6/6 labs wired, 6/6 mutants killed, `inherit` APPROVE).
  - `L-08` (`0010fde`): Reusable visual microlearning primitives (`BeforeAfterCard`, `LiveRuleToggle`, `MiniRoleSort`, `PanduInlineHint`) + collapsed Beat 4 `"Referensi Pembina (Opsional)"`.
  - `L-09` (`56f52af`), `L-10` (`dbdd695`), `L-11` (`2cbb1e7`): Full plain-language & visual rewrite of all 24 units (`MOD-01..06`), all 6 cases, all simulators, `MOD-00` diagnostic, `24` Spaced Retrieval drills, and `10`-defect Capstone Audit with 21 automated jargon-guard tests.
  - `U-28` (`dd1688c`): Stormlikes lab UI polish, `>= 44px` mobile hit targets, leftover UI jargon removal across all 6 labs, and dead `title-pill.tsx` cleanup.
  - `U-29` (`617bcea`): Full Playwright Microsoft Edge E2E suite (`22/22` passed at `1440x900` & `390x844`, red evidence, wrong-answer gating, SW offline reload, `1.859 MB <= 5 MB`, WCAG 2.1 AA, plain-copy sweep).
- **Last verified build (`617bcea`):** `npm test` (`24` files, `198` tests), `npm run type-check`, `npm run lint`, `npm run build`, and `npm run test:e2e` (`22/22`) all exited 0.
- **Active queue (`TODO.md`):** `U-30` (`In progress`: final 5-persona black-box `first-time-user-review`).

## Workflow & pitfalls
- **Direct Execution (`D-29`, `D-30`):** sequential execution on `feat/research-v2-app`; run heavy npm commands sequentially on Windows; invoke shell scripts via `& "C:\Program Files\Git\bin\bash.exe" tools/<script>.sh ...`.
- **Browser (`agent-browser`):** Google Chrome is not installed; always pass `--executable-path "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"`.

## Next step
- Execute `U-30` (Independent 5-persona black-box `first-time-user-review` via `agent-browser` + Microsoft Edge) and produce final release sign-off report.
