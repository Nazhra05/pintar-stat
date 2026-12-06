# Interactive Learning Patterns, Feedback Engines, & Job Aid Workflows (`PHASE 09`)

Phase: `PHASE_09` (`Application-Oriented Digital Learning Translation Specifications`)  
Date: `2026-12-06`  
Scope: Eight (`8`) technology-agnostic interactive learning patterns (`IP-01`..`IP-08`) translating `PHASE_07` & `PHASE_08` (`MOD-00`..`06`, `JA-01`..`08`, `CASE-BANK-08`, `ASSESS-BANK-08`, `GUIDE-08`) into concrete application workflows, every one anchored to peer-reviewed `PHASE_05` evidence.

---

## Master Traceability Summary (`IP-01` to `IP-08`)

| Pattern ID | Digital Interaction Capability | Core `PHASE_08` & `PHASE_07` Anchor | Primary Pedagogical & Empirical Rationale (`PHASE_05` / `PHASE_06`) |
|---|---|---|---|
| **`IP-01`** | Adaptive Diagnostic Triage & *Expertise Reversal* Router | `MOD-00` (`5` Scenarios + `D-Alt-01..03`), `LO-01..02` | **Expertise Reversal Effect** (`Sweller`, `SRC-PED-06`), countering `F-06` rural-vs-metro mismatch & *rangkap tugas* waste. |
| **`IP-02`** | `4C/ID` Fading-Scaffold Case Workbench (*Worked -> Completion -> Audit*) | `CASE-BANK-08` (`6` Cross-OPD Cases), `MOD-01`..`06` | **`4C/ID` + Worked Example Fading** (`van Merrienboer`; `Kirschner et al. 2006`), **Meaningful Case Fiction** (`Sailer & Homner 2020` $g=0.49$). |
| **`IP-03`** | Interactive *Spreadsheet & Metadata Defect-Spotter* (*Click-to-Flag Lab*) | `MOD-02..04`, `JA-04..06`, `M-01, M-06..M-10` | **Part-Task Practice** (`4C/ID`), **Elaborative Interrogation** (`Dunlosky et al. 2013`), solving messy *kompromin* Excel & privacy breaches. |
| **`IP-04`** | Interactive `Quality Gate 1-3` & `ROMANTIK` Decision Simulator | `MOD-01, 03, 05`, `JA-01, JA-05`, `DEC-012`, `M-04, M-14` | **Procedural Information (`Gery EPSS`)** eliminating survey jargon overload (`DEC-009`) & quarantining `Modul 2 L507` erratum (`M-14`). |
| **`IP-05`** | Deterministic `FT + FP + FR` Diagnostic Feedback Engine | `ASSESS-BANK-08` (`All Keys`), `PHASE_07 Sec. 2` | **Feedback Intervention Theory (`Kluger & DeNisi 1996`)** & **Hattie & Timperley (`2007`, $d=0.79$)** banning `FS` ego praise. |
| **`IP-06`** | Non-Punitive Spaced Retrieval Scheduler (`Hari 0 / +7 / +21 / +60`) | `ASSESS-BANK-08` (`24` Spaced Drills), `MOD-01`..`06` | **Testing Effect** (`Adesope et al. 2017` $g=0.61$), **Spacing (`Cepeda et al. 2006`)**, **Interleaving** (`Dunlosky`), anti-`F-02` cramming. |
| **`IP-07`** | `SIMBATIK Eviden` & `N-2` Adjudication Simulator (`TPB` Defense Lab) | `MOD-06`, `Kasus 6`, `JA-07`, `M-13`, `SRC-EMP-10` | **Workplace Scenario Simulation (`Sitzmann 2011`; `Wouters et al. 2013`)** targeting `Level 2 -> 3` & `Level 3 -> 4/5` downgrades. |
| **`IP-08`** | Offline-First Searchable Job Aid Companion & `Tier 3B` Artifact Exporter | `JA-01`..`JA-08`, `GUIDE-08`, `PerLAN 6/2023` | **Gery EPSS (`SRC-PED-05`)**, **Anti-*Mutasi* Continuity (`F-07`)**, & structured **`70:20:10` Transfer** (`Blume et al. 2010`; `Johnson et al. 2018`). |

---

