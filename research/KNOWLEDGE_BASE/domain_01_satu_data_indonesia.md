# Domain 1 Knowledge Base: Prinsip Satu Data Indonesia (SDI)

Primary Source: `SRC-EPSS-01` (`docs/kurikulum/modul-01-satu-data-indonesia.md`, `855` lines, Katalog `1202146`, Pub. `03200.2316`, Nov 2023)  
IPS Weight: **`28%`** (`4` Aspects, `4` Indicators)

## 1. Purpose, Legal Basis, and Definition of SDI
- **Module Purpose:** Provide uniform operational guidance for central and regional government agencies on data governance aligned with *Satu Data Indonesia* (SDI) `[SRC-EPSS-01: Bab 1.2 (Hal. 18-19), L259-266]`.
- **Legal Basis Listed (`13` Instruments):** `UU 16/1997`, `UU 23/2014` (*Statistik* as mandatory non-basic regional affair), `PP 51/1999`, `PP 18/2016` (regional apparatus clustering *statistik* with *kominfo* and *persandian* when standalone agency threshold is unmet), `Perpres 39/2019`, `PerBPS 4/2019` (NSPK Pemda), `PerBPS 4/2020`, `PerBPS 5/2020`, `PerBPS 3/2022`, `Kepka BPS 5, 6, 7, 8 Tahun 2000` `[SRC-EPSS-01: Bab 1.1 & 1.3 (Hal. 17-20), L253-298]`.
  - *Post-2023 Regulatory Update (`PHASE_01`):* `PerBPS 4/2021` (cited at `L361` & `L809`) was later revoked by `PerBPS 10/2023` (`SRC-REG-06`), and regional data governance was further aligned via `Permendagri 5/2024` (`SRC-REG-14`).
- **Official Definition (`Perpres 39/2019`):** *Satu Data Indonesia adalah kebijakan tata kelola data pemerintah untuk menghasilkan data yang akurat, mutakhir, terpadu, dan dapat dipertanggungjawabkan, serta mudah diakses dan dibagipakaikan antar instansi pusat dan instansi daerah* `[SRC-EPSS-01: Bab 2.1 (Hal. 25), L329]`.
- **Four Core Objectives of SDI (`L309-315`):** (1) provide governance guidelines for development planning/execution/evaluation/control; (2) realize accurate, current, integrated, accountable, accessible, and shareable data; (3) drive openness/transparency for data-based policymaking; (4) support SSN `[SRC-EPSS-01: Bab 2.1 (Hal. 23), L309-315]`.
- **Four Data Types Covered by SDI (`Hal. 24`, `L319-325`):**
  1. *Data Statistik* (numerical population characteristics from collection, processing, presentation, analysis; e.g., IPM, Inflasi, PDB, Jumlah Guru).
  2. *Data Geospasial* (geographic location, dimensions, natural/human objects; e.g., protected paddy field map >=1:5,000).
  3. *Data Keuangan Negara Tingkat Pusat* (central accounting data; e.g., RKA K/L, RDP BUN).
  4. *Data lain* needed for development planning/control (e.g., Big Data, statutory regulations).

## 2. The Four Principles of SDI (`Bab 2.2`, `Hal. 25-32`)

### 2.1 Standar Data (`Bab 2.2.1`, `Hal. 25-27`, `L337-366` & `Bab 6.1`, `L787-812`)
- **Definition:** Underlying technical standard ensuring unified semantics, comparability across regions/time, and non-duplication `[L339-349]`.
- **Five Mandatory Components (`Perpres 39/2019`):**
  1. *Konsep*: underlying idea and production purpose of the data `[L351, L793]`.
  2. *Definisi*: explanation clearly bounding meaning and scope from other data `[L353, L795]`.
  3. *Klasifikasi*: systematic grouping into categories set by *Pembina Data* or broadly standardized `[L357, L797]`.
  4. *Ukuran*: unit/dimension used to measure quantity, rate, or coverage `[L359, L799]`.
  5. *Satuan*: specific quantity serving as measurement standard (e.g., %, orang, km) `[L361, L801]`.
- **Two Classification Tiers (`L363-365`, `L809-811`):**
  - Cross-agency standards (*lintas instansi pusat/daerah*): established by Central *Pembina Data* (BPS `SDSN`, accessible at `https://indah.bps.go.id/standar-data-statistik-nasional`).
  - Agency-specific internal standards (*kebutuhan tugas/fungsi instansi*): set by Minister/Central Agency Head, provided they reference BPS standards `[L365, L811]`.

