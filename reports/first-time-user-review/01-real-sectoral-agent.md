# First-Time User Review: The Real Sectoral Statistics Agent

## A. Review Metadata
- **Reviewer Persona:** Persona 1: The Real Sectoral Statistics Agent (OPD Agen Statistik Sektoral with low intrinsic interest in statistical theory and competing daily administrative duties)
- **Review Date:** 2026-12-04
- **Application URL:** `http://localhost:3000`
- **Review Scope:** Homepage (`http://localhost:3000`), transition from the homepage into learning, Class 0 (Kelas 0), all six steps of Class 0 (Langkah 1 through Langkah 6) experienced in sequence, navigation between screens and steps, all interactive controls/activities/feedback, and completion or exit states.
- **Browser Skill Used:** Vercel `agent-browser` CLI (version 0.43.0) via Microsoft Edge (`1440x900` primary desktop viewport, plus `390x844` mobile spot-check on the completed homepage and Step 1 Screen 1)
- **Execution Status:** Completed (all six steps of Class 0 finished in sequence; secondary navigation destinations linked from the homepage and completion states returned HTTP 404 pages)
- **Steps Successfully Reviewed:** Homepage, Class 0 Entry, Step 1 (Screens 1 to 5), Step 2 (Screens 1 to 5), Step 3 (Screens 1 to 6), Step 4 (Screens 1 to 6), Step 5 (Screens 1 to 6), Step 6 (Screens 1 to 6), Completion / Exit Experience, plus mobile spot-check (`390x844`)
- **Limitations Encountered:** Secondary navigation links (`Belajar`, `Semua Kelas`, `Pustaka`, `Peringkat`, `Saya: Rahmi`, and post-completion `Buka halaman Belajar`) all returned `404 | This page could not be found.`, so saved `Pustaka` reference cards and the earned `Melek Data` profile title could not be verified beyond their in-lesson messages. Also, the application opened already signed in as `Saya: Rahmi`, so first-time account setup or sign-in could not be experienced.

## B. Executive Summary
- **Initial impression:** Visually, PINTAR-STAT feels surprisingly light, modern, and clean. It does not look like a stiff government portal or a 50-slide bimtek PDF. However, the biggest words on the screen (`"PENGENALAN GSBPM & EKOSISTEM"`) immediately hit me with an unexplained statistical acronym, which made me hesitate before clicking in.
- **Whether the homepage works:** Only partially. The visual layout and primary button (`"Mulai Langkah 1"`) make starting obvious, and the Step 1 card title (`"KENAPA DATA TIDAK BISA LANGSUNG JADI?"`) feels relatable. However, the homepage fails to explain what PINTAR-STAT is for, what GSBPM means, why it will save me time in my office, or how long it will take. Clicking `"Semua Kelas"` to check the workload leads straight to a dead black 404 screen.
- **Whether this persona would realistically continue:** If I actually clicked `"Mulai Langkah 1"`, yes, I would likely keep going through most of Class 0 because each screen is short, concrete, and directly tied to real OPD headaches (inconsistent kecamatan definitions, merged Excel cells, scanned PDFs, duplicate rows). My highest drop-off risks would be right at the homepage (because of the unexplained `"GSBPM"` headline or hitting the 404 on `"Semua Kelas"`), and briefly in Step 3 Screen 3 when unexplained statistical jargon (`"Dummy Table"`, `"Menghitung Penimbang"`) forced me to guess.
- **Whether Class 0 delivers the expected experience:** Mostly yes inside the lessons themselves. Class 0 genuinely avoids feeling like a mandatory government diklat. Its best moments (fixing merged spreadsheet cells in Step 4 Screen 4, watching a broken bar chart snap into shape when cleaning a typo in Step 5 Screen 1, protecting citizen privacy in Step 5 Screen 2, and mapping daily desk tasks with the 8-phase compass in Step 6) feel practical and directly connected to real OPD office work in Solok Selatan.
- **The most significant overall concern:** Every single exit and follow-up promise breaks into a dead 404 screen (`P1-01`). Every step ends by telling me a handy summary card was saved to `Pustaka`, and Step 6 tells me my `"Melek Data"` title is now active in my profile. Yet when Class 0 ends, the homepage hides the Class 0 steps behind a single `"Buka halaman Belajar"` button that leads to a 404, and `Pustaka`, `Peringkat`, and `Saya: Rahmi` are also 404s. For a busy civil servant, investing 10 to 15 minutes only to end up trapped in dead links leaves a frustrating final impression.

## C. First-Time User Experience
Opening `http://localhost:3000` for the first time (`01-homepage-top.png`), my immediate visual reaction was relief: this looks crisp and lightweight, with clean line-art cards and zero walls of regulatory text. Almost immediately after that, though, my practical OPD instincts kicked in and asked three questions the screen did not answer: *What is GSBPM? Why do I need to learn this today? And how many minutes is this going to eat out of my workday?* The headline `"PENGENALAN GSBPM & EKOSISTEM"` and card 3's `"DUA JALUR: KOMPROMIN VS SURVEI"` both use insider terms I would not recognize cold. Curious to see how many total classes I was signing up for, I clicked `"Semua Kelas"` and got hit with a stark black `"404 | This page could not be found."` screen with no navigation bar (`05-semua-kelas.png`). In real office life, that single broken link would make many staff close the tab right away.

Out of curiosity, I also noticed Step 6's card (`"PEKERJAAN SAYA ADA DI FASE MANA?"`) looked dimmed and locked (dashed gray border), yet clicking it actually opened Step 6 directly (`P1-05`). I backed out to start properly from `"Mulai Langkah 1"`.

Once inside Step 1 (`06-step1-s1.png`), my skepticism faded quickly. Instead of lecturing me about laws or definitions, Screen 1 dropped me into a headache I recognize immediately: the boss asks for active Posyandu counts from three sub-districts, and each sub-district counted using different rules (`"Hitung yg buka & tutup"`, `"Hanya yg buka bulan ini"`, `"Tanpa catatan kriteria"`). I deliberately tried the shortcut busy staff often take (`"Langsung Jumlahkan"`), got a clear, non-preachy explanation of why the total would be invalid (`07-step1-s1-wrong.png`), and then saw all three numbers align cleanly once I placed `"Perencanaan Data"` first (`08-step1-s1-right.png`). By Screen 5 (`12-step1-s5.png`), when the app finally revealed that these four common-sense stages map to 8 phases called GSBPM, it actually made sense.

