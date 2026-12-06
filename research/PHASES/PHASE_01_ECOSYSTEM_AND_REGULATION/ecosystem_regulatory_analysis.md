# Indonesian Regional Statistical Sectoral Ecosystem: Statutory and Regulatory Analysis (PHASE 01)

Phase: `PHASE_01` (`Statistical Sectoral Ecosystem & Regulatory Foundations`)  
Date: 2026-12-06  
Epistemic Note: Provisions from statutes, presidential regulations, ministerial regulations, and BPS regulations are tagged `[OFFICIAL_NORM]`. Directly observed publication dates, revocations, or portal structures are tagged `[FACT]`. Scholarly/legislative critiques and policy interpretations are tagged `[COMPETING_INTERPRETATION]` or `[EMPIRICAL_FINDING]` as appropriate.

## 1. Executive Synthesis
Indonesian regional sectoral statistics (*statistik sektoral daerah*) sit at the intersection of four distinct regulatory regimes:
1. **National Statistics Law (`UU 16/1997`, `PP 51/1999`)**, which establishes the *Sistem Statistik Nasional* (SSN) and BPS's coordinating authority (*KISS* and activity recommendations) `[OFFICIAL_NORM]`.
2. **Regional Autonomy Law (`UU 23/2014`)**, which makes *Statistik Sektoral* an autonomous concurrent regional government affair (*Urusan Pemerintahan Wajib yang Tidak Berkaitan dengan Pelayanan Dasar*) at provincial and regency/city levels `[OFFICIAL_NORM]`.
3. **Satu Data Indonesia & Digital Government (`Perpres 39/2019`, `Perpres 95/2018`, `Perpres 132/2022`, `PerBPS 10/2023`, `PerBPS 5/2020`, `Permenkominfo 1/2023`, `Permen PPN 16-18/2020`, `Permendagri 5/2024`)**, which structures data governance around *Pembina Data*, *Walidata*, *Walidata Pendukung*, *Produsen Data*, and *Forum SDI* `[OFFICIAL_NORM]`.
4. **Evaluation & Bureaucratic Accountability (`PerBPS 3/2022`, `PermenPANRB 3/2023`, `PermenPANRB 9/2023`, `PermenPANRB 12/2022`)**, which converts statistical maturity (*Indeks Pembangunan Statistik* / IPS) into an external performance metric inside national *Reformasi Birokrasi* (`RB General`) `[OFFICIAL_NORM]`.

Because *UU 16/1997* lacks strong administrative enforcement over autonomous regional OPDs `[COMPETING_INTERPRETATION]`, actual compliance incentives increasingly rely on administrative accountability (RB scoring via KemenPANRB and planning/SIPD-RI integration via Kemendagri) rather than statistical law sanctions alone `[HYPOTHESIS]`.

## 2. Layered Regulatory Architecture

### 2.1 Primary National Statistics Layer
- **UU No. 16 Tahun 1997 tentang Statistik (`SRC-REG-01`):**
  - `[OFFICIAL_NORM]` Divides statistics into *Statistik Dasar* (conducted by BPS for broad national/cross-sectoral purposes), *Statistik Sektoral* (conducted by government agencies/K/L/D/I for agency-specific governmental and development mandates), and *Statistik Khusus* (conducted by non-government society/business/academic actors).
  - `[OFFICIAL_NORM]` Establishes *Sistem Statistik Nasional* (SSN) coordination led by BPS, respondent confidentiality guarantees (*Pasal 21* and *Pasal 24*) backed by criminal penalties up to 5 years imprisonment (*Pasal 36 ayat (2)*), BPS institutional mandate (*Pasal 28*), and the independent *Forum Masyarakat Statistik* (FMS, *Pasal 29*).
  - `[FACT]` **Statutory Status Verification (2026):** *UU No. 16 Tahun 1997* remains positive law in force. Legislative deliberation on *RUU tentang Perubahan atas UU No. 16 Tahun 1997* (`RUU Statistik`) remains ongoing in DPR RI (Komisi X Panja / Prolegnas Prioritas) to address Big Data, AI, interagency data acquisition, and enforcement gaps (`SRC-EMP-02`). Note: `UU No. 16 Tahun 2023` concerns *Landas Kontinen* (Continental Shelf), not statistics (`SRC-REG-16`).
