# Institutional Role, Governance, and Accountability Matrix (PHASE 01)

Phase: `PHASE_01` (`Statistical Sectoral Ecosystem & Regulatory Foundations`)  
Date: 2026-12-06

## 1. Regional Institutional Ecosystem Architecture

```mermaid
flowchart TD
    KD["Kepala Daerah & Sekda (Executive Sponsor & TPI Coordinator)"] --> FORUM["Forum SDI Daerah (Coord: Kepala Bappeda, Perpres 39/2019 Ps. 23)"]
    BPS["BPS Prov / Kab-Kota (Pembina Data Statistik, Ps. 20)"] -->|"Coaching, ROMANTIK Recommendations, TPB Verification"| FORUM
    BPS -->|"Technical Guidance & Quality Standards"| WD["Diskominfo (Single Regional Walidata, Ps. 21; Urusan Statistik UU 23/2014)"]
    BAPPEDA["Bappeda (Forum Chair, Sekretariat SDI ex-officio Ps. 24, Planning User)"] --> FORUM
    WD -->|"Checks Standards/Metadata, Disseminates via Portal SDI & SIPD-RI e-Walidata"| PORTAL["Portal Satu Data Daerah / SIPD-RI / data.go.id"]
    WD -->|"Helps Pembina Data Coach OPDs"| WP["Walidata Pendukung (OPD Secretariat / Subbag Program, Ps. 21(4))"]
    WP -->|"Internal QC & Metadata Check"| AGEN["Agen Statistik Sektoral / Pengelola Data OPD (Operational Focal Point via SK Pemda)"]
    OPD["OPD Technical Divisions (Produsen Data, Ps. 22)"] -->|"Produces Administrative & Survey Data"| AGEN
    KPR["KemenPANRB (RB General) & Kemendagri (SDPDN/SIPD-RI)"] -->|"External Accountability via IPS & Planning Integration"| KD
```

## 2. Multi-Actor Role and Accountability Matrix

| Institutional Actor | Legal / Operational Basis | Formal Mandate (`[OFFICIAL_NORM]`) | Actual Accountability & Leverage | Typical Tension / Boundary Ambiguity |
|---|---|---|---|---|
| **BPS Provinsi / BPS Kabupaten-Kota** (*Pembina Data Statistik*) | `UU 16/1997`, `PP 51/1999`, `Perpres 39/2019 Ps. 20`, `PerBPS 3/2022`, `PermenPANRB 12/2022` | `[OFFICIAL_NORM]` Issues statistical recommendations (`ROMANTIK`); conducts *Pembinaan Statistik Sektoral* (PSS); acts as *Tim Penilai Badan* (TPB) & *Tim Penjaminan Kualitas* (TPK) in EPSS; serves as *Instansi Pembina* for *JF Statistisi*. | Accountable vertically to BPS RI for national SSN quality and EPSS objectivity; **no line authority** over Pemda/OPD budgets or staff assignments `[FACT]`. | Dual role tension: BPS acts simultaneously as **coach** (PSS) and **independent assessor** (TPB in EPSS), requiring internal firewalling via TPK (`PerBPS 3/2022`). |
| **Diskominfo** (*Walidata Tingkat Daerah*) | `UU 23/2014` (*Urusan Statistik*), `Perpres 39/2019 Ps. 21`, `Permendagri 5/2024` | `[OFFICIAL_NORM]` Single agency per Pemda acting as *Walidata*; verifies compliance of OPD data with 4 SDI principles; publishes data & metadata to Portal SDI & `SIPD-RI e-Walidata`; assists BPS in coaching OPDs. | Accountable to *Kepala Daerah/Sekda* for `Urusan Statistik`, SDI portal operation, and SPBE interoperability. | Often staffed by IT/communication generalists rather than trained statisticians; faces resistance when rejecting incomplete OPD datasets without strong *Sekda* backing `[HYPOTHESIS - targeted for Phase 02 empirical check]`. |
| **Bappeda** (*Koordinator & Sekretariat Forum SDI*) | `Perpres 39/2019 Ps. 23-24`, `Permendagri 70/2019`, `Permendagri 5/2024` | `[OFFICIAL_NORM]` Chairs *Forum SDI Daerah*; hosts *ex-officio Sekretariat SDI*; ensures *Daftar Data* & *Data Prioritas* align with regional development plans (*RPJPD/RPJMD/RKPD*). | Controls planning-budget linkage (*RKPD/SIPD*), making Bappeda crucial for enforcing *Daftar Data* prioritization. | Friction with *Diskominfo* over boundary between *data collection/validation* (*Walidata*) and *planning indicator curation* (*Bappeda*) in `SIPD-RI` vs Portal SDI `[COMPETING_INTERPRETATION]`. |
| **OPD Technical Units / Leadership** (*Produsen Data*) | `Perpres 39/2019 Ps. 22`, `PP 51/1999 Ps. 26`, `Permendagri 5/2024` | `[OFFICIAL_NORM]` Generates sectoral data (`survei`, `kompromin`, etc.) meeting SDI principles; submits *Daftar Data* proposals; applies for `ROMANTIK`; provides technical input on standards & metadata. | Primarily incentivized by sectoral ministerial reporting (e.g., Kemendikdasmen, Kemenkes, Kementan) and `SAKIP`/`LPPD` rather than statistical standards `[HYPOTHESIS - Phase 02]`. | Views statistical documentation (SDSN, metadata, Quality Gates, ROMANTIK) as extra administrative overhead outside core service delivery `[HYPOTHESIS - Phase 02]`. |
| **Walidata Pendukung** (Inside OPD) | `Perpres 39/2019 Ps. 21(4)-(5)`, regional *Perkada SDI* | `[OFFICIAL_NORM]` Established via *Perkada* inside relevant OPDs (commonly *Sekretariat OPD / Subbag Program & Data*) to assist *Walidata* with first-line quality & metadata checking before submission. | Bridges OPD technical divisions (`Bidang`) and central *Diskominfo Walidata*. | In many regional governments, *Walidata Pendukung* appointments exist on paper (*SK*) without dedicated statistical training or workload relief `[HYPOTHESIS - Phase 02]`. |
| **Agen Statistik Sektoral / Pengelola Data OPD** | Operational / *SK Kepala Daerah* or BPS PSS coaching programs (not a statutory term in `Perpres 39/2019`) | `[FACT]` Operational civil servant focal point appointed inside an OPD to compile datasets, prepare metadata/SDS templates, coordinate `ROMANTIK`/`INDAH`/`e-Walidata` entries, and liaise with *Walidata* & BPS. | Directly experiences technical tool friction, data requests, and cross-unit data chasing inside the OPD. | Frequently lacks formal *Statistisi* credentials, holds multiple non-data duties, and is exposed to *mutasi/rotasi* (staff turnover) `[HYPOTHESIS - Phase 02]`. |
| **Tim Penilai Internal (TPI)** | `PerBPS 3/2022 Ps. 9`, *SK Kepala Daerah* | `[OFFICIAL_NORM]` Internal Pemda assessment team coordinated by *Sekda* (or *Pejabat Pimpinan Tinggi Pratama* kesekretariatan at Kab/Kota); executes EPSS *Penilaian Mandiri*, selects up to 2 evaluated statistical activities, uploads *eviden* in `SIMBATIK`, and responds during interviews. | Directly accountable to *Sekda* and *Kepala Daerah* for the Pemda's IPS score and RB General contribution. | Composition typically mixes *Diskominfo*, *Bappeda*, *Inspektorat*, and selected OPD staff; risk of treating EPSS as a biennial compliance scramble rather than continuous process improvement `[HYPOTHESIS - Phase 02]`. |
| **KemenPANRB & Kemendagri** | `PermenPANRB 3/2023`, `9/2023`, `12/2022`; `Permendagri 5/2024`, `70/2019` | `[OFFICIAL_NORM]` KemenPANRB integrates IPS into `RB General` and governs *JF Statistisi* policy; Kemendagri mandates `SDPDN` & `SIPD-RI e-Walidata` integration across all Pemda. | Supplies the highest-salience executive accountability hooks (*RB score*, *TPB/TPP*, *RKPD* validity). | Central ministerial platforms (`SIPD-RI`, `e-Walidata`, ministerial sectoral apps) sometimes operate with timelines/schemas decoupled from BPS `INDAH`/`ROMANTIK`. |

