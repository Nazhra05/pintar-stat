# HANDOFF: state of the last session

Start here when opening a new session. Open Claude Code from the project root `C:\Z_Hamdan\BPS\Pintar-Stat` so `CLAUDE.md`, the agents, and the project skills load.
Updated: 2026-11-27 (option 1 colour direction chosen; skeleton draft P-03 waiting for the owner). This file holds only the current state; history is in the Done log of `TODO.md` and `git log`.

## Current state (checked by command, 2026-11-27)
- Setup committed (`db4c251`); P-01 discussion docs committed (`2bbc81b`). No remote. `.codex/` is untracked and not ours.
- P-01 (PRD rediscussion) in progress. Agreed so far: no 3 to 5 minute concept; direct goal is awareness and basic competence of OPD staff; IPS is long-term context with no numeric target (latest final IPS 2.93); no integration target for now; KAM is not a final reference (D-08); app shape = work-case sessions inside a learning path (D-09).
- P-02 (EPSS study) stage 1 done in `docs/research/epss-foundation.md`; the owner judged further EPSS digging of low value. Stage 2 (content of the data cycle) not started.
- `references/EPSS/` holds the owner's saved EPSS pages and evidence; it is in `.gitignore` (personal names, internal links).
- `DESIGN.md` is `Proposed (awaiting 3-mockup gate)`; colour direction from option 1 chosen (D-12); icons and components wait for P-03.
- Canva is connected at account level (`claude mcp list`), but its tools load only in a new session.
- `PRD.md` now has FR-01 to FR-04 (FR-02 to FR-04 agreed by the owner 2026-11-27). Asset sourcing rule: D-10.
- Application code in `src/`, `public/`, `e2e/` is still marked for rebuild (D-05).

## Next step (start here)
P-03 (app skeleton draft) waits for the owner's answers. The draft is `docs/research/app-skeleton-draft.md`; its section 8 holds 5 questions (course cut A or B, journey and first-version scope, four-beat session, interaction types, OPD recognition).
- U-01 (3-mockup gate) is `Blocked` by P-03: the owner chose the colour and background of option 1 "Langit Pagi" (D-12); icons and components wait for the skeleton and become a custom vector set.
- Once P-03 is answered: agreed parts go to `PRD.md` through P-01 (FR-03 changes if interaction types 2 to 6 are accepted), then dispatch `designer` for icons and components in the option 1 style, then lock `DESIGN.md`.

Still open for the owner: sign-in method; certificates or JP.

## How to work
- Ticket flow: `WORKFLOW.md`. Router: `claude --agent router --model opus --effort high` from the root in a terminal, or router mode in `.claude/settings.local.json` for the desktop app (`WORKFLOW.md`, "Starting a router session"). Discussion or doc sessions may run without the router.
- Session reports for the owner: `docs/sessions`.

## Waiting for the owner
- Sign-in method and certificates or JP (`DECISIONS.md` section C).

## Not checked in a browser
UI changes not yet seen in a real browser. Remove a line once it has been checked.
