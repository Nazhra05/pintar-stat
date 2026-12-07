# First-Time User Review: The Real Sectoral Statistics Agent (Agen Statistik Sektoral OPD)

## A. Review Metadata
- **Reviewer Persona:** Persona 1: The Real Sectoral Statistics Agent (Agen Statistik Sektoral di OPD)
- **Review Date:** 2026-12-07
- **Application URL:** `http://localhost:3000`
- **Review Scope:** Landing Page (`/`), Onboarding (`/mulai`), Beranda (`/beranda`), Learning Map (`/belajar`), Topic 1 (`Perencanaan & Standar Data`, all 4 units in sequence including glossary cues, wrong/exploratory choices, and interactive labs), Topic 2 Unit 1 (`Menyiapkan Tabel Rapi & Kelengkapan Data`), Job Aids (`/alat-bantu`), Team Readiness (`/kesiapan`), and Profile (`/saya`)
- **Browser Skill Used:** Vercel `agent-browser` CLI (version 0.43.0) via Microsoft Edge (`1440x900` desktop primary, `390x844` mobile spot-check on `/`, Topic 2 Unit 1 Step 4, and `/kesiapan`)
- **Execution Status:** Completed
- **Steps Successfully Reviewed:** Landing Page (`/`), Onboarding (`/mulai` Steps 1 to 3 and Rencana Belajar result), Beranda (`/beranda`), Learning Map (`/belajar`), Topic 1 (`/belajar/MOD-01` Units 1, 2, 3, and 4 all steps + completion), Topic 2 (`/belajar/MOD-02` Unit 1 all steps), Job Aids (`/alat-bantu` Formulir, Pengemas 20 JP, and Referensi 38 Indikator EPSS), Profile (`/saya`), and Team Readiness (`/kesiapan`)
- **Limitations Encountered:** None. Note that on initial open of `http://localhost:3000` in a fresh browser session, the application already presented a pre-saved profile for `"Rahmi"` (`Dinas Komunikasi dan Informatika`), which was observed and documented as a first-time user finding rather than cleared or modified.

## B. Executive Summary
- **Initial impression:** On first sight, PINTAR-STAT looks refreshingly practical and un-bureaucratic compared to typical government training portals. The landing page headline `"BELAJAR DATA SEKTORAL LEBIH RINGKAS"` paired with `"5-10 MENIT PER SESI"`, `"GRATIS & OFFLINE"`, and real OPD problems (`"Sering pusing rapikan Excel dari bidang atau puskesmas?"`) immediately speaks to my daily workload.
- **Does the homepage work?** Mostly yes. It communicates what the product does and why an OPD staffer should care, though seeing `"Profil aktif tersimpan untuk Rahmi. Anda dapat langsung melanjutkan di Beranda."` on my very first visit was disorienting.
- **Would this persona realistically continue?** Yes, for the Job Aids (`/alat-bantu`) and short unit structure, provided I can skip straight to fixing my tables without getting bogged down in a 5-case diagnostic test or overly dense regulatory panels.
- **Does Topic 1 deliver the expected experience?** Partially. Units 1 and 4 tell relatable OPD stories (Dinas Sosial disability definitions, Dinas Pendidikan 214 SD dropout tables) and the 4-step rhythm (`Situasi Nyata`, `Cara yang Benar`, `Praktik Langsung`, `Terapkan di Meja Kerja`) keeps reading light. However, Unit 3 (`Quality Gates` and BPS manual erratum) and the dense Disdik lab in Unit 4 feel heavier and more auditor-oriented than an ordinary OPD staffer needs, and the onboarding diagnostic routed me into a `"Tata Kelola Walidata"` fast-track even though I picked `"Pengelola Data OPD"` and missed the tidy-table question.
- **Most significant overall concern:** Progress tracking and pre-seeded profile state contradict each other across screens. Before I even touched Topic 2 Units 2 to 4 or Topic 4, `/beranda`, `/belajar`, and `/saya` reported conflicting completion statuses (for example, `/beranda` marked Topic 2 `"Selesai"` after I finished only Unit 1 of 4), which erodes trust in the 20 JP progress record.

## C. First-Time User Experience
Opening `http://localhost:3000` felt welcoming rather than intimidating. Unlike a stiff e-learning portal full of legal preambles, the hero card and the `"UNTUK SIAPA PINTAR-STAT?"` section immediately named my actual headache: messy Excel files from sub-units, merged cells, and fear of leaking NIK data. I appreciated the explicit promise of `"Tanpa papan peringkat publik, tanpa poin semu, dan tanpa hukuman jika Anda sibuk karena rangkap tugas."` Still, seeing `"Profil aktif tersimpan untuk Rahmi"` in a fresh browser made me wonder if I had accidentally opened someone else's account.

