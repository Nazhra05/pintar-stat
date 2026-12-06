# GSBPM Contextualization: Kompromin vs Survey vs Alternative Data Sources (PHASE 03)

Phase: `PHASE_03` (`Comprehensive GSBPM & Indonesian Sectoral Statistics Contextualization`)  
Date: 2026-12-06

## 1. Why Data-Source Differentiation Is Crucial for Indonesian OPDs
Under `UU 16/1997` (`SRC-REG-01`) and `SRC-EPSS-03` (`L472`), Indonesian sectoral statistics are generated via three primary collection modalities:
1. **Survei** (and **Sensus**, though censuses are almost exclusively BPS *Statistik Dasar*): Purpose-built statistical collection from sampled or full-population respondents.
2. **Kompilasi Produk Administrasi (*Kompromin*):** Secondary compilation, harmonization, and statistical production built from existing operational government records (e.g., *Puskesmas* patient logs, civil registry records, school registers, agricultural extension reports, tax/permit registries).
3. **Cara Lain (Big Data / Digital Transactions / Sensor / Web Data):** Emerging automated digital exhaust or platform analytics (addressed in EPSS Indicator 5.3.3 and GSBPM v5.2).

Because `PHASE_02` established that regional OPDs execute ***Kompromin* overwhelmingly more often than probability surveys** (`SRC-EMP-05`), uncritically teaching survey-centric GSBPM causes confusion and operational evasion. Conversely, assuming *Kompromin* skips almost everything after collection destroys data quality.

## 2. Sub-Process Mapping Across Three Collection Modalities

Status codes below apply UNECE administrative data guidance (`SRC-INT-03`) alongside Indonesian sectoral rules (`SRC-EPSS-03` Tabel 2, `L476-498`) `[OFFICIAL_NORM]` / `[COMPETING_INTERPRETATION]`:
- **CORE:** Mandatory/primary execution.
- **ADAPTED:** Must still be performed, but the technical object changes (e.g., administrative MoU/API/format design instead of questionnaire/sample design).
- **OPTIONAL / SKIP:** Legitimately omitted (e.g., survey sampling/weights on complete administrative populations).

