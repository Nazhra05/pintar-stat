# Session 2026-11-27: Beranda build (router)

Owner order: "Lanjutkan pekerjaan dan selesaikan tampilan beranda".

## Tickets
- U-07 (title badge without frame, D-24): done, `c0e4c05`. Designer removed the seal frame and the large badge; router fixed the leftover line in `references/assets/SOURCES.md`.
- B-04 (development data): done, `f120574`. Tables `courses`, `course_steps`, `step_completions`; seed of Kelas 0 with 7 Langkah, 10 OPDs, 12 dummy agents; dev states via `npm run db:seed -- <state>`; learner path and OPD rank queries. Tester mutation audit (6 mutations, 2 survivors killed by new tests); reviewer fix round (stale dummy timestamps, `Asia/Jakarta` boundary test).
- U-06 (sidebar shell and bottom bar): done, `12a97ec`. Split from the old U-06 by the router (W-07). Reviewer fix round: sticky sidebar (`overflow:clip`, `DESIGN.md` 3.4), narrow title pill, emblem fallback removed, `aria-hidden` initials, OPD name clamp.
- U-08 (Beranda content): done, `9ae3746`. Paused at 90% 5-hour usage, resumed after the reset on the owner's order; reviewer fix round (mobile title 20px, decorative node images, heading order, rank and greeting assertions with red proof). localhost:3000 serves the new Beranda.

## Decisions (router, provisional, in the `TODO.md` Inbox)
Routes `/belajar`, `/pustaka`, `/peringkat`, `/saya`, path link `/belajar/kelas-<n>#langkah-<n>`; greeting "back after a while" after 7 days, time-of-day greeting in `Asia/Jakarta`; OPD rank placeholder formula (completions this month per registered agent).

## Inbox findings
Vitest integration files share one DB; title emblem mapped by name; sticky sidebar ends with the frame; U-08 content wording (duplicate sentence at `course-done`, invented secondary line and alt texts); dead code needing the owner (`src/domain/dashboard/`, `src/domain/mascot/`, `public/mascots/`).

## Cost
- Spawns: U-07 designer 1; B-04 scoper 1, worker 2, tester 1, reviewer 1; U-06 scoper 1, worker 2, reviewer 1; U-08 worker 2, reviewer 1. No cut-off runs.
- Subagent tokens (completion notices): designer 85,130; scoper 30,687 and 43,237; workers 47,724, 32,112, 68,373, 36,700, 79,954, 46,625; tester 32,646; reviewers 45,123, 64,902, and 70,072.
- Router session cost from `.claude/usage.json`: USD 8.09 at the pause (5-hour usage 90%); see the end figure below.
- Router session cost at session end: USD 9.83; 5-hour usage 5 percent (new window), 7-day 32 percent; context 20 percent.
