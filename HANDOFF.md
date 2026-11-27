# HANDOFF: state of the last session

Start here when opening a new session. Open Claude Code from the project root `C:\Z_Hamdan\BPS\Pintar-Stat` so `CLAUDE.md`, the agents, and the project skills load.
Updated: 2026-11-27 (skeleton agreed, D-13; U-01 next). This file holds only the current state; history is in the Done log of `TODO.md` and `git log`.

## Current state (checked by command, 2026-11-27)
- Setup committed (`db4c251`); P-01 discussion docs committed (`2bbc81b`). No remote. `.codex/` is untracked and not ours.
- P-01 (PRD rediscussion) in progress. Agreed so far: no 3 to 5 minute concept; direct goal is awareness and basic competence of OPD staff; IPS is long-term context with no numeric target (latest final IPS 2.93); no integration target for now; KAM is not a final reference (D-08); app shape = work-case sessions inside a learning path (D-09).
- P-02 (EPSS study) stage 1 done in `docs/research/epss-foundation.md`; the owner judged further EPSS digging of low value. Stage 2 (content of the data cycle) not started.
- `references/EPSS/` holds the owner's saved EPSS pages and evidence; it is in `.gitignore` (personal names, internal links).
- `DESIGN.md` is `Proposed (awaiting 3-mockup gate)`; colour direction from option 1 chosen (D-12); icons and components wait for P-03.
- Canva is connected at account level (`claude mcp list`), but its tools load only in a new session.
- `PRD.md` now has FR-01 to FR-04 (FR-02 to FR-04 agreed by the owner 2026-11-27). Asset sourcing rule: D-10.
- Application code in `src/`, `public/`, `e2e/` is still marked for rebuild (D-05).

## Next step (start here, after the owner's /compact)
Run U-01 (3-mockup gate) again as router, now with the agreed skeleton:
1. Dispatch `designer` (compact brief, 6 to 8 lines): base = `references/mockups/option-1.html` colour and background (D-12); screens = the first journey map with 8 GSBPM phases lighting up (FR-02, FR-05) and one story session (FR-03), plus custom vector icons for the 8 phases, overarching processes, and states, replacing generic emoji; inputs = `docs/research/app-skeleton-draft.md` sections 3 to 6, `references/brand/`, `references/inspiration/`; viewports `1440x900` and `390x844`.
2. Show the owner, then dispatch `designer` to lock `DESIGN.md`.
Still open for the owner: sign-in method; certificates or JP.

## How to work
- Ticket flow: `WORKFLOW.md`. Router: `claude --agent router --model opus --effort high` from the root in a terminal, or router mode in `.claude/settings.local.json` for the desktop app (`WORKFLOW.md`, "Starting a router session"). Discussion or doc sessions may run without the router.
- Session reports for the owner: `docs/sessions`.

## Waiting for the owner
- Sign-in method and certificates or JP (`DECISIONS.md` section C).

## Not checked in a browser
UI changes not yet seen in a real browser. Remove a line once it has been checked.