### 2.2 Metadata Statistik (`Bab 2.2.2`, `Hal. 28-31`, `L369-410` & `Bab 6.2`, `L813-829`)
- **Definition:** Structured and standardized information describing and explaining data to facilitate search, usage, and management ("data about data") `[L371, L815]`.
- **Stakeholder Benefits (`L372-383`):** Helps *Pembina Data* measure maturity and target coaching; helps *Produsen Data* avoid duplication and cut budget waste; helps *Walidata* document processing/limitations; helps *Pengguna Data* prevent misinterpretation.
- **Staff Turnover Function (`L825`):** Modul 1 explicitly notes that embedded metadata guarantees institutional memory so data context can be rapidly retrieved during **staff turnover (*pergantian staf penanggungjawab data*)** `[SRC-EPSS-01: Bab 6.2 (Hal. 71), L825]`.
- **Three Metadata Types & Exact Standardized Field Counts (`PerBPS 5/2020`, `Hal. 29-30`, `L387-406`):**
  1. **Metadata Kegiatan Statistik (`Tabel 1`, `9` items):** (1) Nama kegiatan statistik, (2) Identifikasi penyelenggara, (3) Tujuan pelaksanaan, (4) Periode pelaksanaan, (5) Cakupan wilayah, (6) Rancangan pengumpulan data/metodologi, (7) Rancangan pengolahan data, (8) Level estimasi, (9) Analisis.
  2. **Metadata Variabel Statistik (`Tabel 2`, `12` items):** (1) Kode Kegiatan, (2) Nama Variabel, (3) Alias, (4) Konsep, (5) Definisi, (6) Referensi Pemilihan, (7) Referensi Waktu, (8) Tipe Data, (9) Domain Value/Klasifikasi Isian, (10) Aturan Validasi, (11) Kalimat Pertanyaan, (12) Apakah Variabel dapat Diakses Umum.
  3. **Metadata Indikator Statistik (`Tabel 3`, `14` items):** (1) Nama Indikator, (2) Konsep, (3) Definisi, (4) Interpretasi, (5) Metode/Rumus Penghitungan, (6) Ukuran, (7) Satuan, (8) Klasifikasi, (9) Publikasi Ketersediaan Indikator Pembangun, (10) Nama Indikator Pembangun, (11) Kode Kegiatan Penghasil Variabel Pembangun, (12) Nama Variabel Pembangun, (13) Level Estimasi, (14) Apakah Indikator Dapat Diakses Umum. *(Note: `Modul 3 Tabel 5` lists 16 rows due to adding `Apakah Indikator Komposit?` and splitting activity name/code; logged in `PHASE_04` audit).*
- **Platform:** **INDAH (*Indonesia Data Hub*)** serves as BPS's web-based one-stop collaboration platform aggregating *Statistik Dasar* and *Statistik Sektoral* metadata + SDSN `[L409]`.

### 2.3 Interoperabilitas Data (`Bab 2.2.3`, `Hal. 31`, `L411-418` & `Bab 6.3`, `L831-834`)
- **Definition:** Capability of data to be shared seamlessly between interacting electronic systems `[L413]`.
- **Two Mandatory Conditions:** (1) Consistent in **syntax** (form), **structure/schema** (presentation layout), and **semantics** (interpretive clarity); (2) Stored in **open, machine-readable formats** (e.g., webservices / machine-to-machine APIs; technical rules governed by Kemenkominfo -> `Permenkominfo 1/2023`) `[L415-417, L833]`.
- **Primary Stewardship:** *Walidata* carries primary operational responsibility for dissemination interoperability `[L833]`.

### 2.4 Kode Referensi dan/atau Data Induk (`Bab 2.2.4`, `Hal. 31-32`, `L419-436` & `Bab 6.4`, `L835-847`)
- **Kode Referensi:** Character string conveying meaning/norms as a unique data identifier `[L421]`.
- **Data Induk:** Master data representing core government business objects agreed for shared use (e.g., *Peta Dasar Rupa Bumi Indonesia*, *Data Induk Penduduk*, *Data Induk Kepegawaian*) `[L425]`.
- **Three Concrete National Agreements Cited (`L431-435`, `L839-847`):**
  1. **NIK** as single Indonesian resident reference (`UU 23/2006` + Forum SDI 2021).
  2. **Territorial Bridging (`Referensi Kewilayahan`):** Relational bridge between Kemendagri administrative region codes and BPS *wilayah kerja statistik* (`wilkerstat`) codes at `sig.bps.go.id`.
  3. **Health Facility Codes (`Referensi Fasyankes`):** Harmonized via 2021 Thematic Forum SDI (Kemenkes + BPJS Kesehatan), codified in `Kepmenkes No. HK.01.07/MENKES/223/2022`.

