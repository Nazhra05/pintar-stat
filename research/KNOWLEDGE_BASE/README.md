# EPSS Domain Knowledge Base (`KNOWLEDGE_BASE/`)

Constructed in: `PHASE_04` (`Five EPSS Modules Extraction & Traceable Knowledge Base`)  
Status: **Completed (`Cycle 1 + Cycle 2`)**: Full extraction across all 5 EPSS modules (`4,424` total lines), unified `5`-Domain / `19`-Aspect / `38`-Indicator rubric matrix, verbatim Indonesian glossary, cross-module/GSBPM concept map, and automated retrieval accuracy verification.

## 1. Purpose and Traceability Rules
This repository provides a structured, retrievable, line-traceable synthesis of the five official BPS *Modul Pembinaan Statistik Sektoral Seri Evaluasi Penyelenggaraan Statistik Sektoral (EPSS)* (`SRC-EPSS-01` through `SRC-EPSS-05`), cross-referenced against updated Indonesian regulations (`PHASE_01`), empirical OPD realities (`PHASE_02`), and UNECE GSBPM v5.1/v5.2 (`PHASE_03`).

Every entry preserves:
- Exact Indonesian statutory, regulatory, and EPSS terms alongside clear analytical structure;
- Explicit provenance citations formatted as `[SRC-EPSS-xx: Section (Hal. N), Lstart-Lend]` (plus verified PDF page citations where diagrams/tables were visually inspected);
- Explicit audit flags whenever internal module text diverges from newer regulations (`PerBPS 10/2023`, `Permendagri 5/2024`, UNECE `GSBPM v5.2`), conflicts with another EPSS module, or contains PDF/Markdown conversion or original print anomalies.

## 2. File Index

| File | Domain & IPS Weight | Source Coverage | Cycle Status |
|---|---|---|---|
| `domain_01_satu_data_indonesia.md` | Domain 1: *Prinsip Satu Data Indonesia* (`28%`) | `modul-01-satu-data-indonesia.md` (`L1-L855`) + `Modul 1` PDF (`78` pp. visually verified) | **Populated (`C1` + `C2` PDF notes)** |
| `domain_02_kualitas_data_and_quality_gates.md` | Domain 2: *Kualitas Data* (`24%`) + Quality Gates | `modul-02-kualitas-data.md` (`L1-L881`, Jan 2024 *Pemutakhiran*) + `Modul 2` PDF (`78` pp. verified) | **Populated (`Cycle 1`)** |
| `domain_03_proses_bisnis_statistik.md` | Domain 3: *Proses Bisnis Statistik* (`19%`) | `modul-03-proses-bisnis-statistik.md` (`L1-L1472`, `126` PDF pp.) | **Populated (`Cycle 1`)** |
| `domain_04_kelembagaan.md` | Domain 4: *Kelembagaan* (`17%`) | `modul-04-kelembagaan.md` (`L1-L719`) + `Modul 4` PDF (`66` pp. visually verified) | **Populated (`Cycle 2`)** |
| `domain_05_sistem_statistik_nasional.md` | Domain 5: *Statistik Nasional* (`12%`) | `modul-05-sistem-statistik-nasional.md` (`L1-L495`) + `Modul 5` PDF (`52` pp. verified) | **Populated (`Cycle 2`)** |
| `epss_38_indicators_rubric_matrix.md` | All `5` Domains / `19` Aspects / `38` Indicators | Unified Level 1-5 CMM rubric, verified weights, `*` vs activity scope, & *eviden* catalog | **Populated (`Cycle 2`)** |
| `glossary_and_regulatory_definitions.md` | Cross-Domain Terminology | Verbatim Indonesian statutory, regulatory, & technical definitions with provenance | **Populated (`Cycle 2`)** |
| `cross_module_concept_map.md` | Cross-Domain Architecture | Inter-domain causal dependencies, triple SDI-GSBPM-EPSS crosswalk, & turnover/duplication themes | **Populated (`Cycle 2`)** |
