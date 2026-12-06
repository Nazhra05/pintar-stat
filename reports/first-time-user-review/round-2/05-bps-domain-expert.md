# First-Time User Review: The BPS Domain Expert

## A. Review Metadata
- **Reviewer Persona:** Persona 5: The BPS Domain Expert
- **Review Date:** 2026-12-05
- **Application URL:** http://localhost:3000
- **Review Scope:** Homepage (Beranda), entry into Class 0 (Kelas 0), all 6 steps of Class 0 (Langkah 1 through Langkah 6) completed in sequence, navigation between screens and steps, interactive activities and feedback, and completion/exit states
- **Browser Skill Used:** Vercel `agent-browser` CLI (version 0.43.0) via Microsoft Edge
- **Execution Status:** Completed
- **Steps Successfully Reviewed:** Homepage, Class 0 Entry, Step 1 (Screens 1-5), Step 2 (Screens 1-5), Step 3 (Screens 1-6), Step 4 (Screens 1-7), Step 5 (Screens 1-6), Step 6 (Screens 1-6 including "Meja Kerja Saya" and Kompas Pustaka), Completion/Exit (return to completed Homepage), plus Mobile (390x844) spot-checks on Homepage, Step 2, and Step 5
- **Limitations Encountered:** Secondary global navigation routes (`/belajar`, `/pustaka`, `/peringkat`, `/saya`) and Google sign-in / OPD registration flows were intentionally unbuilt in this milestone (a pre-signed-in demo learner "Rahmi" is shown on Beranda), so Pustaka artifact persistence and leaderboard views could not be inspected directly beyond their in-step confirmation cards and the Homepage bell popover.

## B. Executive Summary
- **Initial impression:** Clean, respectful, and remarkably grounded in real Indonesian regional statistics work. Within minutes of opening Class 0, the application demonstrates deep familiarity with Kabupaten Solok Selatan's administrative geography (Sangir, Sungai Pagu, Pauh Duo, KPGD, 7 kecamatan, nagari, puskesmas) and with the exact operational data headaches BPS statistical coaches encounter in OPD offices every week.
- **Whether the homepage works:** Mostly yes. The Homepage clearly presents the 6-step Class 0 journey, estimates realistic time commitment ("sekitar 15 menit total"), anchors itself under "BPS KABUPATEN SOLOK SELATAN", and provides an unmistakable entry point ("Mulai Langkah 1"). Its main domain gap is that it omits explicit mention of "Statistik Sektoral" and "Satu Data Indonesia (SDI)" while placing the unexpanded acronym "GSBPM" in the main headline.
- **Whether this persona would realistically continue:** Yes, without hesitation. Unlike rigid regulatory slide decks that open with legal citations and bureaucratic lectures, PINTAR-STAT earns the attention of busy adult ASN learners by starting from recognizable office problems (inconsistent Posyandu counts, Rp 45 million duplicate survey proposals, merged Excel cells, scanned PDFs) and letting learners experience why standards matter before naming the framework.
- **Whether Class 0 delivers the expected experience:** Strongly yes. Across all 6 steps, Class 0 successfully builds practical literacy across the SDI actor triangle (Produsen Data, Walidata, Pembina Data, plus Forum SDI coordinated by Bappeda), the three statistical types (Dasar, Sektoral, Khusus), the crucial Kompromin vs Survei distinction, and all 8 GSBPM phases including rare-for-introductory-level coverage of Statistical Disclosure Control (Phase 6) and the Year 2 evaluation feedback loop (Phase 8).
- **The most significant overall concern:** Two institutional precision gaps could create real workplace misunderstandings if left unclarified: (1) blurring OPD internal data cleaning/processing (GSBPM Phases 5-6) with Walidata's formal SDI "Pemeriksaan Data" stage (alongside reversing the historical relationship between SDI and GSBPM in Step 1 Screen 5 copy), and (2) not clearly distinguishing how ROMANTIK (Rekomendasi Kegiatan Statistik) and Metadata Statistik apply across routine Kompromin versus new Surveys (plus describing BPS's role on Step 2 Screen 2 as "persetujuan teknis" rather than technical recommendation).

## C. First-Time User Experience
Starting on the Homepage (`01-homepage-top.png`, `02-homepage-scrolled-bell.png`), the experience immediately felt modern, focused, and tailored to Solok Selatan rather than a generic e-learning template. Seeing "DUA JALUR DATA: REKAP RUTIN (KOMPROMIN) VS SURVEI" right on Card 03 signaled immediately that whoever designed this curriculum understands real OPD sectoral statistics work, because Kompromin is the operational backbone of regional agency statistics. At the same time, I paused briefly on the left hero panel: "PENGENALAN GSBPM & EKOSISTEM" felt slightly abstract for an OPD staffer who knows the terms "Satu Data Indonesia (SDI)" and "Statistik Sektoral" from official coaching letters but has never heard "GSBPM". Opening the bell popover (`02-homepage-scrolled-bell.png`) revealed "Periode Desember: Sisa 27 hari sebelum peringkat bulanan diarsipkan", which made me wonder briefly how monthly rankings would be framed for adult civil servants once `/peringkat` is built.

Clicking "Mulai Langkah 1" transitioned cleanly into Step 1 (`03-step1-screen1.png`). **Moments of immediate interest and success** arrived right away: Pandu, wearing a Minangkabau headdress, presented an authentic 3-kecamatan Solok Selatan Posyandu reporting conflict (Sangir, Sungai Pagu, Pauh Duo counting with conflicting definitions). Deliberately testing the wrong choice ("Langsung Jumlahkan", `04-step1-screen1-wrong.png`) produced concrete, non-condescending feedback showing why `18 + 9 + 15 = 42?` is misleading when the true uniform-definition count is 35. Step 1 Screens 2 through 4 smoothly reinforced deduplication, typo checking, and scope alignment (including the very realistic madrasah inclusion case on Screen 4).

My first **moment of domain friction** occurred at Step 1 Screen 5 (`10-step1-screen5.png`). Up through Screen 4, Stage 3 was called "Pemeriksaan Data" ("Cek duplikat & salah ketik") inside the OPD's workflow. On Screen 5, the label shifted to "OLAH OPD & PEMERIKSAAN" encompassing GSBPM Phases 5 and 6, while the lead text claimed "Keempat tahap Satu Data Indonesia (SDI) dirinci secara internasional menjadi 8 fase baku bernama GSBPM". As a BPS specialist, I immediately noticed both the institutional blur (in SDI, Walidata conducts formal Pemeriksaan Data while OPD conducts processing/analysis) and the inverted phrasing (GSBPM is an international UNECE model mapped to SDI's four stages, not an international breakdown of SDI).

Step 2 (`11-step2-screen1.png` through `15-step2-screen5.png`) was a major highlight. Starting with a desk-file triage between raw puskesmas logs, an aggregated kecamatan achievement table (87.5% active Posyandu across Sangir, KPGD, and Pauh Duo), and a cadre phone directory taught "Data vs Statistik" concretely without textbook dryness. Matching OPD (Produsen Data), Diskominfo (Walidata), and BPS (Pembina Data), followed by three realistic coordination requests (Dinas Pendidikan, Dinas PUPR, Dinas Kesehatan) and the four-card classification into Statistik Dasar, Statistik Sektoral, and Statistik Khusus, accurately reflected Indonesia's statistical architecture. Two subtle friction points surfaced here: Step 2 Screen 2 described BPS's role as "persetujuan teknis" (sounding like an administrative permit rather than a methodological recommendation), and Step 2 Screen 5 introduced "ROMANTIK" plus four static SDI principle pills ("Standar Data", "Metadata", "Interoperabilitas", "Kode Referensi") without plain-language glosses.

