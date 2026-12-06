# Domain 3 Knowledge Base: Proses Bisnis Statistik (GSBPM & Indonesian Workflows)

Primary Source: `SRC-EPSS-03` (`docs/kurikulum/modul-03-proses-bisnis-statistik.md`, `1,472` lines, Katalog `1202147`, Pub. `03200.2317`, Nov 2023)  
IPS Weight: **`19%`** (`4` Aspects, `7` Indicators)

## 1. Structural Framing: SDI Stages, GSBPM, and *Survei* vs *Kompromin* (`Bab 1-2`, `Hal. 19-29`)
- **Module Purpose:** Standardize sectoral statistical execution for central and regional agencies using UNECE GSBPM aligned with SDI (`Perpres 39/2019`) `[SRC-EPSS-03: Bab 1.2 (Hal. 20), L386-388]`.
- **GSBPM-to-SDI Mapping (`Bab 2.1`, `Hal. 26-28`, `L440-467`):**
  1. *Perencanaan Data* = `Specify Needs` + `Design` + `Build`
  2. *Pengumpulan Data* = `Collect`
  3. *Pemeriksaan Data* = `Process` + `Analyse`
  4. *Penyebarluasan Data* = `Disseminate` + `Evaluate`
- **Core Operational Divergence (`Tabel 2`, `Hal. 29`, `L476-498`):**
  - *Kompromin* skips: sampling frame design (`3.2.5`), sampling method design (`3.2.6`), building frame & selecting sample (`4.1`), weight calculation (`5.1.3`), and probabilistic population estimation (`5.1.4`), and does not require survey questionnaires (uses `dummy table` / `lembar kerja` + data sharing instead `[L970]`).
  - *Kompromin* **still requires**: needs specification (`3.1`), output/variable/processing/workflow design (`3.2.2-3.2.3, 3.2.7-3.2.8`), processing & dissemination build/testing (`3.3.2-3.3.3`), data collection (`4.3`), integration/editing/coding/aggregation (`5.1.1-5.1.2, 5.1.4` aggregates), analysis/disclosure control (`5.2`), and full dissemination & evaluation (`6.1-6.2`).
  - *Internal Contradiction Flag (`L584-586` vs `SRC-EPSS-05` & EPSS `5.2.1`):* `Modul 3 L586` asserts `"Kegiatan statistik yang dilakukan dengan cara survei wajib mengajukan rekomendasi kegiatan statistik ke BPS, sedangkan kegiatan statistik yang dilakukan dengan kompromin tidak wajib."` This legal narrow reading of `PP 51/1999 Ps. 26` ("survei") stands in tension with `Modul 5` and EPSS `5.2.1` operational practice encouraging `ROMANTIK` registration across sectoral activities.

## 2. Stage 1: Perencanaan Data (`Bab 3`, `Hal. 33-78`, `L502-1027`)

### 2.1 Identifikasi Kebutuhan (`3.1`, `L506-555`)
Six sub-steps applying equally to *survei* and *kompromin*:
1. `3.1.1` Identify initial data/indicators needed (linked to Forum SDI *Daftar Data*, *Data Prioritas*, *Renaksi SDI*, access constraints) `[L508-524]`.
2. `3.1.2` Consult & confirm needs with stakeholders via *Forum SDI* `[L526-528]`.
3. `3.1.3` Determine statistical output objectives `[L530-532]`.
4. `3.1.4` Identify concepts & definitions aligned with existing statistical standards (triggering SDS submission if missing) `[L534-540]`.
5. `3.1.5` Check existing data availability via **Website Metadata Statistik / INDAH** (`L542-548`); if existing data satisfies needs, opt for **kompilasi data** rather than launching redundant surveys/censuses!
6. `3.1.6` Draft activity proposal / KAK / TOR (`what, why, who, when, where, how, estimated budget`) `[L550-554]`.

### 2.2 Perancangan (`3.2`, `L556-959`)
- **`3.2.1.1` Rekomendasi Kegiatan Statistik (`ROMANTIK`) (`L566-586`):** Before collecting survey data (`PerBPS 4/2019` & `PP 51/1999`), Pemda coordinates with *Walidata*, checks `https://indah.bps.go.id` to avoid duplication, submits notification via `https://pst.bps.go.id` (menu Rekomendasi) or offline, revises until approved, and prints recommendation ID on questionnaires/worksheets.
- **`3.2.1.2` Standar Data Statistik (`L588-702`):**
  - 3 identification steps (`Gambar 2`, `L600-604`): identify indicator/single-vs-derived variables -> determine scope (*ekonomi, sosial, pertanian, neraca*) -> formalize 5 components (*konsep, definisi, klasifikasi, ukuran, satuan*; illustrated via SDG Urban Public Transport `Tabel 3`, `14` items, `L610-656`).
  - **Two Submission Channels:**
    - *Lintas Instansi* (`Gambar 3-4`, `L672`): Produsen Kab/Kota -> Walidata Kab/Kota -> Walidata Prov -> Walidata Pusat -> Pembina Data Pusat (BPS) reviews & approves/returns.
    - *Tidak Lintas Instansi* (`Gambar 5`, `L678`): Local/provincial producers cannot enact standalone standards; they consult Pembina Data and propose through central K/L, which establishes internal standards and notifies BPS Pusat. *(Note: `L678` contains copy-paste typo calling Gambar 5 "lintas instansi").*
  - **Submission Forms:** Check existing standards (`Perka BPS 126/2020 MFSDS`, updated later via `PerBPS 10/2023`), submit **Form KUC-USDS** (`Gambar 6-7`) or update form (`Gambar 8`), plus self-assessment form (`Gambar 9`) `[L684-700]`.
