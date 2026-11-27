# TODO.md: the single work board for PINTAR-STAT

The only live work list. Decisions are in `DECISIONS.md`, session state in `HANDOFF.md`.

## Rules of use
1. **New findings go to the Inbox first, they are not executed directly.** Enough detail: what, evidence, impact. The router may triage items that need no owner decision and are not irreversible (W-06); the rest is discussed with the owner.
2. **The router runs the "Execution order" until it is empty** without `Ready` per ticket (W-06), then adds suitable Inbox or `Proposed` items to the order with a one-line reason. `In progress` max two, per the parallel limits in `WORKFLOW.md`. Items with an open `Blocked by` or `Waiting decision` are skipped.
3. **Status:** `Inbox` · `Proposed` (recommended; the router may promote it when no owner decision is needed) · `Ready` · `In progress` · `Done` · `Waiting decision` (needs the owner's answer) · `Blocked` (waits for another task).
4. **Scope limit.** A finding in the middle of a task stops at the task boundary, goes to the Inbox, and work continues. No silent scope growth, no dependency installs or config changes not written in the task.
5. **Every task has Done criteria as a verification command.** Claim done only with command output (rule 5 in `CLAUDE.md`). Irreversible changes always ask for separate approval (`WORKFLOW.md`).
6. **Owner:** `Owner` (actions on servers, accounts, external services) or `Claude`.
7. **Ticket execution** follows `WORKFLOW.md`. Tasks run by worker/tester get `tickets/<ID>.md` from `tickets/_TEMPLATE.md`; this board stays the only list.

## Execution order
| # | Task | Owner | Why this order |
|---|---|---|---|
| 1 | P-03 App skeleton draft | Claude | Owner order 2026-11-27; icons and components of U-01 depend on it (D-12) |

## Tasks
Group by track when the board grows (for example Security, Tests, Product, Hygiene, Deploy). ID prefix = track letter.
| ID | Task | Owner | Status | Blocked by | Done criteria |
|---|---|---|---|---|---|
| P-02 | Study: EPSS indicators, what an OPD data manager actually does, and a general statistical foundation (`docs/research/epss-foundation.md`); input for P-01 | Claude | In progress | - | Owner agrees or rejects each hypothesis in the study; gaps in its section 6 are closed or recorded |
| P-03 | Draft the app skeleton (journey, courses, session anatomy, fun learning concept, interaction catalogue) in `docs/research/app-skeleton-draft.md`; owner agrees or rejects each part; agreed parts go to `PRD.md` via P-01 | Claude | Waiting decision | - | Every question in the draft's section 8 has an owner answer recorded |
| U-01 | 3-mockup gate (W-10): Canva and open-source assets per D-10, then `designer` builds `references/mockups/option-{1,2,3}.html` for the learning path (FR-02) and the work-case session (FR-03), verified at `1440x900` and `390x844`; owner picks; `designer` locks `DESIGN.md` | Claude | Blocked | P-03 | Three option files and screenshots exist; owner choice recorded; `DESIGN.md` shows `Status: Locked` |
| P-01 | Rediscuss the PRD with the owner: sign-in method, certificates or JP, and the feature list of the first version (`PRD.md` section 7, questions 1 to 3) | Owner | Waiting decision | - | `PRD.md` section 4 lists the agreed requirements and section 7 no longer holds questions 1 to 3 |

## Inbox (not triaged; do not execute)
- **Rebuild the application code** (D-05): `src/`, `public/`, and `e2e/` come from the rejected sessions; replace them through tickets after P-01 and the 3-mockup gate. Each removal is checked with the three YAGNI questions (W-02).
- **E2E timeout:** 2026-11-27 `npm run test:e2e` gave 13 passed, 1 failed: `[desktop-edge] e2e/foundation.spec.ts:182` timed out after 30000 ms on the first `page.goto("/")`. Not rerun; may be a cold dev-server compile. Impact: the E2E suite is not a reliable gate yet.
- **Existing tests not proven genuine** (W-01): 57 Vitest tests and 14 E2E tests exist; none were audited by mutation at setup. Mostly superseded by the rebuild.
- **Leftover folders in `_wt/`:** four empty folders from old worktrees (`P-02b-app`, `R-01-app`, `R-03-app`, `R-05-app`) remain, holding only `.next/node_modules/pg-*` link entries and no files; removal was blocked at setup. Harmless for `tools/wt.sh` (different IDs), but clutter.
- **Agent Vault use:** `C:\Z_Hamdan\Agent Vault` was emptied on 2026-11-27 at the owner's request; the owner wants to use a vault again. How it is used (protocol, who writes to it) is not decided and is not in any document yet.

## Done log
Newest first: date, ID, one line, commit.
- 2026-11-27 · U-01 (part) · three mockups built; owner chose the colour and background direction of option 1 (D-12) · `721a26b`
