# EPSS and Indeks Pembangunan Statistik (IPS) Governance Mechanics (PHASE 01)

Phase: `PHASE_01` (`Statistical Sectoral Ecosystem & Regulatory Foundations`)  
Date: 2026-12-06

## 1. Purpose and Legal Basis of EPSS
Under `Peraturan BPS No. 3 Tahun 2022` (`SRC-REG-15`), **Evaluasi Penyelenggaraan Statistik Sektoral (EPSS)** is a systematic assessment process measuring the capability (*tingkat kematangan* / maturity level) of sectoral statistical governance across central ministries/agencies (*Instansi Pusat*) and regional governments (*Pemerintahan Daerah*: provinces, regencies, and cities) `[OFFICIAL_NORM]`. Its composite output is the **Indeks Pembangunan Statistik (IPS)**, scored on a continuous scale from `1.00` to `5.00` `[OFFICIAL_NORM]`.

## 2. Structural Architecture, Weights, and Cross-Source Verification

### 2.1 Five Domains, 19 Aspects, 38 Indicators
Per the Annex (*Lampiran*) of `PerBPS 3/2022`, verified across `SRC-REG-15` and `SRC-PSS-02`:

| Domain | Official Weight | Aspects (Count & Aspect Weights) | Indicators (Count) | Primary Unit of Assessment |
|---|---|---|---|---|
| **1. Prinsip Satu Data Indonesia (SDI)** | **28%** | 4 Aspects: Standar Data Statistik (`25%`), Metadata Statistik (`25%`), Interoperabilitas Data (`25%`), Kode Referensi/Data Induk (`25%`) | **4** | Statistical Activities / Agency Data |
| **2. Kualitas Data** | **24%** | 5 Aspects: Relevansi (`21%`), Akurasi (`16%`), Aktualitas & Ketepatan Waktu (`21%`), Aksesibilitas (`21%`), Keterbandingan & Konsistensi (`21%`) | **10** | Statistical Activities |
| **3. Proses Bisnis Statistik** | **19%** | 4 Aspects: Perencanaan Data (`32%`), Pengumpulan Data (`26%`), Pemeriksaan Data (`21%`), Penyebarluasan Data (`21%`) | **7** | Statistical Activities (GSBPM-aligned) |
| **4. Kelembagaan** | **17%** | 3 Aspects: Profesionalitas* (`35%`), SDM yang Memadai & Kapabel* (`30%`), Pengorganisasian Statistik* (`35%`) | **10** | Agency / Pemda Institution (`*`) |
| **5. Statistik Nasional** | **12%** | 3 Aspects: Pemanfaatan Data Statistik* (`34%`), Pengelolaan Kegiatan Statistik (`33%`), Penguatan SSN Berkelanjutan* (`33%`) | **7** | Mixed: 2 Institutional Aspects (`*`) + 1 Activity Aspect |
| **Total** | **100%** | **19 Aspects** | **38 Indicators** | Hybrid (Activity + Institutional) |

### 2.2 Critical Verification Findings (`PHASE_01` Audit)
1. **Resolution of Secondary Domain Weight Error:** One non-primary web summary retrieved during search misstated Domain 3/4/5 weights as `17% / 16% / 15%`. Cross-verification against `Lampiran PerBPS 3/2022`, provincial EPSS decrees, `SRC-PSS-02`, and all five BPS EPSS modules (`SRC-EPSS-01`..`05`) confirms the authoritative weights are **`28%`, `24%`, `19%`, `17%`, `12%`** `[FACT]`.
2. **Resolution of Local Slide Typo in Domain 4 Aspect Weights:** `SRC-PSS-02` (`ringkasan-pembelajaran-pss.md` L76-L78, L83) flagged that its source slide displayed Domain 4 aspect weights as `35%`, `30%`, `30%` (summing to `95%`). Verification against `PerBPS 3/2022` operational guides (`SRC-REG-15` / provincial EPSS guidance) confirms the true Domain 4 aspect weights are **Profesionalitas `35%`**, **SDM yang Memadai dan Kapabel `30%`**, and **Pengorganisasian Statistik `35%`** (summing to `100%`) `[FACT]`.

## 3. Scoring, Maturity Levels, and Predicate Bands

### 3.1 Composite Formula
$$\text{IPS} = \sum_{k=1}^{5} \left( \text{Bobot Domain}_k \times \text{Nilai Domain}_k \right)$$
Each indicator is assessed on a `1` to `5` capability maturity scale (adapted from Capability Maturity Model logic) and aggregated upward via weighted averages through Aspects to Domains `[OFFICIAL_NORM]`:
- **Level 1 (`Rintisan`):** Ad-hoc, undocumented, unstandardized activities.
- **Level 2 (`Terkelola`):** Managed informally or partially by individual units without agency-wide standardization.
- **Level 3 (`Terdefinisi`):** Standardized, formally documented, and applied consistently across units/activities.
- **Level 4 (`Terpadu dan Terukur`):** Integrated across systems/agencies with systematic measurement, evaluation, and quality review.
- **Level 5 (`Optimum`):** Continuous improvement, periodic evaluation-driven updating, and sustained excellence. *(Note: `PerBPS 3/2022 Ps. 5(3)` summary texts occasionally render Level 5 interchangeably with the top predicate term `Memuaskan`, whereas EPSS rubric guides use `Optimum` for indicator Level 5 and `Memuaskan` for the top composite IPS predicate band `[FACT]`.)*

