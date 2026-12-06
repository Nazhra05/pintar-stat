# Evidence-Based Learning Architecture & Modular Curriculum Blueprint (`PHASE 07`)

Phase: `PHASE_07` (`Evidence-Based Learning Architecture & Curriculum Design`)  
Date: 2026-12-06  
Derivation Guarantee: Derived strictly from `PHASE_01`..`PHASE_06` findings and `DEC-007`..`DEC-015` (zero dependency on pre-existing application specifications or codebases).

## 1. Architectural Philosophy & Evidence Anchors (`PHASE 05` + `PHASE 06`)
Instead of mirroring the five BPS EPSS PDFs as isolated textbooks or teaching UNECE GSBPM as a 44-box survey waterfall (`DEC-011`, `DEC-015`), the curriculum organizes learning around **how regional OPD civil servants actually produce, check, and publish data**. Every architectural decision is constrained by peer-reviewed evidence (`PHASE_05`):

1. **Whole-Task `4C/ID` + `Merrill` Spine (`DEC-013`, `SRC-PED-06`, `SRC-PED-13`):** Each core module embeds authentic regional *kompromin* problems following Merrill's four-phase rhythm (**Activation -> Demonstration -> Application -> Integration**), uniting *Supporting Information* (conceptual SDI/GSBPM mental models), *Just-in-Time Procedural Information* (step-by-step checklists/Job Aids), and targeted *Part-Task Drills* (disclosure spotting, tidy-table cleaning) so learners maintain a coherent end-to-end schema without micro-fragmentation (`Taylor & Hung, 2022`).
2. **Cognitive Load Control & Worked-Example Fading (`SRC-PED-02`, `SRC-PED-06`):** Because frontline OPD generalists lack statistical schemas (`PHASE_02`), initial tasks use **step-by-step worked examples** rather than unguided discovery (`Kirschner et al., 2006`). To counter the **Expertise Reversal Effect**, learners who pass the `MOD-00` diagnostic bypass straight to advanced *Walidata/TPI* cases and downloadable Job Aids. Zero decorative cartoons or tangential trivia appear anywhere (**Seductive Details Effect**, `Harp & Mayer, 1998`).
3. **Turnover-Resilient Job Aid Coupling (`SRC-PED-05`, `PHASE_02`):** Every module pairs directly with persistent, printable operational Job Aids (`JA-01`..`JA-07`) so incoming ASN replacements after *mutasi/rotasi* execute compliant workflows on Day 1.
4. **Anti-"20 JP Tick-Box" Transfer Architecture (`DEC-014`, `PerLAN 6/2023`):** Eliminates arbitrary badge/leaderboard gimmicks (`Hanus & Fox, 2015`; `Toda et al., 2018`; `Deci et al., 1999`), replacing one-shot recall MCQs with spaced diagnostic retrieval (`Adesope et al., 2017`; `Cepeda et al., 2006`), **Task + Process (`FT/FP`)** feedback (`Hattie & Timperley, 2007`; `Kluger & DeNisi, 1996`), and workplace micro-artifacts verified via *Walidata / BPS Coaching Clinics* (`Blume et al., 2010`; `Wouters et al., 2013`).

## 2. Modular Curriculum Structure (`MOD-00` to `MOD-06` + `JA-01` to `JA-08`)

