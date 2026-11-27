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
| 1 | B-04 Development data for Beranda | Claude | Beranda's path and OPD card need data; provisional data agreed (D-23); dispatch `scoper` first |
| 2 | U-06 Sidebar shell and mobile bottom bar (Beranda part 1) | Claude | After B-04 (profile shows the title); split from the old U-06 so each part fits one worker (W-07) |
| 3 | U-08 Beranda content: greeting, Langkah path card, OPD card (Beranda part 2) | Claude | After U-06 (same files: `page.tsx`, `globals.css`) |

## Tasks
Group by track when the board grows (for example Security, Tests, Product, Hygiene, Deploy). ID prefix = track letter.
| ID | Task | Owner | Status | Blocked by | Done criteria |
|---|---|---|---|---|---|
| P-02 | Study: EPSS indicators, what an OPD data manager actually does, and a general statistical foundation (`docs/research/epss-foundation.md`); input for P-01 | Claude | In progress | - | Owner agrees or rejects each hypothesis in the study; gaps in its section 6 are closed or recorded |
| U-01 | Close the design gate (D-14): `designer` locks `DESIGN.md` from `references/mockups/option-1.html` as a living direction and draws custom SVG icons (8 GSBPM phases, states) into `references/assets/icons/` | Claude | Done | - | `DESIGN.md` shows `Status: Locked`; icon files exist and are viewed in a browser |
| F-01 | Rebuild the UI foundation in `src/` from the locked `DESIGN.md`: tokens, fonts, background, layout shell; remove the old UI it replaces (D-05, W-02) | Claude | Done | - | `npm run type-check`, `npm run lint`, `npm run build` exit 0; shell checked at `1440x900` and `390x844` |
| F-02 | (Replaced by D-17) GSBPM journey map as home content | Claude | Dropped | - | - |
| F-03 | (Replaced by D-17) Story session 1 on the old first journey | Claude | Dropped | - | - |
| P-04 | Course 0 "Kenapa Data Perlu Diurus" in depth: session list, roles of the official mascots, size (`docs/research/app-architecture-draft.md` sections 6 and 7) | Owner | Done | - | Owner agrees section 6 and answers section 7 |
| U-02 | `designer` builds low-fidelity wireframes (grey boxes, no visual style) of Beranda, Belajar (course chain, Course 0 path with cerita and bekal nodes, Course 1 locked icon), Pustaka, Peringkat (OPD and Individu tabs, dummy data) at 1440x900 and 390x844 into `references/wireframes/` | Claude | Done | - | HTML files and screenshots exist and are viewed in a browser; owner reviews |
| A-01 | In the owner's Canva projects, fetch the three character videos (Pandu, Susi, Tani) and review the two character designs; save under `references/brand/canva-karakter/` and record sources in `references/assets/SOURCES.md` | Claude | Done | - | Files exist and are viewed; sources recorded |
| B-01 | Replace the old schema with a minimal `opds` + `users` schema (no role, no password, no login; D-17), remove the Concept Lab tables and code that depend on them (owner approved 2026-11-27), fresh migration, idempotent seed of 1 OPD "Dinas Kominfo Solok Selatan" and 1 dev user "Pandu" with zero progress | Claude | Done | - | `npm test`, `npm run type-check`, `npm run lint`, `npm run build` exit 0; `db:migrate` and `db:seed` run twice on the local DB leave exactly 1 OPD and 1 user |
| B-02 | Beranda reads the dev account from the database (no session, no login; local development only) and the greeting shows its name | Claude | Done | - | Verify suite exit 0; greeting checked in a browser at `1440x900` and `390x844` |
| B-03 | Rename the dev account from "Pandu" to "Rahmi" (name and email) in the seed and its tests; the local DB keeps exactly 1 user (D-19) | Claude | Done | - | Verify suite exit 0; `db:seed` twice leaves 1 user named Rahmi |
| U-03 | Beranda for a new learner, option C (D-19): Pandu speaks the hook of cerita 1 with answer buttons, short Course 0 map (7 cerita, 6 bekal, first node "Mulai di sini"), Course 1 locked icon; no ranking yet, no mascot image (art route open) | Claude | Done | - | Verify suite exit 0; checked in a browser at `1440x900` and `390x844`; owner judges |
| P-05 | Script of Course 0 cerita 1 "Satu angka, dua versi" (Situasi, Coba, Kenapa, Bawa ke kerja) and its bekal "Data dan Statistik" as a document in `docs/content/` for owner review; draft in `docs/content/course-0/cerita-1.md`; parked until the course discussion (D-21) | Claude | Waiting decision | - | Owner agrees the script |
| U-04 | Beranda on the agreed wireframe and the Laws of UX (D-20): (a) `designer` adds the UX checklist to `DESIGN.md` and builds a Beranda mockup for a new learner at both viewports; (b) owner sees it; (c) worker replaces the U-03 Beranda to match it; step (a) done, (b) and (c) dropped by D-21 | Claude | Dropped | - | Mockup screenshots viewed by the owner; then verify suite exit 0 and `/` matches the mockup at `1440x900` and `390x844` |
| U-05 | `designer` folds the D-22 pending note into `DESIGN.md` (sidebar shell replacing the top bar in 4.1, no mascot on Beranda, components: title badge, horizontal Langkah path, OPD card, Kelas-finished moment, mobile bottom navigation); text only, no mockups (D-21); widened 2026-11-27 to own SVG icons (navigation, Langkah nodes, OPD emblem, title badge frame and 9 emblems) | Claude | Done | - | `DESIGN.md` sections 4.1 and 4.2 match D-22 and the pending note is removed |
| B-04 | Development data for Beranda: provisional introduction Kelas with its Langkah and dummy OPDs with a monthly rank, seeded for local development only (D-23) | Claude | In progress | - | `db:seed` twice gives the same data; verify suite exit 0 |
| U-07 | `designer` applies D-24: remove the large title badge beside the greeting and the seal frame everywhere (`DESIGN.md` 4.5 greeting, title badge, celebration moment; `references/assets/icons/preview.html` and its two screenshots); delete `title-frame.svg` (W-02); emblems shown without a frame; no mockups | Claude | Done | - | `DESIGN.md` and the preview show no seal frame and no large badge beside the greeting; viewed in Edge at both viewports |
| U-06 | Sidebar shell and mobile bottom bar per `DESIGN.md` 4.1 and 4.5 (FR-09): replaces the top bar; profile with name and title pill (`tickets/U-06.md`) | Claude | Blocked | B-04 | Verify suite exit 0; checked in a browser at `1440x900` and `390x844` |
| U-08 | Beranda content per `PRD.md` FR-10, FR-11 and `DESIGN.md` 4.5: greeting, Langkah path card, OPD card; replaces the U-03 Beranda and removes what becomes dead (W-02) (`tickets/U-08.md`) | Claude | Blocked | U-06 | Verify suite exit 0; checked in a browser at `1440x900` and `390x844` for each dev state; owner judges on localhost |
| P-07 | Agree the build order of the `PRD.md` v5.1 features with the owner | Owner | Waiting decision | - | Execution order in this file lists the first build tickets |
| P-06 | Discuss Beranda content with the owner, one question at a time, derived from `PRD.md` v5 | Owner | Done | - | Beranda requirement agreed and written into `PRD.md` |
| P-01 | Rediscuss the PRD with the owner: sign-in method, certificates or JP, and the feature list of the first version (`PRD.md` section 7, questions 1 to 3) | Owner | Done | - | `PRD.md` section 4 lists the agreed requirements and section 7 no longer holds questions 1 to 3 |

