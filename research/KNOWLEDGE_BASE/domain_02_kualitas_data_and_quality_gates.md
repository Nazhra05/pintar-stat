# Domain 2 Knowledge Base: Kualitas Data & Quality Gates

Primary Source: `SRC-EPSS-02` (`docs/kurikulum/modul-02-kualitas-data.md`, `881` lines, Katalog `1202153`, Pub. `07300.24001`, Jan 2024 *Pemutakhiran*)  
IPS Weight: **`24%`** (`5` Aspects, `10` Indicators)

## 1. Conceptual Foundations of Statistical Quality Assurance (`Bab 1-2`, `Hal. 17-28`)
- **Quality Assurance (*Penjaminan Kualitas*, `UNSD 2019`):** *Serangkaian aksi terencana dan sistematis untuk memberikan keyakinan bahwa sebuah produk statistik telah memenuhi standar kualitas tertentu dan sesuai dengan kebutuhan pengguna* `[SRC-EPSS-02: Bab 1.1 & Bab 2 (Hal. 17, 23), L181, L211]`.
- **Two-Sided Rationale:** Builds **user trust** in decision-making and strengthens **respondent participation & rights protection** `[L181, L211]`.
- **Process-Drives-Product Principle:** Output quality is directly governed by process quality; hence **Quality Gates (QG)** serve as early-warning risk mitigation checkpoints (`ABS 2016`) *during* production rather than post-hoc inspection alone `[L181-193, L253]`.
- **Regulatory Note:** Updated in January 2024 based on `Peraturan Kepala BPS Nomor 117 Tahun 2023 tentang Pedoman Penjaminan Kualitas Statistik melalui Quality Gates` `[SRC-EPSS-02: Kata Pengantar (Hal. 7), L81]`.

### Six BPS Quality Dimensions (`Bab 2`, `Hal. 24-28`, `L219-243`)
1. **Relevansi (*Relevance*):** Extent to which statistical outputs satisfy core internal/external user coverage and content needs; requires stakeholder identification and gap confirmation `[L221]`.
2. **Akurasi (*Accuracy*):** Closeness of estimates to true (unknown) population values; distinguishes **sampling error** (e.g., *Relative Standard Error* / `RSE`) from **non-sampling error** (*coverage error* from outdated frames, *measurement error*, *non-response error*) `[L225]`.
3. **Aktualitas & Tepat Waktu (*Timeliness & Punctuality*):** *Aktualitas* = time lag between reference period end and release; *Tepat waktu* = adherence to promised release schedule (*Advanced Release Calendar* / `ARC`) `[L229]`.
4. **Koherensi & Keterbandingan (*Coherence & Comparability*):** *Koherensi* = alignment of data from different sources/methods describing the same phenomenon; *Keterbandingan* = comparability across time and regions via uniform concepts, classifications, and methods `[L231]`.
5. **Aksesibilitas (*Accessibility*):** Ease with which users locate and obtain data and metadata across media, formats, and publication catalogs `[L235]`.
6. **Interpretabilitas (*Interpretability*):** Ease of understanding statistical outputs through clear presentation, key-finding summaries, attached metadata, and user inquiry support `[L237]`.
  - *Structural Asymmetry Flag:* BPS defines `6` dimensions in `Bab 2`, yet EPSS Domain 2 (`Bab 4`) organizes assessment into `5` Aspects (merging/distributing *Interpretabilitas* into `Aksesibilitas` indicators `4.4.1` and `4.4.2`).

## 2. Quality Gates (QG) Methodology & Six-Component Design (`Bab 3`, `Hal. 31-59`)
- **Definition (`ABS 2016`):** Pre-planned process checkpoints assessing quality measures against upfront tolerance thresholds to authorize continuation or trigger pre-agreed corrective actions `[L253-257]`.
- **Five Benefits (`L259-271`):** Early error mitigation (saving time/cost/staff), output quality assurance, clear role accountability via living documentation, continuous internal quality evaluation, and evidence backing a public *quality declare*.

### The Six Components of Quality Gates (`Bab 3.2`, `L275-324`)
*(Note: `Bab 3.3 L405` calls it 5 design components because Component 6 `Evaluasi QG` executes after cycle completion).*
1. **Penempatan QG (*Gate Placement*):** Driven by GSBPM activity mapping + **5x5 Risk Assessment Matrix** (`Peluan x Dampak`, scores `1-25`, `L461-490`, `L675-695`):
   - `1-5` (*Sangat Rendah*, Biru): No action required.
   - `6-10` (*Rendah*, Hijau): Action if needed (routine monitoring).
   - `11-14` (*Sedang*, Kuning): Action if resources available; attach quality measure to nearest downstream High/Extreme gate rather than creating standalone gate `[L283, L493]`.
   - `15-19` (*Tinggi*, Orange): Action required to manage risk -> dedicated QG warranted.
   - `20-25` (*Sangat Tinggi*, Merah): Immediate action required -> dedicated QG mandatory.
   - *Timing Tradeoff (`L283`):* Place gates as early as possible, yet restrict total gate count so deadlines remain achievable.
2. **Penentuan Ukuran Kualitas (*Quality Measures*):** Objective, mutually exclusive indicators directly tracing prioritized risks (`L285-295`). Multiple granular checks (e.g., missing values + consistency + record count match) may roll up into one measure (e.g., *persentase data error*).
3. **Penentuan Peran (*Roles*, `L297-303`):**
   - *Pengelola Gate:* Summarizes monitoring evidence in a *living document* and tracks deadlines.
   - *Pengambil Keputusan (`Sign-off Person`):* Approves progression or halts stage; ideally **independent** of gate execution and higher-ranking (`L303`).
   - *Pemangku Kepentingan:* Both upstream information providers and downstream parties impacted by gate outputs.