Clicking `"Mulai Sekarang"` brought me to `/mulai`, where Step 1 (`Pilih Peran`) had `"Pemeriksa Data OPD (Walidata Pendukung)"` pre-selected for Diskominfo. I switched to `"Pengelola Data OPD"`, bypassed the two checkboxes on Step 2, and clicked `"Lanjut Cek Cepat (3 Menit) ->"`. Here my patience dipped slightly: Step 3 (`Cek Awal`) asked 5 long, wordy case questions. As a busy OPD employee, reading 5 multi-sentence scenarios right at onboarding felt like a mandatory pre-test (`bimtek` pretest). I answered 4 correctly and deliberately missed Kasus 3 (`Kaidah Tabel Rapi`). Surprisingly, the result screen placed me on `"JALUR CEPAT TATA KELOLA"`, made `"Tata Kelola Walidata & Persiapan Bukti EPSS"` my sole primary topic, and moved `"1. Perencanaan & Standar Data"` and `"2. Menyiapkan Tabel Rapi & Kelengkapan Data"` to `"Topik Referensi Opsional"`, even though tidy tables was the exact case I got wrong.

Entering `/beranda` and `/belajar` revealed clean, clear cards, though I immediately noticed status mismatches between the two pages. I jumped into Topic 1 (`1. Perencanaan & Standar Data`) from `/belajar`.
- **Moments of interest:** Unit 1's `"Kebingungan Akhir Tahun Pak Dani di Dinas Sosial"` and clickable `"ISTILAH PENTING"` pills (`INDAH`, `Standar Data Statistik (SDS)`, `Metadata Statistik`) made unfamiliar terms effortless to check without leaving the page. Unit 2 Step 2's interactive `"Coba Sakelar Aturan ROMANTIK"` gave an immediate lightbulb moment on when a routine administrative recap needs ROMANTIK versus a household survey. Topic 2 Unit 1's `"Rekap WhatsApp 14 Puskesmas di Dinas Kesehatan"` hit closest to my real job.
- **Moments of confusion:** On Topic 1 Unit 1 Step 2 and Unit 3 Step 2, the `"Contoh Bermasalah"` / `"Contoh Rapi"` toggle buttons sat above a side-by-side layout where both columns were already visible, so clicking them did nothing noticeable. On Unit 2 Step 3 and Unit 3 Step 3, the `"TEPAT"` / `"BELUM TEPAT"` feedback box was already visible on initial load before I interacted. And in Unit 3, reading about a 2024 BPS printed handbook typo (`"Peringatan Salah Cetak Pedoman Kualitas Data ... hal. 51"`) and English terms like `"Quality Gates (QG)"` and `"Sign-off Person"` felt meant for BPS auditors rather than OPD staff.
- **Moments of friction:** On Unit 1 Step 3 and Unit 3 Step 3, lower buttons sat close to or behind the sticky bottom navigation footer until I scrolled further down. On Unit 4 Step 3 (`Meja Kerja Kasus Dinas Pendidikan`), the left sample table cut off columns horizontally (`stat...`, `LEN...`) with no obvious scroll hint, and the right `"BEFORE / AFTER"` column was narrow and text-heavy.
- **Moments of disengagement:** Unit 2 Step 3 repeated the same ROMANTIK switch mechanic right after Step 2 without a specific case to solve, and the 5-case onboarding quiz felt too long for a first visit.
- **Moments where the experience succeeds:** Wrong-answer feedback in Unit 1 Step 3 (`"1 dari 3 kartu sudah sesuai"`) explained *why* each item belonged in its category instead of just saying `"Salah"`. The Job Aids in `/alat-bantu` (`Kartu Serah Terima 10 Menit`, `Paket Dokumen Kerja Nyata (20 JP)` with client-side NIK scanner, and searchable `Referensi 38 Indikator EPSS`) are things I would genuinely bookmark and use on Monday morning. Mobile rendering (`390x844`) on `/`, Topic 2 Unit 1 Step 4, and `/kesiapan` remained readable with no horizontal overflow.

## D. Major Concerns