```mermaid
flowchart TD
    D0["MOD-00: Diagnostic Placement & Ecosystem Map (~0.5 JP)<br/>Role Selection + Data-Mode Classifier (Kompromin vs Survei) + Diagnostic Pre-Check"]
    
    D0 -->|"Novice / Generalist Pathway (<80%)"| M1["MOD-01: SDI Stage 1 - Perencanaan & Desain (~1.0 JP)<br/>Daftar Data, INDAH Lookup, 5-Comp SDS, MS-Var Draft, ROMANTIK Rule, Kompromin Dummy Table, Gate 1"]
    D0 -->|"Expertise Reversal Bypass (>=80% Core)"| M6
    
    M1 --> M2["MOD-02: SDI Stage 2 - Pengumpulan & Akuisisi (~0.75 JP)<br/>Briefing Unit Clerks, Tidy Intake Templates, Provider SLA, GSBPM 4.4 Completeness Audit, Gate 2"]
    M2 --> M3["MOD-03: SDI Stage 3 - Pemeriksaan, Kualitas, & Privasi (~1.25 JP)<br/>Deduplication, Ref Codes (NIK/Wilkerstat), Gate 3 Outliers, Consistency, Revision SOP, 6.4 Disclosure Control"]
    M3 --> M4["MOD-04: SDI Stage 4 - Penyebarluasan & Perbaikan Tahunan (~1.0 JP)<br/>Metadata Sync 6.1.1, Machine-Readable CSV/API, Access Tiers, ARC, Archiving, & Annual Reviu-Pemutakhiran"]
    
    M4 -->|"If OPD Runs Sample Surveys or Big Data"| M5["MOD-05: Branch - Survei & Pengenalan Big Data (~1.0 JP)<br/>Frames, Sampling (SRS/PPS vs Non-Prob), Weights, Precision, Validity Pilot, Compulsory Survey ROMANTIK, 5.3.3 Big Data"]
    M4 -->|"Tier 2, Tier 3, & Tier 4"| M6["MOD-06: Governance, Walidata, & Audit Kesiapan EPSS (~1.5 JP)<br/>Domain 4 (17%), Domain 5 Institutional, N-2 Activity Selection, L2 vs L3 vs L4/5 Eviden Audit, TPB Defense"]
    
    L5["JA-08: Non-Coursework Executive Action Brief (Tier 5: Kepala OPD / Sekda)<br/>2-Page RB General IPS Stakes, Perkada/SK Templates, ABK JF Statistisi, & Turnover Handover Rules"] -.->|"Enables Structural Climate (Outside Course Scope)"| M6
```

*(Estimated Structured Study Loads: Core Production Spine `MOD-00`..`MOD-04` = `4.5 JP`; Survei Branch `MOD-05` = `1.0 JP`; Institutional/Audit Track `MOD-06` = `1.5 JP`; compatible with `2 JP` micro-blocks under `PerLAN 10/2018` and blended `70:20:10` coaching clinics under `PerLAN 6/2023`.)*

## 3. Role-Differentiated Learning Pathways (`5` Operational Tiers)

| Target Role Tier | Required Modules | Diagnostic / Bypass Rule | Mandatory Companion Job Aids | Excluded From Mandatory Study (Noise Reduction) |
|---|---|---|---|---|
| **Tier 1: Frontline *Agen Statistik* / *Pengelola Data OPD*** | **`MOD-00` -> `MOD-01` -> `MOD-02` -> `MOD-03` -> `MOD-04`** (plus `MOD-05` *only* if OPD runs primary surveys/Big Data) | Full novice scaffolding (*worked examples -> completion problems*); skips `MOD-05` & deep `TPI` audit sections of `MOD-06`. | `JA-01`, `JA-02`, `JA-03`, `JA-04`, `JA-05`, `JA-06` | Survey sampling formulas/weights (`MOD-05`) unless assigned a survey; deep Pemda-wide `TPI` scoring politics (`MOD-06`). |
| **Tier 2: OPD *Walidata Pendukung*** (`Subbag Program`) | **`MOD-00` -> `MOD-01..04` (Review Focus)** -> **`MOD-06` (Units 6.1 & 6.3)** | If >=80% on `MOD-00`, skips basic Excel cleaning drills in `MOD-02/03`, focusing on first-line QC rejection & *eviden* completeness. | `JA-01`..`JA-07` | Detailed software API coding; raw field enumerator role-play (`MOD-05`) unless supervising OPD survey. |
| **Tier 3: Central Pemda *Walidata* (`Diskominfo`)** | **`MOD-00` (Diagnostic)** -> **Statistical Gap Bridging (`MOD-01`, `MOD-03`, `MOD-04`)** -> **`MOD-06` (Full)** | **Auto-bypasses** elementary IT/spreadsheet steps if IT diagnostic passes; targets statistical standards (`SDS`), metadata QA, disclosure control, `Forum SDI`, & OPD coaching skills (`C-C1`, `C-C2`). | `JA-03`, `JA-04`, `JA-05`, `JA-06`, `JA-07` | Elementary Excel literacy (`MOD-02` basic entry) if fluent. |
| **Tier 4: *TPI* Assessors & *Forum SDI / Bappeda*** | **`MOD-00` -> Summary Synthesis of `MOD-01..04` -> `MOD-06` (Full Mastery)** | Focuses on cross-agency `Daftar Data` (`MOD-01`), macro policy utilization (`5.1.1-5.1.2`), `N-2` activity curation, Level `2 vs 3 vs 4/5` *eviden* audit, & `TPB` interview defense. | `JA-01`, `JA-07` | Step-by-step Excel cleaning exercises (`MOD-02`/`MOD-03`). |
| **Tier 5: *Kepala OPD / Sekda* (`Executive Sponsors`)** | **Non-Coursework Governance Action Brief (`JA-08`)** (`10-15 min` executive briefing + template pack) | Explicitly **not** forced into practitioner modules; addresses non-training leadership & structural preconditions (`DEC-008`, `DEC-015`). | `JA-08` (*SK Tim Kerja, Perkada Walidata, Handover SOP, ABK Brief*) | All technical sub-process execution (`MOD-01`..`MOD-05`). |