4. **Penentuan Toleransi (*Tolerances*, `L307-309`):** Quantitative (e.g., `>=90%`) or qualitative (`Ya/Tidak`) thresholds locked **before statistical production begins** to prevent quiet standard erosion.
5. **Penentuan Aksi (*Preventive & Corrective Actions*, `L311-317`):** Traffic-light escalation model:
   - *Lampu Hijau:* Meets target; no corrective action.
   - *Lampu Kuning:* Below target yet inside acceptable tolerance; selective corrective action.
   - *Lampu Merah:* Breaches tolerance; mandatory pre-agreed corrective intervention + escalation to *Sign-off Person*.
6. **Evaluasi QG (*Gate Evaluation*, `L321-323`, `L647`):** Post-cycle cost-benefit audit refining tolerances, adding/removing measures or gates, and archiving evaluation + QG documentation alongside activity metadata inside agency SOPs.

### Illustrative Survey QG Architecture (`Bab 3.4`, `Hal. 46-59`, `L411-732`)
`Modul 2` demonstrates a 3-gate survey design across 12 risk items (`Tabel 1`, `L421-455`) and 4 required QG governance templates (`L651-732`):
- **Gate 1 (Post-Build / Pre-Collect):** *Kesiapan aplikasi/sistem pengumpulan data* (Risk score `23`, *Sangat Tinggi*) `[L433, L493, L499-535]`.
  - *Editorial Error Logged (`L505-507`):* Text duplicates the *Lampu hijau* description identically onto *Lampu merah* (`berjalan dengan baik, tidak ada error...`); flagged in `extraction_audit_and_tensions.md`.
- **Gate 2 (During Collect):** (a) *Kualifikasi petugas* (Hijau `0%` unqualified; Kuning `1-20%`; Merah `>20%`, `L539-570`) and (b) *Penyelesaian pendataan / response rate* (Hijau `100%`; Kuning `90-<100%`; Merah `<90%`, `L573-610`).
- **Gate 3 (Post-Process / Pre-Analyse):** *Kewajaran data / outlier & anomali* (Risk score `16`, *Tinggi*; Hijau `0` unexplained outliers; Kuning minor explained anomalies; Merah unexplained outliers/anomalies, `L443, L611-644`).
- **Four Mandatory QG Artifacts (`L651-732`):** (1) *Lembar Kerja Risk Assessment*, (2) *Dokumen QG*, (3) *Hasil Implementasi QG*, (4) *Evaluasi QG*.

## 3. Domain 2 EPSS Maturity Indicators (`Bab 4`, `Hal. 63-69`, `L735-858`)
**Universal Cadence Requirement:** Across ALL `10` indicators below, the agency must enforce a standardized procedure across producers and perform formal review & evaluation (`reviu dan evaluasi`) **at least once a year (`minimal 1 (satu) kali dalam setahun`)** followed by documented updating (`pemutakhiran`) `[L751-857]`.

| Aspect (`Domain 2` Weight) | Indicator Code & Title | Core Substantive Requirements (`SRC-EPSS-02` `L741-857`) |
|---|---|---|
| **Relevansi (`21%`)** | `2.1.1` *Relevansi Data terhadap Pengguna* | Outputs meet agreed key-user priority list; M&E on user relevance with documented follow-up (`L743-751`). |
| | `2.1.2` *Proses Identifikasi Kebutuhan Data* | Formal rule requiring user consultation/prioritization; structured periodic stakeholder consultation; full documentation (`L755-765`). |
| **Akurasi (`16%`)** | `2.2.1` *Penilaian Akurasi Data* | SOP/system validating sources, integration, & outputs; SOP measuring/managing error; risk mitigation; `sampling` & `non-sampling error` disclosed in metadata; formal **data revision SOP** explaining timing and reasons (`L767-781`). |
| **Aktualitas & Ketepatan Waktu (`21%`)** | `2.3.1` *Penjaminan Aktualitas Data* | Timeliness matches user agreement; formal agreement/procedure with data providers covering delivery timing, format, and pipeline (`L785-791`). |
| | `2.3.2` *Pemantauan Ketepatan Waktu Diseminasi* | Public release calendar (`ARC`) used to track punctuality; punctuality metrics reported to users (`L795-801`). |
| **Aksesibilitas (`21%`)** | `2.4.1` *Ketersediaan Data untuk Pengguna Data* | Data paired with metadata & technical notes; legal compliance (source attribution, publicized access exceptions); formal **archiving regulation** (`L805-817`). |
| | `2.4.2` *Akses Media Penyebarluasan Data* | Publication catalog available; multi-channel dissemination (website, etc.); formal dissemination/re-use policy; dedicated **user support unit** helping access/interpretation (`L819-829`). |
| | `2.4.3` *Penyediaan Format Data* | Publication formatting guide (layout, tables, charts); multi-format availability matching user needs (`xlsx`, `csv`, `html`, etc.) (`L831-839`). |
| **Keterbandingan & Konsistensi (`21%`)** | `2.5.1` *Keterbandingan Data* | International/regional/national statistical standards applied; cross-time & cross-region comparability; explicit break-in-series notes when concepts/definitions/methods change (`L843-845`). |
| | `2.5.2` *Konsistensi Statistik* | Standards applied; alignment verified against external sources; discrepancies explained openly to users; formal consistency-checking SOP (`L849-857`). |