Step 3 (`16-step3-screen1.png` through `23-step3-screen6.png`) was arguably the strongest instructional module from a BPS coaching standpoint. Testing the wrong path on Screen 1 ("Datangi rumah warga satu per satu", `17-step3-screen1-wrong.png`) drove all three Resource Meter bars into red ("Waktu: Lama", "Biaya: Tinggi", "Duplikasi Kerja: Tinggi"), immediately justifying Kompromin. Screen 3's 6-switch circuit diagram (`19-step3-screen3.png`, `20-step3-screen3-solved.png`), where turning off "Kerangka Sampel", "Pemilihan Sampel", and "Menghitung Penimbang" creates visible bypass arcs, directly resolves the #1 reason OPD staff feel intimidated by GSBPM. Screen 4's repair from a 40-question interview questionnaire to "Template Daftar Isian Rekap (mengacu Dummy Table output)" tied theory to real office templates.

Step 4 (`24-step4-screen1.png` through `30-step4-screen7.png`) kept the realism remarkably high: checking Dapodik and BPS before spending Rp 45 million on a new classroom survey (GSBPM 1.5), toggling variable definitions and ROMANTIK at the Walidata/BPS gate (GSBPM 2), tapping merged cells and `"14 buah"` in a realistic Excel spreadsheet to fix machine-readability (GSBPM 3), and aligning field officers' perceptions of "ruang rusak berat" before collection (GSBPM 4.2). Here I noted two friction moments: Screen 3 left unclear whether ROMANTIK applies to all Kompromin recaps or specifically new/survey statistical activities, and Screen 6 Case 1 rejected "Perancangan" as a root cause of officer misinterpretation based on an unstated assumption that the questionnaire design was already finalized.

Step 5 (`31-step5-screen1.png` through `37-step5-screen6.png`) delivered three standout domain moments: a live bar chart visibly distorted by a duplicate Sangir row and a `420` Pauh Duo typo that gets corrected "setelah konfirmasi sumber" (Phase 5, `31-step5-screen1.png`, `32-step5-screen1-cleaned.png`), a Statistical Disclosure Control exercise where a count of `1` in Pauh Duo is grouped into `Pauh Duo & KPGD = 23` to protect citizen privacy (Phase 6, `33-step5-screen2.png`), and a side-by-side Excel/metadata test contrasting a scanned PDF table against an open CSV with a Metadata Card (Phase 7, `34-step5-screen3.png`), followed by Year 1 lessons looping cleanly into Year 2 Phases 1-2 (Phase 8, `35-step5-screen4.png`).

Step 6 (`38-step6-screen1.png` through `46-step6-completion-full.png`) wrapped up the journey with a clever 8-phase GSBPM Compass (first narrowing to Paruh Awal 1-4 vs Paruh Akhir 5-8, then placing full-compass tasks). Minor friction appeared on Screen 5 (`42-step6-screen5.png`), where phase buttons wrapped mid-word ("Perancang/an", "Pembangu/nan", "Pengumpul/an"), and on the "Meja Kerja Saya" reflection (`43-step6-screen6.png`, `44-step6-screen6-mapped.png`), which stayed at counter `5 / 6` and only offered four downstream routine tasks (Phases 4, 5, 7, 8) without any upstream planning/design or analysis tasks. Completing Step 6 awarded "GELAR MELEK DATA" and returned cleanly to the completed Homepage (`47-homepage-completed.png`), where all 6 cards turned green with "SELESAI" badges and the badge emblem appeared on Rahmi's avatar. Mobile spot-checks (`48-mobile-homepage.png`, `49-mobile-step2.png`, `50-mobile-step5.png`) confirmed readable, well-stacked layouts with no overflow. Throughout the entire journey, I always understood what to do next and why each activity mattered for real public-sector data work.

## D. Major Concerns

### [P5-01] Blurred Boundary Between OPD Internal Processing (GSBPM Phases 5-6) and Walidata's SDI "Pemeriksaan Data", Plus Inverted SDI-to-GSBPM Framing

- **Severity:** Major
- **Location:** Class 0 / Step 1 / Screens 2, 3, 4, and 5 (`06-step1-screen2.png`, `09-step1-screen4.png`, `10-step1-screen5.png`) and Step 6 / Screen 6 (`46-step6-completion-full.png`)
- **Observed:** On Step 1 Screens 2, 3, and 4, Stage 3 of the four-stage workflow is titled `"Pemeriksaan Data"` with the description `"Cek duplikat & salah ketik"` performed directly by the OPD before sending a report to leadership (`"Kirim laporan ke pimpinan"`). On Step 1 Screen 5 (`10-step1-screen5.png`) and again on the Step 6 Screen 6 Kompas Pustaka map (`46-step6-completion-full.png`), the Stage 3 container heading changes without explanation to `"OLAH OPD & PEMERIKSAAN"`, placing GSBPM Phase 5 (`"Proses"`) and Phase 6 (`"Analisis"`) under SDI Stage 3. Meanwhile, Step 1 Screen 5 introduces the map with: `"Keempat tahap Satu Data Indonesia (SDI) dirinci secara internasional menjadi 8 fase baku bernama GSBPM (Generic Statistical Business Process Model)"`.
- **Expected / Needed:** Clear institutional separation showing that OPD internal cleaning, processing, and analysis (GSBPM Phases 5-6) happen inside the Produsen Data (OPD) workflow *before* handing data to Diskominfo (Walidata) for formal SDI *Pemeriksaan Data* (checking compliance with Prinsip SDI prior to Portal publication). Additionally, the relationship between SDI and GSBPM should accurately reflect that GSBPM is an international statistical business process standard (UNECE) that aligns with Indonesia's four SDI governance stages.
- **Why It Matters (Persona Perspective):** One of the most persistent operational bottlenecks in regional Satu Data Indonesia implementation is role confusion around "Pemeriksaan Data". When OPD staff equate SDI *Pemeriksaan Data* purely with their own typo/duplicate check, they either overlook Walidata's formal Prinsip SDI compliance gate or assume Walidata is responsible for cleaning raw OPD spreadsheets. Equally, BPS statistical coaches must present accurate institutional provenance when introducing GSBPM to OPD heads and planners; stating that SDI's four stages were "detailed internationally into GSBPM" reverses the actual lineage of the standard and invites skepticism from experienced ASN or Bappeda/Diskominfo counterparts.
- **User / Learning Impact:** Learners save the `"PETA 4 TAHAP SDI -> 8 FASE GSBPM"` and `"KOMPAS 8 FASE GSBPM"` cards to Pustaka as permanent reference maps. Leaving the label shift unexplained and the SDI-GSBPM provenance inverted risks embedding a flawed mental model of who owns Stage 3 quality control.
- **Suggested Direction:**
  1. On Step 1 Screen 5 (`10-step1-screen5.png`), revise the intro sentence to state accurately that Indonesia's 4 SDI governance stages align with (dipetakan ke / selaras dengan) the international 8-phase GSBPM standard, rather than claiming SDI was broken down internationally into GSBPM.
  2. Add a concise one-line bridge note on Step 1 Screen 5 and Step 6 Screen 6 under Stage 3 (`"OLAH OPD & PEMERIKSAAN"`) explaining: OPD cleans and analyzes data first (Phases 5-6), then Walidata (Diskominfo) conducts formal SDI compliance checking (*Pemeriksaan Data*) before public release (Phase 7).
