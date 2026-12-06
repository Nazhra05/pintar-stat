# Comprehensive Learning Needs Analysis (LNA) for Indonesian Regional Sectoral Statistics Personnel (`PHASE 06`)

Phase: `PHASE_06` (`Cross-Domain Synthesis & Learning Needs Analysis`)  
Date: 2026-12-06  
Structure: Explicitly answers the six foundational Learning Needs Analysis questions across OPD role tiers, grounded in `PHASE_01`..`PHASE_05` evidence with strict separation between verified findings (`[EMPIRICAL_FINDING]` / `[OFFICIAL_NORM]`) and hypotheses requiring field validation (`[HYPOTHESIS]`).

---

## 1. What Competencies Are Needed & Why (`Questions 1 & 2`)

Sectoral statistics capacity inside a regional government (`Pemda`) is distributed across distinct actors (`DEC-007`). Teaching identical material to every civil servant triggers both cognitive overload among novices and the **Expertise Reversal Effect** among experienced staff (`SRC-PED-06`). Below are the verified competency requirements mapped to exact statutory duties, EPSS indicators, and operational consequences:

### Tier A: Frontline *Agen Statistik Sektoral* / *Pengelola Data OPD* (`Produsen Data`)
| Competency Cluster | Specific Knowledge & Applied Skill Needed | Why Needed (Regulatory, Operational, & Data-Quality Impact) | EPSS Indicators Impacted |
|---|---|---|---|
| **C-A1: Role Orientation & Data-Mode Classification** | Distinguish *Statistik Dasar vs Sektoral vs Khusus*; classify own task as *Kompromin*, *Survei*, or *Cara Lain*; position self inside `Perpres 39/2019` (*Produsen Data*) & *Forum SDI* (*Daftar Data*). | Prevents OPD staff from applying wrong survey rules to routine registers or treating SDI compliance as "Diskominfo's job alone" (`SRC-EPSS-01`, `03`, `05`). | `1.1.1`, `4.3.1`, `4.3.2`, `5.2.1` |
| **C-A2: Pre-Collection Design (`INDAH`, `SDS`, `ROMANTIK`)** | Check existing datasets in `INDAH` (`3.1.5`); decompose indicator into `5` SDS components (*konsep, definisi, klasifikasi, ukuran, satuan*) vs `SDSN` (`PerBPS 10/2023`); prepare *dummy table*; navigate `ROMANTIK` (`FS3`) correctly for *survei* vs voluntary/best-practice *kompromin*. | Eliminates duplicate regional data collection (`3.1.5`), stops semantic ambiguity (`PerBPS 4/2020`), and secures `5.2.1` (`3.96%` IPS) + `1.1.1` (`7.00%` IPS) compliance. | `1.1.1`, `3.1.1`, `3.1.2`, `5.2.1` |
| **C-A3: Tidy Administrative Compilation (*Kompromin* GSBPM)** | Build non-merged, tidy tabular collection sheets (`3.1`); brief internal *Bidang/UPTD* clerks (`4.2`); audit submission **completeness (`4.4`)** across all sub-units; deduplicate IDs (`5.1`); apply standard codes (`NIK`, Kemendagri-Wilkerstat `sig.bps.go.id`, `KBLI/KBJI`, `5.2`); verify anomalies (`5.3-5.4`). | Directly prevents fake downward trends from unsubmitted *kecamatan/UPTD* units (`4.4`), double-counting (`5.1`), broken `CSV/API` interoperability (`1.3.1`), and cross-OPD territorial mismatches (`1.4.1`). | `1.3.1`, `1.4.1`, `2.2.1`, `3.1.3`, `3.2.1`, `3.3.1` |
| **C-A4: Right-Sized *Kompromin* Quality Gates & Revision Control** | Apply lightweight 3-gate tolerances (Input Template -> Completeness/Outlier Check -> Output Plausibility/Consistency); document *SOP Revisi Data*; write break-in-series notes (`2.5.1`). | Operationalizes `Perka BPS 117/2023` (`SRC-EPSS-02`) without drowning *rangkap tugas* staff in survey-scale paperwork; protects Domain 2 (`24%` IPS). | `2.2.1`, `2.3.1`, `2.5.1`, `2.5.2` |
| **C-A5: Metadata Capture (`MS-Keg/Var/Ind`) & Disclosure Control** | Complete `9` Activity, `12` Variable, & `14/16` Indicator metadata fields incrementally rather than post-hoc; screen disaggregated tables for small-cell re-identification risk (`6.4` Disclosure Control) before upload; categorize Open/Restricted/Closed (`5.3.2`). | Counters **turnover amnesia** (`SRC-EPSS-01 L825`), secures `1.2.1` (`7.00%` IPS) & `3.4.1` (`3.99%` IPS), and prevents unlawful exposure of individual citizen records (`UU 16/1997 Ps. 21`, `SRC-EPSS-04 L299`). | `1.2.1`, `2.4.1`, `3.3.2`, `3.4.1`, `4.1.4`, `5.3.2` |

