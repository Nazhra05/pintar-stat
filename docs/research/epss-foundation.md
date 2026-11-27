# Research: EPSS indicators, OPD agent work, and a general statistical foundation

Task: P-02. Stage 1 of the study, written 2026-11-27. Status: draft for discussion with the owner, not a requirement.

Rule for this document (agreed with the owner in P-01): nothing here is a fact unless it points to a source. Each claim is marked:
- **[Doc]** stated in `docs/kurikulum/` (file and section given).
- **[Outside]** general knowledge not found in `docs/kurikulum/`; must be checked against an official source before use.
- **[EPSS page]** seen in the saved SIMBATIK result page for Solok Selatan (`references/EPSS/`, saved by the owner 2026-11-27; only indicator 10101 is shown in full).
- **[Hypothesis]** my reasoning; to be agreed or rejected by the owner.

The KAM (`kam-pembinaan-statistik-sektoral.md`) is not used as a target or final reference: its content is too basic for the project (owner, P-01).

## 1. What EPSS actually measures
- [Doc] EPSS is a systematic assessment, by verification and validation of a **self-assessment**, of the maturity of sectoral statistics in an **institution**. Its output is the IPS per institution (`ringkasan-pembelajaran-pss.md`, section 02).
- [Doc] IPS = 5 domains, 19 aspects, 38 indicators. Weights: SDI principles 28%, data quality 24%, statistical business process 19%, institutions 17%, national statistics 12% (same file, IPS table).
- [Doc] Many aspects (marked `*`) assess the institution as a whole, not one statistical activity: professionalism, HR, statistical organisation, use of statistics, sustainable SSN (same table, note).
- [Doc] The legal base is Peraturan BPS Nomor 3 Tahun 2022 (opening paragraph of each module's maturity chapter).
- [EPSS page] Maturity levels: 1 Rintisan, 2 Terkelola, 3 Terdefinisi, 4 Terpadu dan Terukur, 5 Optimum. The criteria per level are not in `docs/kurikulum/`; section 7 lists the ones for indicator 10101.

## 2. The pattern that repeats in all 38 indicators
[Doc] Every indicator text in the five maturity chapters (`modul-01` Bab 6, `modul-02` Bab 4, `modul-03` Bab 7, `modul-04` Bab 5, `modul-05` Bab 4) follows the same ladder:
1. The data producer **does the activity** (alone or with another unit).
2. The institution sets **one standard procedure** (SOP, regulation, mechanism) that all producers follow.
3. The activity is **documented**; collaboration is **formal** (SK tim, minutes, reports).
4. It is **reviewed and evaluated periodically** (`modul-02` states at least once a year).
5. It is **updated** based on that review.

[Hypothesis] This ladder is more important for the app than any single topic: EPSS rewards an institution that does things, writes them down, standardises them, and reviews them. A data manager who works this way in every task moves many indicators at once. This may also explain the owner's observation that results stay poor even with BPS guidance: if evidence is assembled for the assessment instead of coming from daily work, steps 3 to 5 are missing in reality.

## 3. Who can move which indicator
[Hypothesis] Sorting the 38 indicators by what one OPD data manager can actually influence:

| Group | What the data manager can do | Indicators (from the maturity chapters) |
|---|---|---|
| A. Applied in every data task | Directly, in their own work on any data set or activity | Standard data (concept, definition, classification, unit, measure); metadata (activity, variable, indicator); reference codes (NIK, region codes); the steps of a statistical activity (needs, design, instrument, collection, processing, analysis, dissemination); quality dimensions (relevance, accuracy, timeliness, accessibility, comparability, consistency); confidentiality; open data formats; notifying BPS of a survey plan (ROMANTIK) |
| B. Can initiate, cannot decide alone | Propose, draft, push inside the OPD | SOPs and regulations behind every indicator; release calendar; collaboration with the walidata; Forum SDI participation; collaboration with BPS as data coach; use of basic and sectoral statistics in planning |
| C. Mostly outside their reach | Awareness only | Statistician positions and statistics graduates; big data unit and policy; media and negative-news policy; logo and identity regulation |

[Hypothesis] The app's "body" should concentrate on group A (skills), with group B as "what you can bring to your OPD", and group C as awareness only.

## 4. Candidate general foundation
[Doc] Facts the candidate rests on:
- The four SDI stages (planning, collection, checking, dissemination) align with the 8 GSBPM phases (`ringkasan-pembelajaran-pss.md`, section 05; `modul-03` Bab 2).
- Collection methods by law: census, survey, compilation of administrative products, other ways (`modul-03`, 7.2).
- The four SDI principles: standard data, metadata, interoperability, reference codes (`modul-01`, Bab 6).
- Quality dimensions and their indicators (`modul-02`, Bab 4).

[Hypothesis] A foundation usable by any OPD and any activity:
1. **One cycle:** the life of one data set or activity, in the four SDI stages (simpler than 8 GSBPM phases), from "who needs this data and why" to "it is published and reviewed".
2. **Questions asked at each stage:** the SDI principles and quality dimensions are not separate topics but checks applied inside the cycle (for example: at planning, "which standard definition applies?"; at dissemination, "is the metadata attached?").
3. **One habit:** document, standardise, review (the ladder in section 2).

[Outside] Much OPD data is probably compiled from administrative records rather than surveys. If true, the foundation should use administrative-data examples first. Not verified; ask a BPS coach.

## 5. "Why it matters" hooks found in the docs (for awareness)
- [Doc] Metadata attached to data lets information be recovered quickly when the responsible staff rotates (`modul-01`, 6.2). This ties directly to the project's rotation problem.
- [Doc] Standard data keeps data coherent and comparable across regions and time (`modul-01`, 6.1).
- [Doc] Notifying BPS and using basic statistics avoids duplicate surveys and wasted effort (`modul-05`, 4.1.1 and 4.2).
- [Doc] Sectoral statistics must be usable by the OPD itself for planning, monitoring, evaluation, and policy (`modul-05`, 4.1.2).

## 6. Gaps and next sources
1. **Criteria per maturity level for the other 37 indicators:** known only for 10101 (section 7); needs the other indicator pages or Peraturan BPS 3/2022.
2. **Final level of Solok Selatan per indicator:** known only for 10101 (level 3); the summary list per indicator would show where the gaps are.
3. **Direct interviews with OPD data managers:** judged not workable for now by the owner (they would not know what to answer). Alternative: the experience of the BPS staff who guided EPSS.
4. **Adoption** (why a busy data manager would open the app with little pressure): the docs say nothing; still the main open problem from P-01.
5. Stage 2 of this study: read the body chapters of `modul-01` to `modul-03` to check the cycle in section 4 against the detailed content.

## 7. Evidence from the EPSS result page (indicator 10101 only)
Source: [EPSS page]. Personal names and links in the page are left out here on purpose.
- **What was assessed:** two statistical activities, both compilations of administrative data: the 2025 data compilation of the population control, women's empowerment and child protection office, and the 2024 compilation of administrative population data. This supports the [Outside] point in section 4 that OPD data is mostly administrative compilation.
- **How it is assessed:** the regency's internal team (TPI) proposes a level with evidence; BPS teams check it through document review, interview, optional visit, then regional and national harmonisation, ending in a final level.
- **Criteria for 10101 (standard data statistics):** level 1 not applied by all producers; level 2 each producer applies its own standard; level 3 applied by one rule for all producers; level 4 reviewed and evaluated periodically; level 5 updated by producers together with the walidata. This confirms the ladder in section 2.
- **Result for 10101:** final level 3. Level 4 was refused because there was no evidence of a systematic, routine review or monitoring.
- **What already exists:** a regent regulation on Satu Data (Perbup Solok Selatan 24/2022), a guidebook on sectoral statistics, a technical guide on standard data, and an SOP for proposing standard data, with the communications and informatics office as walidata.

[Hypothesis] For this indicator the gap is not missing documents but missing practice: the rules exist, the routine review does not. If the other indicators look the same, the app should teach and support *doing* the cycle and its review in daily work, not producing more documents.


## 8. Latest IPS of Solok Selatan (summary screenshots)
Source: [EPSS page], summary screenshots in `references/EPSS/Screenshot Ringkasan EPSS/` (assessment of 2025 activities; not all aspects were expanded).
- **IPS:** self-assessment 3.06, final 2.93. The baseline of 2.49 in `PRD.md` is outdated, and its target (above 2.60) is already passed.
- **Domains (final):** SDI principles 3.00, data quality 3.00, statistical business process 3.00 (all four aspects 3.00), institutions 2.91, national statistics 2.56.
- **Low points (final):** statistical organisation (403) 2.75; sustainable SSN (503) 1.66, with statistics development planning (50301) 1.00 against a self-assessment of 3.00, and big data use (50303) 1.00.
- **Pattern:** almost every expanded score sits exactly at level 3 (Terdefinisi). Together with section 7 (level 4 refused for lack of routine review), this suggests a plateau: rules and documents exist, the routine practice that level 4 asks for does not.

[Hypothesis] A rising IPS shows that the institution has its documents in place; it does not show that the people doing the work understand them, and that kind of level 3 is fragile when staff rotate. This supports making awareness and competence, not the IPS number, the app's direct goal.