| GSBPM Phase & Sub-Processes | Probability *Survei* | *Kompilasi Produk Administrasi (Kompromin)* | *Cara Lain* (Big Data / Automated Platform Logs) | Critical Friction / Misconception Risk for OPDs |
|---|---|---|---|---|
| **1. Specify Needs (`1.1`-`1.6`)** | **CORE** (`1.1`-`1.6`) | **CORE** (`1.1`-`1.6`) | **CORE** (`1.1`-`1.6`, especially `1.5` legal/ethical access check) | **High Risk:** OPDs often treat `1.5` (*Check data availability*) backwards by dumping whatever table *already exists* in Excel rather than verifying whether administrative concepts (`1.4`) actually match policy user needs (`1.1`-`1.3`). |
| **2. Design (`2.1`-`2.6`)** | **CORE** (`2.1`-`2.6`) | **`2.1`, `2.2`, `2.5`, `2.6` CORE; `2.3` ADAPTED; `2.4` SKIP** (unless sub-sampling records) | **`2.1`, `2.2`, `2.5`, `2.6` CORE; `2.3` ADAPTED (API/scraping); `2.4` ADAPTED/SKIP** | **Severe Misconception (`SRC-EPSS-03` L484 vs `SRC-INT-03`):** `Modul 3` Tabel 2 notes *Kompromin* uses a *dummy table* (`3.1`) and does "not specifically design collection methods." UNECE (`2.3` for ADS) stresses that **collection/acquisition design IS STILL ESSENTIAL** for admin data: defining extraction schemas, delivery frequency, provider SOPs/MoUs, and submission validation rules (`Permenkominfo 1/2023`). |
| **3. Build (`3.1`-`3.7`)** | **CORE** (`3.1`-`3.7`) | **ADAPTED** (`3.1` = build/reuse structured *dummy table* / ingestion template; `3.2`-`3.7` = build & test validation rules, upload workflow, dissemination bridge) | **CORE / ADAPTED** (heavy focus on `3.2` automated ETL/ML pipelines & `3.5` stress testing) | **Operational Gap:** OPDs skip `3.1` (*dummy table* validation rules) and `3.5`-`3.6` (testing extraction workflows), accepting inconsistent multi-tab Excel layouts from internal *Bidang/UPTD*. |
| **4. Collect (`4.1`-`4.4`)** | **CORE** (`4.1` frame/sample, `4.2` enumerator training, `4.3` field interview, `4.4` closeout) | **`4.1` SKIP; `4.2` ADAPTED** (briefing *UPTD/Bidang* record clerks + setting ingestion portal); **`4.3` ADAPTED** (receiving/extracting admin files); **`4.4` CORE** (receipt completeness audit) | **`4.1` SKIP; `4.2`-`4.4` ADAPTED** (automated ingestion, API token setup, completeness logging) | **High Risk:** Skipping `4.2` (briefing admin record clerks on definitions) and `4.4` (checking whether *all* sub-districts/clinics/schools actually reported!) causes silent under-coverage disguised as complete administrative totals. |
| **5. Process (`5.1`-`5.8`)** | **CORE** (`5.1`-`5.8`) | **`5.1`-`5.5`, `5.7`-`5.8` CORE; `5.6` SKIP** (no sample weights unless calibrated/sub-sampled) | **`5.1`-`5.5`, `5.7`-`5.8` CORE** (plus algorithmic noise filtering); **`5.6` ADAPTED/SKIP** (bias adjustment weighting if non-representative) | **Severe Quality Failure (`PHASE_02`):** Because `5.6` (*weights*) is skipped, OPDs frequently also skip `5.1` (linking/deduplicating IDs across units), `5.2` (standard classification coding), `5.3` (outlier/missing-unit detection), and `5.4` (verified error correction), publishing raw administrative counts with duplicates or unrecorded zeroes! |
| **6. Analyse (`6.1`-`6.5`)** | **CORE** (`6.1`-`6.5`) | **CORE** (`6.1`-`6.5`) | **CORE** (`6.1`-`6.5`, heavy coherence check in `6.2` against official benchmarks) | **Neglected Step:** OPDs jump straight from Excel sum (`5.7`) to portal upload (`7.1`), skipping `6.2` (year-over-year & cross-source plausibility check), `6.3` (contextual explanation of spikes/drops), and **`6.4` (*Disclosure Control*)**, risking unlawful exposure of small-cell individual/facility records (`UU 16/1997 Ps. 21`). |
| **7. Disseminate (`7.1`-`7.5`)** | **CORE** (`7.1`-`7.5`) | **CORE** (`7.1`-`7.5`) | **CORE** (`7.1`-`7.5`) | **Metadata Disconnect:** `7.1` (*Update output systems*) requires strict **data-metadata synchronization** before release (`7.3`), yet OPDs routinely publish tables without updating metadata or upload PDFs lacking machine-readable CSV/API (`7.2`). |
| **8. Evaluate (`8.1`-`8.3`)** | **CORE** (`8.1`-`8.3`) | **CORE** (`8.1`-`8.3`) | **CORE** (`8.1`-`8.3`) | **Missing for EPSS Level 4-5:** EPSS Levels 4-5 require documented periodic review and follow-up action plans (`8.2`-`8.3`). Without logging *reviu & evaluasi* minutes and concrete changes for next year's compilation, OPDs remain capped at Level 3 or lower. |

## 3. Specific Error Profile of *Kompromin* vs *Survei*
Training for Indonesian OPD generalists must explicitly contrast statistical error structures `[OFFICIAL_NORM]` / `[COMPETING_INTERPRETATION]`:
- **Survey Dominant Risks:** Sampling variance, poorly defined sampling frame (`4.1`), non-response bias (`4.3`), interviewer misunderstanding (`4.2`), miscalculated sampling weights (`5.6`).
- ***Kompromin* Dominant Risks:**
  1. **Concept-Definition Drift:** Administrative records capture *registered events/eligibility* (e.g., people visiting a clinic or applying for assistance) rather than *true population prevalence* (e.g., total sick or poor residents).
  2. **Silent Missing Units / Delayed Reporting:** If 2 out of 12 *kecamatan* fail to submit monthly records by cutoff (`4.4`), naive summation (`5.7`) reports a fake downward trend.
  3. **Duplicate / Unlinked Entity Records (`5.1`):** Multiple administrative files lacking a unique *NIK/NPSN/Kode Wilayah* create double counting.
  4. **Classification Mismatch (`5.2`):** Sub-units use informal local labels rather than standard `KBJI/KBLI/Kode Wilayah BPS/Kemendagri`.
  5. **Confidentiality Leakage in Small Cells (`6.4`):** Administrative tables disaggregated by village and rare diagnosis/characteristic (`n = 1` or `2`) can re-identify citizens if published without suppression/aggregation rules.
