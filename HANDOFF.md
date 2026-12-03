# HANDOFF: state of the last session

Updated: 2026-12-03, `main` clean (working tree committed). Single requirement reference: `PRD.md` v5.2 (`D-21`, `D-22`, `D-31`).

## Current state (verified 2026-12-03)
- **Curriculum & pedagogy locked (`D-31`):** Brilliant-style interactive visual learning adapted for OPD sectoral statistics (`docs/curriculum-blueprint.md`): 4 to 6 micro-screens per Langkah (2 to 3 minutes, max 2 short sentences/screen), Pandu as a compact inline avatar beside 1-sentence micro-feedback (no mandatory VO), takeaway card saved to Pustaka, built on 5 reusable visual primitives (`Interactive Pipeline`, `Live Rule Toggle`, `Spot & Fix Artifact`, `Role / Bucket Mapper`, `Before / After Compare`).
- **9-Kelas GSBPM blueprint (`D-31`, `FR-02`, `FR-03`):** 9 Kelas (Kelas 0 + Fase 1 to 8) with adaptive Langkah counts (3 to 6), institutional ecosystem stage in Kelas 0, Kompromin-first lens (`modul-03` Table 2), and recurring governance layer (Quality Gate, metadata/documentation trail, Walidata/BPS coordination) to bridge EPSS Level 3 to Level 4.
- **Kelas 0 outline & Langkah 1 approved:** 6-Langkah outline in `docs/curriculum-blueprint.md` section 4. Langkah 1 ("Kenapa Data Tidak Bisa Langsung Jadi?", active posyandu dataset, 5 micro-screens on `Interactive Pipeline`) approved by owner in `docs/content/kelas-0/langkah-1.md`. Earlier `docs/content/course-0/cerita-1.md` and the 3D `langkah-1` prototype (`src/app/belajar/kelas-0/langkah-1/`, `src/components/langkah/`, `src/domain/learning/langkah-1.ts`) are superseded (snapshotted in git before replacement).
- **Beranda (`U-16` to `U-21`, `U-11` In progress):** Stormlikes redesign with G2 squircles (`corner-shape: squircle`), `UI-08` optical spacing, `UI-04` single-cue cards, odd-count centered last card, 7-Langkah provisional seed (`D-23`, to be updated to 6 Langkah when Kelas 0 is rebuilt). Pandu Rive stage and 2 bottom widgets remain hidden (`U-16`).
- **Git & worktrees:** All prior untracked/modified workspace files (superseded 3D `langkah-1` prototype, VO clips/notebook, `public/beranda/`, `references/Dashboard_Ref/`, `.codex/`) snapshotted on `main` alongside `D-31` docs. Kept worktrees: `_wt/preview-beranda-kertas` (`10c04c0`), `_wt/U-10-app` (`t/U-10`, removed in `U-12`).
- **Last verified:** `U-21` passed `npm run type-check` and `npm run lint` (`23889ca`); docs verified em-dash free on 2026-12-03. `npm test`, `npm run test:e2e`, `npm run build`, and browser visual checks remain deferred during Beranda iterations (`D-26`).

## Workflow & pitfalls
- **Direct Execution (`D-29`, `D-30`):** preferred for sequential/iterative work on `main`; use `guard.sh --snapshot`/`--baseline` when modifying app code.
- **Windows `bash`:** invoke workflow shell scripts via `& "C:\Program Files\Git\bin\bash.exe" tools/<script>.sh ...`.
- **Owner UI rules:** screen terms `Kelas` and `Langkah`; no middot (`·`) in UI text; no redundant `"OPD-mu"` label; no post-edit browser checks during Beranda iterations.

## Next step (start here)
1. **Option A (Learning build):** Build the first reusable primitive (`Interactive Pipeline`) + Kelas 0 Langkah 1 (`docs/content/kelas-0/langkah-1.md`), replacing the superseded 3D `langkah-1` prototype and updating `seed-data.ts` to the 6-Langkah Kelas 0 outline.
2. **Option B (Curriculum depth):** Author screen-by-screen storyboards for Kelas 0 Langkah 2 to 6 (`docs/content/kelas-0/langkah-2.md` to `langkah-6.md`) before building.
3. **Beranda closure:** Get owner review of `U-20` + `U-21` on `localhost` in Edge; once accepted, close `U-11` and run `U-12` cleanup.

## Waiting for the owner
- Next session choice (build Langkah 1 vs draft Langkah 2 to 6 storyboards), `P-07` build order, and parked test/certificate/prizes design (`PRD.md` section 7).
- Confirm whether superseded VO files (`public/pandu/vo/`, `references/VO/`, `tools/vo/`) and 3D `langkah-1` assets (`public/langkah/desk-scene.glb`) should be deleted when Langkah 1 is replaced.

## Not checked in a browser
- Beranda at `23889ca` (`U-16` to `U-21`): both viewports and all 4 seed states.