- **Confidence:** High
- **Evidence Basis:** Directly Observed (verified across `06-step1-screen2.png`, `09-step1-screen4.png`, `10-step1-screen5.png`, and `46-step6-completion-full.png`).

### [P5-02] Unclear Scope of ROMANTIK (Rekomendasi Kegiatan Statistik) Across Kompromin vs Survei, Plus "Persetujuan Teknis" Framing of BPS's Role

- **Severity:** Major
- **Location:** Class 0 / Step 2 / Screen 2 (`12-step2-screen2.png`), Step 3 / Screen 6 (`23-step3-screen6.png`), and Step 4 / Screens 3 and 7 (`26-step4-screen3.png`, `30-step4-screen7.png`)
- **Observed:**
  - On Step 2 Screen 2 (`12-step2-screen2.png`), the BPS Pembina Data task card `"Telaah Rancangan & Beri Rekomendasi"` carries the subtitle `"Berikan persetujuan teknis kegiatan statistik serta pendampingan standar"`.
  - On Step 3, learners are taught that Kompromin is the lightweight path for routine administrative data (bypassing sampling steps), and the Step 3 Screen 6 comparison table (`23-step3-screen6.png`) compares `Sumber Data`, `Instrumen Utama`, and `Tahap Sampel & Penimbang`, without indicating whether ROMANTIK or Metadata Statistik applies to Kompromin versus Survei.
  - On Step 4 Screen 3 (`26-step4-screen3.png`), the simulation says `"Tahap: Fase 2 (Perancangan) untuk kegiatan statistik baru OPD"` and warns `"melewatkan ROMANTIK (Rekomendasi Kegiatan Statistik BPS) membuat kegiatan berisiko duplikasi dan tidak terstandar"`. On Step 4 Screen 7 (`30-step4-screen7.png`), the Phase 2 card generalizes: `"Tetapkan konsep, definisi, satuan, serta standar data, lalu ajukan Rekomendasi Kegiatan Statistik ke BPS melalui ROMANTIK."`
- **Expected / Needed:**
  1. Consistent framing of BPS's Pembina Data role as issuing *rekomendasi teknis / kelayakan metodologi* (as Step 2 Screen 3 already says well), not bureaucratic `"persetujuan teknis"` (approval/licensing).
  2. A brief, practical rule of thumb explaining how ROMANTIK and Metadata Statistik apply differently (or similarly) to a new sectoral **Survei** versus a routine **Kompromin** recap, so OPD staff know exactly what to submit to BPS before starting each type of work.
- **Why It Matters (Persona Perspective):** In PSS and EPSS coaching across Indonesian regencies, misunderstanding when ROMANTIK is required vs when Metadata Statistik (MS-Keg/MS-Var/MS-Ind) is required is a top recurring source of friction between OPDs and BPS. Under national statistical rules, sectoral surveys strictly require Rekomendasi Kegiatan Statistik prior to execution, whereas routine Kompromin always requires Metadata and Standar Data compliance while ROMANTIK/registration practices for Kompromin depend on evolving BPS/EPSS guidance. Calling BPS's recommendation `"persetujuan teknis"` also reinforces a bureaucratic "permission-seeking" mindset that PSS coaching actively tries to replace with collaborative methodological assurance.
- **User / Learning Impact:** After completing Step 3 and Step 4, a conscientious OPD operator may either hesitate to run routine monthly Kompromin recaps without filing a ROMANTIK request first, or conversely assume Kompromin is exempt from metadata and standards altogether.
- **Suggested Direction:**
  1. On Step 2 Screen 2 (`12-step2-screen2.png`), change `"Berikan persetujuan teknis kegiatan statistik serta pendampingan standar"` to `"Berikan rekomendasi kelayakan metodologi kegiatan statistik serta pendampingan standar"`.
  2. Add one concise row to the Step 3 Screen 6 comparison tabs (`23-step3-screen6.png`) or a one-sentence clarification on Step 4 Screen 3 (`26-step4-screen3.png`) stating clearly that **Survei** wajib mengajukan ROMANTIK ke BPS sebelum pengumpulan, while **Kompromin** tetap wajib melengkapi Standar Data dan Metadata Statistik (and coordinating with BPS/Walidata when establishing a new compilation activity).
- **Confidence:** High (for the copy ambiguity and `"persetujuan teknis"` phrasing); Medium on exact local Solok Selatan EPSS registration workflow for Kompromin.
- **Evidence Basis:** Directly Observed (`12-step2-screen2.png`, `23-step3-screen6.png`, `26-step4-screen3.png`, `30-step4-screen7.png`). Verification Needed: confirm BPS Kabupaten Solok Selatan's current operational guidance on whether local OPDs are asked to register routine Kompromin activities in ROMANTIK/INDAH or only sectoral surveys.

## E. Minor Concerns

### [P5-03] Homepage Does Not Explicitly Name "Statistik Sektoral" or "Satu Data Indonesia (SDI)" and Uses Unexpanded "GSBPM"

- **Severity:** Minor
- **Location:** Homepage (`01-homepage-top.png`, `48-mobile-homepage.png`)
- **Observed:** The Homepage hero displays `"BPS KABUPATEN SOLOK SELATAN"`, badge `"KELAS 0"`, H1 `"PENGENALAN GSBPM & EKOSISTEM"`, and subtitle `"Kenali 8 tahap kerja data (GSBPM), peran OPD bersama Diskominfo dan BPS, serta cara mengelola data rutin tanpa kerja ganda."` The terms `"Statistik Sektoral"` and `"Satu Data Indonesia (SDI)"` do not appear on the Homepage, and `"GSBPM"` is not expanded until Step 1 Screen 5.
- **Expected / Needed:** Immediate institutional anchoring on the landing screen so OPD staff instantly recognize how this learning module connects to their existing *Statistik Sektoral* and *Satu Data Indonesia (SDI)* responsibilities without feeling intimidated by an unexplained international acronym.
- **Why It Matters (Persona Perspective):** OPD staff in Kabupaten Solok Selatan receive official memos referencing *Satu Data Indonesia* and *Pembinaan Statistik Sektoral*, whereas `"GSBPM"` is rarely familiar to non-statistician civil servants before coaching begins. Naming `"Ekosistem Satu Data (SDI)"` and `"Statistik Sektoral"` right on the Homepage builds immediate institutional legitimacy and relevance.
- **User / Learning Impact:** First-time OPD learners may momentarily wonder whether `"GSBPM"` is a specialized BPS internal software or technical standard meant only for statisticians, slightly lowering initial confidence before clicking `"Mulai Langkah 1"`.
- **Suggested Direction:** Refine the Homepage H1 or subtitle (`01-homepage-top.png`) to anchor the institutional context explicitly, for example `"PENGENALAN GSBPM & EKOSISTEM SATU DATA"` and `"Kenali 8 tahap kerja statistik sektoral (GSBPM), peran OPD bersama Diskominfo dan BPS dalam Satu Data Indonesia (SDI), serta cara mengelola data rutin tanpa kerja ganda."`
- **Confidence:** High
- **Evidence Basis:** Directly Observed (`01-homepage-top.png`, `48-mobile-homepage.png`).

