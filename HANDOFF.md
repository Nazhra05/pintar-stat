# HANDOFF: state of the last session

Updated: 2026-12-02, `main` at `a6b37aa`. Single requirement reference: `PRD.md` v5.1 (`D-21`, `D-22`).

## Current state (verified 2026-12-02)
- **Git & worktrees:** `main` at `a6b37aa` (`D-29`, `U-16`, `U-17` committed; `_wt/U-17-app` and `t/U-17` removed). Kept worktrees: `_wt/preview-beranda-kertas` (`10c04c0`), `_wt/U-10-app` (`t/U-10`, removed in `U-12`).
- **Pre-existing uncommitted work on `main` (do not touch unless asked):** `/belajar/kelas-0/langkah-1` 3D desk scene (three.js, `public/langkah/desk-scene.glb`, 3-case birth check, 3-beat GSBPM Fase 1 Pandu debrief, 6 normalized Pandu VO `.mp3` clips in `public/pandu/vo/`, `src/components/langkah/sound.ts`, `src/domain/learning/langkah-1{.test,}.ts`, `references/VO/`, `tools/vo/`), plus `AGENTS.md`, `HANDOFF.md`, `src/components/home/langkah-journey.tsx`, `opd-leaderboard.tsx`, `.codex/`, `public/beranda/`, `references/Dashboard_Ref/`.
- **Last verified:** `U-16` and `U-17` passed `tools/wt.sh check` (`guard`, `npm run type-check`, `npm run lint`), post-merge `tools/verify.sh`, and `flash` reviewer. `npm test`, `npm run test:e2e`, `npm run build`, and browser visual checks were skipped during Beranda iterations (`D-26`).
- **DB & dev states:** `npm run db:migrate` then `npm run db:seed -- <new|step-3|returning|course-done>` switches Rahmi (`diskominfo-solsel`) across states (10 OPDs, 12 dummy agents, Kelas 0 with 7 Langkah). Other menu routes return Next 404.

## Beranda (`U-16` + `U-17`, `a6b37aa`, `U-11` In progress)
- **Stormlikes redesign (`references/Dashboard_Ref/Stormlikes.jpeg`):** `#FFFFFF`/`#F4F2F8`/`#161321` palette with vibrant step pills, `Anton` headings + `Poppins` (400/600) in `src/app/layout.tsx` (`--font-inter` preserved for `langkah-1`), floating top `Navbar` (`src/components/shell/navbar.tsx`) with current nav items, mobile bottom bar kept.
- **Langkah cards (`src/components/home/dashboard.{tsx,css}`, `journey-scroller.tsx`, `langkah-art.tsx`, `dv-icons.tsx`):** vertical hidden-scrollbar arrow scroller without card clipping, restored `LangkahArt` icons with accent ink, duplicate `7 Langkah di Kelas 0` header removed, distinct visual states for `done`, `current`, and `upcoming` Langkah.
- **Temporarily hidden on Beranda:** Pandu Rive stage (`pandu-rive.tsx`, `public/pandu/`, `tools/rive/pandu/` kept intact from `U-14`) and the 2 bottom overview widgets from `U-15` (Target Gelar + mini OPD rank).

## Workflow & pitfalls
- **`D-29` (`7b2d15c`, amends `W-11`):** lean router briefs, direct visual reference paths for `worker`/`reviewer`, and unsummarized full-file `.vault-cache/<domain>/<rule>.md` pointers from `scoper` (max 2 to 3) plus self-triggering from `<domain>/index.md`.
- **`D-30` (amends `W-04`/`W-07`/`W-10`, generalizes `D-26`):** adaptive execution strategy (soft preference). Prefer **Direct Execution** on `main` for sequential/iterative work (UI/Beranda/Rive iterations, localized fixes) using `guard.sh --snapshot`/`--baseline` to protect pre-existing dirty files; use **Isolated Execution** (`wt.sh add`) when justified by concurrency, conflict risk, or separate dependencies (`--fresh-deps`).
- **UI worker model:** `U-16` and `U-17` overrode `worker` from `flash` to `inherit` (Neon) for visual design; not yet made a permanent default.
- **`wt.sh` on Windows:** invoke with `& "C:\Program Files\Git\bin\bash.exe" tools/<script>.sh ...`. `wt.sh add` links main `node_modules` via NTFS junction when `package-lock.json` matches (`--fresh-deps` for dependency edits); `wt.sh land` checks file-level overlap on dirty `main`; `wt.sh rm` unlinks junctions and residual `.next` reparse points; `wt.sh status` inspects worktrees read-only.
- **Owner UI rules:** screen terms `Kelas` and `Langkah`; no middot (`·`) in UI text; no redundant `"OPD-mu"` label; no post-edit browser checks during Beranda iterations (owner checks `localhost`).

## Next step (start here)
1. Get owner review of `U-17` on `localhost` (suggest `npm run db:seed -- step-3` to inspect `done`/`current`/`upcoming` states).
2. If owner wants more Beranda tweaks, run `U-18` under `D-29`. If owner raises **animation (Rive / Pandu)** (deferred last session), start in discussion mode.
3. Once owner accepts Beranda: record final Beranda decisions in `DECISIONS.md`, close `U-11`, and run `U-12` (restore E2E/unit tests, update `DESIGN.md`/`PRD.md`, delete dead code, remove `_wt/U-10-app`, and resolve `U-16`/`U-17` Inbox items: `.topbar-bell` `44px` mobile hit target, `prefers-reduced-motion` smooth scroll).

## Waiting for the owner
- `P-07` build order; test, certificate, and prizes; Kelas content (`DECISIONS.md` section C).
- Record official Pandu mascot approval (updates `D-19`), decide on committing/cleaning uncommitted `langkah-1` work, and optional Dinkes/Dukcapil field check on `langkah-1` folder rules.

## Not checked in a browser
- Beranda at `a6b37aa` (`U-16` + `U-17`): both viewports and all 4 seed states.
- `/belajar/kelas-0/langkah-1` (uncommitted): 3-case flow, 3-beat GSBPM Fase 1 debrief, and Pandu VO playback.
