# Application-Oriented Digital Pedagogy Translation Specification (`PHASE 09`)

Phase: `PHASE_09` (`Application-Oriented Digital Learning Translation Specifications`)  
Date: `2026-12-06`  
Scope: Technology-agnostic translation of the `PHASE_07` (`4C/ID + Merrill`) curriculum architecture and `PHASE_08` standalone Indonesian educational suite into actionable digital learning specifications for regional sectoral statistics (`Statistik Sektoral`) staff and *Walidata / TPI* stakeholders.  
Anti-Bias Guarantee: Derived strictly from `PHASE_01`..`PHASE_08` evidence (`DEC-007`..`DEC-017`). Zero reliance on pre-existing excluded application specifications, legacy drafts, or source codebases.

---

## 1. Architectural Posture & Standalone Preservation Contract

### 1.1 Single Source of Truth (`SSOT`) Without Software Lock-In
Any digital learning system built from this specification serves strictly as an **interactive delivery, diagnostic adaptation, spaced-retrieval scheduling, and point-of-work support envelope** around the validated `PHASE_08` instructional suite (`MOD-00`..`MOD-06`, `JA-01`..`JA-08`, `CASE-BANK-08`, `ASSESS-BANK-08`, `GUIDE-08`).

### 1.2 Four Standalone Preservation Guarantees
1. **Complete Off-Platform Viability:** All core conceptual explanations, worked examples, case studies, `Job Aids`, and assessments in `PHASE_08` **remain self-contained and fully executable** in print, static PDF, offline Markdown, and face-to-face *Coaching Clinics* without requiring any web application or server connection (`DEC-016`, `DEC-017`).
2. **Zero Content Drift:** Interactive modules MUST consume versioned structural content records directly mapped to `PHASE_08` modules (`MOD-00`..`MOD-06`), `LO-01`..`LO-19`, `38` EPSS indicators (`1.1.1`..`5.3.3`), and `M-01`..`M-15` rather than creating simplified "app-only summaries" that drop statutory nuances (`DEC-012` *ROMANTIK* distinction, corrected `Gate 1` *Lampu Merah* tolerances, annual Domain 2 `minimal 1 (satu) kali dalam setahun` rule).
3. **Technology-Agnostic Boundaries:** Specifications define **functional learning behaviors, state transitions, validation rules, and data contracts** usable equally across a Progressive Web App, a regional `ASN Corpu` LMS plug-in, an offline desktop Electron/tablet package, or lightweight browser tools.
4. **Symmetric Exportability:** Every learner-generated output inside an interactive workspace (`SDS` draft, `MS-Var` sheet, `4.4` completeness log, `JA-01` handover passport, `Tier 3B` portfolio bundle) MUST export to standard open formats (`CSV`, `XLSX`, `PDF/Print`, `JSON`) matching offline `JA-01`..`JA-08` templates.

---

## 2. Evidence-Based Modality Allocation Matrix (*Digital vs. Offline Job Aid vs. Human Coaching*)

Because `PHASE_02` and `PHASE_05` prove that technology cannot substitute for supervisor support climate (`Blume et al., 2010`, $\rho = 0.27$), peer collaborative dialogue (`Wouters et al., 2013`), or structural regulatory mandates (`DEC-008`), responsibilities are strictly partitioned across three modalities:

| Functional Learning / Work Layer | Allocated Primary Modality | Concrete Components Assigned | Empirical Justification (`PHASE_05` & `PHASE_02`) |
|---|---|---|---|
| **1. Adaptive Routing, Interactive Defect Labs, & Spaced Reinforcement** | **Interactive Digital Application** | `MOD-00` adaptive diagnostic triage (`IP-01`); click-to-flag spreadsheet/metadata defect sandboxes (`IP-03`); branching `ROMANTIK` & `Gate 1-3` simulators (`IP-04`); `SIMBATIK` `N-2` adjudication (`IP-07`); instant **`FT+FP+FR`** diagnostic feedback (`IP-05`); low-friction `Hari 0/+7/+21/+60` spaced-retrieval queue (`IP-06`). | Automated placement prevents **Expertise Reversal** (`Sweller`, `SRC-PED-06`); immediate Task/Process (`FT+FP`) correction outperforms delayed marking (`Hattie & Timperley 2007`, $d=0.79$); interactive defect spotting operationalizes `Adesope et al. (2017)` retrieval practice ($g=0.61$) and `Cepeda et al. (2006)` spacing across annual cycles. |
| **2. Point-of-Work Templates, Anti-*Mutasi* Continuity, & Executive Briefs** | **Offline-First / Printable Job Aids (`JA-01`..`JA-08`)** *(Searchable offline inside app + 1-click PDF/Print)* | `JA-01` 10-minute *mutasi* handover card; `JA-02` 5-component `SDS` worksheet; `JA-03` `MS-Keg/Var/Ind` templates; `JA-04` tidy data & Kemendagri-Wilkerstat checklist; `JA-05` clean `Quality Gates` + 1-page `SOP Revisi Data`; `JA-06` `6.4 Disclosure Control` guide; `JA-07` `38`-indicator audit matrix; `JA-08` 2-page Executive Sponsor Brief. | **`Gery EPSS`** (`SRC-PED-05`) demonstrates rare bureaucratic procedures cannot be retained via unaided memory; `SRC-EMP-06/07` & `Modul 1 L825` require persistent *OPD-owned* artifacts that survive staff *mutasi*; `3T` connectivity instability (`SRC-PED-33`) prohibits cloud-only templates during submission deadlines. |
| **3. Open-Skill Judgment, Workplace Transfer, & Structural Advocacy** | **Human Coaching (*Walidata + BPS Pembina Data*) & Governance Forums** | `2` structured `90`-minute `Coaching Clinics` (`PerLAN 6/2023` `20%` social layer); live review of `Tier 3B` real OPD dataset bundles; **Forum SDI** cross-OPD sharing mediation (*Dinsos-Dukcapil* `4.3.2`); mock `TPB` interviews (`MOD-06`); leadership briefings deploying `JA-08` (*Perkada, APBD, ABK JF Statistisi*). | `Blume et al. (2010)` shows supervisor/work-climate support governs **open-skill transfer**; `Wouters et al. (2013)` proves simulation learning requires non-game collaborative follow-up; `Johnson et al. (2018)` (`SRC-PED-04`) proves `70:20:10` collapses without structured human coaching; structural authority gaps sit strictly outside software scope (`DEC-008`). |

---

## 3. Empirical Translation of *Fun Learning* and *Microlearning* (With Anti-Pattern Exclusions)

### 3.1 Re-Grounding *Fun Learning* Through Motivational & Cognitive Science
Commercial ed-tech frequently reduces *"Fun Learning"* to arbitrary point-badge-leaderboard wrappers modeled after viral marketing slogans (`DDB Stockholm / Volkswagen 2009`, `SRC-PED-14`). Peer-reviewed evidence proves those surface gimmicks backfire over multi-week public-sector deployments (`Deci, Koestner, & Ryan 1999`, $d=-0.40$; `Hanus & Fox 2015`; `Toda et al. 2018`; `Kluger & DeNisi 1996`).

A scientifically valid digital implementation therefore redefines **Mastery-Oriented *Fun Learning*** strictly around **`Self-Determination Theory (SDT)` (`SRC-PED-15`), `Theory of Gamified Learning` (`Landers 2014`, `SRC-PED-16`), and `Sailer & Homner (2020)` (`SRC-PED-17`)**:
1. **Competence Mastery Loop (Replacing Arbitrary XP):** Intrinsic satisfaction comes from *resolving realistic workplace pain fast*, such as clicking `3` messy Excel flaws and immediately previewing a clean `Portal SDI`-compliant `CSV`, or clearing a mock `TPB` verification check that previously caused an IPS score downgrade.
2. **Respectful Autonomy (`MOD-00` Bypass):** Experienced *Walidata* or *JF Statistisi* experience immediate relief when `>= 80%` diagnostic performance unlocks direct access to advanced `MOD-06` audit labs and point-of-work `JA-01`..`JA-07` tools without enduring remedial screens (`SDT` autonomy + `CLT` *Expertise Reversal*).
3. **Meaningful OPD Case Fiction (`Sailer & Homner 2020`):** Situational engagement relies on **authentic, relatable Indonesian OPD narratives** (*Dinas Pendidikan, Dinas Kesehatan, Dinas Pertanian, PUPR, Dinsos-Dukcapil, Diskominfo/TPI* in `CASE-BANK-08`), which `Sailer & Homner` verified as a decisive positive moderator ($g = 0.49$ cognitive) **without** triggering *Seductive Details* interference (`Harp & Mayer 1998`).
4. **Constructive Relatedness Without Shame:** Replacing public personal rankings with private self-mastery trackers and **unit-level readiness check-ins** linked to real *Coaching Clinics* (`Wouters et al., 2013` collaborative gain without social-comparison anxiety).

