# HANDOFF: state of the last session

Start here when opening a new session. Open Claude Code from the project root `C:\Z_Hamdan\BPS\Pintar-Stat` so `CLAUDE.md`, the agents, and the project skills load.
Updated: 2026-11-27 (U-01 and F-01 done; F-02 next).

## Current state (checked by command, 2026-11-27)
- Setup committed (`db4c251`); P-01 discussion docs committed (`2bbc81b`). No remote. `.codex/` is untracked and not ours.
- P-01 (PRD rediscussion) in progress. Agreed so far: no 3 to 5 minute concept; direct goal is awareness and basic competence of OPD staff; IPS is long-term context with no numeric target (latest final IPS 2.93); no integration target for now; KAM is not a final reference (D-08); app shape = work-case sessions inside a learning path (D-09).
- P-02 (EPSS study) stage 1 done in `docs/research/epss-foundation.md`; the owner judged further EPSS digging of low value. Stage 2 (content of the data cycle) not started.
- `references/EPSS/` holds the owner's saved EPSS pages and evidence; it is in `.gitignore` (personal names, internal links).
- `DESIGN.md` is `Locked` (living direction, D-14); custom GSBPM icons in `references/assets/icons/`. F-01 rebuilt the UI foundation (`93b3b9b`): old dashboard and Concept Lab UI removed, home shows the shell and greeting only (D-16).
- Canva is connected at account level (`claude mcp list`), but its tools load only in a new session.
- `PRD.md` now has FR-01 to FR-04 (FR-02 to FR-04 agreed by the owner 2026-11-27). Asset sourcing rule: D-10.
- Remaining old code (D-05): Concept Lab API, domain, and schema without a UI caller (Inbox).
- Agent Vault (`C:\Z_Hamdan\Agent Vault`) filled and its protocol set (D-15). The router updates it at the end of each ticket pair or session.

## Next step (start here)
Run the "Execution order" in `TODO.md` as router: F-02 (GSBPM journey map on the home page, D-16), then F-03 (session 1 with the mascot as a speaking colleague). Use scoper, ticket, worktree, worker, check, reviewer, land per `WORKFLOW.md`. Every worker brief must say: stop any dev server you start before reporting.

Still open for the owner: sign-in method; certificates or JP (blocks FR-01 and saved progress, not F-01 to F-03).

## How to work
- Ticket flow: `WORKFLOW.md`. Router: `claude --agent router --model opus --effort high` from the root in a terminal, or router mode in `.claude/settings.local.json` for the desktop app (`WORKFLOW.md`, "Starting a router session"). Discussion or doc sessions may run without the router.
- Session reports for the owner: `docs/sessions`.

## Waiting for the owner
- Sign-in method and certificates or JP (`DECISIONS.md` section C).

## Not checked in a browser
UI changes not yet seen in a real browser. Remove a line once it has been checked.
