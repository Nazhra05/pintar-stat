# HANDOFF: state of the last session

Start here when opening a new session. Open Claude Code from the project root `C:\Z_Hamdan\BPS\Pintar-Stat` so `CLAUDE.md`, the agents, and the project skills load.
Updated: 2026-11-27 (workflow setup). This file holds only the current state; history is in the Done log of `TODO.md` and `git log`.

## Current state (checked by command, 2026-11-27)
- Workflow restarted from App Project Workflow 0.5.0 (D-01). Setup changes are **not committed**; `main` is at `282d36c`, no remote.
- `git worktree list` shows only `main`. Branch `t/R-05` and its worktree were deleted with their uncommitted work.
- `PRD.md` v4 is a minimum version (only FR-01); the feature list waits for the rediscussion (P-01).
- `DESIGN.md` is `Proposed (awaiting 3-mockup gate)`; no mockups exist.
- The application code from the earlier sessions is still in `src/`, `public/`, `e2e/` and is marked for rebuild (D-05).
- Baseline: `npm test` 57 passed (8 files); `npm run type-check`, `npm run lint`, `npm run build` exit 0; `npm run test:e2e` 13 passed, 1 failed (timeout, see `TODO.md` Inbox). Existing tests are not proven genuine (W-01).

## Next step
P-01 (PRD rediscussion) with the owner, in an ordinary session. Then the router can run the 3-mockup gate.

## How to work
- Ticket flow: `WORKFLOW.md`. Router: `claude --agent router --model opus --effort high` from the root in a terminal, or router mode in `.claude/settings.local.json` for the desktop app (`WORKFLOW.md`, "Starting a router session"). Discussion or doc sessions may run without the router.
- Session reports for the owner: `docs/sessions`.

## Waiting for the owner
- Commit the setup (not done; nothing was committed).
- The three questions in `DECISIONS.md` section C.

## Not checked in a browser
UI changes not yet seen in a real browser. Remove a line once it has been checked.
