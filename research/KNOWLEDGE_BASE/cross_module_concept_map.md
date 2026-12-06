# Cross-Module Concept Map & System Architecture (`KNOWLEDGE_BASE/`)

Constructed in: `PHASE_04` (`Five EPSS Modules Extraction & Traceable Knowledge Base`)  
Scope: Cross-cutting synthesis across `SRC-EPSS-01`..`05`, `PHASE_01` (Regulatory), `PHASE_02` (OPD Realities), and `PHASE_03` (GSBPM v5.1/v5.2).

## 1. Systemic Dependency Architecture Across the Five EPSS Domains

```mermaid
flowchart TB
    D4["Domain 4: Kelembagaan (17% IPS)<br/>Legal Mandates, Walidata, Forum SDI, ABK/SDM, Transparency, Confidentiality"]
    D1["Domain 1: Prinsip SDI (28% IPS)<br/>SDS (1.1.1), Metadata (1.2.1), Interoperability (1.3.1), Reference Codes (1.4.1)"]
    D3["Domain 3: Proses Bisnis Statistik (19% IPS)<br/>GSBPM Workflow: Need -> Design -> Build -> Collect -> Process -> Analyse -> Disseminate"]
    D2["Domain 2: Kualitas Data (24% IPS)<br/>Quality Gates + 5 EPSS Quality Aspects (Relevancy, Accuracy, Timeliness, Access, Coherence)"]
    D5["Domain 5: Statistik Nasional (12% IPS)<br/>ROMANTIK Clearance (5.2.1), Basic/Sectoral Data Use (5.1), Literacy, Single-Gate Portal & Big Data"]

    D4 -->|"Mandates roles, SK Tim, ABK, Forum SDI, QA unit"| D1
    D4 -->|"Governs cross-OPD collaboration & Pembina coaching"| D3
    D1 -->|"Supplies 5-component SDS, 3-type Metadata, Ref Codes into 3.1-3.2"| D3
    D3 -->|"Executes end-to-end production & feeds Quality Gate checkpoints"| D2
    D2 -->|"Validates data quality, ARC punctuality, revision SOPs, comparability"| D1
    D3 -->|"Synchronizes final metadata to INDAH & Portal SDI"| D5
    D5 -->|"Enforces ROMANTIK anti-duplication before Design/Collect"| D3
    D5 -->|"Planning/Policy data demand loops back to Specify Needs"| D3
```

## 2. Triple-Framework Reconciliation: 4 SDI Stages <-> GSBPM v5.1/v5.2 <-> 5 EPSS Modules

| SDI Stage (`Modul 1`, `Perpres 39/2019`) | GSBPM Phases (`SRC-INT-01/02`) | Primary Actor(s) | Core Cross-Module Artifacts & Checkpoints | Reconciled Divergences Across Modules |
|---|---|---|---|---|
| **1. Perencanaan Data** | `1. Specify Needs` (`1.1-1.6`) + `2. Design` (`2.1-2.6`) + `3. Build` (`3.1-3.7`) + **Overarching Governance/QA Design** | *Forum SDI Daerah* (`Bappeda`), *Produsen Data* (`OPD`), *Walidata* (`Diskominfo`), *Pembina Data* (`BPS`) | *Daftar Data* (`Oct T-1`..`Jan`), *Data Prioritas*, *Renaksi SDI* (`M4 4.1`), `INDAH` availability check (`M3 3.1.5`), `ROMANTIK` `FS3` submission (`M3 3.2.1.1`, `M5 3.1`), `KUC-USDS` & `MS-Keg/Var/Ind` drafts (`M1`, `M3`), Risk Assessment Worksheet & Tolerance Locks (`M2 Bab 3`), `Gate 1` Pre-Collect App Readiness (`M2`). | `Modul 1 Gambar 6` maps Phases 1-3 to *Perencanaan*; `Modul 3 Tabel 1` injects `2.a` (`ROMANTIK` & `SDSN`) under `Design` and separates Phase 8 *Evaluasi* outside *Penyebarluasan*. |
| **2. Pengumpulan Data** | `4. Collect` (`4.1-4.4`) + *Provider Management* | *Produsen Data* (`OPD` enumerators or admin data custodians) | Enumerator training & role-play (`M3 4.2`), `PAPI/CAPI/swacacah` OR *kompromin* `lembar kerja/API` ingestion (`M3 4.3`, omits `4.1` frame/sample for *kompromin*), provider delivery MoUs (`M2 4.3.1`), `Gate 2` Qualification & Completion checks (`M2`). | `Modul 3 Tabel 1` collapses `4.4 Finalise collection`; however `Bab 7` (`3.2.1`) still evaluates `4.4`, and `PHASE_03` confirms formal completeness audits are vital for administrative records (`SRC-INT-03`). |
| **3. Pemeriksaan Data** | `5. Process` (`5.1-5.8`) + `6. Analyse` (`6.1-6.5`) | *Produsen Data* (technical cleaning/analysis), *Walidata* (`SDI` check), *Pembina Data* (extra check on *Data Prioritas*) | Record integration (`M3 5.1.1`), coding/editing/imputation (`5.1.2`), survey weights/estimation (`5.1.3-5.1.4`, skipped for survey inference in *kompromin*), `Gate 3` Outlier/Anomaly check (`M2`), output validation/interpretation/disclosure control (`M3 5.2.1-5.2.3`), *Walidata* rejection loop (`M1 Gambar 5`), external consistency check (`M2 4.5.2`). | `Modul 3` subheading `5.1.2` names *Imputasi* without explaining imputation algorithms; `Modul 2 4.2.1` adds formal *SOP Revisi Data* and error-rate disclosure absent from `Modul 3`. |
| **4. Penyebarluasan Data** | `7. Disseminate` (`7.1-7.5`) + `8. Evaluate` (`8.1-8.3`) | *Walidata* (single gate), *Produsen Data* (technical notes & metadata sync), *User Support Team* | Final data-metadata sync to `INDAH` & `Portal SDI` (`M1`, `M3 6.1.1`), `Open/Restricted/Closed` tiering (`M5 4.3.2`), multi-format release (`xlsx/csv/pdf/API`, `M1 2.2.3`, `M2 4.4.3`), `ARC` punctuality tracking (`M2 4.3.2`, `M3 6.1.3`), user support & SLA (`M3 6.1.5`, `M5 4.1.3`), formal `Laporan Evaluasi + Rencana Aksi` (`M3 6.2`), and **annual review & update (`minimal 1x/tahun`)** (`M2 Bab 4`). | `Modul 1 Gambar 6` rolls Phase 8 (`Evaluate`) inside *Penyebarluasan*; `Modul 3 Bab 7` embeds `Evaluate` inside every single Domain 3 indicator as Level 4-5 review & updating. |