## 3. Functional RACI Breakdown Across Core Sectoral Workflows

Legend: `R` = Responsible (executes), `A` = Accountable (signs off), `C` = Consulted, `I` = Informed (`[OFFICIAL_NORM]` mapping derived from `Perpres 39/2019`, `PP 51/1999`, `PerBPS 3/2022`, and `Permendagri 5/2024`).

| Core Sectoral Statistics Workflow | OPD / Agen Statistik (*Produsen Data*) | *Walidata Pendukung* (OPD) | Diskominfo (*Walidata*) | Bappeda (*Forum SDI*) | BPS (*Pembina Data*) | Sekda / Kepala Daerah |
|---|---|---|---|---|---|---|
| **1. Propose & Agree *Daftar Data* & *Data Prioritas*** | R | C | C | A / R (Forum Chair) | C | A (Final Ratification) |
| **2. Apply for *Rekomendasi Kegiatan Statistik* (`ROMANTIK`)** | R | C | C / I | I | A (Reviews & Issues Rec.) | I |
| **3. Check / Harmonize SDSN & Metadata (`INDAH`)** | R | R (1st QC) | A (2nd QC) | I | C (Standard Setter) | I |
| **4. Execute Survey / *Kompromin* & Internal Quality Gates** | R | C / A (OPD level) | C | I | C (Coaching) | I |
| **5. Verify & Publish Regional Data (`Portal SDI` / `SIPD-RI`)** | C | R (Submit) | A / R (Verify & Publish) | C (Planning alignment) | C | I |
| **6. Execute EPSS Self-Assessment (`SIMBATIK`)** | C (Supplies activity evidence) | C | R (Core TPI execution) | R (TPI member) | A (TPB/TPK Verification) | A (*Sekda* coordinates TPI) |

## 4. Implications for Learning Design (Preliminary Signal for Later Phases)
1. **Role Heterogeneity:** "Sectoral statistics personnel" in regional governments is not a homogeneous role. Learning needs differ substantially across:
   - *Agen Statistik / Pengelola Data OPD* (frontline compilation, *kompromin*, metadata entry, *ROMANTIK*, basic quality checks),
   - *Walidata Pendukung* (first-line validation, SDSN matching, cross-unit coordination inside an OPD),
   - *Diskominfo Walidata* & *TPI* staff (cross-OPD verification, interoperability, EPSS rubric & evidence governance, portal administration), and
   - *OPD / Bappeda Leadership* (governance sponsorship, *Forum SDI*, RB/IPS accountability, data utilization).
2. **Terminology Clarity:** Training materials must clarify how the operational title *Agen Statistik Sektoral* fits cleanly inside the statutory `Perpres 39/2019` triad (*Produsen Data*, *Walidata Pendukung*, *Walidata*, *Pembina Data*) so learners understand both their daily label and legal mandate.