### [P1-01] Pre-populated "Rahmi" profile and contradictory topic progress statuses across Beranda, Belajar, and Saya
- **Severity:** Major
- **Location:** Landing Page (`/`), Onboarding (`/mulai`), Beranda (`/beranda`), Learning Map (`/belajar`), and Profile (`/saya`)
- **Observed:** On a fresh isolated browser session before any login or onboarding, `/` displayed `"Profil aktif tersimpan untuk Rahmi. Anda dapat langsung melanjutkan di Beranda."` (`01-landing-top.png`) and `/mulai` pre-selected `"Pemeriksa Data OPD (Walidata Pendukung)"` under `"DINAS KOMUNIKASI DAN INFORMATIKA KABUPATEN SOLOK SELATAN"` (`02-mulai.png`). After completing `/mulai` as `"Pengelola Data OPD"`, completing all 4 units of Topic 1, and completing only Unit 1 of 4 in Topic 2, `/beranda` displayed `"Menyiapkan Tabel Rapi & Kelengkapan Data, Selesai, 15 menit"` and `"Tata Kelola Walidata & Bukti EPSS, Sedang Dipelajari"` (`03-beranda.png` and final Beranda snapshot), whereas `/belajar` displayed Topic 2 as `"Lanjutkan"` and `"Tata Kelola"` as `"Belum Mulai"` (`04-belajar.png` and post-Topic-2 snapshot). Meanwhile, `/saya` (`26-saya.png`) displayed Topic 2 as `"SEDANG DIPELAJARI"`, Topic 3 as `"DILEWATI OTOMATIS"` (even though `/belajar` showed `"Belum Mulai"`), Topic 4 as `"SEDANG DIPELAJARI"` (never opened), and 20 JP requirement 3 (`"Karya Nyata OPD Lolos Cek Privasi"`) as `"TERTAHAN PRIVASI"` before any portfolio was submitted.
- **Expected / Needed:** A first-time visitor should start with a clean local profile (or an explicit `"Mode Contoh: Rahmi"` banner with a reset option), and topic completion badges (`Belum Mulai`, `Sedang Dipelajari`, `Selesai`) should agree 100% across `/beranda`, `/belajar`, and `/saya`.
- **Why It Matters (Persona Perspective):** As an OPD staffer tracking requirements toward 20 JP recognition, I need to trust that `"Selesai"` actually means I finished all 4 units and that I am viewing my own progress, not leftover demo data from someone else.
- **User / Learning Impact:** Causes immediate confusion on arrival, hides which units are truly unfinished, and undermines credibility of the 20 JP tracking system.
- **Suggested Direction:** Start new browser sessions without a pre-filled named persona (or clearly label demo data with a one-click `"Mulai sebagai Pengguna Baru"` reset), and derive topic status badges from a single shared progress calculation across `/beranda`, `/belajar`, and `/saya` so partially completed topics never show `"Selesai"`.
- **Confidence:** High
- **Evidence Basis:** Directly Observed (`01-landing-top.png`, `02-mulai.png`, `03-beranda.png`, `04-belajar.png`, `26-saya.png`, and final `/beranda` snapshot)

### [P1-02] Onboarding Cek Awal feels like a wordy pre-test and routes an OPD Data Manager into a Walidata Governance fast-track despite missing tidy-table rules
- **Severity:** Major
- **Location:** Onboarding (`/mulai`, Step 3 `Kasus 1 dari 5` through `Rencana Belajar Siap`)
- **Observed:** Selecting `"Lanjut Cek Cepat (3 Menit) ->"` presents 5 multi-sentence case scenarios (`02-mulai-step3.png`) where the correct option is visibly longer (3 lines) than the 1- to 2-line distractors. Answering 4 of 5 cases accurately while intentionally answering Kasus 3 (`"Kaidah Tabel Rapi dan Kemudahan Dibaca Sistem"`) incorrectly produced `"JALUR CEPAT TATA KELOLA"` (`02-mulai-result.png`), setting `"Tata Kelola Walidata & Persiapan Bukti EPSS"` as the only `"Topik Utama Anda"` while placing `"1. Perencanaan & Standar Data"` and `"2. Menyiapkan Tabel Rapi & Kelengkapan Data"` under `"Topik Referensi Opsional"`, despite selecting `"Pengelola Data OPD"` in Step 1.
- **Expected / Needed:** A fast, low-friction diagnostic (or optional 3-question check) aligned with the chosen role (`Pengelola Data OPD`), where missing the tidy-table question keeps `"2. Menyiapkan Tabel Rapi & Kelengkapan Data"` in the main recommended path instead of marking it optional.
- **Why It Matters (Persona Perspective):** A busy OPD employee with little intrinsic motivation for statistics does not want a 5-question regulatory exam before seeing the workspace, and if they do take it to skip basics, the recommendation needs to match what they actually do and what they missed.
- **User / Learning Impact:** Creates early fatigue during onboarding and misroutes an OPD data preparer into Walidata audit governance while sidelining the exact practical Excel topic they got wrong.
- **Suggested Direction:** Shorten `Cek Awal` case stems and balance answer-option lengths, keep role-relevant operational topics (`Perencanaan` and `Tabel Rapi`) in the primary path for `Pengelola Data OPD` whenever the corresponding diagnostic item is missed, and promote `"Lewati Cek Awal, Mulai dari Dasar"` equally alongside the quiz for users in a hurry.
- **Confidence:** High
- **Evidence Basis:** Directly Observed (`02-mulai-step2.png`, `02-mulai-step3.png`, `02-mulai-result.png`)

