# HANDOFF: state of the last session

Start here when opening a new session. Open Claude Code from the project root `C:\Z_Hamdan\BPS\Pintar-Stat` so `CLAUDE.md`, the agents, and the project skills load.
Updated: 2026-11-27 (B-03 and U-03 done: dev account Rahmi, Beranda for a new learner; P-05 script drafted; waiting for the owner's review).

## Current state (checked by command, 2026-11-27)
- Setup committed (`db4c251`); P-01 discussion docs committed (`2bbc81b`). No remote. `.codex/` is untracked and not ours.
- P-01 (PRD rediscussion) in progress. Agreed so far: no 3 to 5 minute concept; direct goal is awareness and basic competence of OPD staff; IPS is long-term context with no numeric target (latest final IPS 2.93); no integration target for now; KAM is not a final reference (D-08); app shape = work-case sessions inside a learning path (D-09).
- P-02 (EPSS study) stage 1 done in `docs/research/epss-foundation.md`; the owner judged further EPSS digging of low value. Stage 2 (content of the data cycle) not started.
- `references/EPSS/` holds the owner's saved EPSS pages and evidence; it is in `.gitignore` (personal names, internal links).
- `DESIGN.md` is `Locked` (living direction, D-14); custom GSBPM icons in `references/assets/icons/`. F-01 rebuilt the UI foundation (`93b3b9b`): old dashboard and Concept Lab UI removed, home shows the shell and greeting only (D-16).
- Canva works in a router session (checked 2026-11-27: search, read, export loaded). A-01: `references/brand/canva-karakter/videos/{susi,tani,pandu}.mp4` (10 s each, opaque beige backdrop, audio track) plus both designs reviewed in `references/brand/canva-karakter/README.md`; reference only, never placed in the app as they are (D-19).
- `PRD.md` now has FR-01 to FR-04 (FR-02 to FR-04 agreed by the owner 2026-11-27). Asset sourcing rule: D-10.
- B-01 (`a3bf9f1`): the schema has only `opds` and `users` (no role, no login); `npm run db:migrate` then `npm run db:seed` gives 1 OPD (`diskominfo-solsel`) and the dev account Rahmi (`rahmi@pintar-stat.local`, renamed in B-03) with zero progress. Concept Lab back end removed. New tables come with the feature that needs them. The local dev DB was reset on 2026-11-27.
- Agent Vault (`C:\Z_Hamdan\Agent Vault`) filled and its protocol set (D-15). The router updates it at the end of each ticket pair or session.

## Next step (start here)
Owner direction 2026-11-27: build features directly in the app and see them on localhost; course content grows step by step. B-02 (`fa64151`) done and B-03 renamed the dev account: `/` greets "Halo, Rahmi!" with the OPD name; it throws if the DB is not migrated and seeded, so run `npm run db:migrate` and `npm run db:seed` before `npm run dev` or `npm run test:e2e`. A-01 done the same day; the Execution order is empty. Compact only at 50% context (D-18). The DB is migrated and seeded; the router runs `db:migrate` and `db:seed` itself when needed.
Architecture and Course 0 are agreed (D-17, `docs/research/app-architecture-draft.md`); wireframes of six screens are in `references/wireframes/` (owner: good enough). Work one piece at a time; the owner judges each result before the next.
1. The Execution order is empty. Waiting for the owner: (a) judge Beranda on localhost (U-03, notes in the `TODO.md` Inbox); (b) review the cerita 1 script `docs/content/course-0/cerita-1.md` and answer its 4 open points (P-05).
2. After the script is agreed: cerita 1 as a full session at `/belajar/course-0/cerita-1` (the Beranda answer links already point there), then saved progress, then the "in progress" Beranda. The mascot and course art route is still an owner decision (Inbox).
3. E2E on `main` cannot start while the owner's `next dev` runs in the main checkout (one dev server per folder in Next 16); run E2E in worktrees.
Every worker brief must say: stop any dev server you start before reporting.

Still open for the owner: sign-in method; certificates or JP (blocks FR-01 and saved progress, not F-01 to F-03).

## How to work
- Ticket flow: `WORKFLOW.md`. Router: `claude --agent router --model opus --effort high` from the root in a terminal, or router mode in `.claude/settings.local.json` for the desktop app (`WORKFLOW.md`, "Starting a router session"). Discussion or doc sessions may run without the router.
- Session reports for the owner: `docs/sessions`.

## Waiting for the owner
- Sign-in method and certificates or JP (`DECISIONS.md` section C).

## Not checked in a browser
UI changes not yet seen in a real browser. Remove a line once it has been checked.