Momentum stayed strong through Step 2 (clarifying who does what between OPD, Diskominfo, and BPS) and the start of Step 3, where the `"METER SUMBER DAYA"` visual (`20-step3-s1-wrong.png`) gave me a genuine light-bulb moment: `"Kompromin"` is just compiling existing routine agency reports instead of wasting time and budget going door-to-door.

My biggest moment of mid-lesson friction hit right after that on Step 3 Screen 3 (`22-step3-s3.png`). Suddenly I was asked to flip switches for `"Kerangka Sampel"`, `"Dummy Table"`, and `"Menghitung Penimbang"` with zero explanation of what any of those mean. I turned off `"Dummy Table"` because it sounded like technical survey jargon, got told it was required (`23-step3-s3-wrong.png`), and only saw what `"Dummy Table"` actually meant (`"tabel rancangan isian"`) one screen later on Screen 4. A similar pop-quiz moment happened in Step 4 Screen 1 (`27-step4-s1.png`) and Screen 5 (`33-step4-s5.png`), where I had to pick between Phase 2 (`Perancangan`), Phase 3 (`Pembangunan`), and Phase 4 (`Pengumpulan`) before those distinctions were taught.

Despite those bumps, Steps 4, 5, and 6 also delivered the best moments of the entire app. Fixing merged cells and `"14 buah"` in the health facility spreadsheet (`31-step4-s4.png`, `32-step4-s4-fixed.png`), watching a distorted `0-420` bar chart snap into a clean `0-14` chart after removing a duplicate `Sangir` row and a `420` typo (`35-step5-s1.png`, `36-step5-s1-clean.png`), spotting why a count of `1` aid recipient in Pauh Duo risks exposing someone's identity (`37-step5-s2.png`), and comparing a useless scanned PDF against an open CSV (`38-step5-s3.png`) all felt genuinely useful for office work. Even Step 6's 8-phase compass (`43-step6-s1.png`, `46-step6-s5.png`) turned what could have been tedious memorization into a quick two-step mental shortcut (`Paruh Awal 1-4` vs. `Paruh Akhir 5-8`).

On the downside, Step 5 Screen 4 briefly startled me with a solid black loading box and a white `"R"` emblem (`39-step5-s4.png`) before showing a blurry dark-circle graphic (`40-step5-s4-after.png`). Between steps, finishing each step always kicked me back to the homepage (`13-step1-complete.png`) instead of letting me flow right into the next step. And on Step 6 Screen 6 (`47-step6-s6.png`), the final `"Selesai Kelas 0"` button sat below the desktop viewport fold.

The sharpest drop in satisfaction happened right after clicking `"Selesai Kelas 0"`. The homepage replaced my completed Class 0 list with `"SEMUA KELAS SUDAH SELESAI"` and one button: `"Buka halaman Belajar"` (`49-kelas0-complete-home.png`). Wanting to check the 6 cheat-sheet cards I had supposedly saved, I clicked `Pustaka` (`50-pustaka.png`), then `Saya: Rahmi`, then `Peringkat`, and already knew `/belajar` was broken. Every single one was a 404. After finishing everything asked of me, I had nowhere working left to go and could not even revisit the Class 0 steps from the homepage.

## D. Major Concerns

### [P1-01] Every secondary destination and post-completion path returns a dead 404 page, stranding users after Class 0

- **Severity:** Critical
- **Location:** Homepage (`Semua Kelas`, top nav `Belajar`, `Pustaka`, `Peringkat`, `Saya: Rahmi`), Step 1 to Step 6 completion banners (`Tersimpan ke Pustaka`, `gelar Melek Data kini aktif di profil`), and Post-Completion Homepage (`Buka halaman Belajar`)
- **Observed:** Clicking `"Semua Kelas"` on the homepage navigated to `/belajar` and rendered a black screen displaying `"404 | This page could not be found."` with no top navigation bar or return link (`05-semua-kelas.png`). Across Steps 1 through 6, every summary screen displayed a `"Tersimpan ke Pustaka"` badge and text promising future access (e.g., `"siap kamu buka lagi kapan saja di Pustaka"` in `12-step1-s5.png`), and Step 6 Screen 6 stated `"gelar Melek Data kini aktif di profil"`. After clicking `"Selesai Kelas 0"`, the homepage hid all Class 0 step cards and showed `"SEMUA KELAS SUDAH SELESAI"` with a single CTA button `"Buka halaman Belajar"` (`49-kelas0-complete-home.png`), which points to the broken `/belajar` route. Clicking `"Pustaka"` (`/pustaka`, `50-pustaka.png`), `"Saya: Rahmi"` (`/saya`), and `"Peringkat"` (`/peringkat`) each produced the same raw English 404 screen.
- **Expected / Needed:** Either working destinations for `Pustaka`, `Belajar`, `Saya`, and `Peringkat`, or if those sections are not ready yet, clear in-app placeholders/disabled states plus a way on the completed homepage to review Class 0 steps and actually view the saved summary cards.
- **Why It Matters (Persona Perspective):** As an OPD staff member who rarely has spare time, I will only trust a learning tool if it works reliably and gives me something I can reuse at my desk. Being promised six pocket reference cards in `Pustaka` and then hitting a black English error page makes the whole app feel unfinished and wastes my goodwill.
- **User / Learning Impact:** First-time visitors who click `"Semua Kelas"` or `"Belajar"` before starting may abandon immediately. Learners who finish all six steps cannot access any of their saved cheat sheets, verify their `"Melek Data"` badge, or even reopen Class 0 steps from the homepage.
- **Suggested Direction:** Keep completed Class 0 steps accessible on the homepage (or provide an inline `"Lihat Ringkasan Kelas 0"` / saved-cards drawer) so finishing Class 0 never becomes a dead end. Replace every unbuilt top-nav route (`/belajar`, `/pustaka`, `/peringkat`, `/saya`) with either the real view or a polite Bahasa Indonesia `"Segera Hadir"` screen inside the normal app layout so users never hit a raw black 404.
- **Confidence:** High
- **Evidence Basis:** Directly Observed (`05-semua-kelas.png`, `49-kelas0-complete-home.png`, `50-pustaka.png`, and browser navigation snapshots for `/saya` and `/peringkat`)

### [P1-02] Homepage leads with unexplained statistical jargon ("PENGENALAN GSBPM & EKOSISTEM") and omits practical motivation and time expectation