## Detailed Specification of Interaction Patterns (`IP-01` to `IP-08`)

### Pattern `IP-01`: Adaptive Diagnostic Triage & *Expertise Reversal* Router
1. **Trigger & User Flow:**
   - First-time learners (or post-*mutasi* replacements via `D-Alt-01..03`) complete a compact `10`-minute entry triage (`Role Selector [Tier 1-4] + Survey Activity Toggle [Yes/No] + Mutasi Handover Toggle + 5 Applied Decision Scenarios` from `MOD-00` / `ASSESS-BANK-08`).
   - Learners selecting **`Tier 5` (*Kepala OPD / Sekda*)** immediately skip diagnostics and open **`JA-08` Executive View** (zero quizzes, zero friction).
2. **Deterministic Routing Logic (`3` Pathways):**
   - **`Score < 60%` (`0-2` correct) OR `Post-Mutasi Novice`:** Unlocks full sequential scaffolding (`MOD-00 -> MOD-01 -> MOD-02 -> MOD-03 -> MOD-04`, plus `MOD-05` if survey active) defaulting to **State A Worked Examples** (`IP-02`).
   - **`Score 60-79%` (`3` correct):** Skips elementary role definitions; starts modules directly at **State B Completion Tasks** (`IP-02`) + routes to **`MOD-06` (`LO-15, LO-18`)** for `Tier 2` *Walidata Pendukung*.
   - **`Score >= 80%` (`4-5` correct):** Activates **Expertise Reversal Bypass**: unlocks all `MOD-01`..`04` modules as optional reference while highlighting the primary recommended path (**`MOD-06`** cross-OPD governance/audit lab + `JA-01`..`07` toolkit + optional `MOD-05` Big Data `5.3.3`).
3. **Misconception Telemetry Hook:** Each missed diagnostic scenario pre-flags its associated misconception (`M-01, M-02, M-03, M-06, M-10, M-13`) to prioritize personalized `IP-06` refresher cards later.
4. **Instructional Rationale:** Operationalizes **Expertise Reversal (`Sweller`, `SRC-PED-06`)** directly across `PHASE_02`'s wide dispersion (`Pemkab 1.66/2.25` vs advanced *Walidata/JF Statistisi*), conserving scarce *rangkap tugas* hours while protecting novices from cognitive overload (`Kirschner et al., 2006`).

---

### Pattern `IP-02`: `4C/ID` Fading-Scaffold Case Workbench (*Worked -> Completion -> Independent Audit*)
1. **Structural Principle:** Mirrors the exact `3` progressive support classes of `CASE-BANK-08` within one consistent dual-pane layout (*Left: Authentic Indonesian OPD Artifact Package; Right: Guided Inspection / Decision Workspace*).
2. **Three Interactive Scaffolding States:**
   - **State A (`Full Worked Example`: e.g., `Disdik Putus Sekolah` / `Dinsos` in `MOD-01`):** Learners step through `4` numbered inspection pins overlaid on a completed `Before -> After` dataset (`SDS` 5 components -> `Gate 1` -> `4.4` completeness -> `6.4` village suppression -> annual review log). Clicking each pin toggles the causal explanation (`why omitting late Korwil triggers M-06`) rather than passively scrolling static text.
   - **State B (`Completion Problem`: e.g., `Dinkes Hipertensi/Stunting`, `Distan Hibrida`):** ~`30%` of the template (`MS-Var`, `4.4` tracker, `ROMANTIK` decision) is pre-populated cleanly, while `5` broken elements require user repair using structured drop-downs, short-reason justifications, and an optional *"Open `JA-0x` Rule"* hint drawer.
   - **State C (`Independent Audit Sandbox`: e.g., `PUPR RTLH`, `Dinsos-Dukcapil`, `Tier 3A Capstone`):** Zero upfront hints. Learners act as *Walidata Diskominfo* or `TPI` reviewing a raw multi-defect dossier (`10` planted errors in `Tier 3A`), tagging EPSS indicator breaches (`1.1.1`..`5.3.3`), and drafting structured return notes (`Modul 1 Gambar 5`).
3. **Instructional Rationale:** Implements **`4C/ID` Learning Tasks (`van Merrienboer`, `SRC-PED-06`)** and **`Merrill's Demonstration -> Application`** (`SRC-PED-13`) using authentic OPD case fiction (`Sailer & Homner, 2020`, $g=0.49$) with zero tangential mascot lore (`Harp & Mayer, 1998`).

