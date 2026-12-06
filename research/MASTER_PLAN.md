# Master Research Plan

## 1. Mission Statement
To investigate the institutional, regulatory, operational, business-process, and pedagogical realities governing sectoral statistical capacity building in Indonesian Regional Government Organizations (OPD), and to produce an evidence-based learning framework, standalone educational materials, and pedagogy-driven digital learning translation specifications.

## 2. Core Research Questions
1. **Ecosystem & Governance (`PHASE_01`):** How do Indonesian statutory frameworks (UU 16/1997, PP 51/1999, Perpres 39/2019, PerBPS 4/2020, PerBPS 5/2020, PerBPS 3/2022, Perka BPS 117/2023, and related Kemendagri/KemenPANRB/Bappenas instruments) define roles, responsibilities, and accountability across BPS (*Pembina Data*), Diskominfo (*Walidata*), Bappeda (*Koordinator Forum SDI*), and OPD (*Produsen Data* / *Agen Statistik Sektoral*)?
2. **Human & Institutional Reality (`PHASE_02`):** Who actually performs sectoral statistical tasks inside Indonesian OPDs (especially at kabupaten/kota level), what are their educational backgrounds, workload constraints, staff turnover realities, digital/statistical literacy baselines, institutional incentives, and practical barriers to EPSS/SDI compliance?
3. **Statistical Business Process (`PHASE_03`):** How does UNECE GSBPM v5.1 structure statistical production across surveys and administrative data compilation (*kompilasi produk administrasi* / kompromin), and where do standard GSBPM abstractions diverge from or require adaptation for Indonesian OPD administrative workflows?
4. **EPSS Domain Knowledge (`PHASE_04`):** What exact concepts, 5 Domains, 19 Aspects, 38 Indicators, Level 1 to 5 maturity criteria, evidence artifacts, Quality Gates, and ROMANTIK/SDI workflows are codified across the five BPS EPSS modules, and where do internal ambiguities or cross-module tensions exist?
5. **Learning Science & Pedagogy (`PHASE_05`):** What does rigorous empirical research in adult/workplace learning, cognitive load theory, instructional design, microlearning, gamification/fun learning, retrieval practice, and Indonesian ASN corporate university (*Corpu*) practice demonstrate regarding effectiveness, failure modes, and boundary conditions?
6. **Cross-Domain Synthesis & LNA (`PHASE_06`):** When domain demands (Phases 01, 03, 04), learner/OPD constraints (Phase 02), and pedagogical evidence (Phase 05) are triangulated, what are the prioritized competency gaps, misconceptions, transfer-of-training bottlenecks, and design constraints?
7. **Curriculum Architecture (`PHASE_07`):** What competency framework, learning pathways, sequencing logic, assessment strategy, and workplace support architecture best address the verified learning needs across diverse OPD roles?
8. **Standalone Educational Materials (`PHASE_08`):** How should complete, self-contained, immediately usable Indonesian-context educational modules, realistic OPD case scenarios, job aids, and diagnostic/summative assessments be authored so they work effectively even without bespoke software?
9. **Digital Learning Translation (`PHASE_09`):** Which instructional functions benefit genuinely from digital/interactive delivery (and which do not), and what technology-agnostic digital learning specifications, interaction patterns, telemetry/feedback mechanics, and accessibility/bandwidth constraints follow strictly from Phases 01 to 08?
10. **Cross-Phase Validation (`PHASE_10`):** Are all outputs across Phases 01 to 09 internally consistent, traceably grounded in registered sources, free of unverified assumptions, and consolidated into a coherent deliverable suite?

## 3. Eleven-Phase Architecture and Dependency Map

```mermaid
flowchart TD
    P0["PHASE 00: Initialization & Infrastructure"] --> P1["PHASE 01: Ecosystem & Regulation"]
    P0 --> P2["PHASE 02: Learner & OPD Reality"]
    P0 --> P3["PHASE 03: GSBPM Deep Dive"]
    P1 --> P2
    P1 --> P3
    P1 --> P4["PHASE 04: EPSS Knowledge Base"]
    P3 --> P4
    P0 --> P5["PHASE 05: Pedagogical Science"]
    P1 --> P6["PHASE 06: Synthesis & Learning Needs Analysis"]
    P2 --> P6
    P3 --> P6
    P4 --> P6
    P5 --> P6
    P6 --> P7["PHASE 07: Curriculum Architecture"]
    P4 --> P7
    P5 --> P7
    P7 --> P8["PHASE 08: Standalone Educational Materials"]
    P4 --> P8
    P6 --> P8
    P7 --> P9["PHASE 09: Digital Learning Specifications"]
    P8 --> P9
    P5 --> P9
    P8 --> P10["PHASE 10: Final Cross-Phase Validation"]
    P9 --> P10
```

Note on execution order: Although certain upstream domains have partial independence (for example `PHASE_05` relative to `PHASE_01` to `PHASE_04`), execution remains strictly sequential (`PHASE_00` -> `PHASE_01` -> ... -> `PHASE_10`), with only one active phase at a time, to preserve auditability and clean gate control.

## 4. Methodological Pillars
1. **Primary-Source Verification:** Local EPSS Markdown files are cross-checked against original PDFs (`docs/kurikulum/sumber-pdf/`) whenever OCR anomalies, tables, or diagrams appear; statutory and international standards (UU 16/1997, Perpres 39/2019, PerBPS 3/2022, Perka BPS 117/2023, UNECE GSBPM v5.1) are verified against official publications.
2. **Adversarial & Disconfirming Search:** In `PHASE_02` and `PHASE_05`, searches explicitly seek disconfirming evidence, implementation failures, null results, and boundary conditions (for example, gamification novelty decay, microlearning fragmentation for complex procedural skills, ASN training transfer barriers).
3. **Strict Epistemic Separation:** Every phase deliverable marks claims with standardized epistemic tags and prevents normative regulatory statements (`[OFFICIAL_NORM]`) from being presented as actual OPD practice (`[EMPIRICAL_FINDING]`).
4. **Controlled Backtracking:** Any contradiction or gap discovered in later phases triggers a logged backtracking assessment in `RESEARCH_LOG.md` and `DECISIONS.md` rather than silent patching.
5. **Standards Reference:** Detailed operational protocols live in `PHASES/PHASE_00_INITIALIZATION/methodology_and_standards.md`.
