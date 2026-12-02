# HANDOFF: state of the last session

Updated: 2026-12-02, `main` at `6bdaa54` (+ docs commit). Single requirement reference: `PRD.md` v5.1 (`D-21`, `D-22`).

## Current state (verified 2026-12-02)
- **Git & worktrees:** `main` at `6bdaa54` (`U-18` committed via Direct Execution; `_wt/.baseline-U-18` removed). Kept worktrees: `_wt/preview-beranda-kertas` (`10c04c0`), `_wt/U-10-app` (`t/U-10`, removed in `U-12`).
- **Pre-existing uncommitted work on `main` (do not touch unless asked):** `/belajar/kelas-0/langkah-1` 3D desk scene (three.js, `public/langkah/desk-scene.glb`, 3-case birth check, 3-beat GSBPM Fase 1 Pandu debrief, 6 normalized Pandu VO `.mp3` clips in `public/pandu/vo/`, `src/components/langkah/sound.ts`, `src/domain/learning/langkah-1{.test,}.ts`, `references/VO/`, `tools/vo/`), plus `src/components/home/langkah-journey.tsx`, `opd-leaderboard.tsx`, `.codex/`, `public/beranda/`, `references/Dashboard_Ref/`.
- **Last verified:** `U-18` passed `guard.sh --baseline`, `verify.sh` (`npm run type-check` and `npm run lint` exit 0), and `flash` reviewer (`APPROVED (clean)`). `npm test`, `npm run test:e2e`, `npm run build`, and browser visual checks were skipped during Beranda iterations (`D-26`).
- **DB & dev states:** `npm run db:migrate` then `npm run db:seed -- <new|step-3|returning|course-done>` switches Rahmi (`diskominfo-solsel`) across states (10 OPDs, 12 dummy agents, Kelas 0 with 7 Langkah). Other menu routes return Next 404.

## Beranda (`U-16` + `U-17` + `U-18`, `6bdaa54`, `U-11` In progress)
- **Stormlikes redesign (`references/Dashboard_Ref/Stormlikes.jpeg`):** `#FFFFFF`/`#F4F2F8`/`#161321` palette with vibrant step pills, `Anton` headings + `Poppins` (400/600) in `src/app/layout.tsx` (`--font-inter` preserved for `langkah-1`), floating top `Navbar` (`src/components/shell/navbar.tsx`), mobile bottom bar kept.
- **Langkah cards (`dashboard.{tsx,css}`, `journey-scroller.tsx`, `langkah-art.tsx`, `dv-icons.tsx`):** vertical hidden-scrollbar arrow scroller without card clipping; visual-first layout with larger centered `LangkahArt` upper stage, `Langkah nn` pill bottom-left, step title bottom-right; `UI-04` anti-redundancy applied (one primary visual cue per `done`/`current`/`upcoming` state, `LockIcon` and redundant state labels removed, `aria-label` preserved).
- **Temporarily hidden on Beranda:** Pandu Rive stage (`pandu-rive.tsx`, `public/pandu/`, `tools/rive/pandu/` kept intact from `U-14`) and the 2 bottom overview widgets from `U-15` (Target Gelar + mini OPD rank).

## Workflow & pitfalls
- **Agent Vault (`UI-04` updated 2026-12-02):** `C:/Z_Hamdan/Agent Vault/ui/content-density-and-redundancy.md` promoted to `proven (2026-12-02)` with explicit cross-modality state stacking rule (one visual mechanism per piece of information), synced into `.vault-cache/` via `tools/vault.sh sync`.
- **`D-29` & `D-30`:** lean router briefs with full-file `.vault-cache` pointers and visual reference paths; Direct Execution preferred for sequential/iterative work on `main` using `guard.sh --snapshot`/`--baseline`.
- **UI worker model:** `U-16` to `U-18` used `inherit` (Neon) for visual design; not yet a permanent default.
- **`wt.sh` on Windows:** invoke via `& "C:\Program Files\Git\bin\bash.exe" tools/<script>.sh ...`.
- **Owner UI rules:** screen terms `Kelas` and `Langkah`; no middot (`·`) in UI text; no redundant `"OPD-mu"` label; no post-edit browser checks during Beranda iterations (owner checks `localhost`).

## Next step (start here)
1. Get owner review of `U-18` on `localhost` (suggest `npm run db:seed -- step-3` to inspect `done`/`current`/`upcoming` card states and visual-first layout).
2. If owner wants more Beranda tweaks, run `U-19` via Direct Execution under `D-29`/`D-30`. If owner raises **animation (Rive / Pandu)**, start in discussion mode.
3. Once owner accepts Beranda: record final Beranda decisions in `DECISIONS.md`, close `U-11`, and run `U-12` (restore E2E/unit tests, update `DESIGN.md`/`PRD.md`, delete dead code, remove `_wt/U-10-app`, resolve `U-16`/`U-17`/`U-18` Inbox items).

## Waiting for the owner
- `P-07` build order; test, certificate, and prizes; Kelas content (`DECISIONS.md` section C).
- Record official Pandu mascot approval (updates `D-19`), decide on committing/cleaning uncommitted `langkah-1` work, and optional Dinkes/Dukcapil field check on `langkah-1` folder rules.

## Not checked in a browser
- Beranda at `6bdaa54` (`U-16` + `U-17` + `U-18`): both viewports and all 4 seed states.
- `/belajar/kelas-0/langkah-1` (uncommitted): 3-case flow, 3-beat GSBPM Fase 1 debrief, and Pandu VO playback.