---

### Pattern `IP-03`: Interactive *Spreadsheet & Metadata Defect-Spotter* (*Click-to-Flag Dirty Data Lab*)
1. **Interaction Mechanics:**
   - Displays a simulated multi-tab OPD spreadsheet alongside a compact `MS-Var` snippet without requiring users to install Excel macros or write programming code.
   - **Planted Realistic Defects (`6` Core Lab Archetypes from `PHASE_06`):**
     1. *Merged 3-row title headers* & yellow subtotal rows (`1.3.1`, `M-07`);
     2. Combined `"Kecamatan / Desa"` or unit text mixed inside numeric cells `"14 ton"` (`1.3.1`, `JA-04`);
     3. Numeric `0` entered where `Puskesmas Anggrek` was `"BELUM LAPOR"` (`4.4`, `2.2.1`, `M-06`);
     4. Internal code `"PKM-01"` or `"KEC-PEM-09"` violating agency-wide Kemendagri-Wilkerstat / `Fasyankes` uniformity (`1.4.1`, `M-08`);
     5. Exposed `NIK` column OR `n = 1` rare child disability row at village granularity in an `"Open"` tab (`6.4`, `3.3.2`, `4.1.4`, `M-10`);
     6. `MS-Var` denominator formula mismatching actual spreadsheet numerator or unannotated methodology shift (`6.1.1`, `2.5.1`, `M-09`, `M-11`).
   - **Direct Manipulation Loop:** Learner clicks any suspect cell, header, or metadata field -> picks the violation tag (`Tidy Table`, `Unit Completeness 4.4`, `Reference Code 1.4.1`, `Disclosure Risk 6.4`, `Metadata Sync 6.1.1`) -> triggers `IP-05` diagnostic feedback -> clicks **"Preview Clean `CSV` Output"** to visually witness how fixing `3` flaws turns rejected clutter into `Portal SDI`-ingestible tidy data!
2. **Instructional Rationale:** Provides targeted **`4C/ID` Part-Task Practice** and **Elaborative Interrogation** (`Dunlosky et al., 2013`) directly targeting the highest-weight single-indicator EPSS losses (`1.1.1-1.4.1` = `28%`, `2.2.1`, `3.2.1`, `3.4.1`).

---

### Pattern `IP-04`: Interactive `Quality Gate 1-3` & `ROMANTIK` Regulatory Decision Simulator
1. **Sub-Pattern A (`ROMANTIK` Legal vs. Governance Branching Tree):**
   - Learner answers `3` fast yes/no activity attributes (`Uses statistical sampling?`, `Part of strategic RKPD/LPPD/PP 18/2016 metrics?`, `Checked existing data in INDAH?`).
   - System displays explicit two-part determination aligned strictly to `DEC-012`:
     - **Legal Rule (`PP 51/1999 Ps. 26(2)`):** Mandatory if *Survei*; not legally mandatory if pure *Kompromin* (`Modul 3 L586`).
     - **EPSS Governance Strategy (`PP 18/2016` & `5.2.1`):** Strongly recommended voluntary `ROMANTIK` filing for major *Kompromin* sets to unlock BPS methodology guidance and protect `3.96%` IPS (`5.2.1`).
2. **Sub-Pattern B (`Gate 1` Clean Tolerance Inspector):**
   - Interactive `Green / Yellow / Red` checklist explicitly presenting the corrected `Lampu Merah` stop-and-escalate action (`Sign-off Person` intervention) and flagging a side-by-side advisory note warning why `Modul 2 hal. 51 (L507)` contains a historical print copy-paste defect (`M-14`).
3. **Sub-Pattern C (*Survey Branch Only*, Conditional Sample & `RSE` Check Calculator in `MOD-05`):**
   - Hidden for *Kompromin*-only learners (`DEC-009` noise reduction!). Available inside `MOD-05` to let survey-running OPDs test verified `Yamane (1967)` / precision tradeoffs (`N, e -> n`, `SE -> RSE -> Reliability Flag: <=25% Safe | 25-50% Caution | >50% Unreliable`, verified against textbook standards without `Modul 3` OCR defects) and audit **`5` cumulative `5.3.3` Big Data readiness gates**.
