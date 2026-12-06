# HANDOFF: state of the last session

Updated: 2026-12-06. Single requirement reference: `PRD.md` v5.2 (`D-21`, `D-22`, `D-31`).

## Current state (verified 2026-12-06)
- **Rive cleanup & Beranda lock completed:** removed superseded Rive artifacts (`public/learning/`, `public/rive/`, `tools/rive/`) and unused `@rive-app/react-canvas` from `package.json`/`package-lock.json`, and re-locked `upcoming` Beranda cards (`<article>`, `cursor: default`, subtle `Terkunci` + padlock badge).
- **Round 2 `first-time-user-review` executed and archived:** ran all 5 isolated black-box personas sequentially via Vercel `agent-browser` v0.43.0 + Microsoft Edge (`280` screenshots, gitignored via `reports/**/screenshots/`) with `KNOWN_WIP_CONSTRAINTS` and DB reset between personas. All 5 reports and `execution-summary.md` live in `reports/first-time-user-review/round-2/` (**0 Critical** across all 5 personas, down from 3 Critical in Round 1).
- **Round 2 Major and related Minor findings remediated across Beranda & Kelas 0 (Langkah 1 to 6):**
  - **Beranda & Shell:** reframed Kelas 0 title (`Alur Kerja Data OPD & Satu Data`) and description with explicit Statistik Sektoral & Satu Data Indonesia (SDI) context, replaced passive bell icon with calendar-clock period icon, added mobile `Saya` title badge, and fixed directional-neutral completion copy (`di daftar ini`).
  - **BPS domain & pedagogy accuracy:** corrected SDI-to-GSBPM provenance wording + Stage 3 OPD-vs-Walidata bridge note (Step 1 S5 & Step 6 S7), replaced `"persetujuan teknis"` with methodological recommendation + interactive `4 Prinsip SDI` glosses (Step 2), made Step 3 S6 side-by-side with explicit ROMANTIK vs Metadata scope for Kompromin vs Survei, eliminated spoiler badges and binary compliance prompts across Steps 1-5 (including neutral idle Year-2 cycle diagram on Step 5 S4 and neutral file previews on Step 5 S3), added inline Pandu greeting on Step 1 S1, and promoted `"Meja Kerja Saya"` to dedicated Screen 6 of 7 (6 upstream + downstream tasks) carrying personal phases forward to Screen 7 Kompas Pustaka.
  - **Mobile (`390x844`) & UI consistency:** added automatic scroll-to-top on screen changes + compact `L1`-`L6` mobile step tag in `LessonTopbar`, made Step 2 mobile active-card banner non-occluding (`position: static`), fixed Step 4 S4 mobile spreadsheet horizontal clipping, eliminated mid-word phase breaks on Step 6 S5 (`1440x900` and `390x844`), fit Step 6 S7 `"Selesai Kelas 0"` completely above the desktop `1440x900` fold (with mobile detail drawer right below the compass), and unified `TUGAS OPD` strips, amber pending pills, hover vs selected yellow states, and post-solve submit button hiding.
- **Last verified (2026-12-06):** `npm run type-check`, `npm run lint`, `npm test` (10 files, 111 tests), `npm run db:seed` (`rahmiCompletions: 0`), and `npm run build` all exited 0.
- **Worktrees:** `_wt/preview-beranda-kertas` (`10c04c0`).

## Workflow & pitfalls
- **Direct Execution (`D-29`, `D-30`):** preferred for sequential/iterative work on `main`. Run heavy npm commands (`type-check`, `lint`, `test`, `build`) sequentially on Windows.
- **Windows `agent-browser`:** pass `--executable-path "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"` (or `AGENT_BROWSER_EXECUTABLE_PATH`); host multi-step sessions in an `IsDaemon: true` PowerShell process so browser state survives across CLI calls. Quote `"@eN"` refs in PowerShell (`@e11` unquoted is treated as a splatting variable).
- **Owner UI rules:** screen terms `Kelas` and `Langkah`; zero middots (`·`) in UI text; zero em dashes in docs; zero `"OPD-mu"`.

## Next step (start here)
1. **Next feature track (`P-07`):** agree build order and implement `/pustaka` (saved Takeaway Cards from Kelas 0), `/belajar`, `/peringkat`, and `/saya` so global navigation and post-completion links are live.
2. **Optional Round 3 / E2E restoration (`U-12`):** restore Playwright E2E suite for Beranda + Kelas 0 and clean up old worktree `_wt/preview-beranda-kertas` once no longer needed.

## Browser verification status
- Visually checked in Edge (`1440x900` & `390x844`) after Round 2 fixes: Beranda desktop, Langkah 1 S1 desktop (Pandu avatar), Langkah 2 S2 mobile (scroll reset + non-occluding banner), Langkah 4 S1 & S4 mobile (zero clipping), Langkah 5 S4 desktop (neutral idle diagram), Langkah 6 S5 desktop & mobile (zero mid-word wrap), Langkah 6 S6 desktop (`Meja Kerja Saya`), Langkah 6 S7 finale desktop (100% above fold) & mobile.
- Not re-screenshotted individually after Round 2 edits: Langkah 3 S3/S6 side-by-side comparison.
