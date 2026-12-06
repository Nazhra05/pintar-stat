# Extraction Audit, Cross-Module Tensions, & Regulatory Reconciliation

Phase: `PHASE_04` (`Five EPSS Modules Extraction & Traceable Knowledge Base`)  
Scope: End-to-end quality audit across `SRC-EPSS-01`..`05`, paired PDFs (`Modul 1`, `2`, `4`, `5` visually verified; `Modul 3` cross-checked via structure/headings), `SRC-PSS-01`..`02`, and regulatory updates from `PHASE_01` and `PHASE_03`.

## 1. Substantive Cross-Module Contradictions & Doctrinal Tensions

### 1.1 `ROMANTIK` Recommendation Obligation for *Kompromin* (`[FACT]` / `[COMPETING_INTERPRETATION]`)
- **Tension:** `Modul 3 Bab 3.2.1.1 (Hal. 40, L584-586)` states unconditionally: `"kegiatan statistik yang dilakukan dengan cara survei wajib mengajukan rekomendasi kegiatan statistik ke BPS, sedangkan kegiatan statistik yang dilakukan dengan kompromin tidak wajib"` (`[FACT]`). By contrast, `Modul 5 Bab 3.1 (Hal. 22, L341)` explicitly cites `PP 18/2016`'s regional workload formula measuring *"persentase kegiatan statistik (survei dan kompilasi produk administrasi) yang dilaksanakan berdasarkan rekomendasi BPS"*, while `Modul 5 Bab 4.2 (Hal. 31-32, L443-457)` teaches EPSS indicator `5.2.1` around statistical activity plans broadly (`[FACT]`).
- **Root Cause (`PHASE_01` & `PHASE_04` Analysis):** `PP 51/1999 Ps. 26(2)` anchors statutory pre-notification wording to *survei*, whereas post-2016 regional governance (`PP 18/2016`, `Perpres 39/2019`, `PerBPS 3/2022` `5.2.1`) incentivizes `ROMANTIK` clearance for *both* surveys and sectoral administrative compilations (`DEC-012`) `[COMPETING_INTERPRETATION]`.
- **Reconciliation for Downstream Design (`[RECOMMENDATION]`):** Instructional materials must carefully distinguish **strict statutory legality** (`PP 51/1999` targets surveys) from **EPSS `5.2.1` and `PP 18/2016` governance evaluation practice** (where registering major sectoral compilations on `ROMANTIK` avoids duplication, provides BPS methodological coaching, and strengthens verification security).

### 1.2 Coexistence of Three GSBPM Granularity Models Across Local Sources (`[FACT]`)
1. `Modul 1 Gambar 6` (`Hal. 32`, PDF p. 46): Preserves all **`44`** UNECE GSBPM v5.1 sub-processes mapped across 4 SDI stages (placing Phase 8 `Evaluate` inside *Penyebarluasan Data*).
2. `Modul 3 Bab 2.1 Tabel 1` (`Hal. 27-28`, `L448-467`): Compresses the 44 sub-processes into **`34` Indonesian steps** (omitting explicit rows for `4.4`, `5.2`, `5.3`, `5.4`, `6.5`, `8.2`, `8.3`), injects a non-UNECE step `2.a` (`Pengajuan Rekomendasi Kegiatan Statistik dan Standar Data`), and pulls *Evaluasi* into its own block separate from `Diseminasi`.
3. `Modul 3 Bab 7` (`Hal. 117-121`, `L1346-1468`): Evaluates EPSS Domain 3 against the **full `44`-sub-process UNECE taxonomy** (`6+6+7+4+8+5+5 = 41` production sub-processes + embedded Phase 8 continuous review/updating inside every indicator).
- **Resolution (`DEC-010`, `DEC-011`):** Adopt the 4 SDI stages as the learner workflow backbone, expose UNECE/GSBPM v5.2 Overarching Activities early, and explicitly cover the omitted sub-processes (`4.4` completeness handoff, `5.2-5.4` cleaning/coding, `6.5` sign-off, `8.2-8.3` evaluation/action plan) so OPD staff do not suffer EPSS verification losses.

### 1.3 BPS Quality Dimensions (`6`) vs EPSS Quality Aspects (`5`) (`[FACT]`)
- `Modul 2 Bab 2` (`Hal. 24-28`, `L219-243`) defines **`6` quality dimensions**: *Relevansi, Akurasi, Aktualitas & Tepat Waktu, Koherensi & Keterbandingan, Aksesibilitas*, and **Interpretabilitas**.
- `Modul 2 Bab 4` (`Hal. 63-69`, `L735-858`) aligns Domain 2 EPSS maturity assessment strictly to **`5` Aspects** (`2.1`..`2.5`), folding *Interpretabilitas* requirements (explanatory metadata, helpdesk aid) into `Aksesibilitas` indicators `2.4.1` and `2.4.2`.

