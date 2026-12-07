# HANDOFF: state of the last session

Updated: 2026-12-07. Active working branch: `feat/research-v2-app` (branched from `main` `095f68d`).

## Current state (verified 2026-12-07)
- **`U-27` DONE (`cbee398`):** Stormlikes UI/UX foundation across all 10 routes (`/` Landing, `/beranda`, `/mulai`, `/belajar`, `/belajar/[moduleId]`, `/belajar/penyegaran`, `/belajar/kapston`, `/alat-bantu`, `/kesiapan`, `/saya`), 3-mode shell, plain display copy map, 5 transparent BPS character WebPs (`public/karakter/*.webp`), and Tier 1 reviewer crop fixes committed cleanly.
- **Last verified build (`cbee398`):** `npm test` (`21` files, `159` tests), `npm run type-check`, `npm run lint`, and `npm run build` all exited 0.
- **Active queue (`TODO.md`):** `L-07` (`In progress`) -> `L-08` -> `L-09` -> `L-10` -> `L-11` -> `U-28` -> `U-29` -> `U-30`.

## Workflow & pitfalls
- **Direct Execution (`D-29`, `D-30`):** sequential execution on `feat/research-v2-app`; run heavy npm commands sequentially on Windows; invoke shell scripts via `& "C:\Program Files\Git\bin\bash.exe" tools/<script>.sh ...`.
- **Owner UI rules:** zero middots (`·`), zero em dashes in docs, zero `"OPD-mu"`, zero public leaderboards/streaks/XP/confetti/`FS` ego praise, zero raw EPSS numeric codes in learner-facing copy (hidden in optional coach disclosure), Progressive G2 curve rule (`@supports (corner-shape: squircle)`).
- **Character pods:** tall portrait WebPs in fixed pods must use `align-items: flex-start` + `object-fit: cover; object-position: top center`.

## Next step
- Execute `L-07` (Tier 2: practice & lab completion gating in `ModuleRunner` + diagnostic scoring integrity) via red-green `tester` -> `worker` -> mutation `tester` -> `inherit` `reviewer`.