- **PP No. 51 Tahun 1999 tentang Penyelenggaraan Statistik (`SRC-REG-02`):**
  - `[OFFICIAL_NORM]` Operationalizes *Statistik Sektoral* duties: under *Pasal 26 ayat (2)* and *(3)*, government agencies conducting sectoral surveys must (1) notify BPS of survey plans (agency name, title, objective, statistical method, target population/respondent count, schedule), (2) follow BPS recommendations (*rekomendasi kegiatan statistik*), and (3) submit survey results to BPS as the national statistical reference hub.

### 2.2 Regional Decentralization Layer
- **UU No. 23 Tahun 2014 tentang Pemerintahan Daerah (`SRC-REG-03`):**
  - `[OFFICIAL_NORM]` Categorizes *Bidang Statistik* as an obligatory concurrent regional government affair unrelated to basic services (*Urusan Pemerintahan Wajib yang Tidak Berkaitan dengan Pelayanan Dasar*).
  - `[OFFICIAL_NORM]` In the *Lampiran Pembagian Urusan Pemerintahan Konkuren Bidang Statistik*:
    - Sub-affair *Statistik Dasar*: exclusive authority of the Central Government (zero provincial or regency/city authority).
    - Sub-affair *Statistik Sektoral*: provincial governments hold authority at provincial scope; regency/city (*kabupaten/kota*) governments hold authority at regency/city scope.
  - `[FACT]` This constitutional/statutory split explains why regional OPDs and *Diskominfo* (the regional agency typically assigned *Urusan Statistik* under *PP 18/2016* on regional apparatus) exercise autonomous authority over *statistik sektoral daerah*, while BPS operates as a vertical central agency acting in a coaching (*pembinaan*) and standard-setting role rather than line command.

### 2.3 Satu Data Indonesia (SDI) & Digital Government Layer
- **Perpres No. 39 Tahun 2019 tentang Satu Data Indonesia (`SRC-REG-04`):**
  - `[OFFICIAL_NORM]` Mandates four core SDI principles: *Standar Data*, *Metadata*, *Interoperabilitas Data*, and *Kode Referensi dan/atau Data Induk*.
  - `[OFFICIAL_NORM]` Chapter IV (*Pasal 18-24*) establishes regional SDI governance at provincial and regency/city tiers:
    - *Pembina Data Tingkat Daerah* (*Pasal 20*): BPS vertical office (provincial/regency/city) for statistical data; regional geospatial network node (*Simpul Jaringan*) for geospatial data.
    - *Walidata Tingkat Daerah* (*Pasal 21*): Exactly **one** regional government agency per Pemda (typically *Diskominfo*), assisted by *Walidata Pendukung* inside relevant OPDs, governed via *Peraturan Kepala Daerah* (Perkada).
    - *Produsen Data Tingkat Daerah* (*Pasal 22*): Individual OPDs generating data in accordance with SDI principles and providing technical input on standards, metadata, and interoperability.
    - *Forum SDI Tingkat Daerah* (*Pasal 23*) and *Sekretariat SDI* (*Pasal 24*): Coordinated by Head of *Bappeda* (provincial/regency/city), with *ex-officio* secretariat hosted inside *Bappeda*.
