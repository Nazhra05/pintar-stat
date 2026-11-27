# CLAUDE.md: PINTAR-STAT

Short on purpose. Details live in the documents it points to; do not copy them here.
Last verified: 2026-11-27. **New session or after compact: read `HANDOFF.md` first.** Status numbers (test counts, versions) are not written here; take them from command output.

## What this is
PINTAR-STAT is a standalone Progressive Web App that supports sectoral statistics coaching in Solok Selatan Regency through learning based on Fun Theory ("Professional Gamification"). It is for OPD data managers and BPS Coaches. Its direct goal is the data and statistics awareness and basic competence of OPD staff, which also counters loss of knowledge when staff rotate; the regency's Statistical Development Index (IPS) is long-term context, with no numeric target (`PRD.md` section 1). It is developed and deployed on its own, with no integration target for now (D-04).

| Repo alias | Path | Stack | Working branch |
|---|---|---|---|
| app | . | Next.js (App Router, TypeScript, npm), Tailwind CSS, Motion, PostgreSQL + Drizzle ORM, Vitest + Playwright (Microsoft Edge) | main |

Source of truth for names (tables, columns, routes, types): Drizzle schema `src/infrastructure/db/schema.ts`, domain entities in `src/domain/`, requirements in `PRD.md`. The current application code is marked for rebuild (D-05); a name found there is a fact about today's code, not a requirement.

## How to work with me (owner: single developer)
1. **Discussion vs execution.** Default is discussion: when I ask, discuss, or compare, answer only and do not change files. Execute only after a clear work order. Unsure? Ask in one sentence.
2. **Clear, reversible tasks: do them, do not ask for approval per step.** Approval only for what cannot be undone: see "Still needs owner approval" in `WORKFLOW.md`. In the router flow, merging into the working branch and pushing is done by the router itself (W-06).
3. **Change only what was asked.** Report other findings, do not act on them. **Replace** old code, do not stack a new version beside it; delete what becomes dead. **YAGNI:** every line needs a real user today (a requirement in `PRD.md` or a caller in the code); no features, abstractions, options, or fallbacks "for later". The same question applies when reviewing existing code (W-02).
4. **Do not invent** table, column, function, file names, or numbers. Verify them in the source of truth above and in the code.
5. **Verify through tools, not reports.** Claim "done" or "passing" only with output of a command just run (skill `verification-before-completion`). Agent reports and old documents are not evidence. Do not weaken or skip tests to make them pass. **Existing tests are not assumed genuine (W-01).** For each change: (a) prove red-green: a new test must fail on the code before the fix; (b) for authorization or security logic, run a mutation check (break the check briefly, the test must fail), then restore and compare with the backup; (c) clean up test leftovers; (d) run the full suite at the end. Text, docs, or config changes without logic need no new test, only the relevant suite.
6. **Do not commit or push unless asked**, except the router in the ticket flow (W-06). Conventional Commits, subject max 72 characters. Check `git status` first; do not touch local changes outside the task.
7. **Concise summaries for me in plain language (max 8 to 10 lines)**: always write `<ID> (<short title>)` instead of a bare ID (`T-xx`, `FR-xx`, `D-xx`). State what changed, the risk, and what decision you need from me (no command log dumps or long file lists). If a UI change was not checked in a browser, say so.
8. Language: reply to me in Bahasa Indonesia, following "Terms" below. Code, identifiers, comments, commits, and documents in English. No em dashes in documents.

## Terms
Applies to replies, reports, and documents written in a language other than English. Keep all workflow terms and all standard software engineering terms in English (never translate them into stiff local equivalents): ticket, task, worktree, branch, commit, merge, push, router, scoper, designer, worker, tester, reviewer, guard, verify, Inbox, Allow, done criteria, blocked by, the status values (`Ready`, `In progress`, `Planned`, `Met`, `Locked`, and so on), PRD, IDs (`FR-01`, `W-01`, `D-01`, `REF-01`), section names (for example "Execution order"), and technical software and UI terms such as endpoint, route, middleware, payload, request, response, query, schema, migration, index, state, props, component, hook, context, render, build, bundle, lint, type-check, runtime, auth, session, token, mock, mockup, viewport, layout, density, assertion, regression, and refactor. Project terms agreed with the owner:

| Use | Do not mix with |
|---|---|
| OPD | dinas, instansi daerah |
| LTI | plugin Moodle |
| microlearning | pembelajaran mikro |
| badge | lencana |
| leaderboard | papan peringkat |
| Coach Dashboard | dasbor pelatih, dasbor pembina |
| Reward Vault | brankas hadiah |

## Commands (verified 2026-11-27)
- Install: `npm install` (lockfile present; worktrees use `npm ci --prefer-offline --no-audit --no-fund`)
- Create a safe `.env` (copies `.env.example` and writes a secret): `npm run env:init`
- Dev server: `npm run dev`
- DB: `npm run db:generate`, `npm run db:migrate`, `npm run db:seed` (not run at setup)
- Unit and DB integration tests (Vitest): `npm test` (2026-11-27: 8 files, 57 tests passed, exit 0; integration tests need the local PostgreSQL)
- Type-check: `npm run type-check` (2026-11-27: exit 0)
- Lint: `npm run lint` (2026-11-27: exit 0)
- E2E (Playwright, Microsoft Edge, `1440x900` and `390x844`, dev server on port 3100): `npm run test:e2e` (2026-11-27: 13 passed, 1 failed on a 30 s timeout, see `TODO.md` Inbox)
- Production build: `npm run build` (2026-11-27: exit 0)

## Proven pitfalls (do not re-guess)
Add an entry only after it has been proven by command output, with the date.
- **2026-11-27 (Windows, `agent-browser`):** Google Chrome is not installed (`C:\Program Files\Google\Chrome\Application\chrome.exe` does not exist). Run `agent-browser` with `--executable-path "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"` or set `AGENT_BROWSER_EXECUTABLE_PATH`.
- **2026-11-27 (npm):** the user-level `~/.npmrc` sets `legacy-peer-deps=true`, so peer dependencies (for example `vite` for Vitest) are not installed automatically and must be listed explicitly in `package.json`.
- **2026-11-27 (`env-guard` hook):** any Bash command whose text contains the env file name is blocked, even a heredoc writing harmless docs. Write such text with the Write tool instead.

## Skills
- In `.claude/skills/`: `verification-before-completion`, `systematic-debugging`, `test-driven-development`, `receiving-code-review`, `writing-plans`, `ui-design`. Reasons: `DECISIONS.md` W-08, W-10; license: `.claude/skills/NOTICE`.
- One hook only: `tools/env-guard.js` (PreToolUse, blocks `.env` access, D-07). No other hooks.
- TDD only for business logic (locations in `AGENTS.md`). UI design follows `DESIGN.md` and `ui-design` (3-mockup gate before UI tickets, 99.99% numerical fidelity, verified via `agent-browser`).
- Built-in review commands: `/code-review`, `/simplify`, `/security-review`.
- Do not add skills or hooks that force a ritual before every reply, or separate worktree or subagent skills; the ticket flow covers them (W-04, W-08).
- **Ticket flow (W-04):** splitting work into worktrees and subagents happens only through `WORKFLOW.md`, in a router session (terminal or desktop, see there). Outside that flow, subagents are created only when I ask. Rules 1 to 8 apply to every agent.

## Document map (read what the task needs, not everything)
`PRD.md` (what and why) · `DESIGN.md` (UI design system, 3-mockup gate, `references/`) · `WORKFLOW.md` (ticket flow) · `TODO.md` (the only work board) · `HANDOFF.md` (last session state, start here) · `DECISIONS.md` (decisions and what is waiting) · `AGENTS.md` (code and test rules for any agent) · `docs/kurikulum/README.md` (index of the official PSS/EPSS curriculum converted to Markdown) · `docs/PRD-v3.0-draft.md` (archived v3.0 draft, history only; its LMS integration parts no longer apply, D-04) · `C:\Z_Hamdan\Agent Vault\README.md` (cross-project memory outside the repo; only the router writes to it, D-15)
