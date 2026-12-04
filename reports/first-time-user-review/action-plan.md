# First-Time User Review: Action Plan and Execution Notes

Updated: 2026-12-04. Companion to `reports/first-time-user-review/execution-summary.md` and individual reviewer reports `01` through `05`.

## 1. Guiding Principle: Goal-First, Not Sequence-Locked

This remediation plan translates all five independent reviews (Critical, Major, Minor, and Enhancement findings) into concrete execution tracks.

**Core rule for execution:** Do not stay rigidly attached to the current screen-by-screen or step-by-step sequence if restructuring, replacing, splitting, or merging screens achieves the product's actual goal more effectively.

The non-negotiable anchor remains PINTAR-STAT's background and purpose (`PRD.md` v5.2 and `docs/curriculum-blueprint.md`):
- **Audience:** Busy OPD sectoral statistics agents in Kabupaten Solok Selatan for whom statistics is one duty among many, primarily working with administrative data compilation (Kompromin).
- **Direct goal:** Build practical awareness and a durable mental model of **what GSBPM is**, **how the 8 phases connect from upstream to downstream as a repeating cycle**, and **where everyday OPD work sits inside the Satu Data Indonesia (SDI) ecosystem**, without turning the experience into a text-heavy mandatory diklat.
- **Measurable success:** Used (low drop-off, friction-free desktop and mobile flow), Understood (genuine reasoning without keyword giveaways or premature jargon ambushes), and Useful (accurate mental map and job aids worth revisiting).

## 2. Diagnostic Answer: Can a First-Time User Recognize What GSBPM Is Today?

**Current state:** A first-time user who completes Steps 1 through 6 gains a strong *practical intuition* that data work follows ordered stages and feels impressed by the local OPD desk simulations. However, four specific breaks currently prevent a rock-solid, institutionally accurate recognition of GSBPM:

1. **Crosswalk inaccuracy (`P5-02`):** Step 1 Screen 5 and Step 6 Screen 6 nest Phase 8 (`Evaluasi`) inside SDI `"Penyebarluasan Data"` and blur internal OPD processing/analysis (Phases 5-6) with Diskominfo Walidata's `"Pemeriksaan Data"`.
2. **Phase 3 and Phase 4 blind spot (`P1-04`, `P2-03`, `P3-03`, `P5-07`):** Step 4 is titled `"Sebelum Data Dikumpulkan (Fase 1-4)"` even though Phase 4 is `Pengumpulan`, and Screen 5 quizzes Phase 4 (`pelatihan petugas` / `pengumpulan`) before learners have experienced a Phase 4 beat.
3. **Broken cycle mental model on Step 5 Screen 4 (`P1-06`, `P2-04`, `P3-05`, `P4-02`, `P5-08`):** The black `"RIVE"` splash box and abstract floating graphic break the single moment meant to prove that GSBPM is a repeating *cycle* (Phase 8 feeding Year 2 Phase 1), not a one-off linear checklist.
4. **Shallow transfer on several exercises (`P2-02`, `P3-02`, `P3-04`):** Verbatim keyword giveaways let learners pass early sorting screens by matching identical words rather than understanding roles, and Step 6 (`"Pekerjaan Saya Ada di Fase Mana?"`) ends with generic sorting cards rather than mapping the learner's own real OPD routine.

## 3. Scope Triage: In-Scope Remediation vs Deferred PRD Tracks

Before executing, separate findings caused by intentionally unbuilt MVP routes from real defects in Beranda and Class 0:

| Category | Findings | Execution Decision |
|---|---|---|
| **Unbuilt secondary routes** (`/belajar`, `/pustaka`, `/peringkat`, `/saya` returning 404) | `P1-01`, `P2-01`, `P3-01`, `P4-01`, `P5-01` | Full feature pages remain on their planned PRD track (`P-07` / `FR-08` / `FR-09`). **Immediate low-cost mitigation now:** keep completed Class 0 steps accessible/replayable on Beranda after finishing Step 6 instead of replacing Beranda with a dead `/belajar` CTA, and either show an inline Takeaway Card preview or clean in-app `"Segera Hadir"` state for unbuilt nav tabs until `P-07` ships. |
| **Temporary preview unlock** (`upcoming` cards clickable while labeled `Belum terbuka`) | `P1-05`, `P2-06`, `P3-06`, `P4-04`, `P5-09` | Intentional local preview unlock (`HANDOFF.md`). **Execution decision:** re-lock `upcoming` cards cleanly before release (or explicitly badge preview mode when unlocked during owner testing) so visual state and clickability never contradict each other. |
| **Pre-signed-in demo account** (`Saya: Rahmi`) | `P1-09`, `P5-01` | Expected on local dev until `FR-06` (Google sign-in + OPD registration) is built. No change needed inside Class 0 remediation. |