## 3. SDI Governance Organs: Central vs Regional (`Bab 3`, `Hal. 33-41`)
- **Central SDI (`6` Organs, `L445-468`):** (1) *Dewan Pengarah* (policy & Presidential reporting), (2) *Pembina Data Tingkat Pusat* (sets cross-agency standards/metadata formats, issues recommendations, re-checks priority data), (3) *Walidata Tingkat Pusat* (1 unit per central agency; collects/checks/disseminates at Portal SDI & assists coaching), (4) *Produsen Data Tingkat Pusat*, (5) *Forum SDI Tingkat Pusat* (coordinates 8 governance items including *Daftar Data*, *Data Prioritas*, *Renaksi*, *Kode Referensi*, access restrictions), (6) *Sekretariat SDI Tingkat Pusat*.
- **Regional SDI (`6` Organs, `Hal. 38-40`, `L469-490`):**
  1. *Pembina Data Tingkat Daerah*: Gives recommendations in collection planning and conducts regional SDI coaching `[L473]`.
  2. *Walidata Tingkat Daerah*: **Strictly 1 regional agency per Pemda**; verifies Produsen Data compliance with SDI principles, publishes data & metadata on Portal SDI, helps Pembina Data coach Produsen Data `[L477]`.
  3. *Walidata Pendukung*: Located inside OPD(s) per *Kepala Daerah* assignment to assist regional Walidata `[L479]`.
  4. *Produsen Data Tingkat Daerah*: OPDs providing standards/metadata input, producing SDI-compliant data, submitting data + metadata to Walidata `[L481]`.
  5. *Forum SDI Tingkat Daerah*: Provincial (chaired by Head of Prov. Bappeda; members = Prov. Pembina, Prov. Walidata, Prov. Walidata Pendukung, + all Kab/Kota Walidata) and Kab/Kota (chaired by Head of Kab/Kota Bappeda; members = Kab/Kota Pembina, Walidata, Walidata Pendukung) `[L483-487]`.
  6. *Sekretariat SDI Tingkat Daerah* `[L489]`.

## 4. Four SDI Stages, *Daftar Data*, and *Data Prioritas* (`Bab 4-5`, `Hal. 43-65`)
- **Four Stages Aligned with GSBPM (`L503-590`):** (1) *Perencanaan Data*, (2) *Pengumpulan Data*, (3) *Pemeriksaan Data* (Walidata check; **dual verification** by Walidata + Pembina Data for *Data Prioritas* `[L567]`), (4) *Penyebarluasan Data* (`data.go.id` governed by `Permen PPN 17/2020` requiring interoperability, accessibility, user protection, info security).
- ***Daftar Data* Rules & Timeline (`Juklak Bappenas 7/2022`, `Hal. 53-58`, `L597-673`):**
  - *Walidata* is accountable for completeness/accuracy; regional drafting gathers *Walidata Pendukung* and *Produsen Data* + *Pengguna Data* in Forum SDI Daerah, ratified by **Keputusan Kepala Daerah** `[L623]`.
  - **Annual Cycle:** `Oct (T-1) - Jan Wk 1 (T)` identification -> `Jan Wk 2` SK ratification -> `Feb - Jun` data production -> `Jun - Jul` Walidata inspection -> `Jun - Oct` portal dissemination `[L635-643]`.
  - **5 Mandatory Attributes (`Tabel 4`, `L661-665`):** *Nama Data*, *Produsen Data*, *Jadwal Pemutakhiran*, *Jadwal Rilis*, *Tagging Referensi Arsitektur Data & Informasi SPBE*.
