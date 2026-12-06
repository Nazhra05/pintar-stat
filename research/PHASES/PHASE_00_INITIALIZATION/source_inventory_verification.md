# Source Inventory and Verification Report (PHASE 00)

Verified on: 2026-12-06  
Target directory: `c:\Z_Hamdan\BPS\Pintar-Stat\docs\kurikulum\`  
Anti-bias boundary compliance: Strictly avoided reading `PRD.md`, `ARCHITECTURE.md`, `TODO.md`, `HANDOFF.md`, `docs/curriculum-blueprint.md`, `src/`, `reports/`, `docs/archive/`, and `docs/PRD-v3.0-draft.md`.

## 1. Inventory and Integrity Metrics: Primary EPSS Modules

| Source ID | Markdown File | Bytes | Lines | Words | Page Markers (`<!-- Hal. N -->`) | H2 / H3 Headings | Paired PDF (`sumber-pdf/`) & Size |
|---|---|---|---|---|---|---|---|
| `SRC-EPSS-01` | `docs/kurikulum/modul-01-satu-data-indonesia.md` | 72,482 | 855 | 9,764 | 59 (Hal. 4 to 75) | 13 H2, 33 H3 | `Modul 1 Satu Data Indonesia.pdf` (1,720,490 B) |
| `SRC-EPSS-02` | `docs/kurikulum/modul-02-kualitas-data.md` | 73,628 | 881 | 9,746 | 60 (Hal. 3 to 75) | 7 H2, 21 H3 | `Modul 2 Kualitas Data.pdf` (2,768,525 B) |
| `SRC-EPSS-03` | `docs/kurikulum/modul-03-proses-bisnis-statistik.md` | 141,513 | 1,472 | 18,551 | 103 (Hal. 4 to 123) | 13 H2, 58 H3 | `Modul 3 Proses Bisnis Statistik.pdf` (3,767,023 B) |
| `SRC-EPSS-04` | `docs/kurikulum/modul-04-kelembagaan.md` | 67,622 | 719 | 8,674 | 49 (Hal. 3 to 63) | 10 H2, 30 H3 | `Modul 4 Kelembagaan.pdf` (1,249,233 B) |
| `SRC-EPSS-05` | `docs/kurikulum/modul-05-sistem-statistik-nasional.md` | 45,940 | 495 | 5,798 | 36 (Hal. 3 to 49) | 10 H2, 20 H3 | `Modul 5 Sistem Statistik Nasional.pdf` (1,491,782 B) |

Total across the 5 core EPSS Markdown modules: 401,185 bytes, 4,422 lines, 52,533 words.

## 2. Inventory Metrics: Supplementary Local BPS / PSS Documents

| Source ID | Markdown File | Bytes | Lines | H1..H3 Headings | Paired PDF (`sumber-pdf/`) & Size | Notes |
|---|---|---|---|---|---|---|
| `SRC-PSS-01` | `docs/kurikulum/kam-pembinaan-statistik-sektoral.md` | 2,628 | 43 | 6 | `KAM - Pembinaan Statistik Sektoral (1).pdf` (425,818 B, 1 p.) | **PDF visually & OCR verified via `read_file`**; signed digitally BSrE on 27 Oct 2025. |
| `SRC-PSS-02` | `docs/kurikulum/ringkasan-pembelajaran-pss.md` | 23,813 | 326 | 31 | `Ringkasan Pembelajaran Pembinaan Statistik Sektoral.pdf` (6,661,758 B, 41 pp.) | Local BPS Kab. Solok Selatan summary slide compilation (7 chapters + 38 IPS indicators + bibliography). |
| `SRC-PSS-03` | `docs/kurikulum/README.md` | 3,049 | 22 | 3 | None | Repository index describing `docs/kurikulum/` conversion structure. |

## 3. Bibliographic Provenance Verified Inside Module Front-Matter

| Source ID | Official Publication Title | Katalog | Nomor Publikasi | Date / Edition | Compiling Directorate & Signatory |
|---|---|---|---|---|---|
| `SRC-EPSS-01` | *Modul Pembinaan Statistik Sektoral 1 Seri Evaluasi Penyelenggaraan Statistik Sektoral (EPSS): SATU DATA INDONESIA* | `1202146` | `03200.2316` | Jakarta, November 2023 (`xii+62 halaman`) | Direktorat Diseminasi Statistik; Pengarah: Dr. Eng. Imam Machdi |
| `SRC-EPSS-02` | *Modul Pembinaan Statistik Sektoral 2 Seri Evaluasi Penyelenggaraan Statistik Sektoral (EPSS): KUALITAS DATA (Pemutakhiran)* | `1202153` | `07300.24001` | Jakarta, Januari 2024 (`xii+61 halaman`) | Direktorat Analisis dan Pengembangan Statistik; updated per Perka BPS No. 117 Tahun 2023 |
| `SRC-EPSS-03` | *Modul Pembinaan Statistik Sektoral 3 Seri Evaluasi Penyelenggaraan Statistik Sektoral (EPSS): PROSES BISNIS STATISTIK* | `1202147` | `03200.2317` | Jakarta, November 2023 (`xiv+108 halaman`) | Direktorat Diseminasi Statistik; Pengarah: Imam Machdi |
| `SRC-EPSS-04` | *Modul Pembinaan Statistik Sektoral 4 Seri Evaluasi Penyelenggaraan Statistik Sektoral (EPSS): KELEMBAGAAN* | `1202148` | `03200.2318` | Jakarta, November 2023 (`x+52 halaman`) | Direktorat Diseminasi Statistik; Pengarah: Imam Machdi |
| `SRC-EPSS-05` | *Modul Pembinaan Statistik Sektoral 5 Seri Evaluasi Penyelenggaraan Statistik Sektoral (EPSS): SISTEM STATISTIK NASIONAL* | `1202149` | `03200.2319` | Jakarta, November 2023 (`xii+36 halaman`) | Direktorat Diseminasi Statistik; Pengarah: Imam Machdi |

## 4. Structural Verification & Conversion Anomalies Found (Requires Watchfulness in Phase 04)
1. **Edition Date Discrepancy (`SRC-EPSS-02` vs `SRC-PSS-02`):** `SRC-PSS-02` (`ringkasan-pembelajaran-pss.md` L318) cites Modul 2 *(Pemutakhiran)* with year `(2023)`, whereas the primary cover/foreword inside `modul-02-kualitas-data.md` (L47, L83) explicitly shows `Nomor Publikasi: 07300.24001` and `Jakarta, Januari 2024`, updated for `Peraturan Kepala BPS Nomor 117 Tahun 2023`. `PHASE_04` will treat the primary module front-matter (`Januari 2024`) as authoritative.
2. **Markdown Heading & Timestamp Observation (`SRC-EPSS-02`):** Line 1 of `modul-02-kualitas-data.md` reads ` Modul 2 Seri EPSS: Kualitas Data#` (missing leading `#`, trailing `#`), and its file modification timestamp (`2026-12-06 09:50:04`) is newer than the other four modules (`2026-11-25`). Its `DAFTAR PUSTAKA` (`Hal. 75`) lacks an H2 markdown heading. Because files outside `research/` must never be edited, these remain read-only facts to account for when parsing in `PHASE_04`.
3. **TOC Sub-Lines Promoted to H2 Headings:** In `modul-01` (L193), `modul-03` (L256), and `modul-05` (L133), one line from the original PDF table of contents was parsed as a level-2 heading (`## Bab 6...`, `## BAB 7...`, `## BAB 4...`) inside `DAFTAR ISI` well before the actual chapter starts. Section parsers in `PHASE_04` must filter out `DAFTAR ISI` lines.
4. **Diagram/Graphic OCR Leakage (`SRC-EPSS-01`):** In `modul-01` Peta Bagian Utama (L28-L30), lines `3.3 Reuse`, `3.5 Test Derive`, `3.7 Finalise` appear inside `BAB 4: PENYELENGGARAAN SATU DATA INDONESIA` (`Hal. 46`), suggesting embedded diagram/framework text (for example GSBPM/data lifecycle graphic) captured during PDF conversion. `PHASE_04` must inspect `sumber-pdf/Modul 1 Satu Data Indonesia.pdf` around p. 46 via `read_file` to verify the visual diagram.
5. **Completeness Check:** Every module's `<!-- Hal. N -->` markers run continuously into its concluding chapter and `DAFTAR PUSTAKA` (`Hal. 75` for Modul 1 & 2, `Hal. 123` for Modul 3, `Hal. 63` for Modul 4, `Hal. 49` for Modul 5). None of the Markdown conversions is truncated mid-chapter.

## 5. Readiness Verdict
All five primary EPSS modules and supporting BPS PSS files are verified present, UTF-8 readable, structurally mapped, and backed by original PDFs in `sumber-pdf/` for visual cross-checking in `PHASE_04`.