## Inbox (not triaged; do not execute)
- **Router decisions for Beranda, provisional (2026-11-27):** routes `/belajar`, `/pustaka`, `/peringkat`, `/saya` (404 until built) and the path link `/belajar/kelas-<n>#langkah-<n>`; greeting "back after a while" after 7 days and "Selamat pagi/siang/sore/malam" by the hour in `Asia/Jakarta`; first word of the full name. Owner may change any of them (wording is content).
- **Beranda parts with no data yet:** the pending-approval OPD card (FR-06 has no approval data) and the Kelas-finished celebration (needs a record of the celebrated title; Langkah completion happens on the Kelas page, not built). Build with FR-06 and the Kelas page.
- **Dead code needing the owner (W-02):** `src/domain/dashboard/` and `src/domain/mascot/` have no caller (only their own tests); `public/mascots/` (17 PNGs) is used only by the mascot manifest. Deleting tests and bulk deletes need the owner (`WORKFLOW.md`). Ask after U-08.
- **U-05 open points for the owner:** title descriptions and greeting sentences are drafts (content); second breakpoint at 1119px where the right column drops below the path; REF-15 marked replaced by D-22; optional grey emblem of the next title at the end of the Langkah path (not built). Ask when U-06 is reviewed.
- **U-07 open points for the owner:** at `390x844` only about 22 characters of the greeting fit one line, so the drafts "Senang kamu kembali, Rahmi.", "Kelas baru menunggumu, Rahmi.", and "Kelas berikutnya sedang disiapkan." wrap to 2 lines (`DESIGN.md` 4.5 now allows 2 lines on mobile); the Kelas-finished celebration keeps a thin yellow ring that pulses and fades within 400ms (not a frame); 96px emblem size added for the celebration only. Ask when U-06 is reviewed.
- **`.agents/` folder:** appeared untracked on 2026-11-27 21:19 with copies of the project skills; not created by the ticket flow (like `.codex/`). Left alone; owner to say whether it is his.
- **Code behind PRD v5 (D-21):** `/` still renders the rejected U-03 Beranda (Course 0 path, answer links to a missing route); the top bar has only "Belajar". Replace when Beranda and the build order are agreed (W-02: remove what becomes dead, for example `src/content/course-0.ts` if the course path leaves Beranda).
- **Beranda review notes (U-03, superseded by U-04):** the white 24px "Perjalananmu" heading is weak on the light sky on mobile (allowed by `DESIGN.md` 3.6 item 3, but low contrast); the lock icon renders at 40px, not one of the 24/32/48/64 sizes of `DESIGN.md` 4.3; the left column on desktop is empty below the Pandu card; the answer links lead to a 404 until the cerita 1 route exists. Owner judges.
- **E2E cannot run on the main checkout while `next dev` runs there:** 2026-11-27 Playwright `webServer` failed with "Another next dev server is already running" (PID 8000, port 3000). Next 16 allows one dev server per project folder. Worktree E2E is unaffected. Impact: post-merge E2E on `main` needs the owner's dev server stopped.
- **`DESIGN.md` behind D-17 and D-19:** 4.1 and 4.2 still say no mascot on home, and the nav list (Belajar, Capaian OPD, Bantuan) predates the five menus of D-17. Update at the next design ticket.
- **Mascot art route (D-19):** the Canva exports are references only. Decide how app art for mascots and courses is produced before any session needs images. Owner decision.
- **Favicon colour:** `src/app/icon.svg` still fills with the old `#0093DD`; outside F-01 Allow. Small hygiene ticket.
- **Unused Tailwind colour mappings:** `src/app/globals.css` `@theme inline` maps 24 `--color-*` tokens and `--font-display`/`--font-body` that nothing uses yet (F-01 reviewer). Drop or start using them in F-02 (W-02).
- **Wordmark 20px white on the sky (mobile):** `DESIGN.md` 4.1 locks it, but 3.6 item 3 says text under 24px never sits on the sky. Design tension to settle in a later visual tweak.
- **Dead domain code after F-01 and B-01:** `src/domain/dashboard/` (view model of the removed dashboard, imports only curriculum) and `src/domain/mascot/mascot-manifest.ts` (reads `public/mascots`) have no UI caller (B-01 scoper, 2026-11-27). Check with W-02 when Beranda is built.
- **Stale test counts in `CLAUDE.md`:** "Commands" still says 8 files, 57 tests; after B-01 and B-02 `npm test` gives 6 files, 29 tests and E2E 4 passed (2026-11-27). `CLAUDE.md` says status numbers belong in command output, so drop or refresh them.
- **B-01 review notes (minor):** `src/infrastructure/db/seed-data.ts:29` returns a hardcoded `{ opds: 1, users: 1 }` instead of counting; `db.integration.test.ts:42` FK test uses `.rejects.toThrow()` without checking the FK error code 23503. Fix when the seed or test is next touched.
- **Concept Lab back end without UI after F-01:** removed in B-01 (`a3bf9f1`); keep this line only as history until the next board cleanup. F-01 removes the old `/lab` route and dashboard (owner approved 2026-11-27); `src/app/api/concept-labs/progress/route.ts`, `src/domain/` concept-lab and mascot manifest code, the schema, and `src/infrastructure/db/concept-lab-repository.integration.test.ts` stay without a UI caller. Decide with W-02 when saved progress (FR-05, sign-in) is designed.
- **Rebuild the application code** (D-05): `src/`, `public/`, and `e2e/` come from the rejected sessions; replace them through tickets after P-01 and the 3-mockup gate. Each removal is checked with the three YAGNI questions (W-02).
- **E2E timeout:** seen again twice on 2026-11-27 in U-03 (first test of the run, `page.goto` 30 s, machine busy; rerun 14 passed in 54 s). Earlier: `npm run test:e2e` gave 13 passed, 1 failed: `[desktop-edge] e2e/foundation.spec.ts:182` timed out after 30000 ms on the first `page.goto("/")`. Not rerun; may be a cold dev-server compile. Impact: the E2E suite is not a reliable gate yet.
- **Existing tests not proven genuine** (W-01): 57 Vitest tests and 14 E2E tests exist; none were audited by mutation at setup. Mostly superseded by the rebuild.
- **Leftover folders in `_wt/`:** four empty folders from old worktrees (`P-02b-app`, `R-01-app`, `R-03-app`, `R-05-app`) remain, holding only `.next/node_modules/pg-*` link entries and no files; removal was blocked at setup. Harmless for `tools/wt.sh` (different IDs), but clutter.