### [P5-04] Institutional Acronyms and Formal Terms Introduced Without Plain-Language Glosses at First Appearance

- **Severity:** Minor
- **Location:** Class 0 / Step 2 / Screen 5 (`15-step2-screen5.png`), Step 4 / Screen 7 (`30-step4-screen7.png`), and Step 5 / Screen 6 (`37-step5-screen6.png`)
- **Observed:**
  - On Step 2 Screen 5 (`15-step2-screen5.png`), the four SDI principles appear as static pills (`"Standar Data"`, `"Metadata"`, `"Interoperabilitas"`, `"Kode Referensi"`) with no tooltip, tap-to-read detail, or short gloss, even though `"Interoperabilitas"` and `"Kode Referensi"` have not been explained yet. On the same screen, tapping `Pembina Data (BPS)` displays `"memberikan rekomendasi kegiatan statistik (ROMANTIK)"` without explaining what `"ROMANTIK"` stands for (the explanation appears two steps later in Step 4 Screen 3).
  - On Step 4 Screen 7 (`30-step4-screen7.png`), Phase 1's output badge reads `"KAK dan Cek Data Tersedia"` without expanding `"KAK"` (*Kerangka Acuan Kerja*).
  - On Step 5 Screen 6 (`37-step5-screen6.png`), Phase 6's output badge reads `"Penyahihan dan Perlindungan Privasi"`.
- **Expected / Needed:** Every institutional acronym or formal statistical term on summary/reference cards should either be expanded or accompanied by a brief plain-language cue at first mention, using familiar OPD phrasing (such as `"Validasi Output"` instead of `"Penyahihan"`).
- **Why It Matters (Persona Perspective):** Many OPD sectoral statistics agents are general administrative staff or newly rotated ASN rather than statistics graduates. Summary cards saved to Pustaka serve as quick workplace job aids; unexplained terms like `"Interoperabilitas"`, `"Kode Referensi"`, `"KAK"`, or `"Penyahihan"` reduce their standalone usefulness when revisited later at the office.
- **User / Learning Impact:** Causes small moments of hesitation and leaves learners unsure what two of the four SDI principles actually mean in practice until later modules.
- **Suggested Direction:**
  1. Make the 4 Prinsip SDI pills on Step 2 Screen 5 tappable (or add a 3-5 word parenthetical gloss for each: e.g., `Interoperabilitas (format siap olah mesin)`, `Kode Referensi (kode wilayah/kategori baku)`).
  2. Expand `"KAK (Kerangka Acuan Kerja)"` on Step 4 Screen 7 and replace `"Penyahihan"` with `"Validasi Output"` on Step 5 Screen 6.
- **Confidence:** High
- **Evidence Basis:** Directly Observed (`15-step2-screen5.png`, `30-step4-screen7.png`, `37-step5-screen6.png`).

### [P5-05] Step 4 Screen 6 Case 1 Diagnoses Officer Misinterpretation Using an Unstated Assumption

- **Severity:** Minor
- **Location:** Class 0 / Step 4 / Screen 6 / Case 1 (`29-step4-screen6.png`)
- **Observed:** Case 1 states: `"Petugas lapangan berbeda cara menafsirkan pertanyaan saat pengumpulan berjalan."` When I tested selecting `"Perancangan"` (Phase 2), the system marked it wrong and gave the feedback: `"Rancangan kuesioner sudah selesai, tetapi perbedaan tafsir di lapangan dicegah lewat pelatihan petugas."` The required answer was `"Pengumpulan"` (Phase 4).
- **Expected / Needed:** A diagnostic scenario whose prompt contains all necessary context to uniquely distinguish Phase 4 (lack of officer briefing/training) from Phase 2 (ambiguous questionnaire/definition design) or Phase 3 (lack of pilot testing).
- **Why It Matters (Persona Perspective):** In real BPS survey operations, inconsistent field interpretation is genuinely diagnosed across multiple phases: if the question wording itself is vague, the root cause is Phase 2 (*Perancangan*) or missed pilot testing in Phase 3 (*Pembangunan*); only when the instrument and guidelines are already clear but officers were sent out without briefing is the root cause specifically Phase 4 (*Pengumpulan*, sub-process 4.2). Penalizing a learner who chooses Phase 2 based on a fact hidden until after the wrong guess feels arbitrary to experienced staff.
- **User / Learning Impact:** Creates minor frustration and may blur the diagnostic criteria separating Phase 2 from Phase 4.
- **Suggested Direction:** Add one short clause to Case 1's prompt (`29-step4-screen6.png`), such as: `"Kuesioner dan pedoman sudah baku, tetapi petugas langsung turun tanpa briefing sehingga berbeda cara menafsirkan pertanyaan saat pengumpulan berjalan."`
- **Confidence:** High
- **Evidence Basis:** Directly Observed (`29-step4-screen6.png` and wrong-answer test feedback).

### [P5-06] Step 6 "Meja Kerja Saya" Omits Upstream GSBPM Phases (1-3, 6), Screen 5 Wraps Official Phase Names Mid-Word, and Screen Counter Stays at 5/6

- **Severity:** Minor
- **Location:** Class 0 / Step 6 / Screen 5 (`42-step6-screen5.png`) and Screen 5 sub-screen `"Meja Kerja Saya"` (`43-step6-screen6.png`, `44-step6-screen6-mapped.png`)
- **Observed:**
  1. On Step 6 Screen 5 (`42-step6-screen5.png`) at desktop viewport `1440x900`, three of the eight GSBPM phase buttons wrap mid-word: `"Perancang / an"`, `"Pembangu / nan"`, and `"Pengumpul / an"`.
  2. Advancing from the 2-case full-compass quiz via `"Petakan Kerja Saya"` opens `"Meja Kerja Saya"` (`43-step6-screen6.png`), yet the top progress header remains at `"5 / 6"` across both distinct interactive screens before jumping to `"6 / 6"` on Kompas Pustaka (`45-step6-completion.png`).
  3. `"Meja Kerja Saya"` offers only 4 selectable daily tasks, mapping exclusively to Phases 4, 5, 7, and 8 (`Himpun laporan rutin` -> Phase 4, `Bersihkan baris ganda` -> Phase 5, `Serahkan tabel akhir & metadata ke Diskominfo` -> Phase 7, `Catat kendala rilis` -> Phase 8). No selectable task maps to Phases 1, 2, 3, or 6. In addition, mapping handover to Diskominfo directly to `"Fase 7: Diseminasi"` skips mentioning Walidata's verification before public release.
