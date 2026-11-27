# HANDOFF: state of the last session

Start here when opening a new session. Open Claude Code from the project root `C:\Z_Hamdan\BPS\Pintar-Stat` so `CLAUDE.md`, the agents, and the project skills load.
Updated: 2026-11-27, end of router session (U-07, B-04, U-06, U-08 done and merged; Beranda built; queue empty).

## Current state (checked by command, 2026-11-27)
- **Single reference: `PRD.md` v5.1** (D-21, D-22). Earlier drafts carry an "Archived" banner and are history only: `docs/PRD-v3.0-draft.md`, `docs/research/app-skeleton-draft.md`, `docs/research/app-architecture-draft.md`. Open points are in `PRD.md` section 7 and `DECISIONS.md` section C.
- Beranda and structure in one line (D-22): desktop sidebar plus main column plus right column; state-aware text greeting with title badge; curved horizontal path of the current Kelas's Langkah as the main element linking to the Kelas page; OPD card (rank this month, days left, link); first Langkah starts right after registration (postponable); 9 Kelas (introduction plus 8 GSBPM phases) with titles Melek Data to Nakhoda Data; screen terms Kelas and Langkah.
- Framework in one line: diklat change project of the Kepala BPS, online by end of 2026; Google sign-in, OPD code plus admin approval (owner is the single admin); courses in fixed GSBPM order, session type per course (story-game only for Course 0); learning free to repeat, not graded; OPD ranking by average per agent, opt-in individual activity ranking, monthly with archive; public landing page and public OPD ranking for leaders; menus Beranda, Belajar, Pustaka, Peringkat, Saya; no automatic reminders. Test, certificate, and prizes parked for the owner's team.
- Owner rules from this session: no more mockups (build in the app); no time estimates for scoping; ask one question at a time in framework discussions; course content comes after the framework.
- Code on `main`: schema `opds`, `users`, `courses`, `course_steps`, `step_completions` (no role, no login). `npm run db:migrate` then `npm run db:seed` gives 10 OPDs, Rahmi (`rahmi@pintar-stat.local`, `diskominfo-solsel`) plus 12 dummy agents, Kelas 0 with 7 Langkah; `npm run db:seed -- <state>` switches Rahmi (`new`, `step-3`, `returning`, `course-done`). `/` renders the new Beranda (D-22): sidebar shell and mobile bottom bar (U-06), state-aware greeting with title pill, curved Langkah path card, OPD card (U-08). Other menu routes give the Next 404. It throws if the DB is not migrated and seeded.
- `DESIGN.md` is `Locked` (living direction, D-14) and has a UX laws checklist (section 6, D-20). Custom GSBPM icons in `references/assets/icons/`. Mockup `references/mockups/beranda-new-learner.html` exists but the mockup step is dropped (D-21).
- Canva works in a router session (search, read, export). Character exports in `references/brand/canva-karakter/` are references only (D-19).
- `docs/content/course-0/cerita-1.md`: script draft of Course 0 cerita 1, parked until the course discussion. The owner also has his own draft of a Course 0 story phase (Sekda WhatsApp scenario with three options, delayed impact, and a GSBPM debrief), not final.
- `references/EPSS/` holds the owner's saved EPSS pages; in `.gitignore` (personal names, internal links). EPSS cycle verified in Peraturan BPS 3/2022 (Pasal 7: every 2 years; Pasal 9: self-assessment coordinated at secretariat level).
- No remote. `.codex/` is untracked and not ours. Agent Vault (`C:\Z_Hamdan\Agent Vault`, D-15) has `design/laws-of-ux.md` and the project card with D-19 to D-21.

## Next step (start here)
Beranda is built (U-06, U-08, `9ae3746`); `PRD.md` FR-09, FR-10, FR-11 are `Partial`. Execution order in `TODO.md` is empty. The owner judges Beranda on localhost.
1. Ask the owner, one question at a time with a recommendation: (a) the duplicate sentence at state `course-done` (greeting and card both say "Kelas berikutnya sedang disiapkan.") and the worker-written line "Kami kabari kamu begitu Kelas baru dibuka."; (b) the provisional router decisions in the Inbox (routes, 7-day "back" threshold, time-of-day greeting); (c) deleting dead code with its tests (`src/domain/dashboard/`, `src/domain/mascot/`, `public/mascots/`); (d) the U-05 and U-07 open points; (e) P-07 build order of the next features.
2. Post-merge E2E on `main` cannot start while the owner's `next dev` runs in the main checkout (Inbox); E2E passes in worktrees.
- Discussion style the owner asked for: one question at a time, recommendation included; screen words Kelas and Langkah; no time estimates. Compact only at 50% context (D-18).

## How to work
- Ticket flow: `WORKFLOW.md`. Router: `claude --agent router --model opus --effort high` from the root in a terminal, or router mode in `.claude/settings.local.json` for the desktop app (`WORKFLOW.md`, "Starting a router session"). Discussion or doc sessions may run without the router.
- Session reports for the owner: `docs/sessions`.

## Waiting for the owner
- Build order; test, certificate, and prizes; Kelas content (`DECISIONS.md` section C).

## Not checked in a browser
UI changes not yet seen in a real browser. Remove a line once it has been checked.
- None: U-06 and U-08 were checked in Edge at both viewports (U-08 in 4 dev states).