4. **Instructional Rationale:** Operationalizes **Just-in-Time Procedural Support (`Gery EPSS`)**, shields 90% administrative-data staff from irrelevant survey math (`DEC-009`), and eliminates `M-04` and `M-14` regulatory traps.

---

### Pattern `IP-05`: Deterministic `FT + FP + FR` Diagnostic Feedback Engine
1. **Strict Schema Enforcement (No Free-Form Ego Praise):**
   Every formative, spaced-retrieval, and capstone assessment item renders feedback strictly from a three-field deterministic structure (`PHASE_07 Section 2`):
   - **Field 1 (`task_correction_ft`):** Exact verdict + named EPSS/statutory citation (`e.g., "Incorrect: entering 0 for Puskesmas Anggrek mixes non-reporting with verified true zero under GSBPM 4.4, violating 2.2.1 & 2.5.1."`).
   - **Field 2 (`process_guidance_fp`):** Concrete diagnostic rule + Job Aid step (`e.g., "Execute Gate 2 Step 2 in JA-05: separate unit_status = BELUM_LAPOR from numeric values before summing."`).
   - **Field 3 (`self_regulation_fr`):** Reflective prompt pointing to the learner's real OPD desk file (`e.g., "Check your unit's latest Excel summary: which column prevents missing sub-units from defaulting to zero?"`).
2. **Prohibited Schema Validation Rule:** Authoring/validation validators MUST reject any feedback object containing blank `FP`/`FR` fields, comparative peer rankings, or `Self (FS)` praise tokens (*"Smart!"*, *"Champion!"*, *"Top 10%!"*).
3. **Instructional Rationale:** Prevents **`>33%` feedback performance harm** documented by `Kluger & DeNisi (1996)` (`SRC-PED-11`) while targeting the **`d = 0.79`** cognitive/process feedback ceiling established by `Hattie & Timperley (2007)` (`SRC-PED-12`).

---

### Pattern `IP-06`: Non-Punitive Spaced Retrieval Scheduler (`Hari 0 / +7 / +21 / +60`)
1. **Operational Mechanics:**
   - Schedules the **`24` applied scenario drills (`ASSESS-BANK-08`)** across four waves anchored to the learner's completion timestamp:
     - **Wave 1 (`Hari 0`):** `12` immediate applied checks interleaved across active modules (`H0-01`..`12`).
     - **Wave 2 (`Hari +7`):** `4` short-lag workplace checks (`SDS`, `ROMANTIK`, `Tidy CSV`, `4.4 NA rule`).
     - **Wave 3 (`Hari +21`, pre-*Coaching Clinic*):** `4` medium-lag checks (`Wilkerstat`, `n=1` privacy, `Gate 1 Lampu Merah`, `SOP Revisi Data`).
     - **Wave 4 (`Hari +60`, pre-EPSS cycle):** `4` cross-domain synthesis checks (`6.1.1 sync`, `minimal 1 (satu) kali dalam setahun` Domain 2, `4.2.1 vs 4.2.2`, `5.1.3` user-service rule).
   - **Interleaving Logic (`Dunlosky et al., 2013`):** Refresher queues deliberately mix *Kompromin* vs *Survei* and *Production* vs *Privacy* items rather than grouping identical rules back-to-back, sharpening discrimination.
   - **Adaptive Error Re-Queue:** Any item missed at `Hari +7` or `+21` automatically re-enters the next wave paired with its `JA-0x` quick card.
2. **Anti-*Rangkap Tugas* Non-Punitive Rule:** Missing a scheduled day **never** resets progress, locks content, or triggers shame notifications; cards wait silently in a light `"Pending Refresh (2 mins)"` tray accessible offline.
3. **Instructional Rationale:** Captures **`g = 0.61`** retrieval gains (`Adesope et al., 2017`) and **`317`-study spacing gains** (`Cepeda et al., 2006`) while countering massed 1-sitting *"20 JP tick-box"* forgetting (`F-02`, `SRC-PED-29`).

---