## 4. Opportunities to Rethink Sequence (Not Strictly Tied to Current Flow)

Instead of only patching microcopy inside the existing screen structure, consider these higher-leverage structural changes during execution:

1. **Replace redundant Step 1 Screen 3 instead of keeping filler (`P2-05`, `P3-07`, `P1-08`):**
   - Today Screen 3 repeats Screen 2's exact four Posyandu cards with no new transfer.
   - *Execution move:* Either swap Screen 3 to a fresh OPD domain (e.g., school/Dapodik or agricultural aid data) OR turn Screen 3 into a quick consequence diagnostic so every screen in Step 1 teaches something distinct.
   - Pair this with sharper numbers on Screen 1 (change `35` vs `35` to an unmistakable mismatch like `35` vs `48` when inconsistent Posyandu definitions are summed blindly).
2. **Re-balance Step 4 so Phases 1, 2, 3, and 4 all get earned intuition (`P1-04`, `P2-03`, `P3-03`, `P5-07`):**
   - Rename Step 4 to `"Paruh Awal Peta: Persiapan hingga Pengumpulan (Fase 1-4)"`.
   - Rework Screen 1 so learners inspect/orient across Phases 1-4 before being tested on subtle boundary errors.
   - Replace Screen 3's obvious "turn both switches on" Perancangan gate with a realistic trade-off or missing-component check (e.g., spotting what is missing before sending a template out, with plain-Indonesian gloss for `ROMANTIK`).
   - Add a crisp 1-decision Phase 4 (`Pengumpulan`: aligning unit collectors before data entry) interaction *before* Screen 5's root-cause detective, even if that adjusts the screen count inside Step 4 (e.g., 6 to 7 lightweight screens, or merging Screens 1 and 2).
3. **Replace Step 5 Screen 4's Rive toggle with an interactive Year 1 -> Year 2 loop (`P1-06`, `P2-04`, `P3-05`, `P4-02`, `P5-08`):**
   - Remove the watermarked Rive asset (resolving the `HANDOFF.md` watermark open decision cleanly) and build a crisp, responsive SVG/Motion cycle diagram with clear directional arrows.
   - Upgrade the mechanic from a single obvious on/off toggle to a 1-click routing decision: take a concrete Year-1 problem discovered in Phase 8 (`Evaluasi`) and route the fix back to the right Year-2 phase (e.g., Phase 1 or Phase 2) to watch the Year-2 error disappear.
4. **Make Step 6 genuinely answer `"Pekerjaan Saya Ada di Fase Mana?"` (`P3-04`, `P1-07`):**
   - Keep the standout progressive-narrowing 8-phase GSBPM compass on Screens 1-4 (adding at least one unassisted two-step compass turn).
   - Rethink Screen 5 from generic sorting cards into a personal OPD desk check-in: let the learner tap 2 to 3 tasks they actually do in their office (e.g., `"Rekap Excel dari Puskesmas/Nagari"`, `"Cek angka ganda sebelum kirim ke Diskominfo"`, `"Kirim file tabel ke Portal Data"`) and watch them light up on the 8-phase compass so the learner leaves with a personal "this is where MY work lives in GSBPM" map.
5. **Offer direct Step-to-Step continuity (`P1-07`, `P2-07`, `P4-10`):**
   - On the final Takeaway Card of Steps 1 through 5, provide `"Lanjut ke Langkah Berikutnya"` as the primary CTA alongside a subtle `"Kembali ke Beranda"` link so motivated learners flow smoothly across Class 0 without 5 forced homepage round-trips.

## 5. Phased Execution Tracks (Covering Every Major and Minor Finding)

Execute in four sequential tracks (Direct Execution on `main` per `D-30`, verifying each track with unit tests, `type-check`, `lint`, and real browser desktop + mobile checks before moving to the next):

### Track 1: Domain Accuracy & GSBPM Mental Model Integrity
*Goal: Guarantee that every statistical concept, crosswalk, and local Solok Selatan term taught in Class 0 is 100% accurate before polishing visuals.*