### 3.2 Composite IPS Predicate Thresholds
- `IPS < 1.8`: **Kurang**
- `1.8 <= IPS < 2.6`: **Cukup**
- `2.6 <= IPS < 3.5`: **Baik**
- `3.5 <= IPS < 4.2`: **Sangat Baik**
- `4.2 <= IPS <= 5.0`: **Memuaskan**

## 4. Object of Evaluation and Governance Mechanics

### 4.1 Hybrid Object Selection Rule ("Up to Two Statistical Activities")
While institutional indicators (`*`, primarily Domains 4 and parts of Domain 5) evaluate the Pemda/agency as a whole, activity-level indicators evaluate **up to two (2) representative sectoral statistical activities** submitted by the agency `[OFFICIAL_NORM]`:
- Activities must support regional/national priorities or core agency mandates, must already be **completed** within the `N-2` year window prior to self-assessment (planned or currently ongoing activities are ineligible), and may use survey, census, administrative compilation (*kompromin*), or other methods (e.g., Big Data).
- **Continuity Rule:** If prior IPS was `< 2.6` (*Kurang* or *Cukup*), the Pemda may resubmit the same statistical activity title (newer execution year) to demonstrate remediation progress; if prior IPS was `>= 2.6` (*Baik* or higher), the Pemda is directed to submit **new** statistical activities to broaden institutional quality coverage `[OFFICIAL_NORM]`.

### 4.2 Evaluation Workflow & Institutional Safeguards
Per `PerBPS 3/2022 Ps. 7-15`:
1. **Cadence:** Legally mandated at least once every two years or ad-hoc as needed (`Ps. 7`); in practice executed annually in `2023`, `2024`, and `2025` cycles (`Kepka BPS No. 741/2023`, `Kepka BPS No. 605/2024`, `SRC-REG-15`) `[FACT]`.
2. **Stage 1: *Penilaian Mandiri* (*Self-Assessment*):** Conducted by **Tim Penilai Internal (TPI)** inside `SIMBATIK`, coordinated by *Sekda* (or *Pejabat Pimpinan Tinggi Pratama* kesekretariatan at kabupaten/kota), submitting Level 1-5 claims, narratives, and documentary evidence (*eviden*) `[OFFICIAL_NORM]`.
3. **Stage 2: *Penilaian Dokumen*:** Conducted by **Tim Penilai Badan (TPB)** (BPS civil servants/experts) verifying evidence validity; unsupported claims are downgraded `[OFFICIAL_NORM]`.
4. **Stage 3: *Penilaian Interviu* & Optional *Visitasi*:** Live clarification interviews (and optional on-site visitation) to verify that practices described in documents genuinely operate in reality `[OFFICIAL_NORM]`.
5. **Stage 4: *Penjaminan Kualitas* & Harmonization:** Reviewed by **Tim Penjaminan Kualitas (TPK)** through provincial and national plenary harmonization before final IPS determination by *Kepala BPS* `[OFFICIAL_NORM]`.

## 5. Empirical Ecosystem Outcomes and Policy Incentives (Preliminary Signals)
- **National Empirical Distribution Signal (`[EMPIRICAL_FINDING]`):** During initial nationwide EPSS implementation (`2023`-`2024`), although hundreds of central and regional loci were evaluated, official BPS *Anindhita Wistara Data* award announcements (`2024`) show even top-performing regencies/cities (e.g., Kab. Tangerang, Kab. Bekasi, Kab. Ciamis, Kota Tangerang, Kota Malang) largely clustered in the **`Baik` (`2.6 - <3.5`)** band, with a substantial share of Pemda nationally remaining in **`Kurang` (`<1.8`)** and **`Cukup` (`1.8 - <2.6`)** (`SRC-EMP-01`). Detailed distribution statistics across all ~500+ Pemda will be probed in `PHASE_02`.
- **High-Salience External Incentives (`[OFFICIAL_NORM]`):** Because `IPS` is embedded within KemenPANRB's `RB General` evaluation (`PermenPANRB 3/2023` & `9/2023`) and linked to Kemendagri's planning/SDPDN architecture (`Permendagri 5/2024`), regional leadership faces genuine reputational and bureaucratic incentives to raise IPS.
- **Unintended Compliance Risk (`[HYPOTHESIS]`):** High external stakes paired with weak internal statistical literacy create a risk of **compliance gaming** (e.g., optimizing evidence for only 2 selected activities to raise IPS while leaving routine OPD administrative compilation untouched). `PHASE_02` must investigate whether this tension manifests empirically on the ground.

## 6. Unresolved Questions & Knowledge Gaps Handed Off to `PHASE_02` and `PHASE_04`
1. **For `PHASE_02` (OPD Reality):** What exact share of Pemda scored `Kurang`/`Cukup` in 2023-2024, and what specific indicators/domains caused the largest verification downgrades between TPI self-assessment and TPB final IPS?
2. **For `PHASE_02` (Personnel & Practice):** How many regional Pemda actually possess *JF Statistisi* personnel (`PermenPANRB 12/2022`), vs relying on generalist administrative staff (*pelaksana* / *analis*) appointed as *Agen Statistik* / *Walidata Pendukung*?
3. **For `PHASE_02` (Portal Friction):** How do frontline OPD personnel practically navigate `SIPD-RI e-Walidata`, `ROMANTIK`, `INDAH`, and `SIMBATIK` simultaneously?
4. **For `PHASE_04` (EPSS Knowledge Base):** Complete indicator-by-indicator mapping of all 38 indicators, exact Level 1-5 operational definitions, and required documentary *eviden* across all five EPSS modules (`SRC-EPSS-01`..`05`).