### Pattern `IP-07`: `SIMBATIK Eviden` & `N-2` Adjudication Simulator (`TPB` Defense Lab, `MOD-06`)
1. **Target Tiers:** `Tier 2` (*Walidata Pendukung*), `Tier 3` (*Diskominfo Walidata*), `Tier 4` (*TPI / Forum SDI*).
2. **Simulation Flow (Mirrors `Kasus 6` & `MOD-06`):**
   - **Part 1 (`N-2` Portfolio Curation Check):** Learner inspects `3` candidate OPD activities (*e.g., current-year unfinished survey `t`, completed `t-2` stunting compilation, completed `t-1` administrative trade report*), selects `2` compliant `N-2` candidates per `PerBPS 3/2022` & Pemda `<2.6 vs >=2.6` rules, and filters out ineligible in-progress activities.
   - **Part 2 (`Audit the Claim` Eviden Judge):** System presents a Pemda self-assessment claim (`e.g., 2.2.1 Level 4` or `4.2.1 Level 4` or `5.3.3 Level 3`) + `3` uploaded PDF/doc mock stubs. Learner judges realistic **`TPB` score (`Level 1`..`Level 5`)** across `3` verification gates:
     - *Gate A (Rule):* Agency-wide binding decree exists? (`Level 3` floor)
     - *Gate B (Implementation):* Concrete activity-level execution logs exist (accounting for *mutasi* turnover on `4.2.1`, `3`-step receipt+code+output on `5.2.1`, all `5` criteria on `5.3.3`)?
     - *Gate C (Review & Update):* Formal documented review **`minimal 1 (satu) kali dalam setahun`** (`Level 4`) + implemented follow-up update (`Level 5`)?
   - **Part 3 (`TPB` Interview Prep Cards):** Interactive Q&A practice preparing *TPI/Walidata* spokespersons to defend `4.3.2 Forum SDI`, `4.3.4` verification returns, and honest self-scoring rather than risking `TPB` downgrades (`SRC-EMP-10`, `M-13`).
3. **Instructional Rationale:** Targets workplace simulation gains (`Sitzmann, 2011`; `Wouters et al., 2013`) directly at `PHASE_02`'s #1 institutional bottleneck: systematic `TPI -> TPB` self-assessment inflation downgrades (`M-13`).

---

### Pattern `IP-08`: Searchable Offline-First Job Aid Companion & `Tier 3B` Artifact Exporter
1. **Dual Access Mode (In-Course & Standalone Point-of-Work):**
   - Accessible from a single persistent toolbar icon (`Alat Bantu Kerja / Job Aids`) even for users who have already completed modules (`Gery EPSS`), operating **100% offline** in cached storage:
   - **Fast Filterable Lookup:** Filter `38` EPSS indicators (`JA-07`) by Domain (`D1-D5`), Weight (`highest IPS impact first: 7.00% D1 singles`), Role (`Tier 1-4`), or *Eviden Needed for Level 3 vs 4 vs 5*.
   - **Interactive Guided Form Builders (Zero Vendor Lock-In Exports):**
     - `JA-02` `5`-Component `SDS` Builder -> exports clean `Markdown / PDF / CSV` ready for `INDAH` / `KUC-USDS`.
     - `JA-03` `MS-Keg (9) / MS-Var (12) / MS-Ind (14)` Metadata Sheet + Turnover Continuity Fields -> exports printable sheet.
     - `JA-01` **10-Minute *Mutasi* Handover Passport** -> exports signed/dated folder & schedule checklist (`GUIDE-08 Bagian 4`).
     - **`Tier 3B` Workplace Micro-Artifact Packager:** Bundles learner's own anonymized OPD artifacts (`SDS + Metadata + Tidy CSV Check + Gate 2-3 & 6.4 Privacy Sign-Off + ARC/Reviu Plan`), runs a pre-submission self-check mirroring the `20`-point rubric (`Criteria 4 Privacy Fail-Safe`), and generates a standardized **Coaching Clinic & `BKPSDM` `20 JP` (`70:20:10`) Submission Dossier** (`PerLAN 6/2023`, `DEC-014`).
2. **Instructional Rationale:** Bridges formal `10%` learning into structured `20%` *Coaching Clinics* and `70%` workplace practice (`PerLAN 6/2023`; `Johnson et al., 2018`; `Blume et al., 2010`), ensuring OPD capacity remains stored inside durable templates rather than departing staff memory (`F-07`, `Gery EPSS`).
