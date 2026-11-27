# HANDOFF: state of the last session

Start here when opening a new session. Open Claude Code from the project root `C:\Z_Hamdan\BPS\Pintar-Stat` so `CLAUDE.md`, the agents, and the project skills load.
Updated: 2026-11-27 (U-01 mockups built, waiting for the owner's pick). This file holds only the current state; history is in the Done log of `TODO.md` and `git log`.

## Current state (checked by command, 2026-11-27)
- Setup committed (`db4c251`); P-01 discussion docs committed (`2bbc81b`). No remote. `.codex/` is untracked and not ours.
- P-01 (PRD rediscussion) in progress. Agreed so far: no 3 to 5 minute concept; direct goal is awareness and basic competence of OPD staff; IPS is long-term context with no numeric target (latest final IPS 2.93); no integration target for now; KAM is not a final reference (D-08); app shape = work-case sessions inside a learning path (D-09).
- P-02 (EPSS study) stage 1 done in `docs/research/epss-foundation.md`; the owner judged further EPSS digging of low value. Stage 2 (content of the data cycle) not started.
- `references/EPSS/` holds the owner's saved EPSS pages and evidence; it is in `.gitignore` (personal names, internal links).
- `DESIGN.md` is `Proposed (awaiting 3-mockup gate)`; three mockups exist and wait for the owner's pick (see Next step).
- Canva is connected at account level (`claude mcp list`), but its tools load only in a new session.
- `PRD.md` now has FR-01 to FR-04 (FR-02 to FR-04 agreed by the owner 2026-11-27). Asset sourcing rule: D-10.
- Application code in `src/`, `public/`, `e2e/` is still marked for rebuild (D-05).

## Next step (start here)
U-01 (3-mockup gate) is waiting for the owner's pick. Done 2026-11-27: `references/mockups/option-{1,2,3}.html` plus desktop and mobile screenshots (designer checked 1440x900 and 390x844, no horizontal overflow; router viewed all screenshots). Option 1 "Langit Pagi" follows `Referensi Warna dan Gaya.png` (D-11); option 2 "Meja Kerja Siang" (yellow sidebar, data-cycle board, comparison table); option 3 "Tiga Warna Maskot" (colour-coded chapter tiles). Assets: 18 Fluent Emoji 3D (MIT) in `references/assets/fluent/`, listed in `references/assets/SOURCES.md`; Canva MCP was not loaded, so no Canva assets.
1. Record the owner's choice (option or hybrid) in `TODO.md` and the U-01 row.
2. Dispatch `designer` in locking mode to write `DESIGN.md` (`Status: Locked`), including the colour ratio per D-11.
3. Then plan the first UI foundation ticket (tokens and base components) after P-01 decides the first-version feature list.

Still open for the owner (does not block U-01): sign-in method; certificates or JP.

## How to work
- Ticket flow: `WORKFLOW.md`. Router: `claude --agent router --model opus --effort high` from the root in a terminal, or router mode in `.claude/settings.local.json` for the desktop app (`WORKFLOW.md`, "Starting a router session"). Discussion or doc sessions may run without the router.
- Session reports for the owner: `docs/sessions`.

## Waiting for the owner
- Sign-in method and certificates or JP (`DECISIONS.md` section C).

## Not checked in a browser
UI changes not yet seen in a real browser. Remove a line once it has been checked.
