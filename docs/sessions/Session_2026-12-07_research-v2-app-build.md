# Session Report: 2026-12-07 Research-Backed App Build (`feat/research-v2-app`)

Date: 2026-12-07  
Branch: `feat/research-v2-app` (branched from `main` `095f68d`, preserving prior UI safely on `main`)  
Session posture: Router Direct Execution (`D-29`, `D-30`) paused cleanly at owner quota/context boundary with 9 of 12 tickets completed and pushed, and `B-07` WIP preserved on disk.

## 1. Tickets Finished (9/12 Complete, All Pushed to `origin/feat/research-v2-app`)

| Ticket | Short Title | Risk Tier | Commit | Spawns / Retries (W-07) | Review Outcome |
|---|---|---|---|---|---|
| `B-05` | Canonical curriculum & 38-EPSS domain + `IP-05` validator | Tier 2 | `c0853e5` | 4 spawns (`tester`, `worker`, `reviewer`, fix `worker`; 1 review fix round) | 6 reviewer findings fixed & re-verified (`131` tests) |
| `B-06` | DB schema extension (`drizzle/0002`), seed, & offline store | Tier 2 | `ab3fde7` | 4 spawns (`tester`, `worker`, `reviewer`, fix `worker`; 1 review fix round) | 3 reviewer findings (numeric NIK, `undefined` canonicalization, checksum test) fixed (`144` tests) |
| `U-23` | App shell 4 SDI routes, `SdiWorkflowRibbon`, glossary, `FtFpFrFeedbackCard` | Tier 1 | `85e54bc` | 2 spawns (`worker`, `reviewer`; 0 retries) | `APPROVED` on first pass (`149` tests, build exit 0) |
| `U-24` | Adaptive `MOD-00` router (`IP-01`), `Tier 5` `JA-08`, & Beranda | Tier 1 | `ecaeb90` | 3 spawns (`worker`, `reviewer`, fix `worker`; 1 review fix round) | 1 blocking (`Tier 5` `/mulai` quiz gate) + 3 minor findings fixed (`160` tests, build exit 0) |
| `L-02` | `CaseWorkbench` (`IP-02` A/B/C) & `DefectSpotterLab` (`IP-03`) | Tier 1 | `0125030` | 3 spawns (`worker`, `reviewer`, fix `worker`; 1 review fix round) | 1 blocking (State B 5/5 completion guard) + 5 minor findings fixed (`169` tests, build exit 0) |
| `L-03` | `IP-04` `ROMANTIK`/`Gate 1` simulators & `MOD-01..02` runner | Tier 1 | `95bbe70` | 2 spawns (`worker`, `reviewer`; 0 retries) | `APPROVED` on first pass (`181` tests, build exit 0) |
| `L-04` | `MOD-03..04`, `/belajar` catalog, & legacy `kelas-0` cleanup | Tier 1 | `1aaf5b7` | 3 spawns (`worker`, `reviewer`, fix `worker`; 1 review fix round) | 1 blocking (`Tier 5` catalog track label) fixed; 40 dead legacy files deleted (`103` active tests, build exit 0) |
| `L-05` | Conditional `MOD-05` Survei/Big Data & `MOD-06` `SIMBATIK`/`N-2` | Tier 1 | `3d18338` | 2 spawns (`worker`, `reviewer`; 0 retries) | `APPROVED` on first pass (`117` tests, build exit 0) |
| `L-06` | Non-punitive `IP-06` Spaced Retrieval (24 drills) & `Tier 3A` Capstone | Tier 1 | `573b101` | 3 spawns (`worker`, `reviewer`, fix `worker`; 1 review fix round) | 2 blocking (DUE-tab feedback unmounting, retake status downgrade) fixed (`123` tests, build exit 0) |
| `B-07` | Offline `/alat-bantu` Job Aid Companion & `Tier 3B` Privacy Guard | Tier 2 | WIP on disk | 2 spawns (`tester` RED done; `worker` wrote all 10 files, stopped cleanly before verify at quota boundary) | Resume next session: `guard.sh`, `verify.sh`, Privacy Guard mutation check, Tier 2 `inherit` review |

## 2. Key Owner Decisions Logged
- Locked visual direction to `https://stormlikes.com/` and `references/Dashboard_Ref/Stormlikes.jpeg` with the **Progressive G2 Curve Rule**: circular base `border-radius` fallback outside `@supports`, with `corner-shape: squircle` + optical radius scaling strictly inside `@supports (corner-shape: squircle)` so non-G2 devices remain safe.
- Approved deleting the 6 superseded legacy `langkah-1..6.test.ts` files paired with dead `kelas-0` implementation files in `L-04` (per `WORKFLOW.md`).
- Approved appending `B-06` security/serialization lesson to Agent Vault `_INBOX.md` via `tools/vault.sh inbox`.

## 3. Inbox Findings Recorded in `TODO.md`
- `B-05`: `PHASE_09` decimal vs integer `domain_weight` notation; `PHASE_07` header `LO-01..LO-22` vs 19-LO table; Domain 1 `A / I` scope annotation; `ARCHITECTURE.md` `src/domain/` subfolder list update (`assessment/`, `job-aids/`, `readiness/`).
- `U-23`: `@deprecated` optional props on `Navbar`/`BottomBar` (cleaned from `page.tsx` in `U-24`); unused `title-pill.tsx`; non-G2 `.lui-ribbon-inner-radius` clamp & desktop right-edge `.lui-glossary-popover` check; redundant negative assertions in `nav-items.test.ts`.
- `U-24` & `L-04`: retained `opd-rank.ts` (`db.integration.test.ts`), `learner-path.ts`/`learner-path.test.ts` (`learner-progress.ts`), and `journey-scroller.tsx` (`dashboard.tsx`); legacy `e2e/beranda.spec.ts` queued for replacement in `U-26`.
- `L-05`: unused `EvidenGateVerdicts.hasLevel5Update` optional field in `simbatik-adjudicator.ts`.
- `L-06`: missing unfiltered `listAllSpacedRetrievalItems` helper in `learning-repository.ts`; `5+5` vs `4+6` per-defect split in `capstone-3a.ts`; Vault inbox candidate (pin just-submitted items in filtered queues until dismissed).

## 4. Remaining Queue for Next Session
1. **`B-07`** (Tier 2): verify 10 WIP files on disk -> run `tester` mutation check on `privacy-guard.ts` -> Tier 2 `inherit` `reviewer` -> commit & push.
2. **`U-25`** (Tier 2): `/kesiapan` (`n >= 3` masking + mutation check + verbatim `DEC-008` banner + Coaching Clinic agenda) & `/saya` offline `.json` sync.
3. **`U-26`** (Tier 1): Playwright Microsoft Edge E2E (`1440x900` & `390x844`), `<= 5 MB` offline PWA budget, `WCAG 2.1 AA`, progressive G2 fallback check, and anti-pattern audit.
