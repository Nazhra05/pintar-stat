# First-Time User Review: The Creative Teacher

## A. Review Metadata
- **Reviewer Persona:** The Creative Teacher (Persona 3)
- **Review Date:** 2026-12-07
- **Application URL:** http://localhost:3000
- **Review Scope:** Landing Page (/), Onboarding (/mulai), Beranda (/beranda), Learning Map (/belajar), Topic 1 (Perencanaan & Standar Data / MOD-01: all 4 units in sequence including visual interactive cues, testing wrong/exploratory answers before solving, and interactive labs), one sample unit in Topic 2 (Menyiapkan Tabel Rapi & Kelengkapan Data / MOD-02 Unit 1), Job Aids (/alat-bantu), Team Readiness (/kesiapan), and Profile (/saya)
- **Browser Skill Used:** Vercel `agent-browser` CLI (version 0.43.0) via Microsoft Edge (`C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe`), isolated session `ftur-03-teacher`
- **Execution Status:** Completed
- **Steps Successfully Reviewed:** Landing Page (/), Onboarding (/mulai, Steps 1-3 + Study Plan), Beranda (/beranda), Learning Map (/belajar), Topic 1 MOD-01 (Unit 1 Steps 1-4, Unit 2 Steps 1-4, Unit 3 Steps 1-4, Unit 4 Steps 1-4, Completion Screen), Topic 2 MOD-02 (Unit 1 Steps 1-4), Job Aids (/alat-bantu), Team Readiness (/kesiapan), Profile (/saya), and Mobile 390x844 spot-checks (/, /belajar/MOD-01, /beranda)
- **Limitations Encountered:** Reviewed Topic 2 Unit 1 as the representative sample unit per scope; did not take the standalone 10-finding `Ujian Studi Kasus` or `Latihan Pengingat 2 Menit` on `/belajar` as those were outside the assigned topic/unit sequence. All visual and interactive observations are based strictly on rendered browser output and captured PNG screenshots.

## B. Executive Summary
- **Initial impression:** PINTAR-STAT makes a warm, practical, and culturally grounded first impression. The visual identity is crisp, the local Solok Selatan characters (Pandu, Susi, Jojo) feel welcoming rather than stiffly academic, and the value proposition speaks directly to real adult work headaches like messy WhatsApp Excel files and staff rotation (`mutasi`).
- **Whether the homepage works:** Yes, mostly. It frames learning around concrete workplace pain ("Sering pusing rapikan Excel dari bidang atau puskesmas?") and practical tools rather than dry statistical theory. However, an isolated first-time browser session unexpectedly greets the visitor with a pre-saved profile ("Profil aktif tersimpan untuk Rahmi").
- **Whether this persona would realistically continue:** As an adult educator, I would stay curious through Onboarding and the early units because the scenarios are authentic and respectful of busy staff's time (5 to 10 minutes per unit, adaptive fast-tracking). However, my engagement dipped in the `Praktik Langsung` steps where interactive potential kept collapsing into textbook label-matching or pre-revealed answers.
- **Whether the target modules deliver the expected experience:** Partially. The curriculum's situational stories (Pak Dani's conflicting disability definitions, 214 SD dropout records, Ibu Rina's 14 Puskesmas WhatsApp tables) are genuinely strong, and the `Coba Sakelar Aturan ROMANTIK` simulator in Unit 2 Step 2 is a bright spot of exploratory learning. Yet the unit arc (`Situasi Nyata` -> `Cara yang Benar` -> `Praktik Langsung` -> `Meja Kerja`) repeatedly resolves the mystery *for* the learner before letting them think, and several labs give away the answer key too easily.
- **Most significant overall concern:** Traditional classroom habits (tell-the-rule-first slides, keyword-matching sorting tasks, instant answer-key handouts on wrong attempts, and pre-displayed `TEPAT` verdicts) sneak back into `Cara yang Benar` and `Praktik Langsung`, flattening moments that could have been memorable discovery puzzles.

## C. First-Time User Experience
Starting on `/` at `1440x900` (`01-landing-desktop.png`, `01-landing-full.png`), the page immediately earns trust. Instead of lecturing about "statistical literacy," it talks about real office survival: avoiding duplicate work, fixing merged cells, protecting 16-digit NIK privacy, and passing knowledge smoothly when staff rotate. One immediate surprise on a fresh session was seeing `"Profil aktif tersimpan untuk Rahmi. Anda dapat langsung melanjutkan di Beranda."` before I had entered any details.

Clicking `Mulai Sekarang` led to `/mulai` (`02-onboarding.png`), where role and agency (`Pemeriksa Data OPD (Walidata Pendukung)`, `Dinas Komunikasi dan Informatika`) were already pre-selected. Step 2 (`03-onboarding-step2.png`) asked two sensible workplace context questions (field surveys vs routine admin compilation, and recent staff rotation under 30 days). Step 3 (`04-onboarding-step3.png`) launched `Cek Awal` (5 real-world cases). Here I felt a mix of admiration and classroom deja vu: the scenarios themselves were vivid (like a Dinsos staffer sending raw totals via WhatsApp and expecting Diskominfo to clean duplicates and write metadata), and the feedback box thoughtfully included `"Cek di Data OPD Anda"` reflection prompts (`04b-onboarding-feedback.png`). At the same time, the multiple-choice options suffered from classic exam formatting where the longest, most legally thorough option was consistently the right answer, and the feedback box pushed `Lanjut →` below the fold. Intentionally missing Case 1 and solving Cases 2 to 5 resulted in an adaptive study plan (`05-beranda.png`): `JALUR CEPAT TATA KELOLA`, which respected prior knowledge instead of forcing me through basics already mastered.

Entering `/beranda` (`06-beranda-actual.png`, `06-beranda-full.png`) and `/belajar` (`07-belajar-map.png`) showed a well-structured workspace with clear topic cards and immediate links to printable job aids, though `/beranda` counted `"1 dari 2 topik utama selesai"` while `/belajar` counted `"0 DARI 1 TOPIK UTAMA SELESAI"`.