### [P1-03] Topic 1 Unit 3 and Unit 4 Step 3 labs mix insider jargon, pre-revealed feedback boxes, and horizontally clipped tables
- **Severity:** Major
- **Location:** Topic 1 (`/belajar/MOD-01`) Unit 3 Step 3 (`Uji Batas Pemeriksaan Awal Templat`) and Unit 4 Step 3 (`Meja Kerja Kasus Dinas Pendidikan`)
- **Observed:** On Unit 3 Step 3 (`15-unit3-step3.png`, `15-unit3-step3-red.png`), the `"Penjelasan hasil jawaban"` box (`BELUM TEPAT`) is already displayed before the user clicks any button, the controls use mixed English jargon (`"Quality Gates (QG)"`, `"Sign-off Person"`, `"Persentase field wajib kosong atau rumus error"`), and a large `"KOREKSI PEDOMAN"` callout focuses on a typo in `"Pedoman Kualitas Data BPS (Jan 2024) hal. 51"`. On Unit 4 Step 3 (`19-unit4-step3-pins.png`), the left data preview table (`Rekap_Putus_Sekolah_Disdik_Before_After.xlsx`) clips the `"status_kelengkapan_unit"` and `"level_akses"` columns (`stat...`, `LEN...`, `SUS...`, `NIH...`) inside its container with no visible scroll cue, while the right `"TEPAT"` summary panel is already open on load and the `"BEFORE / AFTER"` comparison cards wrap into narrow, tall columns.
- **Expected / Needed:** Plain Indonesian labels (for example `"Pemeriksa Data / Penyetuju"` instead of `"Sign-off Person"`), a real user-triggered check before showing `"TEPAT"` / `"BELUM TEPAT"` feedback, concise OPD-focused rules rather than BPS manual errata history, and a readable table preview without clipped columns.
- **Why It Matters (Persona Perspective):** As an ordinary OPD staffer, I do not read BPS internal printed manuals from 2024, and seeing `"BELUM TEPAT"` or `"TEPAT"` before I even try the exercise plus clipped Excel sample columns makes the interactive lab feel cluttered and academic.
- **User / Learning Impact:** Increases cognitive overload in the final two units of Topic 1, slows comprehension of the Disdik table example, and makes the experience feel closer to an auditor `bimtek` than a quick 5-to-10-minute practical aid.
- **Suggested Direction:** Hide or neutralize the `"Ringkasan Jawaban"` verdict until the user clicks the verification button, replace `"Quality Gates"` / `"Sign-off Person"` / `"field"` with plain Indonesian terms (keeping official acronyms only in glossary pills), move the 2024 printed-manual erratum note into the optional `"Referensi Pembina"` drawer, and stack or widen the Disdik table preview so all 5 columns are legible without horizontal clipping.
- **Confidence:** High
- **Evidence Basis:** Directly Observed (`15-unit3-step3.png`, `15-unit3-step3-red.png`, `19-unit4-step3.png`, `19-unit4-step3-pins.png`)

## E. Minor Concerns

### [P1-04] Desktop Step 2 comparison cards show "Contoh Bermasalah / Contoh Rapi" toggle buttons that do nothing visually
- **Severity:** Minor
- **Location:** Topic 1 Unit 1 Step 2 (`06-unit1-step2.png`), Unit 3 Step 2 (`14-unit3-step2.png`), Unit 4 Step 2 (`18-unit4-step2.png`), and Topic 2 Unit 1 Step 2
- **Observed:** Above the two-column comparison (`CONTOH BERMASALAH` on the left and `CONTOH RAPI` on the right), a pill switcher with two buttons (`"Contoh Bermasalah"` and `"Contoh Rapi"`) is displayed on `1440x900` desktop. Clicking `"Contoh Rapi"` changes no visible layout because both columns are already shown side by side.
- **Expected / Needed:** On desktop where both columns are already visible simultaneously, the mobile-style single-column switcher should either be hidden or visually highlight/focus the selected side.
- **Why It Matters (Persona Perspective):** When I click a button in a web app and nothing on screen visibly changes, I briefly wonder if the page froze or if I missed something below the fold.
- **User / Learning Impact:** Minor confusion and wasted clicks when reading Step 2 comparisons on desktop.
- **Suggested Direction:** Hide the `"Pilih tampilan perbandingan"` segmented toggle on wide desktop viewports where both columns appear side by side, showing it only on narrow screens where one column is displayed at a time.
- **Confidence:** High
- **Evidence Basis:** Directly Observed (`06-unit1-step2.png`, `14-unit3-step2.png`)

### [P1-05] Unit 2 Step 2 and Step 3 repeat the ROMANTIK switch mechanic without a test scenario in Step 3
- **Severity:** Minor
- **Location:** Topic 1 (`/belajar/MOD-01`) Unit 2 Step 2 (`10-unit2-step2.png`) and Step 3 (`11-unit2-step3.png`)
- **Observed:** Step 2 features `"Coba Sakelar Aturan ROMANTIK"` with two toggles. Immediately afterward, Step 3 presents `"Pohon Keputusan ROMANTIK"` with three switches where the default initial state already triggers `"TEPAT - Ringkasan Jawaban"`, allowing the user to click `"Verifikasi Keputusan ROMANTIK"` and unlock Step 4 without evaluating a specific OPD scenario.
- **Expected / Needed:** Step 3 (`Praktik Langsung`) should give the learner a concrete OPD scenario to classify (or start unverified) rather than repeating an open sandbox switch that passes on default values.
- **Why It Matters (Persona Perspective):** Repeating nearly the same toggle screen twice in a row makes Step 3 feel like clicking through a formality rather than testing whether I actually learned when ROMANTIK is mandatory.
- **User / Learning Impact:** Reduces the sense of accomplishment in Unit 2 Step 3 and encourages passive clicking to pass.
- **Suggested Direction:** Keep the open rule explorer in Step 2, and turn Step 3 into a brief 2- or 3-case scenario check (for example, `"Dinkes menyebar kuesioner kepuasan warga"` vs `"Disdik merekap data Dapodik rutin"`) using the decision switches to verify the user's choice.
- **Confidence:** High
- **Evidence Basis:** Directly Observed (`10-unit2-step2.png`, `10-unit2-step2-toggled.png`, `11-unit2-step3.png`, `11-unit2-step3-verified.png`)