### 1.4 `Metadata Indikator` Attribute Divergence: `14` vs `16` Rows (`[FACT]`)
- `Modul 1 Tabel 3` (`Hal. 16`, `L403-405`, citing `PerBPS 5/2020`) defines **`14` attributes** for `Metadata Indikator`.
- `Modul 3 Tabel 5` (`Hal. 48-49`, `L784-840`) presents **`16` table rows** numbered `1..15` (accidentally duplicating number `14` twice!), adding `Apakah Indikator Komposit?` and splitting source activity code vs source activity name (`Kode Kegiatan` & `Nama Kegiatan`).

### 1.5 Institutional Principles (`6`) vs EPSS Domain 4 Indicators (`10`) (`[FACT]`)
- `Modul 4 Bab 2.1` (*Independensi yang Profesional*, `Hal. 9-10`, `L237-259`) has **no standalone EPSS indicator** in `Bab 5.1` (`4.1.1-4.1.4` test Transparency, Neutrality/Objectivity, Quality Assurance, and Confidentiality).
- `Modul 4 Bab 2.6` (*Kecukupan Sumber Daya: 6M*, `Hal. 14-15`, `L325-343`) is represented in `Bab 5.2` solely by **Man** (`4.2.1` Statistics HR & `4.2.2` Data Management HR); `Money, Material, Machine, Method, Market` lack standalone Domain 4 indicators.

### 1.6 Heading Numbering Offset Across All Five Modules (`[FACT]`)
Module evaluation chapters use local chapter prefixes rather than official EPSS indicator IDs (`PerBPS 3/2022`): `Modul 1 Bab 6.1-6.4` = `1.1.1-1.4.1`; `Modul 2 Bab 4.1.1-4.5.2` = `2.1.1-2.5.2`; `Modul 3 Bab 7.1.1-7.4` = `3.1.1-3.4.1`; `Modul 4 Bab 5.1.1-5.3.4` = `4.1.1-4.3.4`; `Modul 5 Bab 4.1.1-4.3.3` = `5.1.1-5.3.3`.

---

## 2. Original PDF Print Defects vs Markdown Conversion Defects (`[FACT]`)

| Source | Artifact Location | Defect Description & Observed Cause | Pedagogical / Research Impact & Remedy |
|---|---|---|---|
| **Original BPS PDF (`SRC-EPSS-02`)** | `Modul 2`, PDF p. 51 (`L505-507`) | **Gate 1 `Lampu merah` verbatim copy-paste bug:** *Lampu merah* reproduces the exact positive wording of *Lampu hijau* (`"berjalan dengan baik, tidak ada error..."`). Verified directly inside official published PDF (`Jan 2024`). | **High Risk if Uncorrected:** Would mislead learners about failing Gate 1 tolerances. Downstream materials must supply realistic red-light failure criteria (`error kritis / sistem gagal uji`). |
| **Original BPS PDF (`SRC-EPSS-02`)** | `Modul 2`, `L275` vs `L405`; `L329/343/379`; PDF p. 75 (`L881`) | States `"6 komponen"` (`L275`) vs `"5 komponen"` (`L405`, excluding post-hoc `Evaluasi`); *nasi goreng* chili count shifts (`3` -> `1` -> `2-4`); bibliography merges `...pdfArumwaty` with no space. | Reconciled in `domain_02`: Quality Gates comprise 5 design/runtime steps + 1 post-cycle evaluation (`6` total). Fix bibliography string in citations. |
| **Original BPS PDF (`SRC-EPSS-01`)** | `Modul 1`, PDF p. 58 (`Hal. 44`, `L669`); `Hal. 41-42` | Prose points to `Tabel 6` as regional *Daftar Data* example, whereas `Tabel 6` (`Hal. 50`) is `Format Data Prioritas`; timeline cites *September* (`L627`), *Juni-Oktober* (`L643`), and plots *Agustus-Oktober* (`Gambar 7`). | Reconciled in `domain_01`; do not repeat broken `Tabel 6` cross-reference in learner guides. |
| **Original BPS PDF (`SRC-EPSS-03`)** | `Modul 3`, `L678`, `L758`, `L784-840`, `L1106-1108`, `L1228`, `L1472` | `L678` mislabels `Gambar 5` (*Tidak Lintas Instansi*) as *"lintas instansi"*; `Tabel 5` repeats `#14`; typos `Walidasi` (`L758`), `Disclusure` (`L1228`), `IKHJI` (`L824`); `5.1.2` subheading includes `Imputasi` with no imputation content; bibliography contains only 1 link (`L1472`). | Use `Modul 3` cautiously for `Imputasi` (supplement from UNECE/BPS methods in `PHASE_08` if needed); correct `Gambar 5` label (`Tidak Lintas Instansi`). |
| **Original BPS PDF (`SRC-EPSS-04`)** | `Modul 4`, PDF pp. 38-56 (`Hal. 26-44`), PDF p. 45 (`L527`), PDF p. 51 (`L575-576`), `L717-719` | Prose cites `"Gambar 4.2"` for `Gambar 2` (`L527`); Transparency item #5 splits mid-sentence into `#5` & `#6` (`L575-576`); print typos `ugas`, `Manaj emen`, `Managemen`, `·Komponen`; bibliography lists only 3 sources. | Verified against original PDF (`pp. 1-66`); treated strictly as formatting/editorial errors, preserving canonical numbering (`5` transparency items). |
| **Original BPS PDF (`SRC-EPSS-05`)** | `Modul 5`, PDF pp. 18-48 (even pages) | Running print footer erroneously labels pages as `"MODUL 3 PEMBINAAN STATISTIK SEKTORAL"` instead of `"MODUL 5"`. Bibliography omits core laws (`Perpres 39/2019`, `PerBPS 3/2022`). | Traceability relies on catalog `1202149` / `03200.2319`, not page footer text. |
| **Markdown Conversion (`SRC-EPSS-01, 02, 03, 05`)** | `Modul 1 L519-532`; `Modul 2 L1`; `Modul 3 L884-904, L1120-1192`; `Modul 5 L493-495` | (1) `Modul 1 Gambar 6` lost color legend (`Perencanaan/Pengumpulan/Pemeriksaan/Penyebarluasan`) & emitted junk headings (`### 3.3 Reuse`); (2) `Modul 2 L1` lost H1 text; (3) `Modul 3` sample size/estimation equations corrupted (`m = ...`, symbol shifts); (4) `Modul 5` bibliography lacks `##` heading. | `Modul 1 Gambar 6` color legend **recovered cleanly from PDF p. 46** in Cycle 2; `Modul 3` survey estimation formulas flagged so any future inclusion uses verified textbook algebra (`Yamane 1967`, `Kish 2005`), never corrupted OCR text. |
| **Summary Compilation (`SRC-PSS-02`)** | `ringkasan-pembelajaran-pss.md` `L76-83`, `L318` | Slide graphic displays Domain 4 aspect weights summing to **`95%`** (`35/30/30` instead of authoritative **`35/30/35`**); bibliography cites `Modul 2 Pemutakhiran` as `(2023)` instead of `Januari 2024`. | Corrected in `PHASE_01` and `epss_38_indicators_rubric_matrix.md`. |