### Tier B: OPD *Walidata Pendukung* (`Internal Quality & Verification Reviewer`)
| Competency Cluster | Specific Knowledge & Applied Skill Needed | Why Needed | EPSS Indicators Impacted |
|---|---|---|---|
| **C-B1: First-Line SDI & Metadata Acceptance Gate** | Inspect OPD divisional outputs against `4` SDI principles (`SDSN`, `MS-Keg/Var/Ind`, machine-readable `XLSX/CSV`, reference codes) using systematic rejection/return loops (`Modul 1 Gambar 5`). | Prevents malformed multi-header Excels from reaching *Diskominfo* or failing `SIPD-RI e-Walidata` validation (`Permendagri 5/2024`). | `1.1.1-1.4.1`, `4.3.4`, `5.3.2` |
| **C-B2: Activity Documentation & Audit Trail Assembly** | Maintain activity-specific evidence packets (*KAK/proposal*, consultation *undangan/notulen/daftar hadir*, validation logs, *ARC* schedule tracking, plus **annual `reviu, evaluasi, & pemutakhiran`** records). | Directly eliminates the #1 empirical cause of **TPI-to-TPB Level 3 -> Level 1/2 audit downgrades** (`SRC-EMP-10`) and unlocks Level 4-5 points across Domains 1-3. | All Activity Indicators (`D1-D3`, `5.2.1`) |

### Tier C: Central Pemda *Walidata* Staff (*Diskominfo Bidang Statistik & Persandian*)
| Competency Cluster | Specific Knowledge & Applied Skill Needed | Why Needed | EPSS Indicators Impacted |
|---|---|---|---|
| **C-C1: Multi-OPD Statistical Verification & Interoperability Governance** | Bridge IT infrastructure skills (`CSV/JSON/API`, `Permenkominfo 1/2023`) with statistical methodology validation (`SDSN`, `MS-Var/Ind`, consistency checks, disclosure screening across heterogeneous OPDs) & `SIPD-RI e-Walidata` / `Portal SDI` synchronization. | `PHASE_02` proved *Diskominfo* is staffed by IT/comm generalists lacking formal statistical methodology (`SRC-EMP-04`), creating blind spots when verifying OPD statistical outputs. | `1.2.1`, `1.3.1`, `2.3.2`, `2.4.2`, `2.4.3`, `4.3.4`, `5.3.2` |
| **C-C2: Helping *Pembina Data* Coach OPDs (`Perpres 39/2019`)** | Run structured OPD coaching clinics (`Modul 4 3.2.1`), translate BPS standards into plain administrative guidance, and administer *Pelayanan Data* (`5.1.3`) + `ARC` dissemination calendars. | Fulfills statutory *Walidata* coaching duty (`Modul 4 5.3.4`) and scales BPS capacity across dozens of regional OPDs (`SRC-EMP-11`). | `4.1.1`, `4.1.2`, `4.3.3`, `4.3.4`, `5.1.3` |