Working through Topic 1 (`MOD-01: Perencanaan & Standar Data`) across all four units revealed a predictable 4-step rhythm:
- **Moments of interest:** Unit 2 Step 2's `Coba Sakelar Aturan ROMANTIK` (`14-mod01-u2-s2.png`, `14b-mod01-u2-s2-toggled.png`) genuinely sparked curiosity by letting me flip two conditions (`Sebar kuesioner atau ambil sampel responden` and `Jadi indikator utama daerah`) and watch the legal and governance guidance shift dynamically with Pandu's commentary. Unit 4 Step 1's story of 214 elementary schools sending colorful merged Excel sheets (`19-mod01-u4-s1.png`) and Step 3's `before -> after` spreadsheet snippet (`21-mod01-u4-s3.png`) grounded abstract governance rules in recognizable daily spreadsheets. The top-bar `Tahap 1 dari 4` popover (`12b-mod01-u1-s4-drawer.png`) also offered a clean mental map of the whole data lifecycle.
- **Moments of confusion:** Unit 3 (`16-mod01-u3-s1.png`, `17-mod01-u3-s2.png`, `18-mod01-u3-s3.png`) devoted heavy attention across Steps 1, 2, and 3 to correcting an internal typo in a January 2024 BPS printed manual (`"ada baris salah cetak yang justru menyuruh lanjut walau statusnya Lampu Merah"` on `"hal. 51"`) and repeatedly used the untranslated phrase `"Sign-off Person"`. On `/kesiapan` (`27-kesiapan.png`), duplicated labels (`"MENIT MENIT 00-10"`, `"Kartu Serah Terima Kartu Serah Terima"`) and unexplained terms (`"Worked Example"`, `"koreksi FT + FP + FR"`) interrupted an otherwise clear facilitation guide.
- **Moments of friction and disengagement:** In Unit 1 Step 3 (`11b-mod01-u1-s3-wrong.png`) and Topic 2 Unit 1 Step 3 (`25-mod02-u1-s3.png`), the 3-card sorting exercise relied on obvious keyword matching, and submitting wrong answers immediately printed the exact target category name beneath each card, eliminating any reason to think on the retry. In Unit 2 Step 3, Unit 3 Step 3, and Unit 4 Step 3, the `Penjelasan hasil jawaban` verdict (`TEPAT` or `BELUM TEPAT`) was already visible before I completed the exercise, and Unit 3 Step 3 included a one-click `Uji Lampu Hijau (0% / Sign-off Ya)` shortcut button right above the sliders. In Unit 4 Step 3 (`21b-mod01-u4-s3-pins.png`), the sample spreadsheet clipped its status columns horizontally on desktop. Finally, clicking `Buka Daftar Cek Tabel Rapi di Alat Kerja` from Topic 2 Unit 1 Step 4 opened `/alat-bantu` (`26-alat-bantu.png`) still focused on `Serah Terima Mutasi` rather than the requested checklist.
- **Where the experience succeeds:** Mobile responsiveness (`29-mobile-landing.png`, `30-mobile-mod01.png`, `31-mobile-beranda.png`) is clean and effortless, the `ISTILAH PENTING` popovers (`09-mod01-u1-s1-glossary.png`) define regulatory terms without forcing textbook slides, and `/saya` (`28-saya-profile.png`) frames 20 JP recognition around real-world outputs (case audit, two data clinics, privacy-clean agency work) rather than meaningless points or public leaderboards.

## D. Major Concerns

### [P3-01] Wrong-answer feedback in card-sorting labs immediately reveals the answer key instead of prompting reasoning
- **Severity:** Major
- **Location:** Topic 1 (`MOD-01`) / Unit 1 / Step 3 (`Kelompokkan Tugas Perencanaan OPD`) and Topic 2 (`MOD-02`) / Unit 1 / Step 3 (`Pilah Masalah Pengumpulan Data OPD`)
- **Observed:** In `MOD-01` Unit 1 Step 3 (`11-mod01-u1-s3.png`), the three prompt cards share obvious keywords with their target category buttons (e.g., `"Mengecek portal INDAH..."` pairs with `"Cek Data di INDAH"`, `"Memisahkan satuan..."` pairs with `"Kunci Standar Data"` whose helper text reads `"Samakan definisi, klasifikasi, ukuran, dan satuan"`, and `"Menulis rumus..."` pairs with `"Catat Metadata Awal"` whose helper text reads `"Dokumentasikan rumus, sumber, dan cara hitung"`). When I intentionally selected wrong answers on all three cards and clicked `Periksa Susunan` (`11b-mod01-u1-s3-wrong.png`), the red feedback box under each card explicitly named the correct category: `"Memeriksa ketersediaan data di portal sebelum membuat formulir baru termasuk langkah Cek Data di INDAH."`, `"Menentukan satuan ukur dan klasifikasi kategori adalah bagian dari Kunci Standar Data."`, and `"Mencatat rumus dan asal-usul indikator sejak awal termasuk Catat Metadata Awal."` The same pattern repeated in `MOD-02` Unit 1 Step 3 (`25-mod02-u1-s3.png`).
- **Expected / Needed:** Authentic scenario cards without direct keyword giveaways, paired with diagnostic feedback when wrong that explains *what goes wrong in practice* with the chosen option so the learner re-thinks and discovers the right action independently.
- **Why It Matters (Persona Perspective):** A thoughtful teacher never hands a student the answer key the moment they hesitate. Revealing the exact label in red text turns retry attempts into mechanical copying and rewards skimming for matching words rather than understanding why checking INDAH precedes survey design or why units must stay separate from numbers.
- **User / Learning Impact:** Learners can clear `Praktik Langsung` in seconds by copying the bolded category name from the error box, building false confidence without retaining the underlying habit.
- **Suggested Direction:** Rewrite the card-sorting prompts in `MOD-01` Unit 1 Step 3 and `MOD-02` Unit 1 Step 3 as messy workplace situations without repeating the button label words, and revise wrong-attempt feedback to describe the real-world consequence of the mistaken choice (e.g., `"Jika langsung mengunci standar data tanpa cek portal dulu, dinas berisiko mengulang pendataan yang sudah dirilis BPS."`) instead of naming the answer.
- **Confidence:** High
- **Evidence Basis:** Directly Observed (`11-mod01-u1-s3.png`, `11b-mod01-u1-s3-wrong.png`, `25-mod02-u1-s3.png`)

