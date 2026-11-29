# HANDOFF: state of the last session

Start here when opening a new session. Open Claude Code from the project root `C:\Z_Hamdan\BPS\Pintar-Stat` so `CLAUDE.md`, the agents, and the project skills load.
Updated: 2026-11-29, Kelas 0 Langkah 1 scene built on `main` (uncommitted); the Beranda notes below are from 2026-11-28 (last commit `153a859`).

### Kelas 0 Langkah 1 scene (2026-11-29, uncommitted, owner's direction)
- Route `/belajar/kelas-0/langkah-1` (`src/components/langkah/desk-scene.tsx`): a 3D office desk (three.js, `public/langkah/desk-scene.glb`) at 16:45; Pak Sekda asks in the forum which birth number to use (412 Dinkes, 389 Dukcapil); three replies; "langsung pilih" pays off the next morning (the Bupati asked and Sekda could not explain), "cek dulu" pays off well; every path then opens the two folders on the desk, sorts what each number counts (logic and tests in `src/domain/learning/langkah-1.ts`), and ends in a debrief (apa, kapan, di mana; GSBPM tahap 1; Bawa ke kerja) with "Ulangi Langkah 1".
- The 3D room is built and light-baked by `tools/desk-scene/scene.py` and `export.py` in Blender 4.2 on the owner's Colab with the GPU (OptiX on the L4: about 4 minutes per bake; the CPU took 25 minutes, so check `nvidia-smi` and the "devices" log line first). The scene is the room only: blinds closed, light from ceiling panels and a desk lamp, no outside view (owner, 2026-11-29: focus on the room and the phone). No AI image generation. The FLUX painting layers of 2026-11-28 were deleted.
- All learner-facing copy is Claude's draft built from `docs/content/course-0/cerita-1.md` (still parked, P-05) and the Sekda framing; the owner reviews it. Progress is not saved (no sign-in yet).
- Revised 2026-11-29 after the owner's review: the recording rules in the two folders were checked on the web (Dukcapil by KK domicile, 60 days, late registration possible; Dinkes by puskesmas wilayah kerja including hospital births; sources in `src/domain/learning/langkah-1.ts`), the three replies now each carry a plausible reason, and the debrief links GSBPM 1.4 and 2.2 and the Satu Data metadata principle. A field check by someone from Dinkes or Dukcapil is still open. The cerita-1 script document was not updated.
- Debrief (2026-11-29, owner's direction): the official 2D Pandu (three poses in `public/pandu/`, source in `references/assets/SOURCES.md`) explains over a dimmed scene in six short beats: a question first (wrong answers get the "stop" pose and a retry), the apa/kapan/di mana table, the December-to-January example, metadata with GSBPM 1.4 and 2.2, the learner's own choice and "Bawa ke kerja", then the summary. Each beat waits for its line to be read before the next control appears. Pandu breathes, hops on a pose change, and blinks through drawn lids laid over the eyes (positions and skin colours measured per pose in `EYES`); a mouth for VO is left until VO exists. 3D for the characters was dropped (owner, 2026-11-29): they only face the learner and explain; the Canva clips are AI-made and not used. A low-poly 3D Pandu built in Blender was rejected by the owner as too far from the character. Still open: the owner's approval to use the mascot files should go into `DECISIONS.md` (it changes D-19 for them); VO (TTS), SFX, and music are not built.
- Not checked: the night darkening (CSS transition) in a visible browser; E2E has no spec for this route.

## Current state (checked by command, 2026-11-28)
- Checked today: `git log`, `git status` (clean except the untracked `.agents/` and `.codex/`), `git worktree list`, `npm run type-check` exit 0 on `153a859`. Unit tests, lint, E2E, and build were not run on the latest commits: D-26 (design iterations skip the ticket checks) and the owner's rule below.
- **Single reference: `PRD.md` v5.1** (D-21, D-22). Earlier drafts carry an "Archived" banner and are history only. Open points are in `PRD.md` section 7 and `DECISIONS.md` section C.
- Framework in one line: diklat change project of the Kepala BPS, online by end of 2026; Google sign-in, OPD code plus admin approval (owner is the single admin); courses in fixed GSBPM order, session type per course (story-game only for Course 0); learning free to repeat, not graded; OPD ranking by average per agent, opt-in individual activity ranking, monthly with archive; public landing page and public OPD ranking for leaders; menus Beranda, Belajar, Pustaka, Peringkat, Saya; no automatic reminders. Test, certificate, and prizes parked for the owner's team.

### Beranda as it is now (`153a859`, built by the owner's direction on 2026-11-28)
- **Shell:** a top navbar (BPS logo and "PINTAR-STAT", the menu with the sidebar icons, profile with name and title or the short OPD name) in `src/components/shell/navbar.tsx`; the sidebar is gone because it made everything narrow (owner). Mobile keeps the bottom bar. This departs from FR-09 and D-22 (2) (desktop sidebar) and is not yet in `DECISIONS.md`.
- **Look:** dark glow palette (`.screen` tokens in `src/app/globals.css`), Inter font (`src/app/layout.tsx`). No date line.
- **Main row (owner's "layout A"):** two panels side by side.
  - Kelas panel in a blueprint style (`dashboard.tsx`, `langkah-journey.tsx`, `journey-scroller.tsx`): the greeting, "Siap mulai/lanjut Langkah n?", and a "Buka Kelas n" outline button in its head; below, one horizontal scroll strip of every stop (Mulai, each Langkah with its D-28 illustration, finish), three in view, the current Langkah centred on load, hover arrows, the route solid up to it and dashed after.
  - Peringkat panel (`opd-leaderboard.tsx`): box podium 2-1-3 with laurels, the learner's OPD row when it is outside the top three, "Lihat semua peringkat". Every OPD shows the regency emblem (`public/brand/logo-solsel.png`, source in `references/assets/SOURCES.md`), because real per-OPD logos were not found. The score is shown as "lvl": Langkah done per registered agent this month (placeholder formula in `src/infrastructure/db/opd-rank.ts`; the owner wants a Langkah to count as a level).
  - On desktop both panels fill the screen height; the Langkah art and the podium blocks grow with it up to a cap. At 1180px and below the panels stack at their content height.
- **Removed from the D-27 layout:** KPI tiles, calendar, Langkah deck, the OPD rank pill, and the days-left display.
- **Style snapshots, kept as marker branches only (not for merging):** `style/beranda-kertas` (`10c04c0`, planning-board paper with sticky notes) and `style/beranda-gelap` (`2728772`, dark glow with the sidebar).

### Owner rules from this session (also in Claude's memory)
- No "·" as a separator in UI text.
- No label such as "OPD-mu" when a highlight already marks the item.
- During Beranda design iterations run only `npm run type-check`; the browser check at both viewports, lint, and unit tests are skipped and the report says so (matches D-26 (2)).

### Unchanged since 2026-11-27 (not re-run today)
- Schema `opds`, `users`, `courses`, `course_steps`, `step_completions` (no role, no login). `npm run db:migrate` then `npm run db:seed` gives 10 OPDs, Rahmi (`diskominfo-solsel`) plus 12 dummy agents, Kelas 0 with 7 Langkah; `npm run db:seed -- <state>` switches Rahmi (`new`, `step-3`, `returning`, `course-done`). `/` throws if the DB is not migrated and seeded. Other menu routes give the Next 404.
- `DESIGN.md` is `Locked` but describes the older Beranda (sidebar shell, path card); U-12 updates it.
- Worktree `_wt/U-10-app` (`t/U-10`) is kept for possible reuse of the growth curve; U-12 removes it.
- No remote. `.agents/` and `.codex/` are untracked and not ours. Agent Vault (`C:\Z_Hamdan\Agent Vault`, D-15) has not been updated with D-26 to D-28 or today's work.

## Next step (start here)
1. The owner judges the latest Beranda on localhost; the full-height panels and the larger podium numbers have not been seen in a browser. U-11 continues until the owner accepts the look.
2. With the owner's OK, record today's design decisions in `DECISIONS.md` as one new decision: navbar instead of the sidebar (amends FR-09 and D-22 (2)), dark glow look with the blueprint Kelas panel, layout A, the podium leaderboard and "lvl", the D-27 slots removed, and the two UI text rules above. Then update `TODO.md` U-11.
3. After acceptance, U-12 (Beranda cleanup): E2E `e2e/beranda.spec.ts` and `e2e/shell.spec.ts` are stale (the shell spec still expects the sidebar); update `DESIGN.md` 4.1 and 4.5 and `PRD.md` FR-09 and FR-10 text; delete dead code (W-02).

## Findings for the owner (not acted on)
- FR-10 asks the OPD card for the days left in the period; the podium panel no longer shows it. A short line in the Peringkat head would cover it.
- Unused packages: `motion`, `clsx`, `tailwind-merge` are in `package.json` but nothing in `src/` imports them (checked 2026-11-28).
- "·" still appears in dead code under `src/domain/dashboard/`; deleting that folder and its tests needs the owner (`WORKFLOW.md`).
- The seed OPD "Badan Perencanaan Pembangunan Daerah" (`bappeda-solsel`) is called Bapperida on the regency portal.
- Stale `TODO.md` Inbox items after today's layout: "Calendar arrows and agenda are display only" (the calendar is gone) and part of the "D-27 wording" list ("+N OPD lain di Peringkat", "OPD di bawahmu", "Peringkat {bulan} ditutup" and others no longer on screen).

## How to work
- Ticket flow: `WORKFLOW.md`. Router: `claude --agent router --model opus --effort high` from the root in a terminal, or router mode in `.claude/settings.local.json` for the desktop app (`WORKFLOW.md`, "Starting a router session"). Discussion or doc sessions may run without the router.
- Discussion style the owner asked for: one question at a time, recommendation included; screen words Kelas and Langkah; no time estimates.
- Session reports for the owner: `docs/sessions`.

## Waiting for the owner
- Build order (P-07); test, certificate, and prizes; Kelas content (`DECISIONS.md` section C).

## Not checked in a browser
UI changes not yet seen in a real browser. Remove a line once it has been checked.
- Beranda at `153a859`: full-height panels, the grown Langkah art and podium blocks, the larger podium numbers, and the stacked layout at 1180px and below (both viewports).