## Done log
Newest first: date, ID, one line, commit.
- 2026-11-27 · U-07 · seal frame removed everywhere and no large badge beside the greeting (D-24); `title-frame.svg` deleted; preview checked by the router in both screenshots · this commit
- 2026-11-27 · U-05 · Beranda design system: 22 own SVG icons (navigation, Langkah, OPD emblem, title seal and 9 emblems), `DESIGN.md` 4.1 sidebar shell and 4.5 components; checked in Edge at both viewports · this commit
- 2026-11-27 · P-06 · Beranda agreed one question at a time (D-22); 9 Kelas with 9 titles; screen terms Kelas and Langkah; `PRD.md` v5.1 · this commit
- 2026-11-27 · P-01 · framework rebuilt with the owner one question at a time; `PRD.md` v5 is the single reference (D-21); old drafts archived · this commit
- 2026-11-27 · U-04 (part) · Laws of UX studied (Agent Vault `design/laws-of-ux.md`), UX checklist in `DESIGN.md` section 6 · `96c504e`
- 2026-11-27 · U-03 · Beranda for a new learner (option C): Pandu speaks the hook of cerita 1 with answer links, Course 0 map of 7 cerita, Course 1 locked; checked in Edge at both viewports · `c97c866`
- 2026-11-27 · P-05 (draft) · script of cerita 1 and its bekal written for owner review · `542b4c4`
- 2026-11-27 · B-03 · dev account renamed from Pandu to Rahmi (Pandu is the mascot); local DB holds 1 user · `e5e246c`
- 2026-11-27 · A-01 · one 10 s clip per character (Susi, Tani, Pandu) exported from Canva; both character designs reviewed in `references/brand/canva-karakter/README.md`; sources recorded · this commit
- 2026-11-27 · B-02 · `/` renders at request time and greets the dev account from the database ("Halo, Pandu!" with the OPD name); checked in Edge at both viewports · `fa64151`
- 2026-11-27 · B-01 · schema now only `opds` + `users`; seed gives 1 OPD (Diskominfo Solok Selatan) and dev account Pandu with zero progress; Concept Lab back end removed · `a3bf9f1`
- 2026-11-27 · U-02 · wireframes of six screens; owner: good enough · `8571b4c`
- 2026-11-27 · P-04 · Course 0 session list and mascot roles agreed (Pandu colleague and guide, Susi head of division, Tani health centre officer) · this commit
- 2026-11-27 · P-04 (part) · app architecture agreed: menus, course chain, Course 0 first (D-17); F-02 and F-03 dropped · this commit
- 2026-11-27 · F-01 · UI foundation rebuilt from the locked design (tokens, Baloo 2 + Nunito, sky backdrop, top bar, greeting); old dashboard and Concept Lab UI removed; date chip and hero mascot dropped after owner review (D-16) · `93b3b9b`
- 2026-11-27 · U-01 · `DESIGN.md` locked from option 1 (living direction, D-14); 12 custom SVG icons in `references/assets/icons/`, preview checked in Edge at both viewports · this commit
- 2026-11-27 · D-15 · Agent Vault filled with distilled project knowledge, lessons, and playbooks; protocol in its `README.md` · this commit
- 2026-11-27 · P-03 · app skeleton agreed: GSBPM backbone, first journey "Kenalan dengan GSBPM" (D-13, FR-05) · this commit
- 2026-11-27 · U-01 (part) · three mockups built; owner chose the colour and background direction of option 1 (D-12) · `721a26b`