- **Expected / Needed:** Official GSBPM phase titles rendered cleanly without mid-word breaks; accurate screen counter progression; and a `"Meja Kerja Saya"` task palette that also reflects upstream OPD duties (such as agreeing on Daftar Data / Standar Data or checking table plausibility/privacy) so planners and analysts see their real desk work represented on the compass.
- **Why It Matters (Persona Perspective):** Step 6 is titled `"Pekerjaan Saya Ada di Fase Mana?"` and serves as the workplace-transfer capstone of Class 0. In real OPDs, many participants (Subbagian Program/Perencanaan, Fungsional Perencana, Pranata Komputer) perform Phase 1-3 planning/design or Phase 6 validation work rather than purely downstream collection and Excel cleanup. Excluding Phases 1, 2, 3, and 6 from `"Meja Kerja Saya"` narrows who sees themselves on the compass.
- **User / Learning Impact:** Minor visual polish issue on desktop phase buttons, slight disorientation when clicking `"Petakan Kerja Saya"` leaves the counter at `"5 / 6"`, and a missed opportunity for upstream OPD staff to map their own real tasks.
- **Suggested Direction:**
  1. Widen or adjust the 8-phase button layout on Step 6 Screen 5 (`42-step6-screen5.png`, e.g., 2 columns x 4 rows instead of 4 x 2) so `"Perancangan"`, `"Pembangunan"`, and `"Pengumpulan"` never break mid-word.
  2. Count `"Meja Kerja Saya"` as its own screen step (making Step 6 `7` screens total) so the progress bar moves forward visibly when clicking `"Petakan Kerja Saya"`.
  3. Expand `"Meja Kerja Saya"` from 4 to 6 routine OPD tasks by adding at least two upstream/analysis tasks (for example `"Cek ketersediaan data di BPS & susun Daftar Data"` -> Phase 1, and `"Susun definisi variabel & template rekap baku"` -> Phase 2/3, or `"Periksa kewajaran tren & sel sensitif sebelum rilis"` -> Phase 6).
- **Confidence:** High
- **Evidence Basis:** Directly Observed (`42-step6-screen5.png`, `43-step6-screen6.png`, `44-step6-screen6-mapped.png`).

### [P5-07] Small Domain and Responsive Copy Inconsistencies (Card 05 Cycle Arrow, Step 1 Screen 3 School Data Source, and Mobile "di samping" Copy)

- **Severity:** Minor
- **Location:** Homepage Card 05 (`02-homepage-scrolled-bell.png`), Class 0 / Step 1 / Screen 3 (`08-step1-screen3.png`), and Completed Homepage on Mobile (`48-mobile-homepage.png`)
- **Observed:**
  1. On Homepage Card 05 (`02-homepage-scrolled-bell.png`), the illustration depicts a feedback loop arrow curving from box `8` back to box `5`, whereas Step 5 Screen 4 (`35-step5-screen4.png`) teaches that Phase 8 (`Evaluasi`) feeds back to **Phases 1 & 2** of the next cycle.
  2. On Step 1 Screen 3 (`08-step1-screen3.png`), the new scenario asks for `"ruang kelas SD rusak berat"`, yet the `"Pengumpulan Data"` card subtitle still reads `"Himpun angka dari kecamatan"` (carried over from the Posyandu case, whereas elementary school classroom data is gathered from schools / Dapodik / Korwil Pendidikan, as Step 4 Screen 2 later shows accurately).
  3. On the completed Homepage in mobile viewport `390x844` (`48-mobile-homepage.png`), the copy states `"Kamu tetap bisa membuka ulang tiap Langkah di samping kapan saja"` even though the cards are stacked vertically below the text on mobile.
- **Expected / Needed:** Consistent visual metaphors and scenario details across all screens, plus device-neutral directional copy.
- **Why It Matters (Persona Perspective):** While minor individually, BPS coaches presenting PINTAR-STAT to OPD leaders benefit from tight conceptual consistency (especially ensuring the GSBPM evaluation loop never visually implies looping back to Phase 5 instead of Phase 1).
- **User / Learning Impact:** Very low learning impact, mainly small polish distractions for attentive readers or mobile users.
- **Suggested Direction:**
  1. Adjust the Card 05 thumbnail illustration so the arrow exiting box `8` points to a small `"1"` / `"Siklus Baru"` node rather than landing directly on box `5`.
  2. Update Step 1 Screen 3's `"Pengumpulan Data"` card subtitle to `"Himpun angka dari sekolah/kecamatan"`.
  3. Change `"tiap Langkah di samping"` on the completed Homepage to `"tiap Langkah berikut"` so it reads naturally on both desktop and mobile.
- **Confidence:** High
- **Evidence Basis:** Directly Observed (`02-homepage-scrolled-bell.png`, `08-step1-screen3.png`, `48-mobile-homepage.png`).

### [P5-08] Opportunity to Preview Concrete BPS/SDI Workplace Artifacts (Metadata Card Fields, Daftar Data, and Full Collection Mode Context) and Next-Step Workplace Bridge