### [P1-06] Copywriting slips, duplicated words, internal codes, and untranslated English terms on Job Aids and Team Readiness
- **Severity:** Minor
- **Location:** Job Aids (`/alat-bantu` -> `Kumpulkan Karya 20 JP`) and Team Readiness (`/kesiapan`)
- **Observed:** On `/alat-bantu` (`25-alat-bantu-20jp.png`), Section 2 header reads `"1. Standar Data dan Metadata Terkait (JA-02, JA-03)"`, exposing internal IDs `"JA-02, JA-03"`. On `/kesiapan` (`27-kesiapan.png`), the 90-minute clinic list contains duplicated words (`"MENIT MENIT 00-10 (10 MNT)"` and `"Konfirmasi pengisian Kartu Serah Terima Kartu Serah Terima (anti-amnesia mutasi)"`) plus unexplained English or auditor shorthand (`"Worked Example Bersama"`, `"memberi koreksi FT + FP + FR"`, `"eviden"`, `"4.4 & Privasi 6.4"`). On the EPSS tab (`25-alat-bantu-epss.png`), indicator cards display `"Activity A"` and `"Institutional I*"` in English.
- **Expected / Needed:** Clean Indonesian copy free of duplicated phrases, internal tool IDs (`JA-02`), and unexplained acronyms (`FT + FP + FR`).
- **Why It Matters (Persona Perspective):** Internal IDs and unexplained acronyms make me feel like I am reading an internal developer draft or BPS assessor memo instead of a tool built for OPD staff.
- **User / Learning Impact:** Minor readability friction and unnecessary hesitation over unfamiliar abbreviations.
- **Suggested Direction:** Remove `"JA-02, JA-03"` from user-facing headings, deduplicate `"MENIT"` and `"Kartu Serah Terima"` in `/kesiapan`, and replace `"Worked Example"`, `"eviden"`, and `"FT + FP + FR"` with plain Indonesian explanations.
- **Confidence:** High
- **Evidence Basis:** Directly Observed (`25-alat-bantu-20jp.png`, `25-alat-bantu-epss.png`, `27-kesiapan.png`)

### [P1-07] Team Readiness (`/kesiapan`) has no direct navigation link from the main top bar
- **Severity:** Minor
- **Location:** Authenticated top navbar (`Beranda`, `Belajar`, `Alat Kerja`, `Saya: Rahmi`) and Profile (`/saya`)
- **Observed:** Once logged into `/beranda`, `/belajar`, or `/alat-bantu`, the top navigation only lists `Beranda`, `Belajar`, and `Alat Kerja`, plus the profile pill `Saya: Rahmi`. The link to `/kesiapan` (`"Lihat Kesiapan Tim"`) is placed at the bottom of the `"Peran & Pengaturan Belajar"` card inside `/saya` (`26-saya.png`).
- **Expected / Needed:** A clear entry point from `/beranda` or `/alat-bantu` (or a secondary tab/link) for staff or Walidata looking for the 90-minute Data Clinic agenda (`Panduan Sesi Klinik Data`).
- **Why It Matters (Persona Perspective):** Since Klinik Data attendance is required for 4 of the 20 JP (`Ikut 2x Klinik Data`), an OPD agent looking for the clinic agenda after onboarding would expect to find it under `Alat Kerja` or `Beranda`, not buried under role settings in `/saya`.
- **User / Learning Impact:** Makes the Team Readiness and 90-minute Data Clinic agenda hard to discover once inside the app.
- **Suggested Direction:** Add a direct `"Kesiapan Tim & Klinik Data"` link or card from `/saya`'s 20 JP checklist (`Ikut 2x Klinik Data`) and from `/alat-bantu` or the main navigation.
- **Confidence:** High
- **Evidence Basis:** Directly Observed (`03-beranda.png`, `25-alat-bantu.png`, `26-saya.png`)

