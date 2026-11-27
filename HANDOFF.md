# HANDOFF: state of the last session

Start here when opening a new session. Open Claude Code from the project root `C:\Z_Hamdan\BPS\Pintar-Stat` so `CLAUDE.md`, the agents, and the project skills load.
Updated: 2026-11-27 (D-14: build in Next.js from option 1; U-01 lock next). This file holds only the current state; history is in the Done log of `TODO.md` and `git log`.

## Current state (checked by command, 2026-11-27)
- Setup committed (`db4c251`); P-01 discussion docs committed (`2bbc81b`). No remote. `.codex/` is untracked and not ours.
- P-01 (PRD rediscussion) in progress. Agreed so far: no 3 to 5 minute concept; direct goal is awareness and basic competence of OPD staff; IPS is long-term context with no numeric target (latest final IPS 2.93); no integration target for now; KAM is not a final reference (D-08); app shape = work-case sessions inside a learning path (D-09).
- P-02 (EPSS study) stage 1 done in `docs/research/epss-foundation.md`; the owner judged further EPSS digging of low value. Stage 2 (content of the data cycle) not started.
- `references/EPSS/` holds the owner's saved EPSS pages and evidence; it is in `.gitignore` (personal names, internal links).
- `DESIGN.md` is `Proposed (awaiting 3-mockup gate)`; colour direction from option 1 chosen (D-12); icons and components wait for P-03.
- Canva is connected at account level (`claude mcp list`), but its tools load only in a new session.
- `PRD.md` now has FR-01 to FR-04 (FR-02 to FR-04 agreed by the owner 2026-11-27). Asset sourcing rule: D-10.
- Application code in `src/`, `public/`, `e2e/` is still marked for rebuild (D-05).
- Agent Vault (`C:\Z_Hamdan\Agent Vault`) filled and its protocol set (D-15). The router updates it at the end of each ticket pair or session.

## Next step (start here, after the owner's /compact)
No second mockup round (D-14). Run the "Execution order" in `TODO.md` as router:
1. U-01: dispatch `designer` in locking mode (compact brief): lock `DESIGN.md` from `references/mockups/option-1.html` as a living direction; draw custom SVG icons for the 8 GSBPM phases and states into `references/assets/icons/`, using `docs/research/app-skeleton-draft.md` sections 3 and 6. Check the result yourself.
2. F-01, F-02, F-03: scoper, ticket, worktree, worker, check, reviewer, land, per `WORKFLOW.md`. The old code in `src/` is replaced, not kept beside (D-05). Content is static until sign-in is decided.
Still open for the owner: sign-in method; certificates or JP (blocks FR-01 and saved progress, not F-01 to F-03).

## How to work
- Ticket flow: `WORKFLOW.md`. Router: `claude --agent router --model opus --effort high` from the root in a terminal, or router mode in `.claude/settings.local.json` for the desktop app (`WORKFLOW.md`, "Starting a router session"). Discussion or doc sessions may run without the router.
- Session reports for the owner: `docs/sessions`.

## Waiting for the owner
- Sign-in method and certificates or JP (`DECISIONS.md` section C).

## Not checked in a browser
UI changes not yet seen in a real browser. Remove a line once it has been checked.