### Tier D: *Tim Penilai Internal (TPI)* & *Forum SDI / Bappeda* Evaluators/Coordinators
| Competency Cluster | Specific Knowledge & Applied Skill Needed | Why Needed | EPSS Indicators Impacted |
|---|---|---|---|
| **C-D1: Representative `N-2` Activity Selection & Evidence Auditing** | Apply `PerBPS 3/2022` eligibility (`completed N-2 activity`, continuity `<2.6` vs broadening `>=2.6`), score Level 1-5 rubrics conservatively against *TPB* verification standards, and assemble institutional (`*`) policies (`4.1.1-4.3.4`, `5.1.1-5.3.3`). | Prevents inflated *Penilaian Mandiri* claims from collapsing during BPS document review & interviews (`SRC-EMP-10`) and anchors `17%` Domain 4 + `12%` Domain 5 institutional scores. | `4.1.1-4.3.4`, `5.1.1-5.3.3`, `SIMBATIK` |
| **C-D2: *Forum SDI* Data Planning & Evidence-Based Policy Linkage** | Facilitate *Daftar Data* (`Oct T-1`..`Jan`) & *Data Prioritas* cycles (`Modul 1 Bab 5`), align `Renaksi SDI` roadmap (`5.3.1`), and verify usage of *Statistik Dasar* (`5.1.1`) & *Sektoral* (`5.1.2`) in *RPJMD/RKPD/SAKIP*. | Connects statistical production upstream to planning/budgeting (`Bappeda` leverage) and institutionalizes annual `reviu & pemutakhiran` cycles. | `4.3.2`, `5.1.1`, `5.1.2`, `5.3.1` |

*(Note: **Tier E Leadership (`Kepala OPD / Sekda`)** requires concise executive governance briefs rather than technical training courses: understanding IPS impact on `RB General`, delegating formal `SK Tim Kerja / Walidata Pendukung`, funding statistical sub-activities, and enforcing `mutasi` handover SOPs.)*

---

## 2. Barriers Preventing Acquisition or Application (`Question 3`)

Consistent with `DEC-008`, `PHASE_02`, and `PHASE_05`, barriers are strictly partitioned into **Trainable Gaps** vs **Transfer & Structural Bottlenecks**:

1. **Trainable Cognitive & Skill Gaps (`[EMPIRICAL_FINDING]`):**
   - Low baseline statistical literacy (*data vs statistik*, *kompromin vs survei*, non-standardized Excel layouts, unfamiliarity with 5 SDS components & 3 metadata schemas, zero disclosure control awareness) (`SRC-EMP-03`, `05`).
   - Procedural ambiguity caused by conflicting/complex official sources (`Modul 3` *kompromin* `ROMANTIK` exemption vs `Modul 5` `PP 18/2016`; `44` vs `34` GSBPM sub-processes; `14` vs `16` metadata rows; `Perka 117/2023` dense `5x5` QG apparatus; unpatched `Modul 2 Gate 1` bug) (`PHASE_03`, `PHASE_04`).
   - Evidentiary illiteracy during EPSS (`assuming task completion = Level 3` without written SOPs, *notulen/daftar hadir*, `ARC`, or annual `reviu-pemutakhiran` logs) (`SRC-EMP-10`).
2. **Workplace Transfer Barriers (`Blume et al., 2010`; `SRC-PED-31`, `SRC-EMP-06`):**
   - **Time Scarcity & *Rangkap Tugas* (`[EMPIRICAL_FINDING]`):** Multiple concurrent duties crowd out lengthy async study and un-templated metadata entry (`SRC-EMP-06`; explicitly confirmed in `JWI 2025/2026`, `SRC-PED-31`).
   - **Lack of Supervisor / Climate Support (`\rho = 0.27`, `SRC-PED-03`):** *Eselon III/II* leaders ignore statistical norms unless tied to *SKP*, *Forum SDI*, or *RB* KPIs.
   - **Pure Event-Based Delivery (`Bimtek` / `20 JP` Tick-Box Trap, `SRC-EMP-06`, `SRC-PED-29`):** Isolated workshops or rapid-click MC quizzes fail to transfer without post-course practice and coaching check-ins.
3. **Non-Training Structural Constraints (`[EMPIRICAL_FINDING]`, Outside Course Scope):**
   - *Mutasi/rotasi* turnover policies (`SRC-EMP-07`, `SRC-EPSS-04 L635`); absent *Perkada/SK* legal mandates; `APBD` budget starvation (`SRC-EMP-08`); *Walidata* lacking hierarchical authority over technical OPDs (`SRC-EMP-03`); absent *JF Statistisi* `Anjab/ABK` formations (`SRC-EMP-04`); `SIPD-RI / INDAH / ROMANTIK` portal fragmentation (`SRC-REG-14`); and regional *3T* broadband gaps (`SRC-EMP-12`, `SRC-PED-33`).

---

## 3. Existing Knowledge & Workplace Assets to Build Upon (`Question 4`)