- **Fix SDI -> GSBPM Crosswalk (`P5-02`):** Update Step 1 Screen 5 and Step 6 Screen 6 so Phase 8 (`Evaluasi`) sits as a cycle-closing feedback arc returning to `Perencanaan Data` (not inside `Penyebarluasan Data`), and distinguish OPD internal processing/validation (Phases 5-6) from Walidata SDI verification (`Pemeriksaan Data`).
- **Fix Step 3 Jargon & `Dummy Table` Classification (`P1-03`, `P2-03`, `P3-03`, `P5-04`):**
  - Add 3-to-5-word plain-Indonesian subtitles under each circuit switch (`Kerangka Sampel`, `Dummy Table`, `Menghitung Penimbang`, etc.) so non-statisticians reason instead of guessing.
  - Replace the `1-6` switch numbering (or use letters/icons) so it never collides with GSBPM's `1-8` phase numbers.
  - Align wording across Step 3 Screens 4 & 6 and Step 4 Screen 4: describe `Dummy Table` accurately as an output table design, and `Template / Daftar Isian Rekap` as the Kompromin collection instrument.
  - Clarify that survey weighting applies only to sample-based surveys (`P5-10`).
- **Fix Step 4 Title & Phase 3/4 Sequencing (`P1-04`, `P2-03`, `P3-03`, `P5-07`):**
  - Rename Step 4 to `"Paruh Awal Peta: Persiapan hingga Pengumpulan (Fase 1-4)"`.
  - Add a plain-Indonesian Phase 4 (`Pengumpulan`) teaching beat prior to Screen 5's detective case, and spell out `ROMANTIK` on first use (`P1-08`, `P5-10`).
- **Enrich Step 2 SDI Ecosystem Accuracy (`P3-08`, `P5-05`):**
  - Briefly surface the 4 Prinsip SDI (`Standar Data`, `Metadata`, `Interoperabilitas`, `Kode Referensi`) as compact visual pills and note Bappeda's convening role in Forum SDI (confirm local Kabupaten Solok Selatan Perbup wording with owner before locking).
  - Introduce `Forum SDI` and `Daftar Data` inside active screens rather than dropping them cold in the closing summary.
- **Local Solok Selatan Realism & Copy Hygiene (`P1-08`, `P5-06`, `P5-10`):**
  - Confirm with owner whether `"nagari"` replaces `"desa"` across Solok Selatan scenarios and whether `"Tingkat Kemiskinan / PDRB Daerah"` is more accurate than `"Inflasi Daerah"` for Kabupaten Solok Selatan.
  - Replace generic `"Kec. A / B / C"` in Step 1 with real Solok Selatan subdistricts (matching Steps 4-6), fix `"yg"` -> `"yang"`, clean duplicate `"Seragam Definisi seragam"`, replace raw ASCII `"->"` with proper arrows (`→`), gloss `"metadata"` and `"disclosure control"` in plain Indonesian on first mention, and add a 1-line note on confirming outliers with the source unit during Phase 5 editing.

### Track 2: Pedagogy Tightening & Active Reasoning Upgrade
*Goal: Eliminate word-matching shortcuts and make every screen feel like real adult discovery.*

- **Remove Verbatim Keyword Giveaways (`P1-08`, `P2-02`, `P3-02`, `P5-09`):**
  - Rewrite prompts/cards in Step 1 Screen 4, Step 2 Screens 1, 2, 3, and 4, and Step 3 triage cards so cues describe *real office situations* instead of echoing exact button labels (`"data mentah"`, `"statistik"`, `"BPS"`, `"Diskominfo"`, `"survei"`).
- **Eliminate Low-Decision / Repetitive Beats (`P2-05`, `P3-05`, `P3-07`, `P3-10`):**
  - Upgrade Step 1 Screen 1 numerical contrast (`35` vs `48`) and replace duplicate Screen 3.
  - Upgrade Step 4 Screen 3 from an obvious dual-switch toggle to a meaningful Perancangan check.
  - Upgrade Step 6 Screen 5 into personal OPD task mapping (`P3-04`) and ensure at least one unassisted two-step compass classification.
- **Warm Up Guide Presence (`P3-09`):** Give Pandu a 1-line warm introduction on Step 1 Screen 1 so the guide icon feels intentional rather than unexplained.

### Track 3: Visual Cycle Replacement & Mobile (`390x844`) Responsiveness
*Goal: Make every interactive screen effortless on a civil servant's smartphone as well as an office desktop.*

- **Replace Step 5 Screen 4 Rive Canvas (`P1-06`, `P2-04`, `P3-05`, `P4-02`, `P5-08`):**
  - Replace `public/learning/gsbpm-cycle.riv` with a crisp, fast-loading SVG + Motion Year 1 -> Year 2 cycle diagram (zero black splash, zero watermark, clear directional arrows, standard lime-green primary CTA styling).
