# Research Decisions Log

Architectural, methodological, and epistemic decisions made throughout the research program.

## DEC-001: Eleven-Phase Sequential Gated Research Architecture
- **Date:** 2026-12-06 (`PHASE_00`)
- **Decision:** Structure the program into 11 sequential phases (`PHASE_00` Initialization through `PHASE_10` Final Cross-Phase Validation) with strict single-phase active gating.
- **Rationale:** Separating regulatory foundations (`PHASE_01`), actual OPD/learner realities (`PHASE_02`), international GSBPM standards (`PHASE_03`), local EPSS module extraction (`PHASE_04`), and independent pedagogical evidence (`PHASE_05`) prevents regulatory norms or pre-existing software ideas from distorting empirical reality or instructional design.
- **Alternatives Considered:** (a) Merging `PHASE_01` to `PHASE_04` into one massive domain dump (rejected due to risk of conflating normative BPS modules with empirical OPD reality and international GSBPM); (b) Starting curriculum design directly from `docs/kurikulum/` (rejected because it violates empirical learner/pedagogy grounding).
- **Implications:** Each phase requires explicit self-validation and Orchestrator review before advancing.

## DEC-002: Strict Anti-Bias Workspace Isolation
- **Date:** 2026-12-06 (`PHASE_00`)
- **Decision:** Prohibit reading or referencing `PRD.md`, `ARCHITECTURE.md`, `TODO.md`, `HANDOFF.md`, `docs/curriculum-blueprint.md`, `src/`, `reports/`, `docs/archive/`, and `docs/PRD-v3.0-draft.md` across all research phases.
- **Rationale:** Guarantees that research conclusions, pedagogical judgments (especially regarding Fun Learning, Microlearning, gamification, and assessment formats), and digital specifications (`PHASE_09`) emerge independently from domain and scientific evidence rather than post-hoc rationalization of an existing codebase.
- **Alternatives Considered:** Reading `docs/curriculum-blueprint.md` as background context (rejected as a severe confirmation-bias vector).
- **Implications:** `docs/kurikulum/` is the sole permitted local input directory; all writes occur strictly inside `research/`.

## DEC-003: Six-Category Epistemic Tagging Standard
- **Date:** 2026-12-06 (`PHASE_00`)
- **Decision:** Require explicit epistemic tags (`[FACT]`, `[OFFICIAL_NORM]`, `[EMPIRICAL_FINDING]`, `[COMPETING_INTERPRETATION]`, `[HYPOTHESIS]`, `[RECOMMENDATION]`) for substantive claims.
- **Rationale:** In Indonesian government statistics coaching, official regulations and EPSS maturity rubrics (`[OFFICIAL_NORM]`) are frequently mistaken for empirical descriptions of what OPDs actually do (`[EMPIRICAL_FINDING]`), and pedagogical buzzwords are often treated as settled science. Explicit tagging forces transparent evidence grading.
- **Alternatives Considered:** Simple binary Fact vs Opinion tags (rejected as insufficient to separate prescriptive Indonesian legal norms from empirical field findings).
- **Implications:** Every phase validation gate checks that norms, empirical data, hypotheses, and recommendations are cleanly separated.

## DEC-004: Dual-Layer Verification Strategy for Local EPSS Sources
- **Date:** 2026-12-06 (`PHASE_00`)
- **Decision:** Use the Markdown conversions in `docs/kurikulum/` for comprehensive line-indexed extraction while selectively inspecting original PDFs in `docs/kurikulum/sumber-pdf/` via `read_file` whenever OCR artifacts, diagram gaps, edition mismatches, or table flattening occur.
- **Rationale:** Tool testing in `PHASE_00` confirmed Python PDF libraries and `pdftotext` are absent, whereas `read_file` natively renders PDF pages (screenshot + OCR). Meanwhile, inspection of `modul-01` to `modul-05` revealed minor conversion artifacts (e.g., `modul-01` L28 OCR leakage from a diagram on Hal. 46; `modul-02` L1 heading typo and Jan 2024 Pemutakhiran vs 2023 citation in `ringkasan-pembelajaran-pss.md`).
- **Alternatives Considered:** Relying exclusively on Markdown files (rejected due to risk of missed diagrams/flowcharts or OCR corruption); converting all 400+ PDF pages from scratch via external tools (unnecessary and risks modifying outside `research/` or duplicating effort).
- **Implications:** `PHASE_04` includes targeted PDF visual checks for key diagrams (SDI architecture, Quality Gates flow, GSBPM charts, SSN KISS diagram) and logs all verified page numbers.