### [P3-02] Interactive labs in Topic 1 Units 2, 3, and 4 pre-display answer verdicts or one-click winning presets, bypassing learner judgment
- **Severity:** Major
- **Location:** Topic 1 (`MOD-01`) / Unit 2 / Step 3 (`Simulator Keputusan ROMANTIK`), Unit 3 / Step 3 (`Inspektor Toleransi Quality Gates (QG) 1`), and Unit 4 / Step 3 (`Meja Kerja Kasus Dinas Pendidikan`)
- **Observed:** On initial entry to `MOD-01` Unit 2 Step 3 (`15-mod01-u2-s3.png`), the `Penjelasan hasil jawaban` card showing `TEPAT` was already rendered below the switches before I interacted with `Verifikasi Keputusan ROMANTIK`. Furthermore, Unit 2 Step 3 repeated almost the same switch-toggling mechanic already explored on Unit 2 Step 2 (`14-mod01-u2-s2.png`). In Unit 3 Step 3 (`18-mod01-u3-s3.png`), `BELUM TEPAT` was already displayed on load at default slider values (`8%` / `2%`), and three preset buttons (`Uji Lampu Hijau (0% / Sign-off Ya)`, `Uji Lampu Kuning (3% / 2%)`, `Uji Lampu Merah (12% / 8%)`) allowed passing `Kunci & Terapkan Status Gate 1` in two clicks without adjusting sliders or interpreting thresholds (`18b-mod01-u3-s3-kuning.png`). In Unit 4 Step 3 (`21-mod01-u4-s3.png`), `TEPAT` appeared immediately under Pin 1 on load, and completing the step only required clicking Pins 1 through 4 in sequence (`21b-mod01-u4-s3-pins.png`) with no active challenge.
- **Expected / Needed:** Exploratory widgets in Step 2 should stay clearly distinct from applied decision challenges in Step 3; `Penjelasan hasil jawaban` should stay hidden until the learner submits a choice; and Step 3 labs should ask the learner to judge a concrete OPD scenario rather than clicking a pre-labeled `Uji Lampu Hijau` preset or passively clicking four pins.
- **Why It Matters (Persona Perspective):** Meaningful experimentation requires making a prediction or solving a constraint and then seeing the result. When the `TEPAT` badge is already sitting on the screen at the start or a button labeled `Uji Lampu Hijau` solves the gate automatically, curiosity shuts down and the lab becomes a checkbox exercise.
- **User / Learning Impact:** Learners skip genuine reflection on when ROMANTIK is legally mandatory, what tolerance triggers a Red Light hold, and how to diagnose fake zeros in a real dataset.
- **Suggested Direction:** Keep Unit 2 Step 2 as the open sandbox (`Coba Sakelar Aturan ROMANTIK`) and convert Unit 2 Step 3 into 2 to 3 short OPD case dilemmas where learners apply those switches to classify real cases. In Unit 3 Step 3, present a concrete scenario (e.g., `"2 dari 20 sekolah tidak punya NPSN dan belum ada paraf pemeriksa"`) and require learners to set the gate action without a `Uji Lampu Hijau` one-click bypass, revealing `Penjelasan hasil jawaban` only after submission. In Unit 4 Step 3, invite learners to spot which row in the Disdik table contains the hidden `"fake zero / pending report"` issue before revealing Pin 3.
- **Confidence:** High
- **Evidence Basis:** Directly Observed (`14-mod01-u2-s2.png`, `15-mod01-u2-s3.png`, `15b-mod01-u2-s3-belum.png`, `18-mod01-u3-s3.png`, `18b-mod01-u3-s3-kuning.png`, `21-mod01-u4-s3.png`, `21b-mod01-u4-s3-pins.png`)

### [P3-03] Every learning unit follows a rigid tell-first sequence that resolves dilemmas before learners can hypothesize
- **Severity:** Major
- **Location:** Topic 1 (`MOD-01`) Units 1 to 4 and Topic 2 (`MOD-02`) Unit 1 (Steps 1 and 2)
- **Observed:** Every unit begins on Step 1 (`SITUASI NYATA`) with a short narrative paragraph and clickable `ISTILAH PENTING` pills (`08-topic1-overview.png`, `13-mod01-u2-s1.png`, `16-mod01-u3-s1.png`, `19-mod01-u4-s1.png`, `23-mod02-u1-s1.png`), followed immediately by a button labeled `Lanjut ke Cara yang Benar →`. On Step 2 (`CARA YANG BENAR`), the page immediately presents the solution rules and a side-by-side comparison (`Contoh Bermasalah` vs `Contoh Rapi`) in which both columns are visible simultaneously from the start (`10-mod01-u1-s2.png`, `17-mod01-u3-s2.png`, `20-mod01-u4-s2.png`, `24-mod02-u1-s2.png`). Clicking the `Contoh Rapi` toggle (`10b-mod01-u1-s2-rapi.png`) only shifts a pale green highlight border onto the already-visible right column.
- **Expected / Needed:** A brief moment after the relatable Step 1 story where the learner pauses to ask or predict *what breaks if we ignore this* or *what needs fixing*, and a Step 2 comparison where the learner first inspects the problematic example before revealing the clean version.
- **Why It Matters (Persona Perspective):** The opening stories are the strongest hook in the curriculum, yet `Lanjut ke Cara yang Benar →` shifts straight back into lecture mode ("here is the right way"). Showing both `Contoh Bermasalah` and `Contoh Rapi` side by side at once also wastes the interactive toggle because there is no moment of discovery between seeing a messy sheet and uncovering how to fix it.
- **User / Learning Impact:** Capable adult learners become passive readers during Steps 1 and 2 rather than active problem-solvers who connect the scenario to their own agency spreadsheets.
- **Suggested Direction:** On Step 1 (`Situasi Nyata`), add a low-stakes curiosity prompt (e.g., `"Menurut Anda, apa dampak paling cepat dari perbedaan definisi ini saat laporan digabungkan?"`) before advancing, and on Step 2's comparison widget, show `Contoh Bermasalah` first so the learner clicks `Bandingkan dengan Contoh Rapi` (or clicks a flawed field) to reveal the clean counterpart.
- **Confidence:** High
- **Evidence Basis:** Directly Observed (`08-topic1-overview.png`, `10-mod01-u1-s2.png`, `10b-mod01-u1-s2-rapi.png`, `13-mod01-u2-s1.png`, `16-mod01-u3-s1.png`, `17-mod01-u3-s2.png`, `19-mod01-u4-s1.png`, `20-mod01-u4-s2.png`, `23-mod02-u1-s1.png`, `24-mod02-u1-s2.png`)