---

## 3. Post-2023 Regulatory Currency Lag & Remaining Knowledge Gaps

### 3.1 Superseding / Complementary Instruments Published After Nov 2023 (`[OFFICIAL_NORM]`)
- **`Peraturan BPS Nomor 10 Tahun 2023 tentang Standar Data Statistik` (enacted Nov 2023) + `Kepka BPS No. 846/2024` & `996/2025`:** Officially revokes `PerBPS 4/2021` (`SDSN`) cited in `Modul 1` (`L361, L809`), `Modul 3` (`L686`), and `Modul 5`.
- **`Peraturan Kepala BPS Nomor 117 Tahun 2023`:** Incorporated in `Modul 2 (Pemutakhiran Jan 2024)` only; `Modul 1, 3, 4, 5` (Nov 2023) were not simultaneously revised.
- **`Permendagri Nomor 5 Tahun 2024 tentang Satu Data Pemerintahan Dalam Negeri (SDPDN)`:** Operationalizes regional *e-Walidata* inside `SIPD-RI`, a workflow layer completely absent from the Nov 2023 EPSS module series.
- **Dedicated `ROMANTIK` Portal (`romantik.web.bps.go.id`):** `Modul 3` and `Modul 5` (`Nov 2023`) direct practitioners to `https://pst.bps.go.id`, which later operational guidance transitioned onto the dedicated `ROMANTIK` subdomain.
- **UNECE `GSBPM v5.2` (endorsed June 2025):** Retains `8` phases and `44` sub-processes while elevating Overarching Activities ahead of execution and expanding non-survey/administrative/AI guidance (`DEC-010`).

### 3.2 Structural Knowledge Gaps Explicitly Documented (`[FACT]`)
1. **Granular Sub-Aspect Indicator Weights:** While all `5` Domain weights and `19` Aspect weights are verified `[FACT]`, and `2.1.1`/`2.1.2` (`60%/40%`) is corroborated (`SRC-REG-15` / regional guidelines), the complete numeric percentage weights inside every multi-indicator aspect reside in `Lampiran PerBPS 3/2022` / internal `Pedoman Penilaian EPSS` manuals rather than `SRC-EPSS-01`..`05`.
2. **Domain 3 `Imputasi` Algorithms & Sample Formulas Verification:** `Modul 3` omits operational imputation steps (`L1108`), and OCR equations in `L884-904` / `L1120-1192` require textbook verification before any quantitative survey unit uses them (note `DEC-009` prioritizes *kompromin* for generalist learners).