- ***Data Prioritas* Rules & Timeline (`Juklak Bappenas 8/2022`, `Hal. 58-65`, `L675-777`):**
  - **6 Eligible National Domains (`L737-749`):** (1) RKP, (2) SDGs/TPB, (3) UMKM database, (4) Social Assistance/Subsidies, (5) One Map (*Satu Peta*), (6) Other national priorities (ratified by Minister of PPN/Bappenas; Walidata submits written execution report at least `1x/year` `[L707]`).
  - **Annual Cycle (`L719-733`):** `Nov (T-1) - Jan Wk 2 (T)` selection -> `Jan Wk 3` Forum SDI agreement -> `Jan Wk 4` SK Menteri PPN -> `Feb - Jun` production -> `Jun - Jul` **two-stage inspection (Walidata + Pembina Data)** -> `Aug - Sep` dissemination -> `Sep` Secretariat report to Dewan Pengarah.
  - **8 Mandatory Attributes (`Tabel 6`, `L757-769`):** Adds *Tagging RPJMN/RKP*, *Tagging TPB/SDGs*, and *Tagging Kebutuhan Mendesak* to the 5 Daftar Data fields.

## 5. Domain 1 EPSS Maturity Indicators (`Bab 6`, `Hal. 69-73`, `L781-847`)
1. **`1.1.1` Aspek Standar Data Statistik (`25%` of Domain 1):** Applies 5-component SDS (`PerBPS 4/2020`, `SDSN`) across producers + Walidata, with periodic review, evaluation, and updating `[L787-812]`.
2. **`1.2.1` Aspek Metadata Statistik (`25%`):** Attaches standardized 3-type metadata (*Kegiatan, Variabel, Indikator* per `PerBPS 5/2020`) to disseminated data, with periodic review, evaluation, and updating `[L813-829]`.
3. **`1.3.1` Aspek Interoperabilitas Data (`25%`):** Enforces agency-wide binding rule on syntactic/structural/semantic consistency and open machine-readable formats (Kemenkominfo rules), executed primarily via Walidata, with periodic review/updating `[L831-834]`.
4. **`1.4.1` Aspek Kode Referensi dan/atau Data Induk (`25%`):** At **Maturity Level 3**, all *Produsen Data* inside one government agency must enforce one uniform internal reference code; **Levels 4-5** require periodic review/evaluation, inter-agency conflict detection, escalation to Forum SDI, and updating `[L835-847, specifically L847]`.

## 6. Visual Diagram & Conversion Audit Notes (Verified via Original PDF `pp. 1-78`)
- **`Gambar 4` (`Hal. 27`, PDF p. 41, *Bagan Penyelenggara SDI Tingkat Daerah*):** Visually depicts horizontal governance at Province level (*Pembina Data Tk. Provinsi*, *Forum SDI Tingkat Provinsi*, *Sekretariat SDI Tk. Provinsi*, *Walidata Provinsi*, plus multiple *Walidata Pendukung Prov / Produsen Data Prov*) linked vertically downward to parallel Kabupaten/Kota governance clusters.
- **`Gambar 5` (`Hal. 31`, PDF p. 45, *Tahapan Penyelenggaraan SDI*):** Shows mandatory rejection feedback loops (*Tidak Sesuai Prinsip SDI*) returning non-compliant submissions from *Walidata* back to *Produsen Data*, and non-compliant *Data Prioritas* from *Pembina Data* back to *Walidata* prior to single-gate dissemination (`Portal SDI` / other media).
- **`Gambar 6` (`Hal. 32`, PDF p. 46, *Pemetaan Tahapan Penyelenggaraan SDI dan GSBPM*):** Markdown conversion (`L519-L532`) flattened diagram text without its color legend. Visual PDF inspection recovers the authoritative mapping:
  - Pink (*Perencanaan*): GSBPM Phases 1 (`Specify Needs`), 2 (`Design`), and 3 (`Build`).
  - Blue (*Pengumpulan*): GSBPM Phase 4 (`Collect`).
  - Orange (*Pemeriksaan*): GSBPM Phases 5 (`Process`) and 6 (`Analyse`).
  - Green (*Penyebarluasan*): GSBPM Phases 7 (`Disseminate`) and 8 (`Evaluate`).
- **Editorial Anomalies Verified in Original PDF:** (1) Body text on `Hal. 44` (PDF p. 58, `L669`) refers to *"contoh daftar data daerah dapat dilihat pada Tabel 6"*, whereas `Tabel 6` (`Hal. 50`) is actually `Format Data Prioritas`; (2) `5.1.3` text (`Hal. 41`, `L627`) cites *September* for dissemination, item 5 (`Hal. 42`, `L643`) cites *Juni-Oktober*, while `Gambar 7` plots `Agustus-Oktober`; (3) Bibliography omits `PerBPS 4/2021` (`Hal. 13`, `56`) and `PerBPS 3/2022` (`Hal. 55`).