### [P3-04] Fresh first-time session pre-loads an active profile for "Rahmi" at Diskominfo with no way to enter one's own name or OPD
- **Severity:** Major
- **Location:** Landing Page (`/`), Onboarding (`/mulai`), Beranda (`/beranda`), and Profile (`/saya`)
- **Observed:** Opening `http://localhost:3000/` in a brand-new isolated browser session immediately displayed `"Profil aktif tersimpan untuk Rahmi. Anda dapat langsung melanjutkan di Beranda."` (`01-landing-desktop.png`). Entering `/mulai` (`02-onboarding.png`) showed `DINAS KOMUNIKASI DAN INFORMATIKA KABUPATEN SOLOK SELATAN` and `Pemeriksa Data OPD (Walidata Pendukung)` already checked. On `/saya` (`28-saya-profile.png`), the header displays `RAHMI` and `Dinas Komunikasi dan Informatika Kabupaten Solok Selatan`, and while role and survey toggles can be saved, there is no editable field anywhere on `/mulai` or `/saya` to change the learner's name or OPD.
- **Expected / Needed:** A clean first-time greeting without another person's saved profile, plus straightforward fields in Onboarding Step 1 and `/saya` to set the learner's own name and OPD.
- **Why It Matters (Persona Perspective):** Adult learning works best when the environment treats the learner as a real practitioner with their own identity and agency context. Being permanently labeled `"RAHMI"` from Diskominfo makes staff from Dinas Pendidikan, Dinas Kesehatan, or Dinas Sosial feel like they are borrowing someone else's demo account, especially when generating personal `Kartu Serah Terima` or `20 JP` records.
- **User / Learning Impact:** First-time learners may wonder whether the site is broken or shared, and staff outside Diskominfo cannot personalize their workspace or exported artifacts to their own agency.
- **Suggested Direction:** Remove the pre-populated personal identity `"Rahmi"` on fresh sessions (or label any sample state clearly as a switchable demo mode), and add Name and OPD fields to Onboarding Step 1 and Profile (`/saya`).
- **Confidence:** High
- **Evidence Basis:** Directly Observed (`01-landing-desktop.png`, `02-onboarding.png`, `06-beranda-actual.png`, `28-saya-profile.png`)

## E. Minor Concerns

### [P3-05] Onboarding diagnostic uses telltale long-answer cues and pushes navigation below the fold after selection
- **Severity:** Minor
- **Location:** Onboarding (`/mulai`, Step 3: `Cek Awal Kasus 1 dari 5` through `Kasus 5 dari 5`)
- **Observed:** In `04-onboarding-step3.png` and `04b-onboarding-feedback.png`, the correct options across Cases 1 to 5 are visibly longer and more detailed (2 to 3 lines citing legal clauses or full procedures) than the three short 1-line distractors. Additionally, once an option is selected, the 3-part feedback box expands below the radio list and pushes the `Lanjut →` button below the `1440x900` viewport fold (`04b-onboarding-feedback.png`).
- **Expected / Needed:** Balanced answer option lengths that require genuine reasoning rather than pattern-spotting, and a visible or sticky `Lanjut →` control after answering.
- **Why It Matters (Persona Perspective):** Classic test-taking tricks ("pick the longest, most complete answer") undermine diagnostic accuracy and make `Cek Awal` feel like a bureaucratic exam.
- **User / Learning Impact:** Experienced test-takers may place into the fast track without genuinely grasping the nuances, while other users have to scroll on every question just to click `Lanjut →`.
- **Suggested Direction:** Tighten the length of correct options and enrich distractors with plausible workplace misconceptions of similar length; keep `← Kembali` and `Lanjut →` anchored in a bottom action bar on `/mulai`.
- **Confidence:** High
- **Evidence Basis:** Directly Observed (`04-onboarding-step3.png`, `04b-onboarding-feedback.png`)

### [P3-06] Insider manual errata, untranslated terms, duplicated copy, and unexplained acronyms disrupt plain-language tone
- **Severity:** Minor
- **Location:** Topic 1 (`MOD-01`) / Unit 3 / Steps 1-3 and Team Readiness (`/kesiapan`)
- **Observed:** `MOD-01` Unit 3 focuses heavily across Steps 1, 2, and 3 on a printing mistake in an old BPS manual (`"ada baris salah cetak yang justru menyuruh lanjut walau statusnya Lampu Merah"` and `"Sumber: Pedoman Kualitas Data BPS (Jan 2024) hal. 51"`, `16-mod01-u3-s1.png`, `17-mod01-u3-s2.png`, `18-mod01-u3-s3.png`), and uses the English phrase `"Sign-off Person"` throughout. On `/kesiapan` (`27-kesiapan.png`), the 90-minute Data Clinic agenda contains duplicated text (`"MENIT MENIT 00-10"`, `"pengisian Kartu Serah Terima Kartu Serah Terima (anti-amnesia mutasi)"`) and unexplained academic/technical jargon (`"Worked Example Bersama"`, `"memberi koreksi FT + FP + FR"`, `"pembacaan batas akuntabilitas struktural Catatan Batas Pelatihan & Kebijakan"`).
- **Expected / Needed:** Plain, respectful Indonesian focused on the learner's real work, with internal manual errata or coach acronyms tucked into optional coach notes rather than front-and-center unit copy.
- **Why It Matters (Persona Perspective):** Adult learners disengage when training reads like an internal memo or drops unexplained acronyms (`FT + FP + FR`, `Worked Example`).
- **User / Learning Impact:** New OPD staff wonder what `"Sign-off Person"` or `"FT + FP + FR"` means and feel alienated by insider references to page 51 of a 2024 manual they may never have seen.
- **Suggested Direction:** Move the Jan 2024 page-51 errata note inside `Referensi Pembina (Opsional)` in Unit 3, replace `"Sign-off Person"` with `"Pemeriksa Persetujuan (Walidata Pendukung)"`, fix the duplicated strings on `/kesiapan`, and replace `"Worked Example"` and `"FT + FP + FR"` with plain Indonesian explanations.
- **Confidence:** High
- **Evidence Basis:** Directly Observed (`16-mod01-u3-s1.png`, `17-mod01-u3-s2.png`, `18-mod01-u3-s3.png`, `27-kesiapan.png`)

