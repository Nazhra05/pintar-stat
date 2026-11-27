# AGENTS.md: PINTAR-STAT

Full working rules are in `CLAUDE.md`. This file holds only the code rules that apply to any agent.

## Anti-bloat
1. Write only what was asked. No extra UI elements, speculative features, custom event listeners, or state nobody asked for.
2. No premature abstraction: no single-use wrapper functions, single-use subcomponents, or `variant` props not used in more than one real place.

## Tests
3. Focus on business logic. Test locations: `src/**/*.test.ts` (Vitest unit tests; `*.integration.test.ts` files need the local PostgreSQL) and `e2e/**/*.spec.ts` (Playwright, Microsoft Edge, `1440x900` and `390x844`).
4. No negative tests for features or labels that were removed (for example asserting that a deleted text is absent).
5. No brittle UI-rendering tests that only snapshot markup.

## Documents
6. Read only the documents relevant to the task (map in `CLAUDE.md`). No duty to read all of them or to report skills in every reply; mention a skill or document only when it affected the result.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