### 3.2 Re-Grounding *Microlearning* Inside a Whole-Task `4C/ID` Macro Spine
`Taylor & Hung (2022)` and `Sankaranarayanan et al. (2022/2023)` (`SRC-PED-25..27`) establish that isolated 3-minute micro-nuggets succeed at quick recall and mobile completion under busy schedules, yet **fail systematically** to build holistic mental models for multi-step workflows.

To capture the schedule-compatibility benefits of microlearning for time-scarce *rangkap tugas* OPD staff (`SRC-EMP-06`, `SRC-PED-31`) **without** mental-model fragmentation, the digital layer enforces a **"Zoomable Macro-to-Micro (`4C/ID`)" Rule**:
1. **Persistent Workflow Ribbon (`Macro Anchor`):** Every screen displays a lightweight `4`-stage *Satu Data Indonesia (Kompromin-first)* map (`Tahap 1 Perencanaan -> Tahap 2 Pengumpulan -> Tahap 3 Pemeriksaan & Privasi -> Tahap 4 Penyebarluasan & Reviu`), continuously lighting up the current sub-task and highlighting the two continuous rails (`Kualitas / Quality Gates` and `Metadata / INDAH`, derived from `GSBPM v5.2` Overarching Activities).
2. **Cohesive `5-12` Minute Micro-Sessions:** Each sub-unit inside `MOD-00`..`MOD-06` is packaged into self-contained `5-12` minute sessions structured consistently via Merrill's rhythm (`Masalah Nyata [1m] -> Contoh Terpandu [3m] -> Deteksi Cacat / Terapan [5m] -> Aksi JA [2m]`), allowing busy clerks to complete meaningful slices between office tasks while automatically aggregating upward toward `2 JP` regional `ASN Corpu` blocks (`PerLAN 10/2018`, `PerLAN 6/2023`).
3. **Zero Unanchored Flashcards:** Standalone definitions (`SDS`, `RSE`, `GSBPM`) never appear detached; clicking any glossary term opens it inside a slide-over drawer tied back to the active OPD table or metadata task.

### 3.3 Explicit Digital Anti-Pattern Exclusion Specification

| Prohibited Digital Feature / Anti-Pattern | Empirical Disconfirmation & Risk (`PHASE_05` & `PHASE_06`) | Mandatory Replacement Pattern in `PHASE_09` |
|---|---|---|
| **1. Public Individual Leaderboards & Peer Rank Alerts** | Induces status anxiety & shame in hierarchical ASN settings (`Bai et al. 2020`), drives point gaming (`Toda et al. 2018`), lowers intrinsic motivation & exam scores (`Hanus & Fox 2015`), and triggers FIT ego harm (`Kluger & DeNisi 1996`; `F-03`). | Private personal mastery checklist (`Done / Needs Review`) + non-ranked aggregate OPD readiness indicators for *Walidata* coaching support (`IP-08`). |
| **2. Punitive Daily Login Streaks & Countdown Badges** | OPD statistics tasks occur monthly, quarterly, or annually under heavy *rangkap tugas*; punishing irregular login cadence creates false stress, meaningless daily click-farming, and novelty collapse (`SRC-PED-18`, `22`). | Non-punitive milestone schedule tied to actual `Hari 0 / +7 / +21 / +60` retrieval intervals and SDI calendar cycles (`IP-06`). |
| **3. Decorative Mascot Lore, Confetti Storms, & Off-Topic Trivia** | **Seductive Details Effect** (`Harp & Mayer 1997, 1998`; `Rey 2012`; `Sundararajan & Adesope 2020`) steals scarce working memory from novice *pelaksana* and breeds cynicism (`F-05`). | Terse, realistic Indonesian OPD case fiction grounded strictly in causal data flaws (`IP-02`, `IP-03`). |
| **4. Passive *"20 JP Click-Through + 10-Item Recall Quiz"* Gates** | Fuels *"menggugurkan kewajiban 20 JP"* compliance (`SRC-PED-29`), illusion of competence (`Dunlosky et al. 2013`), and zero workplace transfer (`Blume et al. 2010`; `DEC-014`; `F-02`). | Gated progression requiring error-spotting verification (`Tier 3A >=75`) + real OPD dataset micro-artifact (`Tier 3B >=15/20`) linked to *Coaching Clinic* sign-off. |
| **5. Standalone Siloed Micro-Clips Lacking Workflow Spine** | Destroys schema coherence across `38` EPSS indicators and `4` SDI stages (`Taylor & Hung 2022`; `F-04`). | Persistent `4`-stage *Kompromin* macro ribbon anchoring every micro-session (`Section 3.2`). |
| **6. Ego-Focused `FS` Praise Feedback** | `"You're a Genius!"` shifts attention to the self (`Kluger & DeNisi 1996`, `>33%` harm rate; `Hattie & Timperley 2007` least effective tier). | Mandatory 3-slot **`FT + FP + FR`** explanatory feedback schema (`IP-05`). |

