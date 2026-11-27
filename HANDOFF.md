# HANDOFF: state of the last session

Start here when opening a new session. Open Claude Code from the project root `C:\Z_Hamdan\BPS\Pintar-Stat` so `CLAUDE.md`, the agents, and the project skills load.
Updated: 2026-11-27 (framework D-21 and Beranda D-22 agreed with the owner; `PRD.md` v5.1 is the single reference; next: build order).

## Current state (checked by command, 2026-11-27)
- **Single reference: `PRD.md` v5.1** (D-21, D-22). Earlier drafts carry an "Archived" banner and are history only: `docs/PRD-v3.0-draft.md`, `docs/research/app-skeleton-draft.md`, `docs/research/app-architecture-draft.md`. Open points are in `PRD.md` section 7 and `DECISIONS.md` section C.
- Beranda and structure in one line (D-22): desktop sidebar plus main column plus right column; state-aware text greeting with title badge; curved horizontal path of the current Kelas's Langkah as the main element linking to the Kelas page; OPD card (rank this month, days left, link); first Langkah starts right after registration (postponable); 9 Kelas (introduction plus 8 GSBPM phases) with titles Melek Data to Nakhoda Data; screen terms Kelas and Langkah.
- Framework in one line: diklat change project of the Kepala BPS, online by end of 2026; Google sign-in, OPD code plus admin approval (owner is the single admin); courses in fixed GSBPM order, session type per course (story-game only for Course 0); learning free to repeat, not graded; OPD ranking by average per agent, opt-in individual activity ranking, monthly with archive; public landing page and public OPD ranking for leaders; menus Beranda, Belajar, Pustaka, Peringkat, Saya; no automatic reminders. Test, certificate, and prizes parked for the owner's team.
- Owner rules from this session: no more mockups (build in the app); no time estimates for scoping; ask one question at a time in framework discussions; course content comes after the framework.
- Code on `main`: the schema has only `opds` and `users` (no role, no login). `npm run db:migrate` then `npm run db:seed` gives 1 OPD (`diskominfo-solsel`) and the dev account Rahmi (`rahmi@pintar-stat.local`, B-03). `/` renders the U-03 Beranda (greeting, Pandu hook with answer links, Course 0 path, Course 1 locked); the owner rejected it, it will be replaced once Beranda is agreed. It throws if the DB is not migrated and seeded.
- `DESIGN.md` is `Locked` (living direction, D-14) and has a UX laws checklist (section 6, D-20). Custom GSBPM icons in `references/assets/icons/`. Mockup `references/mockups/beranda-new-learner.html` exists but the mockup step is dropped (D-21).
- Canva works in a router session (search, read, export). Character exports in `references/brand/canva-karakter/` are references only (D-19).
- `docs/content/course-0/cerita-1.md`: script draft of Course 0 cerita 1, parked until the course discussion. The owner also has his own draft of a Course 0 story phase (Sekda WhatsApp scenario with three options, delayed impact, and a GSBPM debrief), not final.
- `references/EPSS/` holds the owner's saved EPSS pages; in `.gitignore` (personal names, internal links). EPSS cycle verified in Peraturan BPS 3/2022 (Pasal 7: every 2 years; Pasal 9: self-assessment coordinated at secretariat level).
- No remote. `.codex/` is untracked and not ours. Agent Vault (`C:\Z_Hamdan\Agent Vault`, D-15) has `design/laws-of-ux.md` and the project card with D-19 to D-21.

## Next step (start here)
1. Agree the build order of the `PRD.md` v5.1 features with the owner (P-07), one question at a time. Candidates: sidebar shell and Beranda on dev data, landing page and public OPD ranking, Google sign-in and registration with OPD code and approval (needs an OAuth client the owner sets up), admin, Belajar and the Kelas page, the introduction Kelas content (needed before agents register, because its first Langkah starts at registration).
2. U-05 (`DESIGN.md` folds in D-22) is ready and should run right before the first UI ticket.
3. Test, certificate, and prizes wait for the owner's team; Kelas content is discussed per Kelas.
- E2E on `main` cannot start while the owner's `next dev` runs in the main checkout (one dev server per folder in Next 16); run E2E in worktrees. Every worker brief must say: stop any dev server you start before reporting. Compact only at 50% context (D-18).

## How to work
- Ticket flow: `WORKFLOW.md`. Router: `claude --agent router --model opus --effort high` from the root in a terminal, or router mode in `.claude/settings.local.json` for the desktop app (`WORKFLOW.md`, "Starting a router session"). Discussion or doc sessions may run without the router.
- Session reports for the owner: `docs/sessions`.

## Waiting for the owner
- Build order; test, certificate, and prizes; Kelas content (`DECISIONS.md` section C).

## Not checked in a browser
UI changes not yet seen in a real browser. Remove a line once it has been checked.