## DEC-005: External Evidence Strategy Using Grounded Search Plus Direct Resolution
- **Date:** 2026-12-06 (`PHASE_00`)
- **Decision:** Combine `search_web` discovery with `curl.exe` direct canonical URL resolution/verification where publicly accessible without bypassing any anti-bot/auth barriers.
- **Rationale:** Both `search_web` and outbound HTTP (`curl.exe`) were empirically verified working in `PHASE_00`. Because `search_web` returns grounding redirect URLs, resolving canonical URLs strengthens provenance traceability for regulations (`peraturan.go.id`, `jdih.bps.go.id`), UNECE standards, and peer-reviewed studies.
- **Alternatives Considered:** Relying solely on `search_web` snippets without URL/primary-text checks (rejected for primary legal statutes and key meta-analyses).
- **Implications:** External citations in `SOURCE_REGISTRY.md` record both canonical URL and retrieval method (`search_web` vs direct fetch).

## DEC-006: Verification Rejection of Grounding LLM Misattribution (`UU 16/2023`) & Regulatory Currency Baseline
- **Date:** 2026-12-06 (`PHASE_01`)
- **Decision:** Reject the `search_web` LLM summary assertion that `UU No. 16 Tahun 1997` was replaced by an "UU No. 16 Tahun 2023 tentang Statistik", lock `UU No. 16 Tahun 1997` as current law in force (with `RUU Statistik` still under DPR deliberation), and explicitly update the regulatory baseline beyond the Nov 2023 EPSS modules to include `PerBPS No. 10 Tahun 2023` (revoking `PerBPS 4/2021`), `Kepka BPS 846/2024` & `996/2025`, and `Permendagri No. 5 Tahun 2024 (SDPDN)`.
- **Rationale:** Secondary verification on `peraturan.bpk.go.id` and `dpr.go.id` proved `UU No. 16 Tahun 2023` governs *Landas Kontinen* (Continental Shelf), while `UU 16/1997` remains active law. Furthermore, `PerBPS 10/2023` and `Permendagri 5/2024` materially reshape regional SDSN and `e-Walidata SIPD-RI` obligations after the 2023 EPSS modules were published.
- **Alternatives Considered:** Uncritically copying search summary claims or restricting the legal baseline strictly to citations inside the 2023 EPSS modules (both rejected as factual errors).
- **Implications:** `PHASE_04` and `PHASE_08` must incorporate post-2023 regulatory updates alongside verbatim module provenance.

## DEC-007: Analytical Separation of Statutory Roles vs Operational `Agen Statistik Sektoral` Designation
- **Date:** 2026-12-06 (`PHASE_01`)
- **Decision:** Treat *Agen Statistik Sektoral* as an operational Pemda/BPS coaching role (usually appointed via *SK Kepala Daerah* or *Perkada* inside an OPD *Produsen Data*) rather than a statutory organ of `Perpres 39/2019` (which legally defines *Pembina Data*, *Walidata*, *Walidata Pendukung*, and *Produsen Data*).
- **Rationale:** Statutory text verification across `UU 16/1997`, `PP 51/1999`, and `Perpres 39/2019` confirmed no statutory organ named *Agen Statistik Sektoral*, whereas field governance documents apply the label to frontline OPD statistical focal points alongside *Pengelola Data OPD* and *Walidata Pendukung*.
- **Alternatives Considered:** Treating *Agen Statistik Sektoral* and *Walidata* as interchangeable or claiming *Agen Statistik Sektoral* is mandated by `Perpres 39/2019` (rejected as legally inaccurate).
- **Implications:** `PHASE_02` and `PHASE_07` will differentiate learning pathways by functional responsibility (OPD frontline *Agen Statistik/Pengelola Data*, OPD *Walidata Pendukung*, central *Diskominfo Walidata*, and *TPI* evaluators).