- **Severity:** Observation / Enhancement
- **Location:** Class 0 / Step 2 / Screen 5 (`15-step2-screen5.png`), Step 3 / Screen 6 (`23-step3-screen6.png`), Step 5 / Screen 3 (`34-step5-screen3.png`), and Step 6 / Completion (`46-step6-completion-full.png`)
- **Observed:** Class 0 frequently and accurately references `"Kartu Metadata"`, `"Daftar Data"`, `"Data Prioritas"`, and `"Kompromin vs Survei"`, and ends Step 6 (`46-step6-completion-full.png`) with the `"MELEK DATA"` badge and a saved Kompas Pustaka summary card. However, learners never glimpse the actual 3-4 fields inside a real BPS/SDI Metadata record (for instance, Nama Kegiatan/Variabel, Konsep & Definisi, Satuan, Sumber/Frekuensi) or a sample Daftar Data row, Step 3 does not briefly note that BPS also recognizes *Sensus* and *Cara Lain Sesuai Perkembangan TI* alongside Kompromin and Survei, and the completion screen does not preview what Class 1 (or the learner's very next real workplace action with Diskominfo/BPS) will cover.
- **Expected / Needed:** A brief, tangible artifact peek inside Class 0 (especially on Step 5 Screen 3's `"Cek definisi & sumber"` action) and a short practical workplace takeaway at Class 0 completion.
- **Why It Matters (Persona Perspective):** Adult OPD staff transfer microlearning back to their desks fastest when they recognize the exact fields they will see in Portal Satu Data, INDAH/ROMANTIK, or BPS metadata forms (MS-Keg, MS-Var, MS-Ind). Showing a miniature 4-field metadata preview when clicking `"Cek definisi & sumber"` on Step 5 Screen 3 would make `"Kartu Metadata"` immediately concrete without adding a single extra screen.
- **User / Learning Impact:** Strengthens real-world workplace readiness and builds curiosity for subsequent classes in the curriculum.
- **Suggested Direction:**
  1. On Step 5 Screen 3 (`34-step5-screen3.png`), when learners click `"Cek definisi & sumber"`, reveal a compact 3-line preview of Berkas B's actual metadata fields (`Konsep/Definisi`, `Satuan`, `Sumber & Jadwal Rilis`) next to the `"Metadata lengkap"` badge.
  2. Add a one-line footnote on Step 3 Screen 6 (`23-step3-screen6.png`) noting that besides Kompromin and Survei (the two main OPD pathways), official statistics also include *Sensus* and *Cara Lain (API/TI)*.
  3. On Step 6 Screen 6 (`46-step6-completion-full.png`), add a one-line practical bridge pointing to the next milestone (e.g., `"Siap lanjut ke Kelas 1 untuk praktik menyusun Identifikasi Kebutuhan dan Daftar Data OPD"`).
- **Confidence:** Medium
- **Evidence Basis:** Directly Observed (`15-step2-screen5.png`, `23-step3-screen6.png`, `34-step5-screen3.png`, `46-step6-completion-full.png`); enhancement impact is Inferred from BPS PSS coaching practice.

### [P5-09] Monthly Leaderboard Countdown ("Periode Desember") Lacks Institutional Framing for Adult ASN Audience

- **Severity:** Observation / Enhancement
- **Location:** Homepage Top Navigation Bell Popover (`02-homepage-scrolled-bell.png`)
- **Observed:** Clicking the bell icon in the top navigation bar opens a small status popover: `"Periode Desember: Sisa 27 hari sebelum peringkat bulanan diarsipkan."` No explanation appears on the Homepage clarifying whether rankings celebrate collaborative OPD learning progress or track individual test scores. (Note: `/peringkat` is intentionally WIP in this milestone.)
- **Expected / Needed:** Brief, reassuring framing when `/peringkat` and notification copy are finalized so adult civil servants perceive monthly rankings as motivating peer recognition rather than bureaucratic performance evaluation.
- **Why It Matters (Persona Perspective):** In Indonesian regional government culture, civil servants (ASN) can become guarded or disengaged if a learning platform implies punitive scoring or individual surveillance across OPDs. Clarifying that PINTAR-STAT's monthly cycle recognizes learning participation and OPD data literacy progress keeps "Professional Gamification" culturally safe and motivating.
- **User / Learning Impact:** Reduces potential compliance anxiety among cautious adult ASN learners who notice the bell countdown before starting Class 0.
- **Suggested Direction:** When `/peringkat` is built, adjust the bell popover microcopy slightly to convey friendly collective progress, for example: `"Periode Desember: Sisa 27 hari untuk mengumpulkan poin belajar OPD sebelum periode bulanan diarsipkan."`
- **Confidence:** Medium
- **Evidence Basis:** Directly Observed (`02-homepage-scrolled-bell.png`); ASN motivational reaction is a Hypothesis based on regional government coaching dynamics.

## F. Step-by-Step Experience

### Homepage
- **What was experienced and interacted with:** Opened `http://localhost:3000` at `1440x900` (`01-homepage-top.png`), scrolled the step list with `"Geser ke bawah"` to view Steps 5-6, and opened the notification bell popover (`02-homepage-scrolled-bell.png`). Spot-checked mobile `390x844` (`48-mobile-homepage.png`).
- **Notable findings:** `P5-03` (missing explicit "Statistik Sektoral" and "Satu Data Indonesia (SDI)" anchoring and unexpanded "GSBPM"), `P5-07` (Card 05 arrow loops 8 -> 5; mobile completed text says `"di samping"`), `P5-09` (monthly ranking bell popover lacks reassuring ASN framing).
- **Positive observations:** Crisp institutional identity (`BPS KABUPATEN SOLOK SELATAN`), clear 6-step overview with realistic duration (`sekitar 15 menit total`), progressive locking that keeps focus on Langkah 1, and immediate naming of `Rekap Rutin (Kompromin) vs Survei` on Card 03.

### Class 0 Entry (Transition from Homepage)
- **What was experienced and interacted with:** Clicked `"Mulai Langkah 1"` from Beranda; navigated smoothly to `/belajar/kelas-0/langkah-1` (`03-step1-screen1.png`).
- **Notable findings:** None. Entry CTA was unmistakable and transitioned directly into an interactive scenario with zero bureaucratic onboarding wall.
- **Positive observations:** Immediate engagement with Pandu and a realistic 3-kecamatan Solok Selatan problem on Screen 1 respects busy OPD staff time.

### Step 1 (Kenapa Data Tidak Bisa Langsung Jadi?)
- **What was experienced and interacted with:** Completed all 5 screens (`03-step1-screen1.png` through `10-step1-screen5.png`), including deliberately testing `"Langsung Jumlahkan"` on Screen 1 (`04-step1-screen1-wrong.png`), sequencing Stages 3-4 on Screen 2, building the full 4-stage workflow for SD classrooms on Screen 3, diagnosing 2 cases (balita duplicate nagari; madrasah scope mismatch) on Screen 4, and inspecting Phase 1 and Phase 8 on Screen 5's SDI-to-GSBPM map.
- **Notable findings:** `P5-01` (OPD internal `"Pemeriksaan Data"` vs Walidata SDI Pemeriksaan blur, label shift to `"OLAH OPD & PEMERIKSAAN"`, and inverted SDI-to-GSBPM historical wording), `P5-07` (`"Himpun angka dari kecamatan"` recycled on SD classroom scenario).
- **Positive observations:** Authentic Solok Selatan geography (`Sangir`, `Sungai Pagu`, `Pauh Duo`, `nagari`, `puskesmas`), immediate visual consequence of wrong aggregation (`42?` vs `35`), clear connection to real public policy (`usulan anggaran`), and authentic Indonesian sectoral conflict (`madrasah` inclusion).

### Step 2 (Siapa Bermain di Panggung Data?)
- **What was experienced and interacted with:** Completed all 5 screens (`11-step2-screen1.png` through `15-step2-screen5.png`), testing wrong PII choice (`Daftar Nama Kader & Kontak`) before choosing `Ringkasan Capaian Kecamatan` on Screen 1, matching 3 tasks to OPD/Diskominfo/BPS on Screen 2, routing 3 coordination cases (Dinas Pendidikan, Dinas PUPR, Dinas Kesehatan) on Screen 3, classifying 4 activities into Statistik Dasar/Sektoral/Khusus on Screen 4 (including correcting an accidental misplacement via the release button), and exploring both Produsen Data and Pembina Data cards on Screen 5. Spot-checked mobile `390x844` (`49-mobile-step2.png`).
- **Notable findings:** `P5-02` (`"persetujuan teknis"` phrasing on Screen 2 for BPS Pembina Data), `P5-04` (static unglossed 4 Prinsip SDI pills and unexpanded `ROMANTIK` on Screen 5).
- **Positive observations:** Excellent practical distinction between raw administrative records/PII and aggregated statistics; accurate UU 16/1997 classification (with 2 items in Statistik Sektoral avoiding trivial 1-to-1 matching); explicit mention of `Forum SDI Kabupaten (dikoordinasikan Bappeda)`, `Daftar Data`, and `Data Prioritas`.

### Step 3 (Dua Jalur Data: Rekap Rutin (Kompromin) vs Survei)
- **What was experienced and interacted with:** Completed all 6 screens (`16-step3-screen1.png` through `23-step3-screen6.png`), testing the wrong path (`Datangi rumah warga satu per satu`, `17-step3-screen1-wrong.png`) before Kompromin on Screen 1, selecting Survei for tourism cancellation reasons on Screen 2, toggling off the 3 sampling switches on Screen 3's circuit diagram (`20-step3-screen3-solved.png`), catching the 40-question interview mismatch on Screen 4 (`21-step3-screen4.png`), routing 3 cases (Dinsos bansos, angkutan umum satisfaction, penyuluh luas tanam padi) on Screen 5, and inspecting both `KOMPROMIN` and `SURVEI` tabs on Screen 6 (`23-step3-screen6.png`).
- **Notable findings:** `P5-02` (Step 3 Screen 6 does not clarify how ROMANTIK and Metadata apply to Kompromin vs Survei), `P5-08` (opportunity to briefly acknowledge *Sensus* and *Cara Lain TI*).
- **Positive observations:** Outstanding Resource Meter visual showing cost/time/duplication waste; brilliant 6-switch circuit diagram teaching GSBPM flexibility for Kompromin; concrete linkage to `Template Daftar Isian Rekap (mengacu Dummy Table output)`; authentic OPD cases across health, tourism, social welfare, transport, and agriculture.

### Step 4 (Paruh Awal Peta: Persiapan hingga Pengumpulan (Fase 1-4))
- **What was experienced and interacted with:** Completed all 7 screens (`24-step4-screen1.png` through `30-step4-screen7.png`), diagnosing skipped Phase 3 on Screen 1, catching missing `Cek Data Tersedia` on the Rp 45 million SD survey proposal on Screen 2, testing partial toggle (Variable Definition ON, ROMANTIK OFF) before passing the Walidata/BPS gate on Screen 3, fixing the merged header and `"14 buah"` cell in the Excel template on Screen 4, enabling officer training on Screen 5, testing `Perancangan` (wrong) then `Pengumpulan` (right) on Screen 6 Case 1 plus `Perancangan` on Case 2, and reviewing Phase 1 and Phase 2 outputs on Screen 7.
- **Notable findings:** `P5-02` (ROMANTIK scope ambiguity across Kompromin vs Survei on Screens 3 and 7), `P5-04` (unexpanded `KAK` on Screen 7), `P5-05` (Case 1 on Screen 6 relies on an unstated assumption that questionnaire design was already finalized).
- **Positive observations:** Truly authentic Solok Selatan & OPD realities: `"7 kecamatan"`, checking `"Dapodik dan BPS"` to save Rp 45 million (GSBPM 1.5), fixing merged Excel headers and `"14 buah"` (GSBPM 3.1), and aligning field officer definitions of `"ruang rusak berat"` (GSBPM 4.2).

### Step 5 (Paruh Akhir Peta: Dari Angka Mentah ke Siklus Baru (Fase 5-8))
- **What was experienced and interacted with:** Completed all 6 screens (`31-step5-screen1.png` through `37-step5-screen6.png`), removing the duplicate Sangir row and fixing Pauh Duo `420 -> 11` with live bar chart rescaling on Screen 1, applying disclosure control (`Pauh Duo & KPGD = 23`) on Screen 2, running both `"Uji olah di Excel"` and `"Cek definisi & sumber"` before releasing Berkas B (CSV + Metadata) on Screen 3, connecting Year 1 issues to Year 2 Phases 1-2 on Screen 4, solving 2 diagnostic cases (Phase 7, Phase 8) on Screen 5, and inspecting Phase 5 and Phase 6 summary cards on Screen 6. Spot-checked mobile `390x844` (`50-mobile-step5.png`).
- **Notable findings:** `P5-04` (`"Penyahihan"` less intuitive than `"Validasi Output"` on Screen 6), `P5-08` (opportunity to preview real metadata fields when testing Berkas B on Screen 3).
- **Positive observations:** Exceptional statistical integrity (`"setelah konfirmasi sumber"` rather than guessing typo values), rare and practical Statistical Disclosure Control lesson (GSBPM 6.4), realistic attack on the `"PDF Scan Tabel"` bad habit in favor of open CSV + Metadata (GSBPM 7), and an accurate Year 1 -> Year 2 Phase 1-2 evaluation loop diagram (GSBPM 8).

### Step 6 (Pekerjaan Saya Ada di Fase Mana?)
- **What was experienced and interacted with:** Completed all screens (`38-step6-screen1.png` through `46-step6-completion-full.png`), using the 2-step Paruh Awal/Paruh Akhir compass shortcut on Screen 1, placing Meja Kerja 1 (Phase 1), Meja Kerja 2 (Phase 3), and Meja Kerja 3 (Phase 7) on Screens 2-4, placing 2 full-compass cases (Phase 6, Phase 8) on Screen 5, selecting 3 routine tasks on `"Meja Kerja Saya"` (`44-step6-screen6-mapped.png`), and reviewing Kompas Pustaka + `"MELEK DATA"` badge on Screen 6 (`46-step6-completion-full.png`).
- **Notable findings:** `P5-01` (repeats `"OLAH OPD & PEMERIKSAAN"` without brief OPD-vs-Walidata note), `P5-06` (mid-word wrapping on desktop phase buttons, counter stuck at `5 / 6` across two screens, `"Meja Kerja Saya"` omits Phases 1-3 and 6).
- **Positive observations:** The 8-phase GSBPM Compass (Top 1-4 vs Bottom 5-8) is a genuinely memorable mental model for adult learners, and lighting up personal workplace tasks on the compass provides a strong sense of relevance.

### Completion / Exit Experience
- **What was experienced and interacted with:** Clicked `"Selesai Kelas 0"` on Step 6 Screen 6, returned cleanly to `/` (`47-homepage-completed.png`), verified all 6 steps marked `SELESAI`, `"GELAR MELEK DATA AKTIF"` headline, badge emblem on Rahmi's avatar, and `"Ulangi dari Langkah 1"` / `"Semua Kelas"` options.
- **Notable findings:** `P5-07` (`"di samping"` on mobile completed view), `P5-08` (opportunity to preview Class 1 / next workplace step).
- **Positive observations:** Clear, rewarding, non-gimmicky closure that respects adult civil servants ("Melek Data" feels dignified and professionally credible) while letting learners reopen any completed step on demand.

## G. Positive Findings
1. **Deep Kabupaten Solok Selatan and OPD Operational Authenticity:** Real kecamatan names (`Sangir`, `Sungai Pagu`, `Pauh Duo`, `KPGD`), exact regency scope (`7 kecamatan`), local administrative terms (`nagari`, `puskesmas`, `penyuluh`, `Dapodik`), and Pandu's Minangkabau cultural identity make the app feel genuinely built *for* Solok Selatan OPDs rather than copied from a generic national module.
2. **Exceptional Pedagogical Treatment of Kompromin and GSBPM Flexibility (Step 3):** Teaching Kompromin vs Survei via a Resource Meter (`17-step3-screen1-wrong.png`) and a 6-switch circuit diagram that visually bypasses sampling and weighting (`20-step3-screen3-solved.png`) directly addresses the biggest practical barrier in BPS Pembinaan Statistik Sektoral: OPD staff assuming GSBPM only applies to complex surveys.
3. **High-Integrity Coverage of Frequently Neglected Statistical Practices (Steps 4-5):** Including GSBPM 1.5 (`Cek Data Tersedia` in Dapodik and BPS before spending Rp 45 million), Excel machine-readability (`14 buah` and merged cells, `27-step4-screen4.png`), source-verified editing (`setelah konfirmasi sumber`, `32-step5-screen1-cleaned.png`), Statistical Disclosure Control (`Pauh Duo = 1` grouped to `23`, `33-step5-screen2.png`), and `PDF Scan Tabel` vs `CSV Terbuka + Kartu Metadata` (`34-step5-screen3.png`) tackles the exact real-world issues assessed in EPSS and daily BPS coaching.
4. **Dignified, Adult-First "Professional Gamification" Tone:** Scenarios motivate statistical discipline through tangible public-service consequences (accurate budget proposals, avoiding wasted effort, protecting citizen privacy, preventing leadership embarrassment) rather than legalistic scolding or juvenile game tropes.
5. **Strong Institutional Ecosystem Coverage in Step 2:** Accurately pairs Produsen Data (OPD), Walidata (Diskominfo), and Pembina Data (BPS) with the three statutory types of statistics (Dasar, Sektoral, Khusus) and explicitly situates coordination inside `Forum SDI Kabupaten (dikoordinasikan Bappeda)` for `Daftar Data` and `Data Prioritas`.

## H. Recommendations

### Priority 1: Necessary Fixes
1. **Clarify the OPD Processing vs Walidata SDI Pemeriksaan Boundary and Fix SDI-GSBPM Provenance Copy** *(Addresses `P5-01`)*
   - **Intended outcome:** Learners leave Class 0 with an accurate understanding that OPD cleans and validates its own data (GSBPM Phases 5-6) before Diskominfo (Walidata) conducts formal SDI *Pemeriksaan Data* prior to public release, and that GSBPM is an international standard aligned with Indonesia's 4 SDI stages.
   - **Action:** Revise the lead sentence on Step 1 Screen 5 (`10-step1-screen5.png`) to state alignment (rather than claiming SDI was broken down internationally into GSBPM) and add a one-line role clarification under Stage 3 (`"OLAH OPD & PEMERIKSAAN"`) on Step 1 Screen 5 and Step 6 Screen 6.
2. **Clarify ROMANTIK and Metadata Scope Across Kompromin vs Survei and Refine BPS Role Copy** *(Addresses `P5-02`)*
   - **Intended outcome:** OPD staff clearly understand BPS as a collaborative *Pembina Data* issuing methodological recommendations (not a bureaucratic permit approver) and know when ROMANTIK vs Metadata Statistik applies across Survei and Kompromin workflows.
   - **Action:** Replace `"persetujuan teknis"` with `"rekomendasi kelayakan metodologi"` on Step 2 Screen 2 (`12-step2-screen2.png`), and add a concise Kompromin-vs-Survei governance note on Step 3 Screen 6 (`23-step3-screen6.png`) and Step 4 Screen 3 (`26-step4-screen3.png`) aligned with BPS Kabupaten Solok Selatan's operational guidance.

### Priority 2: High-Value Improvements
3. **Anchor the Homepage Explicitly in "Statistik Sektoral" and "Satu Data Indonesia (SDI)"** *(Addresses `P5-03`)*
   - **Intended outcome:** First-time OPD learners immediately connect Class 0 to their recognized institutional mandate in Solok Selatan without hesitation over an unfamiliar acronym.
   - **Action:** Update the Homepage title/subtitle (`01-homepage-top.png`) to name `"Ekosistem Satu Data (SDI)"` and `"Statistik Sektoral"` alongside GSBPM.
4. **Add Plain-Language Glosses on Reference Cards and Fix Step 4 Screen 6 Case 1 Ambiguity** *(Addresses `P5-04`, `P5-05`)*
   - **Intended outcome:** Non-statistician ASN learners can revisit saved Pustaka cards as self-contained workplace references, and diagnostic quizzes test true GSBPM judgment rather than unstated assumptions.
   - **Action:** Make the 4 Prinsip SDI pills on Step 2 Screen 5 tappable or add short parenthetical glosses, expand `KAK`, replace `Penyahihan` with `Validasi Output`, and state explicitly in Step 4 Screen 6 Case 1 that the questionnaire/guidelines were already standardized while officer briefing was skipped.
5. **Broaden Step 6 "Meja Kerja Saya", Fix Mid-Word Button Wrapping, and Align Screen Counter** *(Addresses `P5-06`)*
   - **Intended outcome:** Both upstream planners/analysts and downstream operators see their real OPD work represented on the GSBPM compass, with clean typography and predictable screen progression.
   - **Action:** Re-layout Step 6 Screen 5's 8-phase buttons so official names never break mid-word, advance the header counter cleanly onto `"Meja Kerja Saya"`, and add 2 upstream/analysis routine OPD tasks (Phases 1-3 and/or 6).

### Priority 3: Optional Enhancements
6. **Polish Minor Visual and Copy Details Across Card 05, Step 1 Screen 3, and Mobile Completion** *(Addresses `P5-07`)*
   - **Intended outcome:** Full visual and copy consistency across desktop and mobile demonstrations.
   - **Action:** Point Card 05's feedback arrow to `"1"` / new cycle rather than box `5`, adjust Step 1 Screen 3's school data collection cue to include schools, and replace `"di samping"` with `"berikut"` on the completed Homepage.
7. **Preview a Miniature Metadata Card Inside Step 5 Screen 3 and Frame Monthly Rankings Warmly** *(Addresses `P5-08`, `P5-09`)*
   - **Intended outcome:** Tighter bridge from Class 0 concepts to real BPS/Portal Satu Data artifacts and a psychologically safe ASN motivation loop once `/peringkat` launches.
   - **Action:** Show a compact 3-field metadata snippet when clicking `"Cek definisi & sumber"` on Step 5 Screen 3, add a one-line footnote on other collection modes in Step 3 Screen 6, preview Class 1 on Step 6 completion, and frame the bell popover's monthly ranking around friendly OPD learning progress.

## I. Final Verdict
1. **Does the homepage work for this persona?**
   Yes, with one minor domain-framing improvement needed. It cleanly establishes BPS Kabupaten Solok Selatan ownership, communicates realistic time commitment (15 minutes), previews high-relevance topics like Kompromin vs Survei, and makes starting Langkah 1 effortless. Adding explicit mentions of "Statistik Sektoral" and "Satu Data Indonesia (SDI)" will make its institutional relevance unmistakable on first glance.
2. **Does Class 0 work for this persona?**
   Yes, impressively well. Class 0 translates GSBPM, Satu Data Indonesia, Statistik Sektoral, and Kompromin into concrete, memorable, Solok Selatan-grounded operational scenarios that respect adult ASN learners and cover rarely taught but vital practices like GSBPM 1.5 data-availability checks, Excel machine-readability, source-verified editing, and Statistical Disclosure Control. Addressing the two institutional precision gaps (`P5-01` and `P5-02`) will make it fully ready for BPS coaching endorsement.
3. **Would this persona realistically continue or complete the experience?**
   Yes. The pacing (5-7 short interactive screens per step, under 15 minutes total), authentic office scenarios, and immediate visual cause-and-effect feedback make it realistic for busy OPD staff to complete in a single sitting or across two short breaks, and realistic for BPS coaches to recommend as a pre-coaching foundation.
4. **What is the strongest aspect of the product?**
   Its grounded, problem-first operational authenticity across Steps 3, 4, and 5, especially the Kompromin 6-switch circuit diagram (`20-step3-screen3-solved.png`), the live Excel/chart cleaning and disclosure-control exercises (`27-step4-screen4.png`, `32-step5-screen1-cleaned.png`, `33-step5-screen2.png`), and the PDF-scan vs open-CSV metadata test (`34-step5-screen3.png`), which directly solve the exact daily pain points BPS sees in regional OPDs.
5. **What is the most important unresolved concern?**
   Sharpening the institutional boundary and coordination rules in two places: (a) distinguishing OPD internal processing/analysis (GSBPM Phases 5-6) from Walidata's formal SDI *Pemeriksaan Data* while correcting the inverted SDI-to-GSBPM phrasing (`P5-01`), and (b) clarifying how ROMANTIK and Metadata Statistik apply across routine Kompromin versus new Surveys without portraying BPS as a bureaucratic permit approver (`P5-02`).