---

## 4. Role-Differentiated Digital Workspace Views (`Tier 1` to `Tier 5`)

To avoid interface clutter (*Extraneous Cognitive Load*, `CLT`) and honor `PHASE_07` role boundaries, the application dynamically configures the learner's home view upon diagnostic onboarding (`MOD-00`):

| Stakeholder Tier | Primary Digital Workspace Focus | Suppressed / Hidden Complexity (Noise Control) | Essential Export / Action Handoff |
|---|---|---|---|
| **`Tier 1`: OPD *Pengelola Data / Agen Statistik*** | `4`-Stage *Kompromin* Highway (`MOD-01`..`04`), Interactive Excel/Privacy Labs (`IP-03`), `Hari +7/+21/+60` Retrieval Cards, & `JA-01`..`JA-06` workspace templates. | Hides `MOD-05` survey sampling math unless OPD declares survey activity; suppresses complex `Pemda`-wide `TPI` adjudication politics (`MOD-06`). | Export `Tier 3B` dataset clean-up bundle + `JA-01` *Mutasi* Handover Passport. |
| **`Tier 2`: OPD *Walidata Pendukung*** (`Subbag Program`) | `Tier 1` verification view + internal Quality Gate sign-off checklist (`Gate 1-3`), `MOD-06` unit-level evidence organizer (`JA-07`), & *mutasi* handover registry (`GUIDE-08`). | Auto-skips elementary Excel typing tutorials when `MOD-00 >= 80%`. | Generate internal OPD verification return notes (`Modul 1 Gambar 5`). |
| **`Tier 3`: Central *Walidata* (`Diskominfo`)** | `MOD-00` diagnostic bypass into **Cross-OPD Standardization & Metadata QA (`MOD-01, 03, 04`)**, `MOD-06` full governance/coaching labs (`4.3.4`), & non-ranked OPD readiness queue. | Auto-bypasses basic spreadsheet formatting drills if `Tier 3` diagnostic passes. | Export `Coaching Clinic` diagnostic agenda (`Format C`) + OPD verification return templates. |
| **`Tier 4`: *TPI* Assessors & *Forum SDI / Bappeda*** | `MOD-06` **`SIMBATIK` `N-2` Curation & `TPB` Anti-Downgrade Simulator (`IP-07`)**, `Daftar Data` (`3.1.1`) & policy utilization (`5.1.1-5.1.2`) checks, plus high-level synthesis of `MOD-01..04`. | Excludes low-level cell editing exercises (`MOD-02/03`). | Export pre-assessment `JA-07` readiness gap memo & `Forum SDI` action items. |
| **`Tier 5`: *Kepala OPD / Sekretaris Daerah*** (`Non-Coursework`) | **Zero-Coursework Executive View:** Single-screen **`JA-08` Interactive Summary** (*why `IPS` affects `RB General`*, 4 non-training decisions, & structural attribution disclaimer `DEC-008`). | Zero quizzes, zero modules, zero badges, zero login friction. | 1-click download of **`JA-08` 2-Page PDF + Draft *Perkada/SK/ABK* Templates**. |
