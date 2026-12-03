# HANDOFF: state of the last session

Updated: 2026-12-03, `main` clean (working tree committed). Single requirement reference: `PRD.md` v5.2 (`D-21`, `D-22`, `D-31`).

## Current state (verified 2026-12-03)
- **Beranda aligned to `D-31` (`U-22`, `9d475c8`):** `seed-data.ts` updated to Kelas 0 ("Pengenalan GSBPM & Ekosistem", 6 Langkah, pruning stale step 7 safely), `Melek Data` hero copy refreshed in `title-pill.tsx`, and `langkah-art.tsx` updated with 6 matching inked animated SVG icons (`D-28`). Stormlikes layout (`U-16` to `U-21`, `U-11` In progress) kept intact.
- **Kelas 0 Langkah 1 built (`L-01`, `FR-03` Partial, `8bacd33`):** `/belajar/kelas-0/langkah-1` rebuilt on reusable `InteractivePipeline` + `PanduFeedback` (`src/components/learning/`), deterministic 24-permutation workflow simulator (`src/domain/learning/langkah-1.ts`), and idempotent DB completion (`completeCourseStep` + Server Action `actions.ts`, unlocking Langkah 2 on Beranda). Superseded 3D code (`src/components/langkah/`, unused `Inter` font) removed.
- **Pedagogy & copy rules refined from owner review (`docs/curriculum-blueprint.md`):** avoid passive single-button click-next theater; require active `Susun -> Coba Proses -> Lihat Akibat -> Perbaiki` loops with explicit `Tugas OPD` context, official SDI/GSBPM stage terms plus 3-to-4-word operational sub-labels, and zero coding/puzzle jargon. Owner reviewed Langkah 1 as acceptable for now; minor tweaks deferred alongside future development.
- **Last verified (2026-12-03):** `npm run db:seed` (`steps: 6`), `npm run type-check`, `npm run lint`, `npm test` (11 files, 75 tests), and `npm run build` all exited 0.
- **Worktrees:** `_wt/preview-beranda-kertas` (`10c04c0`), `_wt/U-10-app` (`t/U-10`, removed in `U-12`).

## Workflow & pitfalls
- **Direct Execution (`D-29`, `D-30`):** preferred for sequential/iterative work on `main`. On Windows, run heavy npm commands (`type-check`, `lint`, `test`, `build`) sequentially rather than in parallel to avoid CPU/IO stalls.
- **Windows `bash`:** invoke workflow shell scripts via `& "C:\Program Files\Git\bin\bash.exe" tools/<script>.sh ...`.
- **Owner UI rules:** screen terms `Kelas` and `Langkah`; no middot (`·`) in UI text; no em dashes in docs; no redundant `"OPD-mu"` label; no post-edit browser checks during Beranda iterations.

## Next step (start here)
1. **Continue Kelas 0 (`D-31`):** draft storyboard and build **Kelas 0 Langkah 2** ("Siapa Bermain di Panggung Data?", `Role Mapper` primitive), OR draft storyboards for Langkah 2 to 6 (`docs/content/kelas-0/langkah-2.md` to `langkah-6.md`) before building.
2. **Wire navigation & Beranda closure:** build `/belajar/kelas-0` or route Langkah 2+ from Beranda when ready; close `U-11` and run `U-12` cleanup once Beranda look is locked.

## Waiting for the owner
- Confirm whether superseded VO/3D asset folders (`public/pandu/vo/`, `references/VO/`, `tools/vo/`, `public/langkah/desk-scene.glb`) should be deleted.
- Next session choice (build Langkah 2 vs draft Langkah 2 to 6 storyboards), `P-07` build order, and parked test/certificate/prizes design (`PRD.md` section 7).

## Not checked in a browser by agent
- Beranda (`U-16` to `U-21` + 6-Langkah update) and `/belajar/kelas-0/langkah-1` (owner tested Langkah 1 manually on localhost; agent has not run Playwright/Edge screenshots).
