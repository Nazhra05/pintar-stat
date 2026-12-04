# HANDOFF: state of the last session

Updated: 2026-12-04. Single requirement reference: `PRD.md` v5.2 (`D-21`, `D-22`, `D-31`).

## Current state (verified 2026-12-04)
- **Reusable `first-time-user-review` skill built and executed:** `.agents/skills/first-time-user-review/` ran 5 independent black-box personas sequentially via Vercel `agent-browser` v0.43.0 + Microsoft Edge against `http://localhost:3000`. All 5 reports, `execution-summary.md`, and `action-plan.md` live in `reports/first-time-user-review/` (screenshots gitignored locally). Skill updated with optional `KNOWN_WIP_CONSTRAINTS` for Round 2.
- **Kelas 0 (Langkah 1 to 6) and Beranda remediated (Tracks 1 to 4 of `action-plan.md`):**
  - **Domain & GSBPM accuracy:** fixed SDI-to-GSBPM crosswalk (Phase 8 `Evaluasi` as cycle-closing bridge, Phases 5-6 as `Olah OPD & Pemeriksaan`), real Solok Selatan subdistricts & `"nagari"`, `4 Prinsip SDI` + Bappeda Forum SDI note, accurate `Dummy Table` wording + `A-F` circuit codes & plain subtitles, Step 4 renamed (`Persiapan hingga Pengumpulan`) with dedicated Screen 5 Phase 4 collector-briefing lab, Step 1 Screen 3 fresh school-room transfer + sharper Screen 1 contrast (`42?` vs `35`), Step 6 personal `"Meja Kerja Saya"` routine self-mapping, and verbatim keyword giveaways removed.
  - **Visual & mobile (`390x844`) fixes:** deleted `gsbpm-cycle-rive.tsx` and replaced Step 5 Screen 4 with a crisp SVG/Motion 3-option cycle engine (no black splash / Rive watermark), moved Step 5 Screen 1 live bar chart above table on mobile, added sticky active-card tray in `RoleBucketBoard`, fixed `"Pembanguna / n"` mobile wrap, and tightened Step 6 Screen 6 fold spacing.
  - **Navigation & Beranda:** added shared `LessonTopbar` (`Langkah N` context + `Sebelumnya` button), direct `"Lanjut Langkah berikutnya"` CTAs on Steps 1-5, `"BPS Kabupaten Solok Selatan"` framing + plain GSBPM copy + 0%-truthful progress bar + completion checkmarks + post-completion replay guard on Beranda (`completedCourse` in `learner-path.ts`), and removed passive bell unread dot.
- **Last verified (2026-12-04):** `npm run type-check`, `npm run lint`, `npm test` (10 files, 110 tests), `npm run db:seed`, and `npm run build` all exited 0.
- **Untracked/uncommitted leftovers intentionally kept for owner confirmation:** superseded Rive artifacts (`public/learning/`, `public/rive/`, `tools/rive/`) and unused `@rive-app/react-canvas` in `package.json`/`package-lock.json` (no longer imported in `src/`).
- **Worktrees:** `_wt/preview-beranda-kertas` (`10c04c0`).

## Workflow & pitfalls
- **Direct Execution (`D-29`, `D-30`):** preferred for sequential/iterative work on `main`. Run heavy npm commands (`type-check`, `lint`, `test`, `build`) sequentially on Windows.
- **Windows `agent-browser`:** pass `--executable-path "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"` (or `AGENT_BROWSER_EXECUTABLE_PATH`); host multi-step sessions in an `IsDaemon: true` PowerShell process so browser state survives across CLI calls.
- **Owner UI rules:** screen terms `Kelas` and `Langkah`; zero middots (`·`) in UI text; zero em dashes in docs; zero `"OPD-mu"`.

## Next step (start here)
1. **Owner check & Round 2 verification (optional):** inspect remediated Kelas 0 + Beranda on `localhost:3000` (or re-run `first-time-user-review` with `KNOWN_WIP_CONSTRAINTS` to verify all 5 personas).
2. **Cleanup & lock:** confirm removal of superseded Rive files/`@rive-app/react-canvas` and whether to re-lock `upcoming` Beranda cards.
3. **Next feature track (`P-07`):** build `/pustaka` (saved Takeaway Cards from Kelas 0), `/belajar`, `/peringkat`, and `/saya` so post-completion links are live.

## Browser verification status
- Visually checked in Edge (`1440x900` & `390x844`): Beranda, Langkah 1 Screen 1, Langkah 4 Screen 1 mobile, Langkah 5 Screen 1 mobile.
- Not yet visually screenshotted after Track 1-4 edits: Langkah 2, Langkah 3 Screen 3, Langkah 5 Screen 4 SVG cycle, and Langkah 6 Screen 5b/6.