### [P1-08] Sticky player footer covers lower action elements before scrolling and Step 4 checklists allow unconfirmed completion
- **Severity:** Observation / Enhancement
- **Location:** Learning Player (`/belajar/MOD-01` Steps 3 and 4)
- **Observed:** On `1440x900` desktop, the fixed bottom navigation bar (`div.ps-player-footer-inner`) overlapped the lower option button in Unit 1 Step 3 (`@e186` failed initial click until scrolled down) and sat immediately against the `"Kunci & Terapkan Status Gate 1"` button and status alert in Unit 3 Step 3 (`15-unit3-step3-red.png`). Meanwhile, on Step 4 (`Terapkan di Meja Kerja`, `08-unit1-step4.png`), `"Simpan & Lanjut Unit Berikutnya ->"` is enabled immediately even if zero checklist items are ticked.
- **Expected / Needed:** Extra bottom padding inside the scrollable learning card so buttons and status alerts sit comfortably clear of the sticky footer, plus optional visual confirmation on Step 4 when checklists are left blank.
- **Why It Matters (Persona Perspective):** Having a status banner hidden right under the sticky footer makes it easy to miss why a step did not unlock; conversely, being able to skip Step 4 checkboxes without friction is convenient when busy, though tying checked items to `/alat-bantu` would feel more rewarding.
- **User / Learning Impact:** Minor scroll annoyance during Step 3 exercises and missed opportunity to connect Step 4 table-side actions to saved drafts.
- **Suggested Direction:** Increase bottom clearance below Step 3 action buttons and status alerts inside the player container so feedback alerts never hide behind the sticky footer.
- **Confidence:** High
- **Evidence Basis:** Directly Observed (`07-unit1-step3-wrong.png`, `08-unit1-step4.png`, `15-unit3-step3-red.png`)

## F. Step-by-Step Experience

### Landing Page (`/`)
- **Experienced:** Opened `http://localhost:3000` at `1440x900` (`01-landing-top.png`, `01-landing-full.png`), tested the FAQ filter tabs (`Semua`, `Cara Belajar`, `Offline & 20 JP`) and accordion items, and spot-checked mobile `390x844` (`01-landing-mobile.png`).
- **Notable findings:** `P1-01` (pre-saved `"Rahmi"` profile message on first visit).
- **Positive observations:** Crisp visual design, relatable OPD pain points (`"Sering pusing rapikan Excel dari bidang atau puskesmas?"`), clear `"5-10 MENIT PER SESI"` and `"Tanpa papan peringkat publik"` positioning, and responsive mobile cards with zero horizontal overflow.

### Onboarding (`/mulai`)
- **Experienced:** Clicked `"Mulai Sekarang"` (`02-mulai.png`), switched role from pre-checked `"Pemeriksa Data OPD"` to `"Pengelola Data OPD"`, reviewed Step 2 checkboxes (`02-mulai-step2.png`), completed all 5 cases in Step 3 (`02-mulai-step3.png`) with 4 right and 1 intentional wrong answer (Kasus 3), and inspected `"Rencana Belajar Anda Sudah Siap!"` (`02-mulai-result.png`).
- **Notable findings:** `P1-01` (pre-checked role and Diskominfo subtitle), `P1-02` (wordy 5-case pre-test and routing to Walidata Governance fast-track while marking `Tabel Rapi` optional despite missing Kasus 3).
- **Positive observations:** Clean 3-step focus bar, clear `"Lewati Cek Awal, Mulai dari Dasar"` escape hatch on Step 2, and actionable `"Fokus Penguatan untuk Meja Kerja Anda"` note calling out the exact missed topic.

### Beranda (`/beranda`) and Learning Map (`/belajar`)
- **Experienced:** Opened `/beranda` (`03-beranda.png`), navigated to `/belajar` (`04-belajar.png`), checked topic statuses before and after completing Topic 1 and Topic 2 Unit 1, and located the extra sections (`Latihan Pengingat 2 Menit`, `Ujian Studi Kasus`, `Topik Tambahan: Survei & Big Data`).
- **Notable findings:** `P1-01` (progress counts and status labels disagree between `/beranda`, `/belajar`, and `/saya`, including Topic 2 showing `"Selesai"` on `/beranda` after only 1 of 4 units).
- **Positive observations:** Clean layout, friendly mascot guidance, immediate access to the 3 most useful Job Aids directly from `/beranda`, and clear time estimates (`15 menit`, `20 menit`).