### [P3-07] Spreadsheet preview table in Topic 1 Unit 4 Step 3 clips key status columns horizontally on desktop
- **Severity:** Minor
- **Location:** Topic 1 (`MOD-01`) / Unit 4 / Step 3 (`Meja Kerja Kasus Dinas Pendidikan`)
- **Observed:** In `21b-mod01-u4-s3-pins.png` at `1440x900`, the left-hand table preview (`Rekap_Putus_Sekolah_Disdik_Before_After.xlsx`) clips `status_kelengkapan_unit` (`stat...`, `LEN...`, `SUS...`, `NIH...`) and completely hides `level_akses` off the right edge of the card.
- **Expected / Needed:** All columns referenced by the inspection pins (especially `SUSULAN_TERTUNDA` vs `NIHIL_TERVERIFIKASI` and `Open (Agregat Kecamatan)`) should be clearly readable side by side.
- **Why It Matters (Persona Perspective):** Visual examples only clarify when learners can actually read the evidence without fighting horizontal scrollbars inside a narrow column.
- **User / Learning Impact:** Learners miss the exact column values (`NA` + `SUSULAN_TERTUNDA`) that illustrate Pin 3 (`Anti Nol Palsu`) and Pin 4 (`Kontrol Privasi`).
- **Suggested Direction:** Give the spreadsheet preview full card width above the 4-pin workspace or shorten the preview headers (`Status Unit`, `Akses`) so every row fits cleanly within the card.
- **Confidence:** High
- **Evidence Basis:** Directly Observed (`21b-mod01-u4-s3-pins.png`)

### [P3-08] Job Aid link in Unit Step 4 fails to open the specific checklist referenced
- **Severity:** Minor
- **Location:** Topic 2 (`MOD-02`) / Unit 1 / Step 4 (`Buka Daftar Cek Tabel Rapi di Alat Kerja`) -> `/alat-bantu`
- **Observed:** Clicking `Buka Daftar Cek Tabel Rapi di Alat Kerja` in `MOD-02` Unit 1 Step 4 navigated to `/alat-bantu` (`26-alat-bantu.png`), which opened with `Serah Terima Mutasi` marked `AKTIF` and `KARTU SERAH TERIMA TUGAS (10 MENIT)` displayed below, rather than opening `Daftar Cek Tabel Rapi & Kode Wilayah`.
- **Expected / Needed:** Clicking a specific job aid link at the end of a unit should land directly on that promised checklist or form.
- **Why It Matters (Persona Perspective):** The bridge from learning step (`Meja Kerja`) to real work tool is one of PINTAR-STAT's best ideas; breaking that handoff weakens immediate workplace transfer.
- **User / Learning Impact:** Busy staff must search `/alat-bantu` manually to find the checklist they just clicked to open.
- **Suggested Direction:** Support URL query/hash deep-linking on `/alat-bantu` so every unit's Step 4 link opens the exact matching form or checklist automatically.
- **Confidence:** High
- **Evidence Basis:** Directly Observed (`26-alat-bantu.png`)

### [P3-09] Topic progress count and status differ between Beranda and Learning Map
- **Severity:** Minor
- **Location:** Beranda (`/beranda`) vs Learning Map (`/belajar`)
- **Observed:** After finishing Onboarding (`06-beranda-full.png`), `/beranda` displayed `"1 dari 2 topik utama selesai"`, classifying `Tata Kelola Walidata & Bukti EPSS` as `Sedang Dipelajari` and `Penyesuaian Peran & Cek Awal` as `TOPIK 02` (`Selesai`). Immediately opening `/belajar` (`07-belajar-map.png`) showed `"0 DARI 1 TOPIK UTAMA SELESAI"`, placed `Penyesuaian Peran & Cek Awal` under `Topik Tambahan (Opsional)`, and labeled `Tata Kelola Walidata & Persiapan Bukti EPSS` as `Belum Mulai`.
- **Expected / Needed:** Consistent topic counts, groupings, and status badges across `/beranda` and `/belajar`.
- **Why It Matters (Persona Perspective):** Clear scaffolding helps adults trust where they stand in a self-paced journey; contradictory totals create subtle doubt about whether progress was saved.
- **User / Learning Impact:** Learners switching between `Beranda` and `Belajar` see conflicting completion numbers and statuses.
- **Suggested Direction:** Use one shared rule across `/beranda` and `/belajar` for which topics count toward `Topik Utama` and whether an unstarted topic displays `Belum Mulai` or `Sedang Dipelajari`.
- **Confidence:** High
- **Evidence Basis:** Directly Observed (`06-beranda-full.png`, `07-belajar-map.png`)