## 3. Five Cross-Cutting Themes Linking Modules (`Implications for PHASE_06-08`)

1. **The Metadata Continuity Chain (`M1 2.2.2 -> M1 6.2 -> M3 3.2.3 & 6.1.1 -> M2 4.4.1 -> M4 5.2.1`):**
   - `Modul 1` explicitly defines attached metadata as an **anti-turnover institutional memory safeguard** (`L825`), while `Modul 4` explicitly highlights rapid civil-servant **promosi, rotasi, mutasi** breaking statistical continuity (`L377, L635`). Teaching OPD staff to capture `MS-Keg / MS-Var / MS-Ind` at design time (`Modul 3 3.2.3`) and reconcile it at release (`Modul 3 6.1.1`) converts regulatory compliance into practical institutional protection against staff turnover.
2. **Pre-Collection Anti-Duplication Triad (`M1 5.1 -> M3 3.1.5 & 3.2.1.1 -> M4 4.2 -> M5 3.1 & 4.2`):**
   - Duplication prevention runs through three coupled gates: (i) checking *Daftar Data* via *Forum SDI* (`Modul 1`, `Modul 4`), (ii) searching `INDAH` before designing new collection (`Modul 3 3.1.5`), and (iii) obtaining `ROMANTIK` recommendation clearance from BPS (`Modul 5 3.1 & 4.2`). Notably, `Modul 3` (`L584-586`) and `Modul 5` (`L341`) diverge on whether *kompromin* is strictly mandatory for `ROMANTIK`.
3. **Quality Assurance vs Confidentiality Tension (`M2 4.4.1 & 4.4.2 -> M3 5.2.3 -> M4 5.1.1 & 5.1.4 -> M5 4.3.2`):**
   - `Modul 1` & `Modul 2` demand openness, machine-readable formats, and rich metadata; simultaneously `Modul 3 5.2.3` (`Disclosure Control`), `Modul 4 5.1.4` (`Konfidensialitas`, prohibiting direct or indirect unit re-identification), and `Modul 5 4.3.2` (`Open/Restricted/Closed` access tiering) restrict raw record disclosure. Frontline OPD personnel often violate confidentiality inadvertently by uploading row-level individual/beneficiary spreadsheets (`BY NAME BY ADDRESS` with NIK) instead of applying disclosure control or restricted access classification.
4. **Universal Level 3 (`Standardization`) -> Level 4-5 (`Annual Review + Update`) Spine Across All 38 Indicators:**
   - Every module teaches the exact technical artifact needed for Level 3 (*SOP, SK Tim, Standard/Metadata/Interop rule, ARC, Quality Gates worksheet, ROMANTIK ID*), and every module enforces the identical Level 4-5 escalation mechanism: scheduled **reviu dan evaluasi** (explicitly `>=1x/year` in `Modul 2`) followed by **pemutakhiran / tindak lanjut**.
5. **HR Dual-Track Split (`M4 3.2.1 & 3.2.2 -> M4 5.2.1 & 5.2.2`) Mirroring Empirical OPD Practice (`PHASE_02`):**
   - `Modul 4` formally separates **Statistical Competence** (planning, design, sampling, collection, analysis; e.g., `JF Statistisi` + statistics training) from **Data Management Competence** (`8` DAMA components: architecture, modeling, DB admin, integration/interoperability, analytics/BI, data quality, security, governance), explaining why neither generalist OPD admins alone nor IT-only Diskominfo staff alone suffice without deliberate cross-role collaboration (`M4 5.3.1`).