### Topic 1 (`Perencanaan & Standar Data` / `/belajar/MOD-01`): Units 1 to 4
- **Unit 1 (`Cek Data Lama, Kunci Standar Data, & Tulis Metadata Awal`):** Read Step 1 (`05-topic1-overview.png`), opened glossary dialog `"INDAH"` (`05-unit1-step1-glossary.png`), reviewed Step 2 comparison (`06-unit1-step2.png`), tested wrong choices in Step 3 (`07-unit1-step3-wrong.png`) before solving (`07-unit1-step3-correct.png`), checked Unit 1/4 drawer and Step 4 (`08-unit1-step4.png`). Findings: `P1-04`, `P1-08`. Positives: great Pak Dani Dinas Sosial case, helpful inline glossary popups, and clear per-card wrong-answer explanations.
- **Unit 2 (`Kapan Kegiatan OPD Wajib Ajukan ROMANTIK?`):** Read Step 1 (`09-unit2-step1.png`), toggled Step 2 `"Coba Sakelar Aturan ROMANTIK"` (`10-unit2-step2.png`, `10-unit2-step2-toggled.png`), tested `"Belum Dicek"` failure alert in Step 3 (`11-unit2-step3-verified.png`) then verified `"Sudah Dicek"`, and completed Step 4 (`12-unit2-step4.png`). Findings: `P1-05`. Positives: instant feedback on why checking `INDAH` is mandatory and practical distinction between Survei and Kompromin.
- **Unit 3 (`Uji Templat Sebelum Disebar & Aturan Tahan Lampu Merah`):** Read Step 1 (`13-unit3-step1.png`), reviewed Step 2 (`14-unit3-step2.png`), tested Lampu Merah (`15-unit3-step3-red.png`) and Lampu Hijau (`15-unit3-step3-green.png`) sliders/presets in Step 3, opened `"Tahap 1 dari 4"` popover (`16-tahap-popover.png`), and completed Step 4 (`16-unit3-step4.png`). Findings: `P1-03`, `P1-04`, `P1-08`. Positives: the `"Alur Kerja Satu Data Indonesia"` popover (`16-tahap-popover.png`) clearly maps where Topic 1 sits in the 4-stage lifecycle.
- **Unit 4 (`Contoh Nyata Dinas Pendidikan: Dari Rekap Grup ke Data Rapi`) & Completion:** Read Step 1 (`17-unit4-step1.png`), Step 2 (`18-unit4-step2.png`), clicked Pins 1 through 4 in Step 3 (`19-unit4-step3.png`, `19-unit4-step3-pins.png`), completed Step 4 (`20-unit4-step4.png`), and reached `"TOPIK SELESAI"` (`21-topic1-completed.png`). Findings: `P1-03`. Positives: realistic 214 SD Disdik example (`NA` vs `0`, Kemenag MI reconciliation) and clear completion screen linking directly to Topic 2 and Job Aids.

### Topic 2 (`Menyiapkan Tabel Rapi & Kelengkapan Data` / `/belajar/MOD-02`): Unit 1
- **Experienced:** Continued directly from Topic 1 completion into Unit 1 (`Rekap WhatsApp 14 Puskesmas di Dinas Kesehatan`), walked through Steps 1 to 4 (`22-topic2-unit1-step1.png`, `23-topic2-unit1-step3.png`, `24-topic2-unit1-step4.png`), and spot-checked mobile `390x844` (`24-topic2-unit1-step4-mobile.png`).
- **Notable findings:** `P1-04` (desktop toggle on Step 2), `P1-01` (subsequently marked `"Selesai"` on `/beranda` despite only finishing Unit 1).
- **Positive observations:** Best real-world scenario of the review (`"foto PDF miring, sel berisi tulisan '142 anak'"`), practical 5 tidy-table rules, and crisp mobile layout.

### Job Aids (`/alat-bantu`), Profile (`/saya`), and Team Readiness (`/kesiapan`)
- **Experienced:** Explored `/alat-bantu` (`25-alat-bantu.png`), opened `"Kumpulkan Karya 20 JP"` (`25-alat-bantu-20jp.png`) and `"Referensi 38 Indikator EPSS"` (`25-alat-bantu-epss.png`), checked `/saya` (`26-saya.png`), navigated to `/kesiapan` (`27-kesiapan.png`), and spot-checked `/kesiapan` on mobile (`27-kesiapan-mobile.png`).
- **Notable findings:** `P1-01`, `P1-06`, `P1-07`.
- **Positive observations:** `/alat-bantu` is genuinely useful for everyday OPD desk work: pre-structured `Kartu Serah Terima 10 Menit`, local-only NIK privacy scanner in `Paket Dokumen Kerja Nyata (20 JP)`, and searchable/role-filtered 38 EPSS indicators. `/saya` clearly states privacy (`"RUANG PRIBADI - TIDAK DITAMPILKAN DI PAPAN PUBLIK"`) and offers offline JSON backup/restore. `/kesiapan` enforces `n < 3` anonymity protection cleanly.

## G. Positive Findings
1. **Grounded in real Indonesian OPD work rather than abstract statistical theory:** Scenarios like 14 Puskesmas sending crooked PDFs on WhatsApp, Disdik mixing `0` with late reports (`NA`), and Dinas Sosial having two divisions with conflicting definitions reflect real daily problems, making an uninterested staffer immediately recognize why the material matters.
2. **Respectful, non-punitive tone for busy staff:** Explicitly rejecting public leaderboards, point streaks, and penalties while offering 5-to-10-minute units, offline JSON backup, and zero-theory job aids directly avoids the `"mandatory diklat/bimtek"` fatigue.
3. **Practical, immediately reusable Job Aids (`/alat-bantu`):** The `Kartu Serah Terima 10 Menit`, local client-side NIK 16-digit privacy scanner (`Paket Dokumen Kerja Nyata`), printable checklists, and filterable `Referensi 38 Indikator EPSS` deliver standalone value even outside the lessons.
4. **Helpful inline glossary pills and diagnostic card feedback:** Clicking `INDAH` or `ROMANTIK` right inside the story keeps the main text short for impatient readers, and card-sorting feedback in Unit 1 Step 3 explains *why* each item belongs in a category rather than merely marking it wrong.
5. **Strong mobile responsiveness:** Spot-checks at `390x844` on `/`, Topic 2 Unit 1 Step 4, and `/kesiapan` rendered cleanly with readable typography, clear bottom navigation, and no horizontal page breakage.