## DEC-008: Explicit Separation of Trainable Capability Gaps vs Non-Training Structural Barriers
- **Date:** 2026-12-06 (`PHASE_02`)
- **Decision:** Explicitly classify OPD/Pemda bottlenecks into trainable individual/team capabilities vs structural-governance barriers (*SK/Perkada* absence, budget starvation, weak *Walidata* authority over *Eselon II* peers, *mutasi/rotasi* HR policy, inter-portal duplication) rather than treating all low IPS scores as training deficits.
- **Rationale:** Disconfirming empirical evidence (`SRC-EMP-03`, `SRC-EMP-06`, `SRC-EMP-08`) demonstrates that isolated *bimtek/sosialisasi* repeatedly fails to produce lasting change when non-training structural barriers dominate or trained staff rotate away without SOPs.
- **Alternatives Considered:** Treating training/education as a sufficient standalone solution to raise regional IPS (rejected as unsupported by empirical public administration evidence).
- **Implications:** `PHASE_06` LNA and `PHASE_07` to `PHASE_09` designs must pair learning modules with role-anchored, turnover-proof operational job aids/templates and clearly declare which institutional actions (e.g., *SK*, *Forum SDI*, *ABK*) fall outside instructional scope.

## DEC-009: *Kompromin*-First Contextualization and Diagnostic Placement Mandate
- **Date:** 2026-12-06 (`PHASE_02`)
- **Decision:** Require downstream learning architecture (`PHASE_07`) and materials (`PHASE_08`) to prioritize *Kompilasi Produk Administrasi* (`kompromin`) workflows for non-statistician OPD generalists while incorporating a lightweight diagnostic baseline check to accommodate wide regional capability disparities (`Pemkab` `1.66`/`2.25` vs metropolitan `Baik`/`Sangat Baik` Pemda).
- **Rationale:** `PHASE_02` established severe *JF Statistisi* scarcity across Pemda (`SRC-EMP-04`), endemic Excel/PDF administrative compilation routines (`SRC-EMP-05`), and substantial cross-tier/geographic capability dispersion (`SRC-EMP-08`, `SRC-EMP-09`, `SRC-EMP-12`).
- **Alternatives Considered:** Uniform survey-centric statistical instruction assuming prior quantitative proficiency (rejected as misaligned with actual OPD frontline realities).
- **Implications:** `PHASE_03` GSBPM contextualization must systematically map both *kompromin* and *survei*, paying special attention to how administrative compilation skips or adapts survey sub-processes.

## DEC-010: Dual-Version GSBPM Anchor (`v5.1` Statutory Alignment + `v5.2` Conceptual Upgrades)
- **Date:** 2026-12-06 (`PHASE_03`)
- **Decision:** Keep UNECE GSBPM v5.1's `8`-phase / `44`-sub-process taxonomy as the baseline crosswalk matching BPS EPSS modules (`SRC-EPSS-03`), while integrating GSBPM v5.2's (June 2025) conceptual upgrades: repositioning Overarching Activities (`Quality`, `Metadata`, `Data`, `Provider Management`) *ahead* of execution, emphasizing administrative/non-survey data adaptation, and making non-linear feedback loops explicit.
- **Rationale:** Because GSBPM v5.2 made zero structural additions or deletions to the 8 phases and 44 sub-processes (`SRC-INT-02`), anchoring to v5.2's conceptual framing introduces zero conflict with EPSS Domain 3 while directly fixing v5.1's historical survey-centric blind spots identified in Indonesian *kompromin* practice (`PHASE_02` & `PHASE_03`).
- **Alternatives Considered:** Ignoring GSBPM v5.2 (rejected as outdated relative to 2025 UNECE endorsement) or replacing BPS Indonesian terminology (rejected because EPSS assessment rubrics rely on Indonesian SDI-GSBPM mapping).
- **Implications:** `PHASE_04` extraction and `PHASE_07`/`PHASE_08` instructional framing will teach continuous overarching metadata/quality capture and non-linear loops rather than a rigid 44-box survey waterfall.

