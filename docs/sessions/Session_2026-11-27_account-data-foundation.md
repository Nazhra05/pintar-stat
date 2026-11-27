# Session 2026-11-27: account data foundation

Router session (terminal). Owner direction: stop polishing mockups and content first; build the database and one dev account, then build features in the app and see them on localhost. Course content grows step by step.

## Tickets finished
- **B-01 Account data foundation** (`a3bf9f1`): schema now has only `opds` and `users` (no role, no password, no login; D-17). Concept Lab back end removed (owner approved; old tests removed first in `fc30afe`). Fresh migration baseline. Idempotent seed: 1 OPD (`diskominfo-solsel`) and the dev account Pandu with zero progress. Local dev DB reset by the router before the ticket.
- **B-02 Beranda reads the dev account** (`fa64151`): `/` renders at request time and shows "Halo, Pandu!" with the OPD name. Checked in Edge at `1440x900` and `390x844`.

## Decisions
- **D-18:** compact only at 50% context or more, not per ticket pair. Router profile got ten read and export Canva MCP tools, because its `tools:` list blocked all MCP tools (the real reason A-01 could not run in earlier router sessions).

## Inbox findings
- Dead domain code after F-01 and B-01: `src/domain/dashboard/`, `src/domain/mascot/mascot-manifest.ts`.
- B-01 reviewer minor notes: hardcoded seed summary; FK test does not check the error code.
- Stale test counts in `CLAUDE.md` "Commands".

## Lessons
- The router took "kerjakan B-01" literally and stopped after one ticket; the owner expects the queue to run on (W-06).
- The router told the owner to run `db:migrate` and `db:seed`; it should run such reversible local steps itself.
- "Open a new session for Canva" was repeated without checking the cause; the cause was the router `tools:` allowlist.

## Cost
| Agent | Ticket | Tokens | Spawns |
|---|---|---|---|
| scoper | B-01 | 50,196 | 1 |
| worker | B-01 | 29,536 | 1 |
| reviewer (sonnet) | B-01 | 33,049 | 1 |
| scoper | B-02 | 27,199 | 1 |
| worker | B-02 | 30,684 | 1 |
| reviewer (sonnet) | B-02 | 28,936 | 1 |

No cut-off runs. Session cost from `.claude/usage.json`: USD 2.93 at the time of writing; context 10%.

## Next
A-01 in a new router session: first check that the Canva tools are visible, then fetch the three character videos and review the two character designs.