- **`3.2.2` Merancang Output (`L706-708`):** Design `dummy table` / indicator list and dissemination media/storage/outreach plan.
- **`3.2.3` Merancang Konsep & Definisi Variabel (`L710-841`):**
  - Variable criteria (`Kerlinger, 2006`): relevant, observable/measurable, clearly defined/classified `[L718-724]`.
  - Documented via **Form MS-Var** (`Tabel 4`, `12` attributes, `L730-776`) and **Metadata Indikator** (`Tabel 5`, `16` attributes numbered `1..15` with duplicate `#14`, `L784-840`; exemplified by *Indeks Kepuasan Jamaah Haji Indonesia / IKJHI*).
- **`3.2.4` Merancang Pengumpulan Data (`L842-863`):** Maps 4 statutory collection modes (*Sensus, Survei, Kompromin, Cara Lain*) to concrete methods: survey (`PAPI`, `CAPI`, offline/online `swacacah`, `observasi`) vs *kompromin* (`data sekunder`, `dummy tabel / lembar kerja`, `Web API`, `Web Crawling`).
- **`3.2.5` & `3.2.6` Kerangka Sampel & Metode Pengambilan Sampel (`Survei Only`, `L866-945`):**
  - *Frames:* `Area frame` (stage 1 maps) vs `List frame` (stage 2 units) `[L870]`.
  - *Sample Size Parameters:* key indicator (max required across key indicators), smallest target domain, relative `MoE` (`5-10%` at `95%` confidence; `20%` upper bound for key indicators), estimation domains, budget `[L876-880]`.
  - *Formulas (`L884-904`, PDF OCR equation formatting degraded in MD):* Standard normal proportion formula with finite-population & response-rate `r` adjustment; simplified **Yamane (1967)** formula `n = N / (N*e^2 + 1)` (rendered imperfectly in `L888` as `m = ...`); household size/deff adjustment; proportional & square-root domain allocation `n_h`.
  - *Sampling Methods (`Tabel 6`, `L910-944`):* **Probability** (`SRS`, `Systematic`, `PPS` with Measure of Size) vs **Non-Probability** (`Accidental/Convenience`, `Quota`, `Purposive`, explicitly warning non-probability cannot compute sampling error or support population inference `[L940-944]`).
- **`3.2.7` & `3.2.8` Processing/Analysis Design & Workflow Design (`L946-958`):** Applies to **both** *survei* and *kompromin*.

### 2.3 Implementasi (`3.3`, `L960-1027`)
- **`3.3.1` Instruments (`L964-1002`):** Surveys require questionnaires + enumerator manual (*buku pedoman pencacahan*) + unique doc IDs; *kompromin* replaces questionnaires with `dummy table / lembar kerja` (`L970`). Details question types (open -> interval/ratio; closed -> nominal/ordinal; hybrid) and 6 question-writing rules (avoid double-barreled, leading, sensitive, intimidating, missing `time reference`, reliability-trap pairs; apply skip patterns & contingency questions) `[L972-996]`.
- **`3.3.2` Build Processing & Dissemination Components (`L1004-1010`):** Tools cited include `SPSS`, `Microsoft Excel`, custom desktop/web apps, and DB clients (`Microsoft Access`, `Navicat`, `DBeaver`). Applies to **both** *survei* and *kompromin*.
- **`3.3.3` Testing Validity, Reliability, & Business Process (`L1012-1026`):** Pilot test evaluating construct validity and test-retest consistency (`Singarimbun & Effendi, 1982`) with companion instruments.

## 3. Stage 2: Pengumpulan Data (`Bab 4`, `Hal. 81-86`, `L1030-1085`)
- **`4.1` Build Frame & Select Sample (`L1036-1058`):** Illustrated via BPS Susenas (`SP2020` census blocks + household listing) and Survei Ubinan (`ST2013` + prior subround); stresses cross-survey overlap coordination. (Omitted for *kompromin*).
- **`4.2` Pelatihan Petugas (`L1060-1066`):** Instructor-led training proportional to regional workload, incorporating **role-playing interview practice** and post-training comprehension testing.
- **`4.3` Pengumpulan Data (`L1068-1085`):** Covers `Wawancara` (`PAPI`/`CAPI` with structured vs unstructured/semi-structured guides, summarizing `Kerlinger` strengths & `Yin 2003` bias risks), `Swacacah` (paper/web/email), and `Observasi`.