## 4. How GSBPM (`v5.1/v5.2`) and the `5` EPSS Domains Integrate Without Rote Memorization
1. **The 4-Stage SDI Highway as Primary Cognitive Anchor (`DEC-011`):** Every practitioner sees only `4` chronological stages matching daily Indonesian administrative reality (*Perencanaan -> Pengumpulan -> Pemeriksaan -> Penyebarluasan & Evaluasi*).
2. **Progressive Sub-Process Disclosure (`Just-in-Time`):** GSBPM sub-process codes appear inside workflow step boxes (e.g., `[GSBPM 4.4]` on the completeness check table; `[GSBPM 6.4]` on the disclosure-control checklist) **strictly as operational tags tied to an error risk**, never as a standalone terminology memorization list.
3. **Explicit Reconciliation of the `44` vs `34` Split & Overarching Threads (`DEC-010`):** Every stage ribbon highlights two continuous top-rails derived from **GSBPM v5.2 Overarching Activities**: **Quality (`Quality Gates`)** and **Metadata (`INDAH / MS-Keg-Var-Ind`)**, plus explicit non-linear return arrows when `Pemeriksaan` discovers missing `UPTD` units (`MOD-03` loops back to `MOD-02`).
4. **Domain Integration Across Modules:**
   - **Domain 1 (`28%`), Domain 2 (`24%`), Domain 3 (`19%`), & Indicator `5.2.1` (`3.96%`)** are fused chronologically across **`MOD-01`..`MOD-04`** (and `MOD-05` for surveys) so learners see how `SDS`, `Metadata`, `Quality Gates`, `GSBPM`, and `ROMANTIK` interlock inside one real dataset lifecycle (`74.96%` IPS coverage inside the production core!).
   - **Domain 4 (`17%`)** and remaining **Domain 5 (`8.04%`)** institutional indicators reside in **`MOD-06`** alongside cross-agency `TPI` evidence auditing (`100%` of `38` EPSS indicators explicitly covered).