Grounded in `Merrill's Activation` (`SRC-PED-13`) and `PHASE_02` empirical observations, effective instruction must leverage rather than ignore learners' actual prior schemas:
- **Existing Spreadsheet & Ministerial Reporting Routines (`[EMPIRICAL_FINDING]`):** Nearly every OPD *Pengelola Data* already knows basic `Microsoft Excel` data entry and routine upward reporting (*LPPD, SAKIP, Puskesmas/Dapodik* recaps, `SIPD-RI` inputs). Teaching **structured Excel ("tidy tables") as an upgrade to familiar Excel work** drastically reduces extraneous cognitive load compared to starting from abstract database theory.
- **Concrete Operational Domain Knowledge:** A health, agriculture, or education officer deeply understands what a patient visit, rice harvest report, or school enrollment means operationally; anchoring *Konsep, Definisi, Klasifikasi, & Ukuran* to their real domain objects makes `PerBPS 4/2020` intuitive.
- **Existing Institutional Frameworks & Momentum:** `PerLAN 6/2023` (`ASN Corpu`), `UU 20/2023 Ps. 49` (`20 JP` continuous obligation), BPS's `2 JP KAM` baseline (`SRC-PSS-01`), regional *Coaching Clinic* teams (`BPS Kab/Kota`), and top-performing Pemda exemplars (*Anindhita Wistara Data*, `SRC-EMP-11`) offer immediate institutional channels to embed applied artifacts and mentoring.

---

## 4. Evidence-Backed Interventions Needed (`Question 5`)

Applying `DEC-013` and `DEC-014`, the gap profile requires a **tri-part intervention ecosystem** rather than courses alone:

| Component | Target Mechanism & Evidence Basis (`PHASE 05`) | How It Directly Addresses Verified OPD Gaps |
|---|---|---|
| **1. Whole-Task `4C/ID` + `Merrill` Curriculum Spine (`Kompromin`-First)** | Anchors learning to the **4 SDI Stages** with explicit *Kompromin vs Survei* branching (`DEC-009`, `DEC-011`), using novice **Worked Examples** that fade into diagnostic-bypassable cases (`Expertise Reversal`, `SRC-PED-06`). Eliminates unguided discovery (`Kirschner et al., 2006`) and seductive cartoon fluff (`Harp & Mayer, 1998`). | Gives overloaded non-statisticians a single unified mental model across `D1+D2+D3` (`71%` IPS), immediately repairing skipped *kompromin* steps (`4.4`, `5.1-5.4`, `6.4`) and closing `Modul 3 vs Modul 5` `ROMANTIK` confusion (`DEC-012`). |
| **2. Role-Anchored Persistent Job Aids / EPSS Suite** | Shifts high-element-interactivity lists (`9/12/14` metadata fields, `38` *eviden* requirements, `3-Gate` *Kompromin* tolerances) off fragile working memory onto point-of-work templates (`Gery`, `SRC-PED-05`). | Survives **`mutasi/rotasi` turnover** (new staff execute Day 1 checklists without waiting for annual *bimtek*), relieves *rangkap tugas*, and works offline in *3T* regencies (`PHASE_02` constraint #3 & #6). |
| **3. Applied Micro-Artifacts + Spaced Retrieval + Blended Coaching Clinic** | Replaces 10-question rote recall (`KAM`) and toxic leaderboards (`Hanus & Fox, 2015`; `Toda et al., 2018`) with **scenario troubleshooting, spaced retrieval (`Adesope et al. 2017`; `Cepeda et al. 2006`), Task/Process feedback (`Hattie & Timperley 2007`)**, and workplace artifact production tied to `Walidata / BPS Coaching Clinics` (`Wouters et al., 2013`; `PerLAN 6/2023`). | Prevents the *"menggugurkan kewajiban 20 JP"* trap (`SRC-PED-29`), aligns formal training (`10%`) directly with mentoring (`20%`) and on-the-job outputs (`70%`), and respects *Pemda* diversity via baseline diagnostic routing. |

---

## 5. Translating Learning Outcomes into Measurable Practice & EPSS Quality (`Question 6`)

Avoiding `Blume et al. (2010)` common-source self-report bias and aligning with `PerLAN 6/2023` Kirkpatrick Levels 1 to 4 (`SRC-PED-30`):

| Evaluation Tier | Measurable Behavioral / Artifact Proxy (`Observable & Objective`) | Direct Link to EPSS Scoring & Actual Data Practice |
|---|---|---|
| **Level 2: Applied Diagnostic Mastery** *(In-Learning)* | Accuracy on realistic *kompromin* defect identification (spotting merged headers, missing `kecamatan` `4.4`, small-cell NIK disclosure leaks `6.4`, `L3 vs L4` *eviden* gaps, `SDSN` mismatches). | Tests transferable diagnostic schema rather than verbatim regulatory definitions (`Adesope et al., 2017`). |
| **Level 3A: Immediate Workplace Artifacts** *(End-of-Module Transfer)* | Learner produces: (1) tidy `CSV/XLSX` table + filled `MS-Keg/Var/Ind` sheet, (2) 1-page `Kompromin` 3-Gate log + `SOP Revisi Data`, (3) `ROMANTIK` decision/submission check, and (4) `N-2` *eviden* completeness audit sheet verified by *Walidata Pendukung / Diskominfo*. | Supplies the **exact primary documentary *eviden* required to pass Level 3 (`Terdefinisi`)** in `SIMBATIK` and survive `TPB` document inspection (`SRC-EMP-10`). |
| **Level 3B: Institutional Continuity Behaviors** *(60-180 Day Transfer)* | Publication of scheduled `ARC` calendar (`2.3.2`), consistent single-gate *Walidata* checks (`4.3.4`), and **formal documented `reviu, evaluasi, & pemutakhiran` cycle (`minimal 1 (satu) kali dalam setahun`)** (`Domain 2` & `Domain 1/3/4/5`). | Unlocks **Level 4 (`Terpadu dan Terukur`) and Level 5 (`Optimum`)** EPSS thresholds while institutionalizing turnover immunity. |
| **Level 4: Systemic Readiness & Data Quality** *(Long-Term Context)* | Reduced `TPI-to-TPB` score downgrade gap during EPSS cycles; cleaner `SIPD-RI e-Walidata` / `INDAH` submissions; improved regional data reliability (with composite `IPS` trajectory treated honestly as multi-causal, co-determined by structural `Perkada/ABK/APBD` factors). | Avoids falsely attributing structural governance changes purely to training while demonstrably elevating OPD readiness. |

---

## 6. Epistemic Audit: Evidence-Backed Gaps vs. Hypotheses Requiring Field Validation

| Claim / Gap Statement | Epistemic Status | Empirical Basis or Field Validation Requirement |
|---|---|---|
| Scarcity of *JF Statistisi*, generalists handling OPD data, *rangkap tugas*, *mutasi* turnover, Excel/PDF manual work, & failure of one-off *bimtek* | **`[EMPIRICAL_FINDING]`** | Verified across `SRC-EMP-03`..`08`, `SRC-EPSS-04`, & `SRC-PED-31`. |
| Regency (`Pemkab`) trailing *Kota* & *Provinsi* (`2023` `1.66` -> `2024` `2.25`), plus `TPI -> TPB` audit downgrades due to generic/missing *eviden* | **`[EMPIRICAL_FINDING]`** | Verified via `Sarihastuti (2024)`, regional `Kepka 605/2024` releases (`SRC-EMP-09`), & `SRC-EMP-10`. |
| `44.73%` IPS concentration in `8` single-indicator aspects & `71%` in Domains 1-3 (`PerBPS 3/2022` weights) | **`[FACT]` / `[OFFICIAL_NORM]`** | Verified mathematically from `PerBPS 3/2022` domain/aspect weights (`PHASE_01`, `PHASE_04`). |
| Relative failure frequencies *across each individual one of the 38 indicators* nationally (`e.g., 1.2.1 vs 2.2.1 vs 3.3.1`) | **`[HYPOTHESIS]` / `[KNOWLEDGE_GAP]`** | National indicator-by-indicator annex scores from `Kepka 605/2024` are not publicly indexed (`PHASE_02`); needs BPS/TPI field validation. |
| Exact smartphone vs desktop usage ratio, daily time blocks (`10 vs 20 min`), & `Permendagri 5/2024 e-Walidata` friction rate inside target OPDs | **`[HYPOTHESIS]`** | Inferred from *rangkap tugas* & *3T* studies (`SRC-EMP-05`, `12`, `SRC-PED-33`); requires local diagnostic onboarding survey/piloting before final pacing lock. |
| *Walidata Pendukung* `SK` frequently existing without protected review hours or rejection criteria inside OPDs | **`[HYPOTHESIS]`** | Supported qualitatively (`PHASE_01`, `PHASE_02`); requires verification across target Pemda *SK Walidata Pendukung* audits. |