## 4. Stage 3: Pemeriksaan Data (`Bab 5`, `Hal. 89-100`, `L1088-1229`)
- **Iterative Parallelism (`L1094`):** Explicitly notes processing steps run in parallel and iteratively (`Gambar 16`).
- **`5.1.1` Integrasi Data (`L1102-1104`):** Combines internal and external sources (example: integrating TPI fish-catch survey records with ministerial registered fisher registry).
- **`5.1.2` Penyuntingan (`Editing, Coding, Imputasi`, `L1106-1108`):** Checks/fixes illegible/erroneous entries and assigns codes (example: coding SKM customer satisfaction forms). *(Note: subheading includes "Imputasi", yet body text `L1108` omits explicit imputation algorithms).*
- **`5.1.3` Menghitung Penimbang (`Weight`, `L1112-1133`):** Survey-only base weight `w = 1/f` adjusted for non-response (`w_nr`) and non-coverage (`w_nc`), plus post-stratification calibration.
- **`5.1.4` Estimasi & Agregat (`L1136-1192`):** Direct estimation vs indirect *ratio estimation* (`R_hat = y_bar / x_bar`), plus 4 precision metrics (`Standard Error`, guideline `SE <= 5%` of estimate `[L1176]`, `CV / RSE`, `95% Confidence Interval`, and `Design Effect / Deff` referencing `Kish 2005`).
- **`5.2.1` Penyahihan Output (`L1196-1208`):** Validates tabulations against coverage, response rate, metadata-paradata consistency, external benchmarks, internal consistency, and initial hypotheses.
- **`5.2.2` Interpretasi Output (`L1210-1224`):** Domain interpretation, supporting evidence, metadata preparation, pre-release internal discussion.
- **`5.2.3` Disclosure Control (`L1226-1228`):** Safeguards confidentiality across published microdata and tabulations.

## 5. Stage 4: Penyebarluasan Data (`Bab 6`, `Hal. 103-113`, `L1232-1334`)
- **`6.1.1` Sinkronisasi Data & Metadata (`L1244-1266`):** Reconciles initial planned metadata with final actual execution across Kegiatan, Variabel, and Indikator metadata before uploading to Portal SDI & BPS metadata repositories (`PP 51/1999`, `Perpres 39/2019`).
- **`6.1.2` Produk Diseminasi (`L1268-1278`):** Books, brochures, microdata, tables, infographics, motion graphics, interactive touchscreen/web charts.
- **`6.1.3` Manajemen Rilis (`L1282-1292`):** Release calendars (*Senarai Rencana Terbit*), embargo/restricted-access rules, and structured *press release* workflows.
- **`6.1.4` Promosi (`L1294-1302`):** Targeted social media outreach, exhibitions, talkshows, workshops.
- **`6.1.5` Manajemen User Support (`L1304-1312`):** Covers physical/inclusive service standards (front office consultation, disability access, suggestion/complaint boxes), periodic subscription notifications, explicit SLA response timelines with delay notices, and website keyword search.
- **`6.2.1` & `6.2.2` Evaluasi (`L1314-1334`):** Collects feedback from users, staff, and stage reports into a formal **Laporan Evaluasi** + **Rencana Aksi** (illustrated by *BPS Provinsi Jambi 2018 Survey Kebutuhan Data*, where adding physical door notices fixed users missing website service hours `[L1328-1332]`).

## 6. Domain 3 EPSS Maturity Indicators (`Bab 7`, `Hal. 117-121`, `L1338-1468`)
**Note:** Unlike `Bab 2 Tabel 1` (34 steps), `Bab 7` evaluates **full UNECE 44-sub-process alignment** (`6+6+7+4+8+5+5 = 41` activities across Aspects `7.1-7.4`, with Phase 8 Evaluate embedded as periodic review/evaluation/updating across every indicator!):
1. **`3.1.1` Pendefinisian Kebutuhan Statistik** (*Perencanaan* `32%` aspect): 6 *Specify Needs* steps + periodic review/evaluation/update `[L1346-1360]`.
2. **`3.1.2` Desain Statistik**: 6 *Design* steps + national/international standard alignment + periodic review/evaluation/update `[L1362-1380]`.
3. **`3.1.3` Penyiapan Instrumen**: 7 *Build* steps + periodic review/evaluation/update `[L1382-1398]`.
4. **`3.2.1` Proses Pengumpulan Data / Akuisisi Data** (*Pengumpulan* `26%` aspect): 4 *Collect* steps (explicitly notes frame/sampling steps omitted for census or *kompilasi data* `[L1412]`) + periodic review/evaluation/update `[L1402-1412]`.
5. **`3.3.1` Pengolahan Data** (*Pemeriksaan* `21%` aspect): 8 *Process* steps + periodic review/evaluation/update `[L1416-1436]`.
6. **`3.3.2` Analisis Data**: 5 *Analyse* steps + periodic review/evaluation/update `[L1438-1450]`.
7. **`3.4.1` Diseminasi Data** (*Penyebarluasan* `21%` aspect): 5 *Disseminate* steps + periodic review/evaluation/update `[L1452-1468]`.