- **Severity:** Major
- **Location:** Homepage (`01-homepage-top.png`, `03-homepage-scrolled-steps.png`)
- **Observed:** The largest text on the homepage is `"KELAS 0"` and `"PENGENALAN GSBPM & EKOSISTEM"`, followed by `"Paham alur 8 fase GSBPM, peran OPD di ekosistem data, dan letak tugas harianmu."` The term `"GSBPM"` is not expanded or explained anywhere on the homepage, nor is `"KOMPROMIN"` on Step 3's card (`"DUA JALUR: KOMPROMIN VS SURVEI"`). There is no short statement explaining what practical office problem this class helps solve or how long each step takes (e.g., 2 to 3 minutes per step).
- **Expected / Needed:** A plain-Indonesian framing on first sight that tells a busy OPD employee: (1) what this helps me do better in my office (e.g., producing clean reports without repeated revisions or rejected submissions), (2) how quick each step is, and (3) plain language instead of raw acronyms on the front door.
- **Why It Matters (Persona Perspective):** I did not open this app because I love statistical frameworks; I opened it because sectoral data is part of my job duties. Seeing giant uppercase `"GSBPM"` and `"KOMPROMIN"` before I even click a button triggers the exact feeling of a dry, theoretical BPS seminar.
- **User / Learning Impact:** High risk of early disengagement right on the homepage, even though the actual Step 1 lesson inside is much more practical and approachable than the homepage makes it sound.
- **Suggested Direction:** Pair or lead the Class 0 headline with a concrete, everyday subtitle focused on office outcomes (for example, how OPD data goes from raw unit records to clean, accepted reports without rework) and add an honest time badge on the class summary or cards (such as `"~2 menit per langkah"`). Avoid introducing `"Kompromin"` unglossed on the Step 3 card title (for example, `"Dua Jalur Data: Rekap Rutin vs Survei"`).
- **Confidence:** High
- **Evidence Basis:** Directly Observed (`01-homepage-top.png`, `03-homepage-scrolled-steps.png`; subjective reaction grounded in Persona 1 profile)

### [P1-03] Step 3 Screen 3 tests learners on unexplained technical terms ("Dummy Table", "Menghitung Penimbang", "Kerangka Sampel") before defining them