## 5. Persistent Turnover-Proof Operational Job Aid Suite (`JA-01` to `JA-08`)
Aligned with `Gery EPSS` (`SRC-PED-05`) and `PHASE_02` turnover protection:
- **`JA-01`:** *Kartu Saku Klasifikasi Data & Alur Keputusan `ROMANTIK` (`Kompromin` vs `Survei`)*: Resolves `M-03`, `M-04` (`DEC-012`), & `PP 51/1999` vs `PP 18/2016`.
- **`JA-02`:** *Templat Standar Data `5` Komponen (`Konsep, Definisi, Klasifikasi, Ukuran, Satuan`) & Daftar Periksa `KUC-USDS`* (`PerBPS 4/2020`, `PerBPS 10/2023`, `INDAH`).
- **`JA-03`:** *Buku Saku Pengisian Metadata (`MS-Kegiatan` `9`, `MS-Variabel` `12`, `MS-Indikator` `14/16`) & Catatan Serah Terima Anti-Mutasi* (`PerBPS 5/2020`, `Modul 1 L825`).
- **`JA-04`:** *Daftar Periksa Tabel Rapi (`Tidy Data / Interoperabilitas CSV-XLSX`) & Jembatan Kode Referensi (`NIK / Wilkerstat sig.bps.go.id / Fasyankes`)* (`Permenkominfo 1/2023`, `1.3.1`, `1.4.1`).
- **`JA-05`:** *Quality Gate Ringan *Kompromin* (`3` Gerbang + Toleransi Merah Terkoreksi) & Templat `1`-Halaman `SOP Revisi Data`* (`Perka BPS 117/2023` adapted, fixes `Modul 2 Gate 1` erratum `DEC-012`).
- **`JA-06`:** *Daftar Periksa `Disclosure Control` (`6.4`) & Kategori Akses (`Terbuka / Terbatas / Tertutup`)* (`UU 16/1997 Ps. 21`, `4.1.4`, `5.3.2`).
- **`JA-07`:** *Matriks Audit Mandiri `Eviden` `38` Indikator EPSS (`Level 2 vs 3 vs 4/5`) & Templat Berita Acara `Reviu-Evaluasi-Pemutakhiran` Tahunan* (`PerBPS 3/2022`, `minimal 1 (satu) kali dalam setahun`).
- **`JA-08`:** *Ringkasan Eksekutif Tata Kelola Statistik Sektoral Pemda* (`Tier 5` Sponsor Brief explaining `RB General` IPS link, *Perkada/SK*, `ABK JF Statistisi`, & `mutasi` overlap rule).

## 6. Authoring Blueprint & Language Specification for `PHASE 08` (`DEC-016` Summary)
1. **Language Policy (`DEC-016`):** All `PHASE_08` learner-facing modules (`MOD-00`..`MOD-06`), OPD scenario cases, assessments, and Job Aids (`JA-01`..`JA-08`) **MUST be authored in clear, practical, non-bureaucratic Bahasa Indonesia**, preserving exact Indonesian regulatory/EPSS terms verbatim alongside brief plain-language Indonesian explanations of unavoidable international acronyms (`GSBPM`, `CSV`, `API`, `Quality Gates`). Research-audit headers/provenance links remain traceable to `KNOWLEDGE_BASE/`.
2. **Standardized Pedagogical Rhythm per Unit (`Merrill` + `CLT`):**
   - **(1) *Masalah Nyata OPD* (`Activate`, 1-2 min):** Concrete vignette drawn from `PHASE_02`/`06` misconceptions (`M-01`..`M-15`) triggering recognition.
   - **(2) *Contoh Kerja Terpandu* (`Demonstrate / Worked Example`, 5-8 min):** Complete annotated Before -> After artifact (*never* abstract definitions alone).
   - **(3) *Latihan Terbimbing & Cek Cepat* (`Apply + Retrieval`, 5-10 min):** Completion task or diagnostic error-spotter with immediate **Task + Process (`FT/FP`) feedback**.
   - **(4) *Aksi Tempat Kerja & Alat Bantu* (`Integrate`, workplace bridge):** Direct export/use of `JA-0x` to produce a tangible OPD file ready for *Walidata / BPS Coaching Clinic* verification.
3. **Strict Anti-Bloat & Standalone Autonomy Rule:** Every `PHASE_08` module must operate **100% standalone** in print/PDF/workshop or simple text-browser reading without requiring bespoke app software, video streaming, or external links to teach core concepts.
