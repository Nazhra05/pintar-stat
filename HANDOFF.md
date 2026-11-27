# HANDOFF: state of the last session

Start here when opening a new session. Open Claude Code from the project root `C:\Z_Hamdan\BPS\Pintar-Stat` so `CLAUDE.md`, the agents, and the project skills load.
Updated: 2026-11-27 (P-01 discussion, before the 3-mockup gate). This file holds only the current state; history is in the Done log of `TODO.md` and `git log`.

## Current state (checked by command, 2026-11-27)
- Setup is committed (`db4c251`). The P-01 discussion changes (`PRD.md`, `CLAUDE.md`, `DECISIONS.md`, `TODO.md`, `.gitignore`, `docs/research/`) are **not committed** yet; a commit attempt was blocked pending the owner's go-ahead. No remote. `.codex/` is untracked and not ours.
- P-01 (PRD rediscussion) in progress. Agreed so far: no 3 to 5 minute concept; direct goal is awareness and basic competence of OPD staff; IPS is long-term context with no numeric target (latest final IPS 2.93); no integration target for now; KAM is not a final reference (D-08); app shape = work-case sessions inside a learning path (D-09).
- P-02 (EPSS study) stage 1 done in `docs/research/epss-foundation.md`; the owner judged further EPSS digging of low value. Stage 2 (content of the data cycle) not started.
- `references/EPSS/` holds the owner's saved EPSS pages and evidence; it is in `.gitignore` (personal names, internal links).
- `DESIGN.md` is `Proposed (awaiting 3-mockup gate)`; no mockups exist. The owner wants near-production mockups next.
- Canva is connected at account level (`claude mcp list`), but its tools load only in a new session.
- `PRD.md` now has FR-01 to FR-04 (FR-02 to FR-04 agreed by the owner 2026-11-27). Asset sourcing rule: D-10.
- Application code in `src/`, `public/`, `e2e/` is still marked for rebuild (D-05).

## Next step (start here; no owner question needed before step 3)
Run as router. Task U-01 (3-mockup gate) is first in the `TODO.md` "Execution order".
1. Check that the Canva MCP tools are loaded in this session (they were connected at account level but not loaded in the previous one). If they are missing, tell the owner in one line and continue with step 2b only.
2. Prepare assets per D-10 (owner instruction, 2026-11-27):
   a. Canva: open a **new** Canva design, place the elements the screens need (illustrations, icons, backgrounds that fit FR-02 and FR-03), and export them into `references/assets/canva/`, or use another legitimate Canva route.
   b. What Canva cannot give: reputable open-source assets with a clear license; nothing low-quality or forced.
   c. Record source and license of every asset in `references/assets/SOURCES.md`.
3. Dispatch `designer` (opus, D-06) with a compact brief (6 to 8 lines): screens = learning path (FR-02) and work-case session (FR-03), progress and OPD recognition (FR-04) visible on the path; inputs = `references/assets/`, `references/brand/` (official BPS mascots, D-03), `references/inspiration/`; viewports `1440x900` and `390x844`; output `references/mockups/option-{1,2,3}.html` plus screenshots. The owner wants **near-production** quality (design direction, inspiration research, real elements), not bare wireframes. Content in plain everyday Indonesian, no invented terms, no Duolingo copy, no arcade tone, cases based on administrative-data work (`docs/research/epss-foundation.md`). Avoid what the owner rejected before (old D-16, D-17 in git history at `282d36c`): cold, monotone colour from a rigid neutral-ratio rule (the `92% to 95% neutral` anchor in W-10 must not override `references/inspiration/banner.jpeg`, which is bright and cheerful), static mascot PNGs only shaken with CSS, thin generic line icons, too much text.
4. Ask the owner to pick an option or hybrid; then dispatch `designer` to lock `DESIGN.md`.

Still open for the owner (does not block U-01): commit of the P-01 docs (not yet allowed); sign-in method; certificates or JP.

## How to work
- Ticket flow: `WORKFLOW.md`. Router: `claude --agent router --model opus --effort high` from the root in a terminal, or router mode in `.claude/settings.local.json` for the desktop app (`WORKFLOW.md`, "Starting a router session"). Discussion or doc sessions may run without the router.
- Session reports for the owner: `docs/sessions`.

## Waiting for the owner
- Commit of the P-01 docs (owner has not said "commit" yet).
- Sign-in method and certificates or JP (`DECISIONS.md` section C).

## Not checked in a browser
UI changes not yet seen in a real browser. Remove a line once it has been checked.
