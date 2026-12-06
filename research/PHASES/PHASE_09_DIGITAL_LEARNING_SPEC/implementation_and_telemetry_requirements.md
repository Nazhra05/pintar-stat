# Implementation, Accessibility, Privacy-Safe Telemetry, & Maintenance Requirements (`PHASE 09`)

Phase: `PHASE_09` (`Application-Oriented Digital Learning Translation Specifications`)  
Date: `2026-12-06`  
Scope: Technology-agnostic conceptual content architecture, low-bandwidth/mobile (`3T`) accessibility standards, privacy-safe `Tier 1-4` transfer telemetry (banning vanity metrics), and regulatory/institutional governance specifications.  
Anti-Bias Guarantee: Zero reference to specific frameworks, databases, UI libraries, routes, or pre-existing application source files.

---

## 1. Conceptual Content Architecture (`Single Source of Truth` With `PHASE 08`)

Any digital realization MUST organize domain content as declarative, versioned data entities cleanly traceable to `KNOWLEDGE_BASE/` and `PHASES/PHASE_08_STANDALONE_MATERIALS/` so content updates never fork between digital screens and offline printables:

| Conceptual Entity | Key Attributes & Constraints | Upstream / Standalone Provenance |
|---|---|---|
| **`LearningModule`** | `module_id` (`MOD-00`..`06`), `title_id` (Bahasa Indonesia), `est_jp`, `sdi_stage_tag` (`Stage 1-4 | Survey Branch | Governance`), `applicable_tiers[]` (`Tier 1..5`), `pathway_mode` (`Kompromin-Default | Survey-Branch | Bypass-Target`), `content_version`. | `PHASE_07` & `MOD-00`..`MOD-06` |
| **`LearningObjective`** | `lo_id` (`LO-01`..`LO-19`), `competency_statement_id`, `mapped_epss_codes[]`, `mapped_misconceptions[]` (`M-01`..`M-15`), `linked_job_aids[]` (`JA-01`..`JA-08`). | `competency_and_sequencing_matrix.md` |
| **`EPSSIndicatorRef`** | `indicator_code` (`1.1.1`..`5.3.3`), `domain_id` (`1..5`), `domain_weight` (`0.28..0.12`), `aspect_weight`, `official_name_id`, `scope` (`Activity A | Institutional I*`), `l3_rule`, `l4_annual_rule`, `l5_update_rule`, `required_eviden[]`, `regulatory_refs[]`. | `epss_38_indicators_rubric_matrix.md` |
| **`CaseScenarioPack`** | `case_id` (`CASE-01`..`06`), `scaffolding_level` (`Worked_Example | Completion_Problem | Independent_Audit`), `opd_sector` (`Disdik | Dinkes | Distan | PUPR | Dinsos_Dukcapil | Diskominfo_TPI`), `workflow_type` (`Kompromin | Survei | Hybrid | BigData`), `raw_artifact_payload`, `planted_defects[]`, `clean_solution_payload`. | `case_bank_opd_kompromin_dan_survei.md` |
| **`InteractiveLabItem`** | `item_id`, `pattern_type` (`IP-01`..`IP-07`), `wave_schedule` (`Diag_T1 | Diag_Alt | H0 | H7 | H21 | H60 | Capstone_3A`), `prompt_id`, `misconception_tags[]`, `feedback_payload` (**enforces non-empty `FT`, `FP`, `FR`; rejects `FS`**). | `ASSESS-BANK-08` & `IP-01`..`07` |
| **`FeedbackPayload`** | `correctness_state`, `task_correction_ft` (cites EPSS/law), `process_guidance_fp` (cites exact `JA-0x` step), `self_regulation_fr` (points to user's real OPD file), `validator_flag` (`assert NO_FS_PRAISE`). | `PHASE_07 Sec. 2` & `IP-05` |
| **`JobAidTemplate`** | `ja_id` (`JA-01`..`JA-08`), `offline_printable_url`, `interactive_fields[]`, `export_formats[]` (`CSV | XLSX | PDF | Print`), `mutasi_handover_flag`. | `job_aids_ja01_to_ja08.md` |
| **`WorkplacePortfolio`** (`Tier 3B`) | `portfolio_id`, `role_tier`, `opd_anonymized_unit`, `artifact_checklist_scores` (`5` criteria, `1-4` scale), `privacy_fail_gate_passed` (`Boolean`: Criteria `4` >= `2`), `coaching_clinic_verdict`, `jp_credit_eligible`. | `ASSESS-BANK-08 Bagian 4` & `GUIDE-08` |
| **`TransferEvidenceLog`** (`Tier 4`) | `opd_unit_id`, `measurement_window` (`60-180d`), `first_pass_walidata_rate`, `log_44_complete`, `arc_published`, `romantic_status`, `annual_review_minutes_date`, `mutasi_handover_executed` (`JA-01`), `source_type` (`Walidata_System_Record | TPB_Document`). | `ASSESS-BANK-08 Bagian 5` |

### 1.1 Content Validation Rules Before Publishing Any Update
Automated build/content checks on the curriculum store MUST verify:
1. All `38` EPSS indicators remain mapped (`100%` parity check against `epss_38_indicators_rubric_matrix.md`);
2. Every `InteractiveLabItem` passes `FT + FP + FR` schema completeness (no empty guidance/reflection, zero `FS` ego strings);
3. Zero unquarantined defects (`Modul 2 Gate 1 Lampu Merah` always displays corrected stop-and-escalate action; survey sample sizing displays verified textbook algebra);
4. Print/PDF exports from `JobAidTemplate` render cleanly without interactive app dependencies.

---

## 2. Low-Bandwidth, Mobile-First, `3T` Offline-First, & Accessibility Specifications

Grounded directly in `PHASE_02` regional disparity (`Pemkab` `1.66 -> 2.25` IPS) and `PHASE_05` Indonesian regional `Corpu / MOOC` infrastructure findings (`SRC-PED-32`, `SRC-PED-33`):

### 2.1 Offline-First & Low-Bandwidth Core Budget
1. **Payload Budget (`<= 5 MB` Initial Core Bundle):** Core text modules (`MOD-00`..`06`), `MOD-00` diagnostic router, `IP-03` interactive defect spreadsheets, `IP-05` feedback scripts, `24` spaced-retrieval cards, and all `8` `Job Aid` templates MUST download into persistent client-side local storage (`<= 5 MB` compressed) in a single brief session on low-speed `3G`/edge connections.
2. **Zero Mandatory Streaming Video or Heavy Graphics:** Video explanations or heavy decorative media MUST NOT be mandatory to learn any concept or pass any assessment (`Seductive Details` + `3T` bandwidth protection). Diagrams (`4`-stage *Kompromin* highway, `Modul 1 Gambar 5` verification loop, `ROMANTIK` branching tree) use lightweight vector graphics (`SVG` / structured HTML tables).
3. **Asynchronous Offline Queue (`70:20:10` Ready):** Learners in `3T` areas can complete diagnostic placement, interactive spreadsheet defect labs, `Hari +7/+21/+60` drills, and `JA-01`..`JA-07` drafts **fully offline**, with encrypted compact state sync resuming automatically once connectivity returns, OR exporting a compact offline **`.json` / `.pdf` Verification Bundle** transferable via USB/email to *Walidata / BPS Coaching Clinics* (`GUIDE-08 Bagian 3`).

### 2.2 Dual-Viewport Ergonomics (*Mobile Field Reference + Desktop Work Desk*)
1. **Mobile (`360px - 480px`):** Optimized for **micro-sessions (`5-12` min)** during commutes or spare intervals (`MOD-00` triage, `Hari +7/+21/+60` retrieval drills, `JA-01` & `JA-06` quick checklists, `Tier 5 JA-08` executive summary). No horizontal table cutoff forcing pinch-zoom struggles on checklists.
2. **Desktop / Laptop (`>= 1024px`):** Optimized for **`IP-02` Case Workbench & `IP-03` Spreadsheet Defect-Spotter**, displaying side-by-side raw OPD table + `MS-Var` inspection + `JA-0x` rule drawer concurrently (mirroring real OPD desk workflows).

### 2.3 Accessibility & Cognitive Ergonomics (`WCAG 2.1 AA` + `CLT`)
1. **Language & Terminology Controls (`DEC-016`):** Primary UI in clear, non-bureaucratic Bahasa Indonesia; hovering or tapping any official/technical acronym (`GSBPM 4.4`, `SDSN`, `RSE`, `Disclosure Control`) opens a `1`-sentence plain Indonesian operational definition in place without leaving the page (*split-attention prevention*, `CLT`).
2. **Motion & Sensory Restraint (`prefers-reduced-motion`):** Strictly honor OS reduced-motion preferences; prohibit bouncing badges, flashing timers, confetti explosions, or auto-playing sound effects (`Seductive Details` elimination, `Harp & Mayer 1998`).
3. **Keyboard & Screen-Reader Navigation:** Every interactive spreadsheet cell defect tag (`IP-03`), branching decision button (`IP-04`), and `Job Aid` table MUST be keyboard-operable (`Tab / Enter / Arrow` navigation) with explicit ARIA table headers and >= `4.5:1` text contrast for tired afternoon office workers.

---

## 3. Privacy-Safe Learning Telemetry & Anti-Vanity Workplace Transfer Metrics

Informed by `Blume et al. (2010)` (warning against common-source self-report inflation) and `SRC-PED-29` (documenting *"menggugurkan kewajiban 20 JP"* click-through gaming):

### 3.1 Vanity & Harmful Metrics Explicitly Excluded From Collection and Reporting
1. **Total Screen Time / Page-View Counts:** Rewards leaving browser tabs open idly rather than problem-solving under *rangkap tugas*.
2. **Daily Login Streaks / Badge Totals / XP Points:** Induces punitive pressure (`F-03`) and superficial farming (`Toda et al. 2018`).
3. **Individual Public Clerk Scores or Inter-Learner Rankings:** Strictly banned (`Hanus & Fox 2015`; `Kluger & DeNisi 1996`).
4. **Standalone Level-1 "How Fun Was This?" Ratings:** Treated strictly as secondary usability hygiene, **never** reported as proof of learning or institutional impact (`Blume et al. 2010`).

### 3.2 Actionable, Privacy-Minimized `Tier 1-4` Metrics Specification

| Metric Tier & Signal | What Is Measured & Formula | Privacy & Anti-Shame Safeguard | Decision / Coaching Action Unlocked |
|---|---|---|---|
| **Tier 1: Entry Misconception Pre-Load (`MOD-00`)** | `%` of learners bypassing (`>=80%`), routing intermediate (`60-79%`), or needing full `Kompromin` core (`<60%`); aggregate frequency of `M-01..M-15` flags per OPD cohort. | Aggregated only at cohort/OPD level when `n >= 3` staff; individual diagnostic scores remain private to the learner + assigned coach (`no public shaming`). | *Walidata / BPS* prepares tailored `90`-minute `Coaching Clinic` focus (*e.g., if `70%` of OPDs miss `4.4` false-zero trap, coach prioritizes `MOD-02 + JA-05`*). |
| **Tier 2: Concept Discrimination & Spacing Retention (`Hari 0/+7/+21/+60`)** | First-attempt accuracy on interactive defect-spotting (`IP-03`) & retention delta across `Hari +7 -> +21 -> +60` (`missed -> remediated rate`). | Tracks misconception remediation rates without deducting permanent grade penalties (*mastery progression*). | Exposes sticky misconceptions (*e.g., `M-08` code drift or `M-13` missing annual reviews*) requiring targeted `Coaching Clinic` exercises. |
| **Tier 3: Applied Competency Verification (`Tier 3A + 3B`)** | Pass rate on `10`-defect **Capstone Audit (`>= 75/100`)** + verified **`Tier 3B` Workplace Micro-Artifact (`>= 15/20` AND zero Criteria 4 Privacy failures)** + `Coaching Clinic` sign-off (`PerLAN 6/2023`). | Real OPD work files evaluated in `Tier 3B` MUST pass client-side **`JA-06` Privacy Screen** (*zero citizen `NIK` or small-cell sensitive records ever stored on training servers!*). | Generates legitimate **`20 JP` `BKPSDM / Corpu` Competency Certificate** backed by verified work products (`DEC-014`). |
| **Tier 4: Workplace Transfer & Turnover Resilience (`60-180 Days`)** | Objective system/document indicators: (a) **First-Pass *Walidata* Acceptance Rate** on `Portal SDI / e-Walidata`; (b) `%` active OPD datasets carrying verified `4.4` completeness logs, `ARC`, & `ROMANTIK` receipts; (c) documented annual `reviu & evaluasi` minutes (`Level 4-5`); (d) **`JA-01` *Mutasi* Handover Completion Rate** upon staff rotation. | Drawn from objective **Walidata / TPB / SIMBATIK records** (not trainee self-reports, defeating common-source bias `Blume et al. 2010`). | Distinguishes **true training impact (`Level 3` clean submissions)** from **non-training structural blocks (`DEC-008`)** when advising leadership via `JA-08`. |

### 3.3 Citizen Microdata Isolation Rule (`UU 16/1997 Ps. 21` & `UU 27/2022 PDP`)
Training environments and defect-spotting exercises (`IP-02`, `IP-03`, `CASE-BANK-08`) MUST operate strictly on **synthetic anonymized datasets**. The application MUST include an explicit ingestion block and prominent user warning prohibiting civil servants from uploading live raw `NIK`, patient, or social-assistance registries (`Tertutup / Terbatas`) into unencrypted learning sandboxes during `Tier 3B` self-checks.

---

## 4. Institutional Deployment, Maintenance, & Governance Requirements

### 4.1 Annual Regulatory Diff & Versioning Protocol (`Q4 Maintenance Mandate`)
Empirical study `SRC-PED-31` (`PBJP MOOC`) identified **frequent regulatory changes outpacing course content** as one of the top two barriers to ASN workplace transfer. Any system deploying this framework MUST establish a lightweight **Q4 Annual Regulatory Synchronization Protocol (`Oktober-Desember`)**:
1. **Tracked Upstream Triggers:**
   - BPS updates to `SDSN` (`PerBPS 10/2023` successors on `INDAH`), EPSS scoring/activity rules (`PerBPS 3/2022` / `Perka BPS 117/2023` updates), or `ROMANTIK` workflows;
   - Kemendagri updates to `SIPD-RI e-Walidata` (`Permendagri 5/2024` nomenclature/mappings);
   - Kominfo/PANRB updates to Interoperability (`Permenkominfo 1/2023`), Data Protection (`UU 27/2022`), or `ASN Corpu` (`PerLAN 6/2023`).
2. **Dual-Target Patch Discipline:** Any change updates **one canonical versioned record** (`content_version`) and triggers synchronized regeneration of **both** interactive digital payloads (`IP-01..08`) AND static `PHASE_08` printable `Job Aids / PDF` bundles, recording an explicit `Changelog` banner inside `JA-01`..`JA-07` so regional OPDs know which template rules changed that year.

### 4.2 Mandatory Structural Attribution Banner (`DEC-008` Governance Safeguard)
Across all administrative, *Walidata*, `TPI`, and **`Tier 5` Executive Views (`JA-08`)**, progress reporting displays MUST include a permanent, non-hidden **Structural Attribution Notice** (`DEC-008`, `DEC-015`):
> *"Kesiapan modul dan bukti dukung teknis di platform ini mengukur peningkatan kapabilitas staf serta kerapian dokumen kerja OPD (`Kirkpatrick Level 2-3`). Kenaikan skor **Indeks Pembangunan Statistik (IPS)** Daerah secara menyeluruh (`Level 4`) tetap mensyaratkan keputusan struktural di luar jangkauan diklat: penegakan `Perkada SDI / SK Tim`, perlindungan anggaran `APBD`, pemenuhan formasi `JF Statistisi`, kendali serah terima saat `mutasi` (`JA-01`), dan keselarasan sistem pusat (`INDAH` <-> `SIPD-RI e-Walidata`)."*

### 4.3 Multi-Stakeholder Operational Ownership (`Perpres 39/2019` & `PerLAN 6/2023` Alignment)
- **Curriculum & Statistical Truth Owner (`BPS Pembina Data`):** Validates annual EPSS rule updates, `N-2` guidance, and `MOD-05 / MOD-06` methodological rigor (`4.3.3`).
- **Regional Operations & `Tier 3B` Triage Owner (`Diskominfo Walidata` + `Bappeda Forum SDI`):** Coordinates `2` annual/cohort *Coaching Clinics* (`20%` layer), tracks non-ranked OPD `Portal SDI` readiness (`4.3.2`, `4.3.4`), and enforces `JA-01` *mutasi* handover audits.
- **Competency Credit & ASN Corpu Integration Owner (`BKPSDM / BPSDMD`):** Converts verified `Tier 3A` + `Tier 3B` + `Coaching Clinic` outputs into valid **`20 JP`** `IDP/SKP` competency recognition (`PerLAN 6/2023`, `GUIDE-08 Bagian 5`).