## DEC-011: Pedagogical Constraint on GSBPM Teaching (Workflow Backbone Over Rote Taxonomy)
- **Date:** 2026-12-06 (`PHASE_03`)
- **Decision:** Prohibit teaching GSBPM to frontline OPD generalists via rote memorization of 44 abstract sub-process labels; instead use the 4 Indonesian SDI stages as the primary cognitive scaffold, exposing sub-processes *just-in-time* through *kompromin*-first vs *survei* decision branches and right-sized Quality Gate checkpoints.
- **Rationale:** `PHASE_03` revealed that `Modul 3` Tabel 1 itself compresses 44 UNECE sub-processes into 34 Indonesian steps (creating unintended blind spots around `4.4`, `5.2`, `5.3`, and `8.3`), while `PHASE_02` showed frontline learners are time-constrained non-statisticians managing *kompromin* spreadsheets.
- **Alternatives Considered:** Designing 8 equal-weight modules strictly mirroring each UNECE GSBPM phase (rejected because Phase 3/4/5 survey sub-processes like `2.4`, `4.1`, `5.6` misalign with *kompromin* daily tasks and overload generalists).
- **Implications:** Directly constrains `PHASE_07` curriculum sequencing and `PHASE_08` instructional design.


## DEC-012: Reconciliation of *Kompromin* `ROMANTIK` Exemption vs `PP 18/2016` / EPSS `5.2.1` and Original-PDF Defect Quarantine
- **Date:** 2026-12-06 (`PHASE_04`)
- **Decision:** (1) Explicitly separate **strict statutory obligation** under `PP 51/1999 Ps. 26(2)` (*survei* mandatory; *kompromin* exempt per `Modul 3 L586`) from **governance/EPSS practice** (`PP 18/2016` workload metric in `Modul 5 L341` counting both *survei* and *kompromin*, plus EPSS `5.2.1` activity recommendation evaluation), advising Pemda to register major sectoral compilations on `ROMANTIK` voluntarily when seeking `5.2.1` evidence or anti-duplication clearance rather than misstating a statutory violation. (2) Quarantine verified original BPS PDF defects (`Modul 2 Gate 1 Lampu merah` copy-paste bug at `L505-507`/PDF p. 51; `Modul 1 Tabel 6` misreference at `L669`; `Modul 3` OCR math corruption at `L884-904`, `L1120-1192`; `Modul 4 Gambar 4.2` & #5-#6 split) so downstream curricula never propagate official module typos verbatim.
- **Rationale:** End-to-end extraction and PDF visual inspection across `Modul 1, 2, 4, 5` proved these anomalies originate in the published source documents or PDF-to-Markdown conversion rather than researcher error.
- **Alternatives Considered:** Copying BPS module text uncritically (rejected as propagating self-contradictory `Lampu merah` tolerances and contradictory *kompromin* guidance) or hiding discrepancies silently (rejected per scientific integrity rules).
- **Implications:** `PHASE_07` and `PHASE_08` must include an explicit "statutory vs governance nuance" box for `ROMANTIK` on *kompromin* and supply corrected Gate 1 red-light tolerances.


## DEC-013: Rejection of Standalone Gamification/PBL & Fragmented Microlearning; Selection of `4C/ID` + `Merrill` Backbone + Persistent Job Aids
- **Date:** 2026-12-06 (`PHASE_05`)
- **Decision:** Prohibit building downstream curricula (`PHASE_07`-`PHASE_09`) around commercial "Fun Theory" (`DDB Stockholm/Volkswagen 2009`) gimmicks, public individual leaderboards, ornamental storytelling, or disconnected microlearning clips. Instead, adopt **`4C/ID` (`van Merrienboer`) + `Merrill's First Principles`** as the whole-task curriculum spine, supported by novice worked examples (with fading/diagnostic bypass for *Expertise Reversal*), low-stakes spaced retrieval practice (`Adesope et al. 2017`; `Cepeda et al. 2006`), Task/Process (`FT/FP`) feedback (`Hattie & Timperley 2007`; `Kluger & DeNisi 1996`), realistic **OPD case fiction** (`Sailer & Homner 2020`), and persistent workplace **Job Aids / EPSS** (`Gery`; `Blume et al. 2010`).
- **Rationale:** Independent meta-analytic and longitudinal evidence proves public leaderboards/extrinsic points trigger overjustification (`d = -0.40`, `Deci et al. 1999`), motivational/achievement declines (`Hanus & Fox 2015`; `Toda et al. 2018`), anxiety (`Bai et al. 2020`), and ego feedback harm (`Kluger & DeNisi 1996`); ornamental storytelling triggers *Seductive Details* interference (`Harp & Mayer 1998`; `Rey 2012`); and standalone microlearning fragments holistic mental models on complex workflows (`Taylor & Hung 2022`).
- **Alternatives Considered:** Uncritical "Fun Learning" PBL gamification or standalone 3-minute quiz-only micro-nuggets (rejected as empirically disconfirmed for complex Indonesian OPD statistical practice).
- **Implications:** `PHASE_07`, `PHASE_08`, and `PHASE_09` must evaluate every interactive or bite-sized feature against CLT, Transfer Climate, and *mutasi*-resilient Job Aid requirements.

## DEC-014: Anti-"20 JP Tick-Box" Competency Verification Mandate (`PerLAN 6/2023` Alignment)
- **Date:** 2026-12-06 (`PHASE_05`)
- **Decision:** Require downstream instructional architecture (`PHASE_07`) and standalone/digital evaluations (`PHASE_08`-`PHASE_09`) to measure capability via **applied OPD workplace micro-artifacts** (audited `MS-Var` sheets, `Kompromin` Quality Gate tolerance logs, `EPSS` evidence checklists, disclosure-risk catches) paired with mentor/*Walidata* alignment prompts, rather than relying solely on short-term multiple-choice recall scores or Level 1 reaction surveys.
- **Rationale:** `SRC-PED-29`..`33` show regional `20 JP` and async `MOOC` programs frequently suffer from *"menggugurkan kewajiban"* certificate chasing and low transfer under `tugas rangkap`, while `Blume et al. (2010)` warns immediate self-report ratings inflate apparent effectiveness via common-source bias.
- **Alternatives Considered:** Relying exclusively on `>=70` 10-question MC tests (`KAM` `SRC-PSS-01` status quo) (rejected as insufficient for Kirkpatrick Level 3 behavioral transfer).
- **Implications:** Directly structures diagnostic, formative, and applied transfer assessment in `PHASE_07` and `PHASE_08`.


## DEC-015: Prioritized LNA Intervention Scope (`71%` `D1+D2+D3` Production Spine, `5`-Tier Role Differentiation, & Structural Disclaimer)
- **Date:** 2026-12-06 (`PHASE_06`)
- **Decision:** Structure downstream curriculum (`PHASE_07`) and standalone/digital specifications (`PHASE_08`-`PHASE_09`) around: (1) a unified **4-Stage SDI *Kompromin*-Default Production Spine** integrating Domains `1` (`28%`), `2` (`24%`), and `3` (`19%`) (`71%` IPS total; prioritizing the `8` single-indicator aspects totaling `44.73%`), plus `5.2.1` (`ROMANTIK`); (2) **explicit role differentiation across `5` tiers** (*Frontline Agen Statistik*, *OPD Walidata Pendukung*, *Diskominfo Walidata*, *TPI/Forum SDI*, plus *Non-Coursework Executive Briefs* for Leadership); (3) **diagnostic placement / Expertise Reversal bypass** for advanced *Walidata/JF Statistisi*; (4) **mandatory pairing of learning with turnover-proof Job Aids**; and (5) an explicit **Structural vs. Trainable Scope Disclaimer** noting that *Perkada/SK*, `APBD`, `Anjab/ABK`, and `SIPD-RI/INDAH` alignment sit outside instructional scope.
- **Rationale:** Triangulating `PHASE_01`..`PHASE_05` proves disconnected topic-by-topic memorization of 5 separate EPSS modules fails under *rangkap tugas*, *mutasi* turnover, and `TPI -> TPB` evidentiary audits, whereas targeting whole-task *kompromin* production plus audit-ready artifacts yields maximum verifiable practice leverage (`Blume et al. 2010`; `van Merrienboer 4C/ID`; `DEC-008`..`DEC-014`).
- **Alternatives Considered:** Uniform 5-module sequence mirroring the 5 BPS PDFs in linear order without role branching or *kompromin* consolidation (rejected as inducing fragmentation, survey-jargon overload, and *Expertise Reversal*).
- **Implications:** Directly dictates the modular structure, competency pathways, assessment gates, and Job Aid suite to be designed in `PHASE_07`.


## DEC-016: Optimal Language Strategy for `PHASE 08` Standalone Educational Materials
- **Date:** 2026-12-06 (`PHASE_07`)
- **Decision:** Author all `PHASE_08` standalone learner-facing educational modules (`MOD-00`..`MOD-06`), OPD case scenarios, operational Job Aids (`JA-01`..`JA-08`), facilitator/coaching clinic guides, and assessment banks in **clear, plain, practitioner-oriented Bahasa Indonesia**, preserving exact statutory/BPS/EPSS Indonesian terms (*Kompilasi Produk Administrasi / Kompromin, Produsen Data, Walidata, Walidata Pendukung, Pembina Data, Agen Statistik Sektoral, Standar Data Statistik, Metadata Kegiatan/Variabel/Indikator, Quality Gates, ROMANTIK, INDAH, SIMBATIK, e-Walidata SIPD-RI, Reviu dan Evaluasi Berkala*) while pairing essential international terms (`GSBPM`, `CSV`, `API`, `Disclosure Control`) with concise Indonesian operational explanations. Meanwhile, keep meta-audit headers/research traceability notes aligned cleanly with English research workspace indexing.
- **Rationale:** `PHASE_02` proved target learners across `514` regencies/cities are predominantly generalist civil servants (*pelaksana*, *analis*, *Subbag Program*) working natively in Bahasa Indonesia across Indonesian statutory texts and portals (`UU 16/1997`, `Perpres 39/2019`, `PerBPS 3/2022`). Delivering frontline coursework in English or dense English-heavy jargon imposes severe **extraneous cognitive load (`CLT`, `SRC-PED-06`)** and blocks immediate adoption in regional coaching clinics (`SRC-EMP-05`, `06`, `12`).
- **Alternatives Considered:** (1) Pure English standalone modules (rejected as unusable directly by regional OPD practitioners without translation); (2) full side-by-side bilingual prose per paragraph (rejected as doubling reading volume and hurting time-scarce *rangkap tugas* learners under CLT).
- **Implications:** `PHASE_08` will deliver immediately usable Indonesian educational modules and printable Job Aids (`JA-01`..`JA-08`), while `PHASE_09` digital specifications and `PHASE_10` final audit documents remain in English per research repository rules.

## DEC-017: Modular Curriculum Architecture (`MOD-00`..`MOD-06`, Diagnostic Bypass, & `JA-01`..`JA-08`)
- **Date:** 2026-12-06 (`PHASE_07`)
- **Decision:** Adopt an original **`7`-module whole-task `4C/ID + Merrill` architecture** (`MOD-00` Diagnostic & Ecosystem Map -> `MOD-01`..`MOD-04` following the `4` Indonesian SDI stages *Kompromin*-first -> `MOD-05` *Survei* & Big Data Specialization Branch -> `MOD-06` *Walidata*, *Kelembagaan*, & EPSS Audit Track) coupled with **`8` persistent Job Aids (`JA-01`..`JA-08`)**, a **`MOD-00` Expertise Reversal diagnostic bypass** (`>=80%` threshold), and a **4-tier Kirkpatrick-aligned assessment & coaching-clinic transfer model**.
- **Rationale:** Operationalizes `DEC-007`..`DEC-015` cleanly across all `38/38` EPSS indicators (`1.1.1`..`5.3.3`) and `15/15` misconceptions (`M-01`..`M-15`) without fragmenting GSBPM into rote memorization (`DEC-011`) or forcing rural *kompromin* staff through survey sampling formulas (`DEC-009`).
- **Alternatives Considered:** Five linear modules mirroring BPS's 5 PDFs (rejected as reinforcing silos between SDI, Quality, and GSBPM and duplicating `ROMANTIK`/metadata friction) or an 8-module UNECE GSBPM sequence (rejected per `DEC-011`).
- **Implications:** `PHASE_08` authors the complete standalone content and Job Aid suite strictly following `MOD-00`..`MOD-06`, `LO-01`..`LO-19`, and `JA-01`..`JA-08`.


## DEC-018: Technology-Agnostic Digital Translation Policy (`SDT` Mastery *Fun Learning*, Whole-Task Micro-Sessions, & Anti-Vanity `Tier 1-4` Telemetry)
- **Date:** 2026-12-06 (`PHASE_09`)
- **Decision:** Specify digital realization strictly as a **technology-agnostic, offline-first (`<= 5 MB` compressed core) interactive envelope** built over the same Single Source of Truth (`SSOT`) as `PHASE_08` (preserving 100% standalone print/workshop viability), reallocating **Fun Learning** strictly to `SDT` mastery/autonomy/OPD case fiction (`Sailer & Homner 2020`, `Deci et al. 1999`), anchoring **Microlearning** inside a visible `4`-stage *Kompromin* macro ribbon (`Zoomable Macro-to-Micro`, `Taylor & Hung 2022`), rejecting public leaderboards, punitive streaks, `Seductive Details` cartoons, ego `FS` praise, and *"20 JP click-through"* vanity metrics, and instituting Q4 annual regulatory diff updates (`SRC-PED-31`) plus mandatory `DEC-008` structural attribution banners.
- **Rationale:** Synthesizes `PHASE_05` empirical boundaries (`Kluger & DeNisi 1996`, `Hanus & Fox 2015`, `Blume et al. 2010`, `Gery EPSS`), `PHASE_02` regional `3T` connectivity and *rangkap tugas* constraints, and `PerLAN 6/2023` workplace transfer mandates without inheriting assumptions from excluded legacy application documents.
- **Alternatives Considered:** Prescribing bespoke full-gamification leaderboards/streaks or isolated 3-minute micro-quizzes detached from Job Aids and *Coaching Clinics* (rejected per `DEC-013`, `DEC-014`, and `PHASE_05` empirical refutations).
- **Implications:** `PHASE_10` final audit and `FINAL_DELIVERABLES/` synthesis must verify complete bidirectional traceability across `PHASE_08` standalone content and `PHASE_09` digital specifications.