### [P3-10] Sticky footer overlaps lower practice cards before scrolling, and Step 1 stories miss visual storytelling
- **Severity:** Observation / Enhancement
- **Location:** Topic 1 (`MOD-01`) / Unit 1 / Step 3 (`Praktik Langsung`) and Step 1 (`Situasi Nyata`) across Units 1-4
- **Observed:** On `MOD-01` Unit 1 Step 3 at `1440x900`, the sticky bottom bar covered the third card's option button (`@e191`), preventing clicks until the user scrolled down (`11-mod01-u1-s3.png`). Separately, every `Situasi Nyata` screen (`08-topic1-overview.png`, `13-mod01-u2-s1.png`, `16-mod01-u3-s1.png`, `19-mod01-u4-s1.png`, `23-mod02-u1-s1.png`) renders purely as text and glossary pills, omitting the expressive characters (Pandu, Susi, Jojo) or miniature spreadsheet visuals used on the landing page and Beranda.
- **Expected / Needed:** Generous bottom spacing above the fixed footer so interactive cards never sit behind it, and light visual cues (character reactions or mini messy-file previews) on Step 1 stories.
- **Why It Matters (Persona Perspective):** Visual anchors make workplace scenarios memorable and help distinguish units at a glance instead of making every Step 1 look identical.
- **User / Learning Impact:** Reduces minor scroll friction on desktop and boosts emotional connection to each unit's real-world story.
- **Suggested Direction:** Add bottom margin/padding beneath Step 3 cards to clear the sticky footer, and pair each `Situasi Nyata` card with a small character illustration or mini visual vignette of the problem (e.g., Pak Dani's two conflicting sheets or Ibu Rina's tilted WhatsApp screenshot).
- **Confidence:** High
- **Evidence Basis:** Directly Observed (`08-topic1-overview.png`, `11-mod01-u1-s3.png`, `13-mod01-u2-s1.png`, `16-mod01-u3-s1.png`, `19-mod01-u4-s1.png`, `23-mod02-u1-s1.png`)

### [P3-11] Missed opportunity for tactile spreadsheet defect-spotting labs promised on the homepage
- **Severity:** Observation / Enhancement
- **Location:** Topic 1 (`MOD-01`) / Units 1 and 4, and Topic 2 (`MOD-02`) / Unit 1 (`Praktik Langsung`)
- **Observed:** While `/` promises `"Latihan Deteksi Cacat Excel Nyata: Kenali gabungan sel, kode wilayah yang tidak seragam, dan angka bercampur satuan lewat simulasi tabel OPD"` (`01-landing-full.png`), `MOD-01` Units 1 and 4 and `MOD-02` Unit 1 use 3-card text-sorting (`Kelompokkan Tugas` / `Pilah Masalah`) and passive 4-pin reading (`Meja Kerja Kasus Dinas Pendidikan`).
- **Expected / Needed:** At least one hands-on table inspection lab in Topic 1 Unit 4 or Topic 2 Unit 1 where the learner actively clicks defective cells (`'142 anak'`, merged 3-row title, fake `0`, missing NPSN) inside a realistic mock Excel grid and selects the fix.
- **Why It Matters (Persona Perspective):** Adults remember what they troubleshoot with their own hands far better than what they classify into three text boxes.
- **User / Learning Impact:** Directly fulfills the homepage's most compelling promise and builds practical spreadsheet-inspection reflexes.
- **Suggested Direction:** Replace one of the repeated 3-card sorting tasks (such as `MOD-02` Unit 1 Step 3) with an interactive `"Bedah Tabel Puskesmas"` grid where learners click and fix 3 to 4 planted spreadsheet defects.
- **Confidence:** High
- **Evidence Basis:** Directly Observed (`01-landing-full.png`, `11-mod01-u1-s3.png`, `21-mod01-u4-s3.png`, `25-mod02-u1-s3.png`)

## F. Step-by-Step Experience