## H. Recommendations

### Priority 1: Necessary Fixes
1. **Unify progress state across `/beranda`, `/belajar`, and `/saya`, and remove pre-seeded `"Rahmi"` state for first-time visitors (`P1-01`):** Ensure a fresh session starts unauthenticated or explicitly in a clearly labeled demo mode, and ensure a topic only shows `"Selesai"` when all its units are complete, with matching status labels on every page. *Intended outcome:* First-time OPD users trust their personal 20 JP progress record and immediately see which units still need work.
2. **Fix `Cek Awal` role routing and shorten onboarding scenarios (`P1-02`):** Keep core operational topics (`Perencanaan` and `Tabel Rapi`) in the primary path for `Pengelola Data OPD` when the diagnostic reveals a gap (such as missing Kasus 3), tighten the 5 case prompts, and equalize option lengths. *Intended outcome:* Busy OPD staff get placed into the right practical topics without feeling tested by an overly long entry quiz.
3. **Clean up Unit 3 and Unit 4 Step 3 interactive labs (`P1-03`):** Suppress `"TEPAT"` / `"BELUM TEPAT"` verdict panels until the user submits, translate `"Quality Gates"` / `"Sign-off Person"` / `"field"` into plain Indonesian, move the 2024 BPS printed-manual erratum into `"Referensi Pembina (Opsional)"`, and widen or stack the Disdik table preview so no column is clipped. *Intended outcome:* OPD staff focus on practical table and validation skills without auditor jargon or truncated sample tables.

### Priority 2: High-Value Improvements
4. **Turn Topic 1 Unit 2 Step 3 into an active scenario check (`P1-05`):** Replace the default-passing sandbox in Unit 2 Step 3 with 2 or 3 quick real-world OPD cases so Step 3 tests application rather than repeating Step 2. *Intended outcome:* Learners verify they can distinguish Survei vs Kompromin on real activities before advancing.
5. **Polish copywriting on `/alat-bantu` and `/kesiapan` (`P1-06`):** Remove internal IDs (`JA-02, JA-03`), fix duplicated text (`"MENIT MENIT"`, `"Kartu Serah Terima Kartu Serah Terima"`), and translate remaining English/assessor shorthand (`Worked Example`, `FT + FP + FR`, `eviden`). *Intended outcome:* Every workplace template and clinic agenda reads like finished, trustworthy Indonesian guidance.
6. **Surface `/kesiapan` (`Kesiapan Tim & Klinik Data`) outside `/saya` settings (`P1-07`):** Link directly to `/kesiapan` from the `"Ikut 2x Klinik Data"` item on `/saya` and from `/alat-bantu` (or top navigation). *Intended outcome:* Users preparing for their 20 JP Data Clinic sessions find the 90-minute agenda without hunting through role settings.

### Priority 3: Optional Enhancements
7. **Hide redundant comparison toggles on desktop (`P1-04`) and add bottom padding above the sticky player footer (`P1-08`):** Only show the `"Contoh Bermasalah / Contoh Rapi"` toggle on narrow mobile layouts where columns stack, and add extra bottom margin inside Step 3 cards so buttons and feedback banners sit well above the sticky footer. *Intended outcome:* Cleaner desktop reading flow with zero dead-feeling buttons or obscured feedback alerts.

## I. Final Verdict
1. **Does the homepage work for this persona?** Yes, largely. Its clear `"5-10 MENIT PER SESI"`, `"GRATIS & OFFLINE"`, and Excel/WhatsApp pain-point framing immediately give a reluctant OPD agent a reason to click in, aside from the confusing pre-saved `"Rahmi"` banner on a fresh session.
2. **Does Topic 1 (`Perencanaan & Standar Data`) work for this persona?** Partially. Units 1, 2, and 4 are relatable and practical, but Unit 3's BPS printed-manual erratum and English auditor terms plus Unit 4 Step 3's dense clipped table slow momentum, and the onboarding diagnostic misrouted a `Pengelola Data OPD` away from Topic 1.
3. **Would this persona realistically continue or complete the experience?** Yes for the Job Aids (`/alat-bantu`) and short units like Topic 2 Unit 1, provided the progress-tracking mismatch (`P1-01`) is fixed so completed work feels accurately recorded toward 20 JP.
4. **What is the strongest aspect of the product?** Its respect for real OPD constraints: practical 5-to-10-minute scenarios rooted in WhatsApp/Excel workflows (`Puskesmas`, `Disdik`, `Dinsos`) paired with immediately usable, privacy-safe workplace tools (`Kartu Serah Terima 10 Menit`, local NIK scanner, and searchable 38 EPSS indicators).
5. **What is the most important unresolved concern?** The combination of a pre-seeded `"Rahmi"` profile on first visit and conflicting topic completion statuses across `/beranda`, `/belajar`, and `/saya` (including marking Topic 2 `"Selesai"` after only 1 of 4 units), which undermines trust in progress tracking and 20 JP readiness.