- **Severity:** Major
- **Location:** Class 0 / Step 3 / Screen 3 (`22-step3-s3.png`, `23-step3-s3-wrong.png`) and Screen 4 (`24-step3-s4.png`)
- **Observed:** Screen 3 asks the learner to `"Matikan aktivitas yang tidak diperlukan pada jalur Kompromin, lalu klik Uji Jalur."` The six toggle cards show only bare titles with no subtitles or tooltips: `"1 Identifikasi Kebutuhan"`, `"2 Kerangka Sampel"`, `"3 Dummy Table"`, `"4 Pemilihan Sampel"`, `"5 Menghitung Penimbang"`, `"6 Pemeriksaan Data"`. None of `"Kerangka Sampel"`, `"Dummy Table"`, or `"Menghitung Penimbang"` appeared in Steps 1, 2, or Step 3 Screens 1 to 2. When I turned off `"Dummy Table"` along with the sampling items and tested the circuit, the feedback said `"Aktivitas Dummy Table tetap diperlukan pada Kompromin agar mutu rekap terjaga."` without clarifying what a Dummy Table is (`23-step3-s3-wrong.png`). The plain explanation `"Dummy Table (tabel rancangan isian)"` only appeared afterward on Screen 4 after solving that screen. `"Menghitung Penimbang"` was never explained in plain Indonesian anywhere in Step 3.
- **Expected / Needed:** A brief 4 to 7 word plain-Indonesian subtitle under each of the six switches (just like Step 1's buttons had helpful subtitles) so an ordinary OPD staff member understands what each activity means before deciding whether Kompromin needs it.
- **Why It Matters (Persona Perspective):** I am not a statistician. Words like `"Dummy Table"` (English jargon) and `"Penimbang"` (which in everyday Indonesian sounds like a weighing scale, not survey weighting) make me feel like the test assumes training I never received.
- **User / Learning Impact:** Forces non-specialist learners into blind trial-and-error switch flipping, undermining comprehension and making the activity feel arbitrary.
- **Suggested Direction:** Add a concise plain-language one-line description inside each of the six switch cards on Step 3 Screen 3 (for example, `"Dummy Table: rancangan bentuk tabel isian"`, `"Kerangka Sampel: daftar populasi untuk pilih sampel"`, `"Menghitung Penimbang: bobot hitung hasil sampel"`), and include the plain definition in the wrong-answer feedback if `"Dummy Table"` is turned off.
- **Confidence:** High
- **Evidence Basis:** Directly Observed (`22-step3-s3.png`, `23-step3-s3-wrong.png`, and Screen 4 snapshot)

### [P1-04] Step 4 quizzes learners on Phase 3 ("Pembangunan") and Phase 4 ("Pengumpulan") boundaries before teaching what those phases include

- **Severity:** Major
- **Location:** Class 0 / Step 4 / Screen 1 (`27-step4-s1.png`, `28-step4-s1-try.png`) and Screen 5 (`33-step4-s5.png`)
- **Observed:** On Step 4 Screen 1, before any of Phases 1 to 4 have been taught in detail, the learner is shown inconsistent form entries (`"12 ruang"`, `"dua belas"`, `"[Kosong]"`) and asked to tap the missed phase among four bare labels (`"1. Identifikasi Kebutuhan"`, `"2. Perancangan"`, `"3. Pembangunan"`, `"4. Pengumpulan"`). Tapping `"2. Perancangan"` returned an error message explaining `"Fase 2 menetapkan rancangan konsep di atas kertas, tetapi masalah format isian ini lolos karena formulir belum diuji coba."` (`28-step4-s1-try.png`). Step 4 then walked through Phase 1 (Screen 2), Phase 2 (Screen 3), and Phase 3 (Screen 4), but skipped giving Phase 4 (`Pengumpulan`) its own interactive learning screen. On Screen 5 Kasus 1, the learner was then quizzed on `"Petugas lapangan berbeda cara menafsirkan pertanyaan saat pengumpulan berjalan."` where the expected root cause was `"4. Pengumpulan"` (`"Pelatihan untuk menyamakan persepsi petugas merupakan bagian dari Fase 4 (Pengumpulan)"`), even though officer training had never been mentioned in earlier screens.
- **Expected / Needed:** Either brief 1-line hints under the four phase buttons on Screen 1 (or framing Screen 1 explicitly as a warm-up guess), and at least one short interactive moment covering Phase 4 (`Pengumpulan`, including briefing/training officers) before quizzing on it in Screen 5.
- **Why It Matters (Persona Perspective):** To a normal office worker, "bad form format" sounds just as much like `Perancangan` (designing the form) as `Pembangunan` (building/testing it), and "officers interpret questions differently" sounds just as much like unclear `Perancangan` as missing officer training in `Pengumpulan`. Getting marked wrong on rules I was never shown feels like an unfair test.
- **User / Learning Impact:** Causes unnecessary guessing and mild frustration, weakening confidence in the distinction between Phases 2, 3, and 4 before Step 6's final compass mapping.
- **Suggested Direction:** In Step 4 Screen 1, add concise 2 to 4 word cues under each phase button or show a quick visual cue on the form preview (for example, `"Belum pernah diuji coba"`). Before Screen 5's diagnosis quiz, include a short interactive beat for Phase 4 (`Pengumpulan`) showing officer briefing/training so Kasus 1 tests something the learner actually saw.
- **Confidence:** High
- **Evidence Basis:** Directly Observed (`27-step4-s1.png`, `28-step4-s1-try.png`, `33-step4-s5.png`, and Step 4 Screens 2 to 5 snapshots)

## E. Minor Concerns

### [P1-05] Visually locked ("Belum terbuka") step cards on the homepage are actually clickable and open later steps directly

- **Severity:** Minor
- **Location:** Homepage (`01-homepage-top.png`, `03-homepage-scrolled-steps.png`) transitioning to `/belajar/kelas-0/langkah-6`
- **Observed:** On initial visit (`0 dari 6 Langkah selesai`), Langkah 2 through Langkah 6 are styled with muted gray badges, faded illustrations, dashed borders, and accessible labels reading `"(Belum terbuka)"`. However, clicking the Langkah 6 card (`"PEKERJAAN SAYA ADA DI FASE MANA?"`) navigated directly to `/belajar/kelas-0/langkah-6`, landing immediately on an interactive `"Paruh Awal (Fase 1-4)"` vs. `"Paruh Akhir (Fase 5-8)"` quiz before any prerequisite concepts were learned.
- **Expected / Needed:** Visual state and click behavior should match: either prevent opening locked steps (with a brief inline prompt pointing to the active step) or style all steps clearly as open-access if free jumping is intended.
- **Why It Matters (Persona Perspective):** A busy user naturally looks for the most practical title (`"Pekerjaan Saya Ada di Fase Mana?"`) and may click it out of habit. Landing straight in Step 6 without knowing what Phases 1 to 8 are creates instant confusion, while the gray dashed style misleads users who actually want to review or browse.
- **User / Learning Impact:** Minor disorientation if clicked early, and inconsistent affordance cues on the homepage.
- **Suggested Direction:** Decide whether steps are strictly sequential or freely browsable. If sequential, disable navigation on `Belum terbuka` cards and show a short toast/helper message (`"Selesaikan Langkah 1 dulu untuk membuka langkah ini"`). If freely browsable, remove the locked styling and `"(Belum terbuka)"` label.
- **Confidence:** High
- **Evidence Basis:** Directly Observed (`01-homepage-top.png`, `03-homepage-scrolled-steps.png`, and navigation snapshot of `/belajar/kelas-0/langkah-6`)

### [P1-06] Step 5 Screen 4 shows a harsh black loading rectangle with an unfamiliar logo and a less legible cycle diagram

- **Severity:** Minor
- **Location:** Class 0 / Step 5 / Screen 4 (`39-step5-s4.png`, `40-step5-s4-after.png`)
- **Observed:** When Step 5 Screen 4 opened, the central diagram box rendered as a solid black rectangle with a small white stylized `"R"` emblem in the center and five floating pill labels around the dark void (`39-step5-s4.png`). After clicking `"Aktifkan"` and `"Putar ke Tahun 2"`, the graphic resolved into dark circles arranged around a white ring (`40-step5-s4-after.png`), but the floating phase labels (`"Fase 5"`, `"Fase 6"`, `"Fase 7"`, `"Fase 8 Evaluasi"`) sat far from the dots with no visible directional arrows showing how the cycle flows back to `"Tahun 2: Fase 1"`.
- **Expected / Needed:** A clean, immediately visible cycle diagram consistent with the crisp visual style of Steps 1 through 4 and Step 6, with clear directional arrows connecting Phase 5 -> 6 -> 7 -> 8 -> Year 2 Phase 1.
- **Why It Matters (Persona Perspective):** Seeing a sudden black box with an unfamiliar `"R"` logo made me pause and wonder if the page had broken on my browser. Even after it loaded, I had to rely on the green status bar text rather than the graphic to understand what changed.
- **User / Learning Impact:** Brief visual confusion and a noticeable dip in polish compared to the strong interactive visuals elsewhere in Step 5.
- **Suggested Direction:** Replace the dark loading placeholder with a light neutral skeleton matching the card background, and refine the cycle visual on Step 5 Screen 4 so labels sit next to clearly connected nodes with visible directional arrows.
- **Confidence:** High
- **Evidence Basis:** Directly Observed (`39-step5-s4.png`, `40-step5-s4-after.png`)

### [P1-07] Finishing each step always redirects back to the homepage, and Step 6's final finish button sits below the desktop fold

- **Severity:** Minor
- **Location:** End screens of Steps 1 to 5 (`12-step1-s5.png`, `13-step1-complete.png`, `18-step2-s5.png`, `26-step3-s6.png`, `34-step4-s6.png`, `42-step5-s6.png`) and Step 6 Screen 6 (`47-step6-s6.png`)
- **Observed:** Clicking `"Selesai Langkah 1"` through `"Selesai Langkah 5"` always redirected back to the homepage (`/`), requiring the learner to wait for the homepage to reload and then click `"Lanjut Langkah N"` to continue. On Step 6 Screen 6 at `1440x900` desktop viewport (`47-step6-s6.png`), the combined compass, 4-stage grid, `"MELEK DATA"` banner, and `"Tersimpan ke Pustaka"` card pushed the final `"Selesai Kelas 0"` status bar completely below the viewport fold.
- **Expected / Needed:** A direct `"Lanjut ke Langkah Berikutnya"` action (alongside an optional `"Kembali ke Beranda"` link) at the end of Steps 1 to 5, and a compact final summary layout on Step 6 Screen 6 so the `"Selesai Kelas 0"` button is visible without scrolling on a standard laptop/desktop screen.
- **Why It Matters (Persona Perspective):** When I carve out 10 minutes between office tasks to knock out Class 0, getting bounced back to the homepage five separate times feels like unnecessary extra clicks. And on the final screen, not seeing a clear finish button immediately above the fold can make a rushed user click `< Beranda` at the top left by mistake, losing completion of Step 6.
- **User / Learning Impact:** Repeated flow interruptions between steps and risk of accidental early exit on Step 6 Screen 6 before clicking `"Selesai Kelas 0"`.
- **Suggested Direction:** Offer `"Lanjut Langkah Berikutnya"` directly on the completion bar of Steps 1 to 5 (with `"Beranda"` remaining in the header for users who want to stop), and tighten vertical spacing on Step 6 Screen 6 so `"Selesai Kelas 0"` is immediately visible on `1440x900` screens.
- **Confidence:** High
- **Evidence Basis:** Directly Observed (`13-step1-complete.png`, `47-step6-s6.png`, and step transition flows)

### [P1-08] Several activities use giveaway wording or repeat prior steps, while bureaucratic terms ("metadata", "ROMANTIK", "Forum SDI") appear without early plain-language glosses

- **Severity:** Minor
- **Location:** Step 1 Screen 3 (`10-step1-s3.png`), Step 2 Screens 1, 2, 4, 5 (`14-step2-s1.png`, `15-step2-s2.png`, `17-step2-s4.png`, `18-step2-s5.png`), Step 4 Screen 3 (`30-step4-s3.png`), Step 5 Screen 4 (`39-step5-s4.png`), plus minor copy glitches on Step 1 Screens 1 and 5 (`08-step1-s1-right.png`, `12-step1-s5.png`)
- **Observed:** Several interactions require almost no real thought because the answer is echoed verbatim or repeated:
  - Step 1 Screen 3 asks the learner to reassemble the exact same 4-stage sequence for `"35 Posyandu aktif"` just built across Screens 1 and 2 (`10-step1-s3.png`).
  - Step 2 Screen 1 asks which file is ready for a leadership meeting, and the correct card literally includes `"Siap dibaca langsung untuk keputusan rapat"` (`14-step2-s1.png`).
  - Step 2 Screen 2 and Screen 4 reuse near-identical phrases between target stations and task cards (e.g., `"Memeriksa kesesuaian & rilis Portal SDI"` matched to `"Periksa Kesesuaian & Rilis Portal"`, `15-step2-s2.png`; `"Tugas pokok instansi daerah"` matched to `"Tugas pokok Dinas Kesehatan"`, `17-step2-s4.png`).
  - Step 4 Screen 3 (`30-step4-s3.png`) and Step 5 Screen 4 (`39-step5-s4.png`) use binary switches where turning off `"Belum baku"` / `"Lewati"` is an automatic guess.
  - Conversely, bureaucratic terms appear before being made concrete: `"metadata"` appears repeatedly in Step 2 (`15-step2-s2.png`, `18-step2-s5.png`) but is only illustrated concretely in Step 5 Screen 3 (`"definisi variabel, sumber, dan jadwal rilis"`), while `"Forum SDI"`, `"Daftar Data"`, and `"ROMANTIK"` are never glossed in plain language.
  - Minor text polish details also appear: `"Seragam Definisi seragam"` repeats the word inside one pill (`08-step1-s1-right.png`), and raw ASCII `"->"` arrows appear in `"PETA 4 TAHAP SDI -> 8 FASE GSBPM"` (`12-step1-s5.png`) and Step 2 Screen 2.
- **Expected / Needed:** Short, realistic choices that do not give the answer away word-for-word, fresh scenarios instead of re-clicking the same example, and a 3 to 5 word plain-Indonesian gloss the first time terms like `"metadata"` or `"ROMANTIK"` appear.
- **Why It Matters (Persona Perspective):** I appreciate that the app does not make things needlessly difficult, because I do not want to get stuck. Still, matching identical phrases or flipping an obviously bad `"Lewati"` toggle briefly feels like ticking boxes in mandatory online civil-service training, while unglossed acronyms remind me of BPS bureaucracy.
- **User / Learning Impact:** Mild reduction in engagement on overly obvious screens, and slight cognitive friction when encountering `"metadata"` or `"ROMANTIK"` for the first time.
- **Suggested Direction:** Remove verbatim giveaway lines from Step 2 Screen 1 (`"Siap dibaca langsung untuk keputusan rapat"`) and rephrase task cards in Step 2 Screens 2 and 4 into concrete desk actions rather than copying the station descriptions. Use a new OPD example on Step 1 Screen 3 (e.g., school or road data) instead of repeating Posyandu. Add one-line plain-language glosses on first appearance of `"metadata"` (Step 2 Screen 2) and `"ROMANTIK"` (Step 4 Screen 3), and replace raw `"->"` text with a clean arrow symbol.
- **Confidence:** High
- **Evidence Basis:** Directly Observed (`08-step1-s1-right.png`, `10-step1-s3.png`, `12-step1-s5.png`, `14-step2-s1.png`, `15-step2-s2.png`, `17-step2-s4.png`, `18-step2-s5.png`, `30-step4-s3.png`)

### [P1-09] Pre-signed-in identity ("Saya: Rahmi") and monthly leaderboard countdown lack visible context or scoring feedback

- **Severity:** Observation / Enhancement
- **Location:** Top navigation bar across Homepage (`01-homepage-top.png`, `04-homepage-bell.png`, `49-kelas0-complete-home.png`)
- **Observed:** Opening the application immediately displayed an `"R"` avatar labeled `"Saya: Rahmi"` and a notification bell with a green indicator dot. Clicking the bell opened `"Periode Desember: Sisa 28 hari sebelum peringkat bulanan diarsipkan."` (`04-homepage-bell.png`). Completing all six steps of Class 0 added a small emblem onto the `"R"` avatar (`49-kelas0-complete-home.png`), but at no point during or after any step did the UI show points earned, rank movement, or how the monthly leaderboard works (and both `/saya` and `/peringkat` returned 404).
- **Expected / Needed:** Either hide the monthly ranking bell countdown until the leaderboard and scoring feedback are active, or briefly show what completing a step contributes so the green notification dot does not create false urgency.
- **Why It Matters (Persona Perspective):** When I see a green notification dot on a bell icon in a work app, I assume there is a deadline or pending task from my supervisor. Discovering it is just a 28-day monthly ranking countdown with no visible points or working leaderboard page feels like unnecessary noise.
- **User / Learning Impact:** Minor distraction on arrival; no negative effect on lesson completion, though clearer alignment between progress and rewards would make finishing steps feel more tangible.
- **Suggested Direction:** Remove the active green notification dot from passive period-countdown info unless there is an actual action item, and connect step completion to visible feedback once the ranking and profile pages are live.
- **Confidence:** Medium
- **Evidence Basis:** Directly Observed (`01-homepage-top.png`, `04-homepage-bell.png`, `49-kelas0-complete-home.png`; note that pre-signed-in `"Rahmi"` state may be intentional for local review preview)

## F. Step-by-Step Experience

### Homepage
- **What was experienced:** Opened `http://localhost:3000` at `1440x900` (`01-homepage-top.png`), inspected the top navigation (`Beranda`, `Belajar`, `Pustaka`, `Peringkat`, notification bell, `Saya: Rahmi`), scrolled the right-hand step list down via the circular down-arrow button (`03-homepage-scrolled-steps.png`), opened the notification bell popover (`04-homepage-bell.png`), and tested `"Semua Kelas"` (`05-semua-kelas.png`). Also spot-checked `390x844` mobile layout (`52-mobile-home-complete.png`).
- **Notable findings:** `P1-01` (`Semua Kelas` / `/belajar` returns 404), `P1-02` (unexplained `"GSBPM"` and `"KOMPROMIN"` jargon, missing purpose and time estimate), `P1-05` (dimmed `Belum terbuka` cards are actually clickable), `P1-09` (bell green dot leads to passive ranking countdown).
- **Positive observations:** Clean, uncluttered layout that immediately avoids looking like a boring government PDF portal. The 6-segment progress bar clearly updates after Step 1 (`13-step1-complete.png`, black for completed, lime green for active), and the mobile layout (`52-mobile-home-complete.png`) adapts cleanly with a bottom tab bar and zero overflow.

### Class 0 Entry (Transition from Homepage)
- **What was experienced:** Clicked `"Mulai Langkah 1"` from the homepage (`01-homepage-top.png`), transitioning into `/belajar/kelas-0/langkah-1` (`06-step1-s1.png`).
- **Notable findings:** None beyond the homepage framing (`P1-02`). Entry itself was unmistakable and fast.
- **Positive observations:** Zero onboarding modals, zero long intro walls of text; one click drops you straight into an interactive office scenario.

### Step 1 (`Kenapa Data Tidak Bisa Langsung Jadi?`)
- **What was experienced:** Completed all 5 screens (`06-step1-s1.png` through `12-step1-s5.png`). Deliberately tested the wrong choice (`"Langsung Jumlahkan"`) on Screen 1 to inspect error feedback (`07-step1-s1-wrong.png`), built the 2-stage and 4-stage workflows on Screens 1 to 3, diagnosed two OPD cases on Screen 4 (`11-step1-s4.png`), tapped Phase 1 on the interactive 4-stage-to-8-phase map on Screen 5 (`12-step1-s5.png`), and clicked `"Selesai Langkah 1"` (`13-step1-complete.png`). Also spot-checked Screen 1 on `390x844` mobile (`51-mobile-step1.png`).
- **Notable findings:** `P1-07` (bounces back to homepage on completion), `P1-08` (Screen 3 repeats the exact Posyandu workflow just built on Screens 1 to 2; minor `"Seragam Definisi seragam"` and `"->"` copy glitches).
- **Positive observations:** Outstanding opening hook. Starting from a realistic Posyandu reporting conflict across three sub-districts and revealing `"GSBPM"` only on Screen 5 after the learner builds intuition is exactly how reluctant OPD staff should be taught. Mobile layout (`51-mobile-step1.png`) is clean and readable.

### Step 2 (`Siapa Bermain di Panggung Data?`)
- **What was experienced:** Completed all 5 screens (`14-step2-s1.png` through `18-step2-s5.png`): choosing a meeting-ready report vs. raw records (Screen 1), assigning tasks to OPD/Diskominfo/BPS (Screen 2), routing 3 coordination requests from Dinas Pendidikan, Dinas PUPR, and Dinas Kesehatan (Screen 3), sorting 4 examples into Statistik Dasar/Sektoral/Khusus (Screen 4), and reviewing the interactive 3-actor map (Screen 5).
- **Notable findings:** `P1-07` (homepage bounce), `P1-08` (verbatim phrase giveaways on Screens 1, 2, and 4; unglossed `"metadata"`, `"Forum SDI"`, `"Daftar Data"`). Also noticed a small interaction quirk on Screen 4: clicking the body of a bucket that already holds an item can accidentally pop the placed item out if the user misses the `"+ Tambahkan ke ..."` button.
- **Positive observations:** Directly answers a real OPD confusion ("What is my job vs. Diskominfo vs. BPS?") without citing dry statutory articles. Local Solok Selatan sub-district names (`Kec. Sangir`, `Kec. KPGD`, `Kec. Pauh Duo`) make examples feel authentic, and the auto-selecting tap-to-place mechanic on Screens 2 and 4 is fast and effortless.

### Step 3 (`Dua Jalur: Kompromin vs Survei`)
- **What was experienced:** Completed all 6 screens (`19-step3-s1.png` through `26-step3-s6.png`): testing both the wasteful door-to-door option (`20-step3-s1-wrong.png`) and the routine Puskesmas report option on Screen 1, testing the tourism cancellation survey on Screen 2 (`21-step3-s2.png`), toggling the 6-activity circuit on Screen 3 including a realistic mistake turning off `"Dummy Table"` (`22-step3-s3.png`, `23-step3-s3-wrong.png`), spotting the 40-question interview error on Screen 4 (`24-step3-s4.png`), routing 3 OPD data requests on Screen 5 (`25-step3-s5.png`), and reviewing the comparison tabs on Screen 6 (`26-step3-s6.png`).
- **Notable findings:** `P1-03` (Screen 3 tests `"Dummy Table"`, `"Menghitung Penimbang"`, and `"Kerangka Sampel"` with zero explanation, only defining `"Dummy Table"` one screen later on Screen 4), `P1-07` (homepage bounce).
- **Positive observations:** Screen 1's `"METER SUMBER DAYA"` (`Waktu`, `Biaya`, `Duplikasi Kerja`) is a standout teaching moment that makes `"Kompromin"` click instantly in practical budget and workload terms. Screen 4's `"Dokumen Rencana"` error-spotting interaction is crisp and realistic.

### Step 4 (`Paruh Awal Peta: Sebelum Data Dikumpulkan (Fase 1-4)`)
- **What was experienced:** Completed all 6 screens (`27-step4-s1.png` through `34-step4-s6.png`): diagnosing inconsistent form entries on Screen 1 (testing `"2. Perancangan"` first before `"3. Pembangunan"`, `28-step4-s1-try.png`), inspecting a Rp 45 million redundant school survey proposal on Screen 2 (`29-step4-s2.png`), toggling Phase 2 design gates on Screen 3 (`30-step4-s3.png`), fixing 2 problematic spreadsheet cells on Screen 4 (`31-step4-s4.png`, `32-step4-s4-fixed.png`), diagnosing 2 field cases on Screen 5 (`33-step4-s5.png`), and reviewing the Phase 1 to 4 summary on Screen 6 (`34-step4-s6.png`).
- **Notable findings:** `P1-04` (Screen 1 and Screen 5 quiz Phase 3 and Phase 4 distinctions before teaching them), `P1-07` (homepage bounce), `P1-08` (binary switches on Screen 3 feel obvious; `"ROMANTIK"` appears without plain-Indonesian expansion).
- **Positive observations:** Screen 4's spreadsheet template fix (`Jumlah & Satuan` merged header and `"14 buah"` splitting cleanly into `Jumlah: 14 | Satuan: unit`) is one of the strongest screens in the entire product. Screen 2's `"Rp 45 juta"` / `"Dapodik dan BPS"` scenario speaks directly to real government budget realities.

### Step 5 (`Paruh Akhir Peta: Dari Angka Mentah ke Siklus Baru (Fase 5-8)`)
- **What was experienced:** Completed all 6 screens (`35-step5-s1.png` through `42-step5-s6.png`): cleaning 2 broken rows in the Posyandu table while watching the live bar chart rescale (`35-step5-s1.png`, `36-step5-s1-clean.png`), protecting citizen privacy in a small-count aid table on Screen 2 (`37-step5-s2.png`), testing Excel usability and metadata on a scanned PDF vs. CSV on Screen 3 (`38-step5-s3.png`), toggling the Evaluation bridge to Year 2 on Screen 4 (`39-step5-s4.png`, `40-step5-s4-after.png`), diagnosing 2 late-phase cases on Screen 5 (`41-step5-s5.png`), and reviewing the Phase 5 to 8 cycle on Screen 6 (`42-step5-s6.png`).
- **Notable findings:** `P1-06` (Screen 4 black `"R"` loading box and abstract dark-circle visual), `P1-07` (homepage bounce), `P1-08` (Screen 4's `"Lewati"` vs. `"Aktifkan"` choice is overly obvious).
- **Positive observations:** Screens 1, 2, and 3 are peak PINTAR-STAT. Watching the live bar chart recover from a `420` outlier, seeing why `Pauh Duo: 1` needs small-cell merging before introducing the term `"disclosure control"`, and testing PDF scan vs. CSV with concrete metadata (`definisi variabel, sumber, dan jadwal rilis`) all deliver genuine, practical office skills.

### Step 6 (`Pekerjaan Saya Ada di Fase Mana?`)
- **What was experienced:** Completed all 6 screens (`43-step6-s1.png` through `47-step6-s6.png`): practicing the 2-step compass shortcut (`Paruh Awal` vs. `Paruh Akhir` -> exact phase) on Screen 1, placing 3 daily desk tasks across Screens 2 to 4 (`44-step6-s2.png`, `45-step6-s4.png`), placing 2 tasks on the full 8-phase compass on Screen 5 (`46-step6-s5.png`), reviewing the `"Kompas Pustaka 8 Fase"` and `"MELEK DATA"` badge card on Screen 6 (`47-step6-s6.png`), scrolling down, and clicking `"Selesai Kelas 0"`.
- **Notable findings:** `P1-07` (`"Selesai Kelas 0"` button pushed below the `1440x900` desktop viewport fold on Screen 6).
- **Positive observations:** The 8-phase compass is an excellent wrap-up tool. Breaking 8 phases into `"Atas 1-4 | Bawah 5-8"` gives a busy OPD worker a real mental shortcut that sticks without rote memorization, and every task card sounds like actual daily desk work.

### Completion / Exit Experience
- **What was experienced:** Clicked `"Selesai Kelas 0"` on Step 6 Screen 6, landed back on the homepage (`49-kelas0-complete-home.png`), and followed the available post-completion links (`Buka halaman Belajar` / `/belajar`, `Pustaka` / `/pustaka` `50-pustaka.png`, `Saya: Rahmi` / `/saya`, and `Peringkat` / `/peringkat`).
- **Notable findings:** `P1-01` (complete dead end: Class 0 cards disappear from the homepage, and every available button and top-nav link leads to a raw 404 screen), `P1-09` (new avatar emblem appears on `"R"`, but `/saya` is 404 so the earned `"Melek Data"` badge cannot be viewed).
- **Positive observations:** The completion state on Step 6 Screen 6 itself (`MELEK DATA` emblem and clear summary quote) feels respectful and earned before the redirect drops the user onto the dead-end homepage.

## G. Positive Findings
1. **Does not feel like mandatory government diklat:** Every lesson replaces long paragraphs and legal citations with 1-sentence prompts and quick interactive decisions. I never once had to skim a wall of text.
2. **Real Solok Selatan OPD scenarios create immediate relevance:** Using Puskesmas Posyandu counts, Dapodik school rooms, Dinas PUPR road reports, tourism surveys in Solok Selatan, and actual local sub-district names (`Sangir`, `Sungai Pagu`, `Pauh Duo`, `KPGD`) makes the content feel built for our actual offices rather than copied from a national textbook.
3. **Hands-on "fix the office mess" interactions genuinely stick:** Step 1 Screen 1 (aligning mismatched definitions), Step 3 Screen 1 (`METER SUMBER DAYA` comparing Kompromin vs. door-to-door), Step 4 Screen 4 (fixing merged Excel headers and `"14 buah"`), Step 5 Screen 1 (live bar chart snapping from `0-420` to `0-14`), Step 5 Screen 2 (protecting a single aid recipient's privacy), and Step 5 Screen 3 (testing PDF scan vs. CSV) all produced genuine "oh, that makes total sense for my work" moments.
4. **Concept-first reveals work far better than upfront definitions:** When PINTAR-STAT shows the concrete office problem first and names the statistical concept afterward (like GSBPM in Step 1 Screen 5, Kompromin in Step 3 Screen 1, and disclosure control in Step 5 Screen 2), even someone uninterested in statistics understands it effortlessly.
5. **Fast, low-friction interaction patterns:** Tap-to-place with auto-selection (Step 2), direct cell/row tapping (Steps 4 and 5), and the 2-step compass narrowing (Step 6) work cleanly without finicky drag-and-drop or slow animations, and the mobile viewport spot-check (`390x844`) stayed clean and readable.

## H. Recommendations

### Priority 1: Necessary Fixes
1. **Eliminate all 404 dead ends and preserve access to Class 0 after completion** *(Addresses `P1-01`)*
   - **Intended outcome:** A learner who clicks `"Semua Kelas"`, finishes Class 0, or opens `Pustaka` to read their six saved cards never hits a raw English 404 screen and can always review completed steps and saved reference summaries.
   - **Actionable direction:** Keep the Class 0 step list visible (or collapsible) on the homepage after completion alongside a clear `"Kelas 0 Selesai"` banner, and replace unbuilt routes (`/belajar`, `/pustaka`, `/peringkat`, `/saya`) with working views (starting with `Pustaka` so the six promised cards are genuinely readable) or clean in-app `"Segera Hadir"` pages with working navigation.
2. **Add plain-language cues before quizzing unfamiliar technical terms and phase distinctions** *(Addresses `P1-03`, `P1-04`)*
   - **Intended outcome:** Non-statistician OPD agents can reason through Step 3 Screen 3 and Step 4 Screens 1 and 5 based on understanding rather than blind trial-and-error guessing.
   - **Actionable direction:** Add short plain-Indonesian subtitles inside each switch card on Step 3 Screen 3 (`Dummy Table`, `Kerangka Sampel`, `Menghitung Penimbang`), give concise phase cues or warm-up framing on Step 4 Screen 1, and add a brief interactive moment explaining Phase 4 (`Pengumpulan`, including officer briefing) before quizzing on it in Step 4 Screen 5.

### Priority 2: High-Value Improvements
3. **Reframe the homepage in everyday OPD terms with a clear time expectation** *(Addresses `P1-02`)*
   - **Intended outcome:** A time-constrained civil servant immediately sees why Class 0 helps their daily office work and how little time it takes, instead of bouncing at unexplained `"GSBPM"` and `"KOMPROMIN"` jargon.
   - **Actionable direction:** Add a plain-language benefit line and estimated duration (`"~15 menit total · 6 langkah singkat"`) under the Class 0 heading, explain GSBPM briefly on first mention (or lead with the everyday benefit first), and soften Step 3's card title (`"Dua Jalur Data: Rekap Rutin vs Survei"`).
4. **Smooth out step-to-step flow and fix Step 6's final button placement** *(Addresses `P1-07`, `P1-05`)*
   - **Intended outcome:** Learners can finish Class 0 in one uninterrupted sitting without unnecessary homepage detours, never miss the final `"Selesai Kelas 0"` button, and experience consistent step-locking rules.
   - **Actionable direction:** Add a direct `"Lanjut Langkah Berikutnya"` button on the final screen of Steps 1 to 5, tighten Step 6 Screen 6 vertical spacing so `"Selesai Kelas 0"` sits above the fold at `1440x900`, and make homepage card clickability match the visual locked/unlocked styling.
5. **Polish Step 5 Screen 4's cycle visual and loading state** *(Addresses `P1-06`)*
   - **Intended outcome:** Step 5 Screen 4 matches the clarity and visual trustworthiness of the rest of the module without flashing a black third-party emblem box.
   - **Actionable direction:** Replace the dark loading placeholder with a light in-palette placeholder and add clear directional arrows tying each phase label to its node on the cycle diagram.

### Priority 3: Optional Enhancements
6. **Tighten overly obvious questions and gloss remaining bureaucratic terms on first use** *(Addresses `P1-08`)*
   - **Intended outcome:** Every screen feels purposeful rather than like box-ticking, and terms like `"metadata"` and `"ROMANTIK"` never intimidate first-time users.
   - **Actionable direction:** Swap Step 1 Screen 3 to a fresh OPD dataset, remove verbatim giveaway wording in Step 2 Screens 1, 2, and 4, add short plain-Indonesian glosses on first use of `"metadata"` and `"ROMANTIK"`, and clean up minor copy details (`"Seragam Definisi seragam"`, ASCII `"->"`).
7. **Align the notification bell and profile indicator with visible learner progress** *(Addresses `P1-09`)*
   - **Intended outcome:** Top-bar badges signal real learner actions rather than passive countdowns disconnected from step completion.
   - **Actionable direction:** Remove the active green dot from the passive monthly-period popover and connect step completions to visible profile/ranking feedback once those pages launch.

## I. Final Verdict
1. **Does the homepage work for this persona?**
   **Partially, with real drop-off risk.** Visually it is clean and welcoming, and starting Step 1 is obvious. However, leading with giant unexplained `"GSBPM"` jargon, omitting any time estimate or practical "what's in it for my office" pitch, and linking `"Semua Kelas"` to a dead black 404 screen could easily make a busy OPD staff member close the tab before seeing how good the lessons actually are.
2. **Does Class 0 work for this persona?**
   **Yes, surprisingly well inside the six steps.** Once inside, Class 0 avoids dry government training habits and teaches genuinely useful office habits (checking existing data before running surveys, fixing messy Excel templates, spotting duplicates and typos, protecting citizen privacy in small tables, releasing open CSVs instead of PDF scans). Only two mid-lesson jargon/quiz bumps (Step 3 Screen 3 and Step 4 Screens 1 and 5) and Step 5 Screen 4's awkward loading visual pull it back.
3. **Would this persona realistically continue or complete the experience?**
   **Yes, if I get past the homepage, I would realistically finish all six steps in one sitting** because each step moves fast and feels relevant to real office work. However, **I would not trust or revisit the app afterward** until `Pustaka` and the post-completion homepage actually work, because right now finishing Class 0 dumps me into dead 404 links.
4. **What is the strongest aspect of the product?**
   **Its concrete, zero-fluff interactive simulations grounded in real Solok Selatan OPD desk problems** (especially Step 1's Posyandu definition mismatch, Step 3's Kompromin resource meter, Step 4's merged-cell Excel cleanup, Step 5's live rescaling bar chart and privacy-protection table, and Step 6's 8-phase compass). They make statistical habits feel like everyday common sense rather than theory.
5. **What is the most important unresolved concern?**
   **The broken 404 destinations (`Pustaka`, `Belajar`, `Saya`, `Peringkat`) and post-completion dead-end homepage (`P1-01`).** Promising saved reference cards on every single step and a `"Melek Data"` badge at the end, then stranding the user on raw 404 error screens with no way to revisit Class 0, undermines the credibility of an otherwise genuinely effective learning module.