- **Fix Mobile (`390x844`) Split-Attention Stacking (`P4-03`):**
  - Step 2 Screens 2 & 4: pin the active card being placed (compact sticky bar or compact top tray) so mobile users see the card while tapping destination buckets.
  - Step 5 Screen 1: place the live-rescaling bar chart *above* (or sticky beside) the clickable data table on mobile so learners immediately spot the spike and watch it rescale live on every tap.
  - Step 1 Screen 5: display tapped phase details directly below the tapped chip/card (or in a compact bottom sheet) instead of far below the fold.
- **Fix Mobile Legibility & Desktop Fold Clipping (`P1-07`, `P2-07`, `P4-08`, `P4-09`):**
  - Fix mid-word wrap `"Pembanguna / n"` on Step 4 mobile phase buttons.
  - Increase label legibility on Step 3 Screen 3's mobile circuit diagram (e.g., stacked horizontal cards or cleaner zoomable mobile circuit layout).
  - Tighten Step 6 Screen 6 vertical rhythm so `"Selesai Kelas 0"` sits cleanly above the desktop `1440x900` fold, and make primary mobile CTAs full-width where appropriate (`P4-10`).

### Track 4: Beranda Clarity, Learning Shell Navigation & Cross-Step Consistency
*Goal: Make the first 10 seconds on Beranda welcoming and keep navigation predictable across all 6 steps.*

- **Beranda First-Impression Framing (`P1-02`, `P2-07`, `P3-06`, `P5-03`):**
  - Add visible `"BPS Kabupaten Solok Selatan"` institutional context and a 1-sentence everyday OPD benefit + time estimate (e.g., `"~15 menit, 6 langkah singkat"`) before or alongside `"GSBPM"`, expanding GSBPM in plain Indonesian on first sight.
  - Soften Step 3's homepage card title (`"Dua Jalur Data: Rekap Rutin (Kompromin) vs Survei"`) so unfamiliar acronyms do not intimidate first-time visitors.
- **Beranda Visual State Truthfulness (`P1-05`, `P1-09`, `P2-06`, `P4-04`, `P4-06`, `P4-10`):**
  - Fix the initial progress bar so `"0 dari 6 Langkah selesai"` visually shows 0% filled (not a pre-filled green segment).
  - Show unmistakable checkmark badges on completed step cards, and align card lock visuals (`Belum terbuka`) with real navigation rules once preview unlock is removed.
  - Replace the persistent green-dot bell icon for the passive monthly countdown with a calmer period pill/icon, and replace external-link `↗` arrows on internal CTAs with `→`.
  - **Completion guard (until `/belajar` and `/pustaka` launch):** When all 6 steps are complete, keep the Class 0 step list visible/replayable beneath a `"Kelas 0 Selesai - Gelar Melek Data"` banner and avoid sending users into a raw 404 page (`P1-01`, `P2-01`, `P3-01`, `P4-01`, `P5-01`).
- **Learning Shell Orientation & Cross-Step Consistency (`P4-05`, `P4-07`, `P4-09`):**
  - Show the active step context (e.g., `"Kelas 0 · Langkah 3"` without middot per owner UI rule -> `"Kelas 0 - Langkah 3"` or stacked compact label) and a clear backward-screen chevron in the lesson header so learners can review a prior screen without exiting to Beranda.
  - Standardize across Steps 1 to 6: `TUGAS OPD` badge/header treatment, disabled button contrast, strict semantic color boundaries (error red vs neutral waiting state), single phase numbering in Step 4, consistent compass placement in Step 6, pre-selected initial items on all interactive summary maps, and direct `"Lanjut Langkah Berikutnya"` flow.

## 6. Skill Refinement Before Round 2 Verification

Before running a follow-up `first-time-user-review` pass to verify the executed fixes:
1. Add an optional `KNOWN_WIP_CONSTRAINTS` input parameter to `.agents/skills/first-time-user-review/SKILL.md` (and pass it inside neutral `PRODUCT_CONTEXT`) so future runs can explicitly state: *"Only Beranda and Class 0 Steps 1-6 are under review; routes `/belajar`, `/pustaka`, `/peringkat`, `/saya` and sign-in are intentionally out of scope for this milestone."*
2. This prevents reviewers from spending Critical/Major slots on known unbuilt routes while keeping them sharp on GSBPM comprehension, domain precision, pedagogy, and desktop/mobile UI/UX.
3. Re-run the five-persona review after Tracks 1 through 4 are complete and verify specifically that:
   - All five personas confirm a first-time user can clearly explain and recognize all 8 GSBPM phases and their cyclical nature.
   - Zero mobile `390x844` layout or text-wrap defects remain.
   - Zero jargon ambushes or verbatim keyword giveaways remain.