- **Technical Standards Regulations:**
  - `Peraturan BPS No. 4 Tahun 2020` (`SRC-REG-05`): Technical guidelines (*Petunjuk Teknis*) for Statistical Data Standards (5 components: *konsep, definisi, klasifikasi, ukuran, satuan*) and submission/update workflow.
  - `Peraturan BPS No. 10 Tahun 2023` (`SRC-REG-06`): *Standar Data Statistik* (enacted 20 Nov 2023, promulgated 29 Nov 2023), which **revoked and replaced `Peraturan BPS No. 4 Tahun 2021`** (*Standar Data Statistik Nasional* / SDSN) `[FACT]`. Operational SDSN catalogs are subsequently updated by Kepala BPS Decrees, notably `Kepka BPS No. 846 Tahun 2024` and `Kepka BPS No. 996 Tahun 2025` `[FACT]`.
  - `Peraturan BPS No. 5 Tahun 2020` (`SRC-REG-07`): *Petunjuk Teknis Metadata Statistik* covering structured activity (*kegiatan*), variable (*variabel*), and indicator (*indikator*) metadata.
  - `Permenkominfo No. 1 Tahun 2023` (`SRC-REG-08`): *Interoperabilitas Data dalam Penyelenggaraan SPBE dan Satu Data Indonesia*, defining technical exchange formats, API/service-bus standards, and interoperability governance across SPBE and SDI.
  - `Permen PPN/Bappenas No. 16, 17, 18 Tahun 2020` (`SRC-REG-09`, `SRC-REG-10`, `SRC-REG-11`): Governs SPBE Data Management, Portal SDI (`data.go.id`) management, and central SDI working procedures, reinforced by `Perpres No. 95 Tahun 2018` (SPBE) and `Perpres No. 132 Tahun 2022` (National SPBE Architecture, `SRC-REG-12`).
- **Kemendagri Regional Integration Layer:**
  - `Permendagri No. 70 Tahun 2019` (`SRC-REG-13`): Mandates *Sistem Informasi Pemerintahan Daerah* (SIPD) for regional planning, budgeting, and reporting.
  - `Permendagri No. 5 Tahun 2024 tentang Satu Data Pemerintahan Dalam Negeri (SDPDN)` (`SRC-REG-14`): Enacted in 2024 to harmonize internal governance data and regional sectoral data (*Data Statistik Sektoral Daerah* / DSSD) with SDI via the ***e-Walidata*** module inside `SIPD-RI`, while referencing BPS national statistical standards `[OFFICIAL_NORM]`.

### 2.4 Quality Assurance, Evaluation, & Civil Service Governance Layer
- **Peraturan BPS No. 3 Tahun 2022 tentang EPSS (`SRC-REG-15`):** Governs systematic maturity evaluation (`Pasal 5-15`) yielding the composite *Indeks Pembangunan Statistik* (IPS).
- **Peraturan Kepala BPS No. 117 Tahun 2023 (`SRC-REG-17`):** Establishes *Pedoman Penjaminan Kualitas Statistik Melalui Quality Gates* (`QGate` system) inside BPS (`Pasal 3` accountability reporting). `[FACT]` While legally binding on BPS internal statistical workflows, BPS `Modul 2 (Pemutakhiran, Jan 2024)` (`SRC-EPSS-02`) adapts *Quality Gates* as a practical methodology for regional/central sectoral data producers.
- **PermenPANRB No. 12 Tahun 2022 (`SRC-REG-18`):** Governs *Jabatan Fungsional Statistisi*, designating BPS as *Instansi Pembina* for functional statisticians in both central ministries and regional governments (`Pemda`).
- **PermenPANRB No. 3 Tahun 2023 & No. 9 Tahun 2023 (`SRC-REG-19`, `SRC-REG-20`):** Embeds IPS from EPSS as an administrative governance indicator within national *Reformasi Birokrasi General* (`RB General`) evaluation, creating direct executive accountability for regional heads (*Kepala Daerah*) and regional secretariats (*Sekda*).

## 3. Digital Portal Ecosystem in Regional Practice
Regional OPD staff do not interact with a single system; rather, sectoral governance spans multiple national and regional portals `[FACT]`:

| Portal / System | Steward | Functional Scope | Primary OPD / Walidata Interaction |
|---|---|---|---|
| **ROMANTIK** | BPS | Statistical activity notification & recommendation | OPD/Walidata submits survey/compilation design before data collection (`PP 51/1999`, `UU 16/1997`) |
| **INDAH** (*Indonesia Data Hub*) & **SIRUSA** | BPS | National SDSN catalog & statistical metadata repository (activity, variable, indicator) | OPD/Walidata checks SDSN standards and submits/updates statistical metadata |
| **SIMBATIK** (EPSS Portal) | BPS | Maturity self-assessment, evidence upload, TPB verification, & TPK quality assurance | TPI (coordinated by Sekda/Diskominfo) submits 38-indicator evidence & narratives |
| **SIPD-RI (`e-Walidata`)** | Kemendagri | Regional sectoral statistical data (`DSSD`) supporting RPJPD/RPJMD/RKPD | OPD Produsen Data inputs DSSD; Diskominfo Walidata verifies; Bappeda uses for planning |
| **Portal SDI (`data.go.id`) / Portal Satu Data Daerah** | Bappenas / Diskominfo | Open data dissemination & interagency data sharing | Walidata publishes verified datasets & metadata |

## 4. Structural Tensions and Regulatory Gaps Discovered

1. **Multi-Portal Burden and Duplication Risk (`[COMPETING_INTERPRETATION]` / `[EMPIRICAL_FINDING]`):**
   Before `Permendagri 5/2024` (`e-Walidata` alignment inside `SIPD-RI`), regional governments frequently experienced tension between Kemendagri's `SIPD` reporting mandates and Bappenas/BPS's SDI/INDAH/Portal Satu Data Daerah workflows, forcing OPDs into duplicate manual entry. Even post-2024, operational alignment between `e-Walidata SIPD-RI`, `INDAH`, `ROMANTIK`, and local portals remains a coordination challenge.
2. **Weak Enforcement under `UU 16/1997` (`[COMPETING_INTERPRETATION]`):**
   DPR legislative deliberations on `RUU Statistik` (`SRC-EMP-02`) highlight that `UU 16/1997` lacks effective administrative sanctions when K/L/D/I ignore BPS recommendations, bypass standards, or retain siloed data systems. Consequently, `PermenPANRB 3/2023` (RB General leverage) and `Permendagri 5/2024` (planning/budgeting integration) currently supply the stronger compliance incentives for Pemda leadership.
3. **Regulatory Currency Lag in Training Materials (`[FACT]`):**
   Four of the five local EPSS training modules (`SRC-EPSS-01`, `03`, `04`, `05`) were published in November 2023 and still reference `PerBPS 4/2020` and `PerBPS 4/2021` without incorporating `PerBPS 10/2023` (promulgated 29 Nov 2023), `Kepka BPS 846/2024` / `996/2025`, or `Permendagri 5/2024` (SDPDN). Only `SRC-EPSS-02` (*Pemutakhiran*, Jan 2024) incorporates `Perka BPS 117/2023`. Any modern learning curriculum must explicitly bridge this post-2023 regulatory evolution.
4. **Operational vs Statutory Terminology (`Agen Statistik Sektoral`) (`[FACT]`):**
   Neither `UU 16/1997`, `PP 51/1999`, nor `Perpres 39/2019` defines a statutory organ called *Agen Statistik Sektoral*. Under `Perpres 39/2019`, the statutory regional organs are *Pembina Data*, *Walidata*, *Walidata Pendukung*, and *Produsen Data*. In field practice, *Agen Statistik Sektoral* (or *Agen Data OPD* / *Pengelola Data OPD*) is an operational designation established via *Peraturan/Keputusan Kepala Daerah* or BPS coaching initiatives to identify the specific civil servant(s) inside an OPD responsible for coordinating data collection, metadata, and SDI compliance with *Walidata Pendukung* and *Diskominfo*.