### Landing Page (`/`)
- **Experienced & interacted with:** Reviewed full desktop (`1440x900`, `01-landing-desktop.png`, `01-landing-full.png`) and mobile (`390x844`, `29-mobile-landing.png`) layouts, navigation links, role cards, and FAQ accordions.
- **Notable findings:** `P3-04` (pre-saved `"Rahmi"` profile message on first visit) and `P3-11` (promise of Excel defect detection not yet realized in the reviewed Units' labs).
- **Positive observations:** Relatable pain-point hooks for all three personas (`Pengelola Data OPD`, `Walidata & Pemeriksa`, `Staf Baru & Mutasi`), explicit rejection of fake points/leaderboards (`"Tanpa papan peringkat publik, tanpa poin semu, dan tanpa hukuman"`), crisp local character art, and strong mobile typography.

### Onboarding (`/mulai`)
- **Experienced & interacted with:** Completed Step 1 role selection (`02-onboarding.png`), Step 2 task context checkboxes (`03-onboarding-step2.png`), Step 3 all 5 `Cek Awal` diagnostic cases including testing a wrong answer on Case 1 (`04-onboarding-step3.png`, `04b-onboarding-feedback.png`), and the personalized Study Plan screen (`05-beranda.png`).
- **Notable findings:** `P3-04` (pre-selected agency and role), `P3-05` (long-answer pattern cues and `Lanjut →` pushed below the fold).
- **Positive observations:** Adaptive branching (`Jalur Cepat Tata Kelola`) genuinely respects adult learners' existing competence, highlights exact weak spots (`"Fokus Penguatan untuk Meja Kerja Anda"`), and ends each case feedback with a practical `"Cek di Data OPD Anda"` workplace question.

### Beranda (`/beranda`) & Learning Map (`/belajar`)
- **Experienced & interacted with:** Inspected `/beranda` (`06-beranda-actual.png`, `06-beranda-full.png`, `31-mobile-beranda.png`) and `/belajar` (`07-belajar-map.png`) including topic cards, optional deep-dive drawer, and practice/exam links.
- **Notable findings:** `P3-09` (topic completion count and status mismatch between `/beranda` and `/belajar`).
- **Positive observations:** Calm, distraction-free dashboard with clear 5-10 minute unit expectations, direct bridges to `Alat Kerja`, and clean mobile bottom tab navigation (`31-mobile-beranda.png`).

### Topic 1 (`MOD-01`): Unit 1 (Perencanaan & Standar Data)
- **Experienced & interacted with:** Read Step 1 Pak Dani story and opened `INDAH` glossary dialog (`08-topic1-overview.png`, `09-mod01-u1-s1-glossary.png`); toggled `Contoh Bermasalah` / `Contoh Rapi` in Step 2 (`10-mod01-u1-s2.png`, `10b-mod01-u1-s2-rapi.png`); tested all-wrong answers before solving Step 3 (`11-mod01-u1-s3.png`, `11b-mod01-u1-s3-wrong.png`); checked action items and opened the `Tahap 1 dari 4` lifecycle drawer in Step 4 (`12-mod01-u1-s4.png`, `12b-mod01-u1-s4-drawer.png`); spot-checked mobile view (`30-mobile-mod01.png`).
- **Notable findings:** `P3-01`, `P3-03`, `P3-10`.
- **Positive observations:** Concrete Dinsos/PUPR indicator examples, instant inline glossary definitions, and a helpful `Alur Kerja Satu Data Indonesia` lifecycle popover in the header.

### Topic 1 (`MOD-01`): Unit 2 (Kapan Wajib Ajukan ROMANTIK?)
- **Experienced & interacted with:** Read Step 1 (`13-mod01-u2-s1.png`), toggled both switches in Step 2's `Coba Sakelar Aturan ROMANTIK` (`14-mod01-u2-s2.png`, `14b-mod01-u2-s2-toggled.png`), tested exploratory switch states including `Belum Dicek` in Step 3 (`15-mod01-u2-s3.png`, `15b-mod01-u2-s3-belum.png`), and completed Step 4.
- **Notable findings:** `P3-02`, `P3-03`.
- **Positive observations:** Step 2's `Coba Sakelar Aturan ROMANTIK` is an exemplary interactive explanation that turns dry legal distinctions (PP 51/1999 Survei vs Kompromin) into immediate cause-and-effect discovery.

### Topic 1 (`MOD-01`): Unit 3 (Uji Templat & Lampu Merah)
- **Experienced & interacted with:** Read Step 1 (`16-mod01-u3-s1.png`) and Step 2 (`17-mod01-u3-s2.png`), tested `Uji Lampu Kuning`, `Kunci & Terapkan Status Gate 1` rejection, and `Uji Lampu Hijau` in Step 3 (`18-mod01-u3-s3.png`, `18b-mod01-u3-s3-kuning.png`), and completed Step 4.
- **Notable findings:** `P3-02`, `P3-03`, `P3-06`.
- **Positive observations:** Color-coded status feedback (`Lampu Merah` / `Lampu Kuning`) clearly connects error thresholds to actionable stop-and-escalate decisions.

### Topic 1 (`MOD-01`): Unit 4 (Contoh Nyata Disdik) & Topic Completion
- **Experienced & interacted with:** Read Step 1 (`19-mod01-u4-s1.png`) and Step 2 (`20-mod01-u4-s2.png`), inspected Pins 1 to 4 in Step 3 (`21-mod01-u4-s3.png`, `21b-mod01-u4-s3-pins.png`), completed Step 4, and reached the `TOPIK SELESAI` summary screen (`22-mod01-complete.png`).
- **Notable findings:** `P3-02`, `P3-03`, `P3-07`, `P3-11`.
- **Positive observations:** Authentic 214-school Disdik narrative (Madrasah transfer reconciliation, `SUSULAN_TERTUNDA` vs false zero, privacy aggregation of small villages) shows the entire data pipeline in one coherent story, and the completion screen smoothly offers next topic, Beranda, or related Job Aids.

### Topic 2 (`MOD-02`): Sample Unit 1 (Kesepakatan Jadwal Kirim & 5 Aturan Tabel Rapi)
- **Experienced & interacted with:** Entered directly from Topic 1 completion (`23-mod02-u1-s1.png`), reviewed Step 2 comparison (`24-mod02-u1-s2.png`), solved Step 3 card sorting (`25-mod02-u1-s3.png`), and followed the Step 4 Job Aid link (`Buka Daftar Cek Tabel Rapi di Alat Kerja`).
- **Notable findings:** `P3-01`, `P3-03`, `P3-08`, `P3-11`.
- **Positive observations:** The Puskesmas WhatsApp scenario (`foto PDF miring`, `'142 anak'`, 3-row merged headers, honest titles for permit-only UMKM datasets) is immediately relatable to local government staff.

### Job Aids (`/alat-bantu`), Team Readiness (`/kesiapan`), & Profile (`/saya`)
- **Experienced & interacted with:** Inspected all three workspaces (`26-alat-bantu.png`, `27-kesiapan.png`, `28-saya-profile.png`).
- **Notable findings:** `P3-04`, `P3-06`, `P3-08`.
- **Positive observations:**
  - `/alat-bantu` delivers real offline-capable forms (`Kartu Serah Terima 10 Menit`, `Formulir Standar Data`, `Pengemas 20 JP`) with practical exports (CSV, PDF, Markdown) and explicit NIK privacy protection.
  - `/kesiapan` protects staff psychologically with an `n < 3` anonymity threshold and pairs technical readiness with an honest disclaimer about leadership responsibilities (budget, Perkada, rotation policy) plus a structured 90-minute Data Clinic agenda.
  - `/saya` keeps learning progress private, visualizes the 20 JP path clearly, and provides JSON offline backup/restore with automatic 16-digit NIK rejection.

## G. Positive Findings
1. **Exploratory rule simulator in Topic 1 Unit 2 Step 2 (`Coba Sakelar Aturan ROMANTIK`):** Instead of presenting PP 51/1999 legal text as a wall of prose, this widget lets learners test combinations of survey sampling and strategic indicators and immediately see why a non-mandatory `Kompromin` activity is still strongly recommended for voluntary ROMANTIK guidance (`14b-mod01-u2-s2-toggled.png`).
2. **Authentic, non-condescending workplace stories:** Scenarios across `/mulai` and Units 1 to 4 (Dinsos sending numbers via WhatsApp, Disdik's 214-school rekap with `NA` vs `0` for remote sub-districts, Dinkes receiving tilted PDF photos from 14 Puskesmas, and `"UMKM Terdaftar Pemohon Izin Usaha"`) respect learners as capable adults facing real operational constraints.
3. **Adaptive placement without punishing experience:** `Cek Awal` places knowledgeable staff onto `Jalur Cepat Tata Kelola` while still surfacing targeted reminders for missed cases (`"Fokus Penguatan untuk Meja Kerja Anda"`, `05-beranda.png`).
4. **Healthy, adult-centered motivation model:** Explicitly avoiding public leaderboards and artificial points, while anchoring `20 JP` recognition on real agency outputs (`Ujian Studi Kasus`, `2x Klinik Data`, and `Karya Nyata OPD Lolos Cek Privasi` on `/saya`, `28-saya-profile.png`) and protecting team data with an `n < 3` privacy threshold on `/kesiapan` (`27-kesiapan.png`).
5. **Polished offline-first Job Aids and mobile ergonomics:** The `Alat Kerja` suite (`26-alat-bantu.png`) and clean `390x844` mobile layout (`29-mobile-landing.png`, `30-mobile-mod01.png`, `31-mobile-beranda.png`) make 5-to-10-minute sessions genuinely usable on office desktops or mobile devices with weak connectivity.

## H. Recommendations

### Priority 1: Necessary Fixes
1. **Fix feedback giveaways and pre-revealed verdicts in `Praktik Langsung` (`P3-01`, `P3-02`):**
   - **Intended outcome:** Learners must diagnose realistic situations and experience the consequence of mistakes before unlocking the next step, rather than copying bolded answer names from error boxes or clicking a `Uji Lampu Hijau` shortcut.
   - **Direction:** Rewrite `MOD-01` Unit 1 Step 3 and `MOD-02` Unit 1 Step 3 prompts to remove keyword echoes and make wrong-answer feedback explain *why the mistaken choice fails in practice* rather than naming the correct label. Hide `Penjelasan hasil jawaban` (`TEPAT` / `BELUM TEPAT`) until submission in Units 2, 3, and 4, and remove the `Uji Lampu Hijau` preset shortcut in Unit 3 Step 3 in favor of solving a specific template case.
2. **Start fresh sessions without a hardcoded `"Rahmi"` personal identity (`P3-04`):**
   - **Intended outcome:** First-time learners start with their own name and OPD so personalized plans and job aids belong to them.
   - **Direction:** Clear the pre-loaded `"Rahmi"` profile on clean sessions and add Name + OPD fields on `/mulai` Step 1 and `/saya`.

### Priority 2: High-Value Improvements
3. **Shift Units from "tell-first" to "discover-first" pedagogy (`P3-03`, `P3-11`):**
   - **Intended outcome:** Learners actively hypothesize and spot spreadsheet/governance flaws before reading the clean rule.
   - **Direction:** Add a brief prediction prompt at the end of `Situasi Nyata`, reveal `Contoh Rapi` in Step 2 only after inspecting `Contoh Bermasalah`, turn `MOD-01` Unit 2 Step 3 into real case classification (instead of repeating Step 2's toggle widget), and replace one repeated 3-card sort (e.g., `MOD-02` Unit 1 Step 3) with a hands-on `"spot and fix the broken Excel cells"` grid.
4. **Clean up insider jargon, duplicated strings, clipped tables, deep links, and progress counts (`P3-06`, `P3-07`, `P3-08`, `P3-09`):**
   - **Intended outcome:** Clear, trustworthy navigation and plain Indonesian copy from unit lessons into `/alat-bantu` and `/kesiapan`.
   - **Direction:** Move the Jan 2024 manual page-51 errata note into `Referensi Pembina`, translate `"Sign-off Person"` and `"Worked Example"`, explain or remove `"FT + FP + FR"`, fix duplicated words on `/kesiapan`, widen the Disdik table in `MOD-01` Unit 4 Step 3, deep-link `/alat-bantu` cards from Step 4 buttons, and align `Topik Utama` counts across `/beranda` and `/belajar`.

### Priority 3: Optional Enhancements
5. **Refine onboarding UX, Step 3 footer clearance, and Step 1 visual vignettes (`P3-05`, `P3-10`):**
   - **Intended outcome:** Smooth scrolling/clicking ergonomics and stronger visual memorability in every unit.
   - **Direction:** Equalize option lengths in `Cek Awal`, keep `Lanjut →` visible without scrolling on `/mulai`, add bottom padding above the fixed footer in Step 3, and include small character or messy-sheet visuals on `Situasi Nyata` cards.

## I. Final Verdict
1. **Does the homepage work for this persona?** Yes, with one caveat: the pain-point framing, local character warmth, and practical promise work very well for busy adults, though greeting a brand-new user with `"Profil aktif tersimpan untuk Rahmi"` undermines the fresh first-time impression.
2. **Does the target learning module (Topic 1 + Topic 2 sample) work for this persona?** Partially. The real-world OPD scenarios and the `Coba Sakelar Aturan ROMANTIK` simulator are genuinely engaging, but most units still fall back into lecture-first sequencing (`Lanjut ke Cara yang Benar →`), keyword-matching sorting, pre-displayed `TEPAT` badges, and answer-key giveaways on wrong attempts.
3. **Would this persona realistically continue or complete the experience?** Yes, out of respect for the concise 5-to-10-minute pacing and immediately useful `Alat Kerja` templates, though an educator would feel disappointed that the interactive labs do not yet push learners to think as deeply as the stories deserve.
4. **What is the strongest aspect of the product?** Its respectful grounding in real Solok Selatan OPD workflows: authentic workplace stories, the interactive ROMANTIK rule simulator, offline-ready printable tools with NIK privacy guards, and a dignified 20 JP portfolio system free of childish point-chasing.
5. **What is the most important unresolved concern?** The gap between the product's promise of active, problem-based learning and the current `Praktik Langsung` execution, where pre-displayed verdicts, one-click presets, keyword-matching cards, and answer-revealing error feedback let learners finish labs without genuine diagnostic thinking.
