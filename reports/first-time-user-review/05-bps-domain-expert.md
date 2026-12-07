# First-Time User Review: The BPS Domain Expert

## A. Review Metadata
- **Reviewer Persona:** The BPS Domain Expert (Reviewer 5)
- **Review Date:** 2026-12-08
- **Application URL:** `http://localhost:3000`
- **Review Scope:** Landing Page (`/`), Onboarding (`/mulai`), Beranda (`/beranda`), Learning Map (`/belajar`), Topic 1 (`MOD-01`: Perencanaan & Standar Data, all 4 units in sequence including visual interactive cues, exploratory/wrong answers before solving, and interactive labs), one sample unit in Topic 2 (`MOD-02` Unit 1), Job Aids (`/alat-bantu`), Team Readiness (`/kesiapan`), and Profile (`/saya`)
- **Browser Skill Used:** Vercel `agent-browser` CLI (version `0.43.0`) via Microsoft Edge (`C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe`), isolated session `ftur-05-bps`
- **Execution Status:** Completed
- **Steps Successfully Reviewed:** Landing Page (`/`), Onboarding (`/mulai` Steps 1-3 + Result), Beranda (`/beranda`), Learning Map (`/belajar`), Topic 1 (`MOD-01` Units 1, 2, 3, and 4 across all 4 sub-steps each + Topic Completion), Topic 2 sample (`MOD-02` Unit 1 across all 4 sub-steps), Job Aids (`/alat-bantu` including `Kartu Serah Terima`, `Formulir 5 Komponen Standar Data`, `Paket Dokumen Kerja Nyata 20 JP`, and `Referensi 38 Indikator EPSS`), Team Readiness (`/kesiapan`), Profile (`/saya`), and Mobile `390x844` spot-check (`/`, `/belajar/MOD-01`, `/alat-bantu`)
- **Limitations Encountered:** Reviewed using the pre-loaded active profile (`Rahmi` / `Dinas Komunikasi dan Informatika Kabupaten Solok Selatan`) that appeared on initial load in a fresh browser session. The separate `Ujian Studi Kasus`, `Latihan Pengingat 2 Menit`, and `Tata Kelola Walidata & Persiapan Bukti EPSS` topic were outside the primary scope and were not completed end-to-end.

## B. Executive Summary
- **Initial impression:** PINTAR-STAT demonstrates unusually strong grounding in Indonesian sectoral statistics, Satu Data Indonesia (Perpres 39/2019), GSBPM, and EPSS reality. Rather than delivering dry regulatory slides, it translates core BPS concepts (INDAH, 5-component Standar Data Statistik, MS-Keg/MS-Var/MS-Ind metadata, ROMANTIK vs Kompromin, Quality Gates, Statistical Disclosure Control, and real OPD Excel flaws) into practical, respectful 5 to 10 minute workflows localized to Kabupaten Solok Selatan (`1311xx` regency codes, Sangir, Pauh Duo, Sungai Pagu, Nagari).
- **Whether the homepage works:** Yes, as a practical value proposition. It avoids childish gamification, states offline/bandwidth-friendly behavior upfront, warns against uploading NIK data, and positions the app as an operational workbench alongside 20 JP recognition. However, a fresh session immediately greets the user with a pre-saved profile for `"Rahmi"` at `"DINAS KOMUNIKASI DAN INFORMATIKA"`, which creates confusion for first-time learners from other OPDs.
- **Whether this persona would realistically continue:** Yes. A BPS Pembina Data, Diskominfo Walidata, or OPD data handler would quickly recognize authentic workplace pain points (receiving WhatsApp PDF scans, merged headers, `0` vs `BELUM_LAPOR` / `NA`, register coverage bias, and mutation handover amnesia) and would actively use the Job Aids (`/alat-bantu`) and 38 EPSS indicator directory.
- **Whether the target module delivers the expected experience:** Yes. Topic 1 (`Perencanaan & Standar Data`) and Topic 2 Unit 1 (`Menyiapkan Tabel Rapi & Kelengkapan Data`) accurately distinguish legal obligations (PP 51/1999 survey ROMANTIK vs voluntary strategic Kompromin), enforce Quality Gate 1 (even correcting the real-world BPS Jan 2024 manual page 51 Red Light erratum), and ground every unit in concrete EPSS indicators via optional progressive disclosure (`Referensi Pembina (Opsional)`).
- **The most significant overall concern:** Two institutional gaps stand out: (1) the inability for a first-time OPD user to set or change their own Name and OPD from the pre-seeded `"Rahmi - Dinas Komunikasi dan Informatika"` profile (`P5-01`), and (2) the ability in `/alat-bantu` to self-select `"Lulus Verifikasi Klinik Data bersama Walidata dan BPS"` without facilitator or session verification evidence (`P5-02`).

## C. First-Time User Experience
- **Moments of interest:**
  - On `/` (`01-landing-top.png`, `01-landing-full.png`), the copy immediately speaks to real OPD work: `"Sering pusing rapikan Excel dari bidang atau puskesmas?"`, `"Tanpa papan peringkat publik, tanpa poin semu"`, and `"Pakai Kartu Serah Terima 10 Menit"`.
  - In `/mulai` Step 2 (`03-onboarding-step2.png`), asking whether the OPD runs field surveys with sampled respondents versus routine administrative compilation (`rekap rutin atau aplikasi`) immediately separates Kompromin from Survey workflows without intimidating jargon.
  - In `/mulai` Step 3 (`04-onboarding-step3.png`), the five diagnostic cases feel pulled directly from regional Satu Data coaching sessions (WhatsApp-only totals, Kompromin vs Survey, tidy flat tables, patient NIK exposure, and weak Level 4/5 EPSS claims backed only by meeting photos).
- **Moments of confusion:**
  - Opening `/` in a completely fresh browser session showed `"Profil aktif tersimpan untuk Rahmi. Anda dapat langsung melanjutkan di Beranda."` and `"DINAS KOMUNIKASI DAN INFORMATIKA"` (`01-landing-top.png`). Changing the role to `"Pengelola Data OPD"` in `/mulai` still left `"Dinas Komunikasi dan Informatika"` pinned across `/beranda`, `/belajar`, `/alat-bantu`, `/kesiapan`, and `/saya`, with no way to switch OPD or edit the user name (`P5-01`).
  - Inside `Referensi Pembina (Opsional)` across Topic 1 and Topic 2, internal project identifiers (`DEC-012`, `M-04`, `M-05`, `M-09`, `M-14`, `State A`, `IP-02`) appeared alongside real regulatory references (`P5-03`). Similarly, the 20 JP rubric in `/alat-bantu` cited `JA-01` through `JA-07` even though the Job Aid cards do not show those IDs.
- **Moments of friction:**
  - In Topic 1 Unit 1 Step 3 (`11-topic1-u1-step3.png`), attempting to click options on Card 3 before scrolling down was blocked by the sticky bottom navigation footer.
  - In Topic 1 Unit 1 Step 2 (`10-topic1-u1-step2.png`), Unit 3 Step 2 (`20-topic1-u3-step2.png`), and Unit 4 Step 2 (`25-topic1-u4-step2.png`), the segmented toggle (`Contoh Bermasalah` / `Contoh Rapi`) sits above two columns that are both displayed simultaneously on desktop, making the toggle look redundant on wide viewports.
  - Clicking `"Buka Daftar Cek Tabel Rapi di Alat Kerja"` from Topic 2 Unit 1 Step 4 (`32-topic2-u1-step4.png`) landed on `/alat-bantu` with `"Serah Terima Mutasi"` active (`33-alat-bantu.png`) rather than opening `"Daftar Cek Tabel Rapi & Kode Wilayah"` directly (`P5-06`).
- **Moments of disengagement:**
  - None in the core instructional flow; the 4-step unit rhythm (`Situasi Nyata` -> `Cara yang Benar` -> `Praktik Langsung` -> `Terapkan di Meja Kerja`) kept sessions tight and grounded in real OPD artifacts. The only slight credibility dip came from duplicated/typo strings on `/kesiapan` (`"MENIT MENIT 00-10"`, `"Kartu Serah Terima Kartu Serah Terima"`, `P5-05`).
- **Moments where the experience succeeds:**
  - The ROMANTIK decision simulator in Topic 1 Unit 2 Step 3 (`16-topic1-u2-step3.png`, `17-topic1-u2-step3-verify.png`) genuinely prevents completing the step if `"Belum Dicek"` is selected for INDAH, enforcing anti-duplication before survey registration.
  - Topic 1 Unit 3 Step 3 (`21-topic1-u3-step3.png`) explicitly highlights and corrects the BPS *Pedoman Kualitas Data (Jan 2024) hal. 51* Red Light erratum, teaching `"TAHAN dan eskalasi"` clearly.
  - Topic 1 Unit 4 Step 3 (`26-topic1-u4-step3.png`) ties an entire 4-pin Disdik worked example (`131101` to `131103`) from definition alignment with Kemenag (`MI`) through `BELUM_LAPOR` (`NA` vs `0`) and small-cell suppression (`n <= 2`) to annual review evidence.
  - `/kesiapan` (`37-kesiapan.png`) opens with `"Catatan: Peran Pelatihan dan Kebijakan Pimpinan"`, honestly stating that training alone cannot raise IPS without Perkada enforcement, SK Tim Data, APBD budget, functional statisticians, mutation rules, and INDAH/SIPD-RI alignment.
- **Clarity of what to do and why:** Very clear throughout. The collapsible `Alur Kerja Satu Data Indonesia` popover (`09-topic1-u1-cues.png`) cleanly maps the 4 plain-language stages plus ongoing `Kendali Mutu` and `Metadata` without overwhelming learners with GSBPM numbering.

## D. Major Concerns

### [P5-01] Pre-populated fixed identity ("Rahmi - Diskominfo") with no name or OPD selection for other OPD learners
- **Severity:** Major
- **Location:** Landing Page (`/`), Onboarding (`/mulai`), Beranda (`/beranda`), Learning Map (`/belajar`), Job Aids (`/alat-bantu`), Team Readiness (`/kesiapan`), Profile (`/saya`)
- **Observed:** On initial load of `/` in a fresh session (`01-landing-top.png`), the hero states `"Profil aktif tersimpan untuk Rahmi. Anda dapat langsung melanjutkan di Beranda."` alongside the badge `"DINAS KOMUNIKASI DAN INFORMATIKA"`. In `/mulai` Step 1 (`02-onboarding-mulai.png`), `"Pemeriksa Data OPD (Walidata Pendukung)"` is pre-checked. Even after changing the role to `"Pengelola Data OPD"` and completing `/mulai`, the OPD stays `"Dinas Komunikasi dan Informatika Kabupaten Solok Selatan"` on `/beranda` (`06-beranda.png`), `/belajar` (`07-belajar-map.png`), `/alat-bantu` (`33-alat-bantu.png`), `/kesiapan` (`37-kesiapan.png`), and `/saya` (`38-profile-saya.png`). Neither `/mulai` nor `/saya` provides fields to change the learner's name or select their OPD.
- **Expected / Needed:** A first-time user from any OPD in Solok Selatan (such as Dinas Pendidikan, Dinas Sosial, Dinas Kesehatan, or PUPR) expects either a clean start or an onboarding/profile step to enter their own display name (or anonymous code) and select their OPD.
- **Why It Matters (Persona Perspective):** Sectoral statistics coaching under Satu Data Daerah spans dozens of **Produsen Data** OPDs, not just Diskominfo (Walidata). A Dinas Sosial or Puskesmas staff member seeing `"Rahmi"` and `"Dinas Komunikasi dan Informatika"` will think they are logged into someone else's account, and exported handover cards, team readiness summaries (`/kesiapan`), and 20 JP records will be attributed to the wrong agency.
- **User / Learning Impact:** Damages sense of ownership, breaks multi-OPD relevance on `/kesiapan` and `Kartu Serah Terima`, and may cause real OPD users to hesitate before saving or exporting workplace forms.
- **Suggested Direction:** Add an OPD selector (covering Solok Selatan OPDs plus an `"OPD Lainnya"` option) and editable participant name/alias in `/mulai` Step 1 and `/saya`, and avoid showing `"Profil aktif tersimpan untuk Rahmi"` to brand-new sessions unless a user has explicitly created or imported a profile.
- **Confidence:** High
- **Evidence Basis:** Directly Observed (`01-landing-top.png`, `02-onboarding-mulai.png`, `06-beranda.png`, `33-alat-bantu.png`, `37-kesiapan.png`, `38-profile-saya.png`)

### [P5-02] 20 JP Klinik Data verification status can be self-declared by the learner without verifier evidence
- **Severity:** Major
- **Location:** Job Aids (`/alat-bantu` -> `Kumpulkan Karya 20 JP` -> `Status Verifikasi Klinik Data`) and Profile (`/saya` -> `Progres Sertifikat 20 JP Saya`)
- **Observed:** In `/alat-bantu` under `Paket Dokumen Kerja Nyata (20 JP)` (`35-alat-bantu-20jp.png`), the `Status Verifikasi Klinik Data` control is an editable dropdown allowing the learner to select `"Menunggu Sesi Klinik Data bersama Walidata dan BPS"`, `"Perlu Perbaikan Sesuai Catatan Klinik Data"`, or `"Lulus Verifikasi Klinik Data bersama Walidata dan BPS"` directly on their own device without entering any session date, facilitator/verifier identity (Walidata or BPS Pembina Data), or Berita Acara / verification reference.
- **Expected / Needed:** Passing Klinik Data verification (4 JP out of 20 JP under PerLAN 6/2023) should require recording verifiable session metadata (such as Klinik Data session date, Walidata/BPS verifier name or unit, and revision/sign-off notes) or clearly distinguish `"Klaim Mandiri Peserta (Menunggu Tanda Tangan Pembina)"` from an officially verified status.
- **Why It Matters (Persona Perspective):** In Indonesian civil service competency development (PerLAN 6/2023) and BPS sectoral coaching, 20 JP recognition must withstand audit by BKPSDM, Inspektorat, Walidata, and BPS. If any participant can flip their own status to `"Lulus Verifikasi Klinik Data"` with no facilitator record, Walidata and BPS Pembina Data cannot rely on the exported summary as credible evidence.
- **User / Learning Impact:** Reduces institutional credibility of the 20 JP portfolio workflow and risks confusion during real Klinik Data sessions when participants assume clicking the dropdown constitutes official sign-off.
- **Suggested Direction:** Replace the unconstrained self-pass dropdown with a structured Klinik Data verification log (session dates for Sesi 1 and Sesi 2, Walidata/BPS verifier name and NIP/role, and facilitator notes) or label learner-entered statuses explicitly as `"Menunggu Pengesahan Berita Acara Walidata & BPS"` in the exported JSON/PDF package.
- **Confidence:** High
- **Evidence Basis:** Directly Observed (`35-alat-bantu-20jp.png`, `38-profile-saya.png`)

## E. Minor Concerns

### [P5-03] Internal design and taxonomy codes (`DEC-012`, `M-04`, `M-05`, `M-09`, `M-14`, `State A`, `IP-02`, `JA-01`..`JA-07`) appear in visible UI copy
- **Severity:** Minor
- **Location:** Topic 1 (`MOD-01` Units 1-4 `Referensi Pembina (Opsional)`), Topic 2 (`MOD-02` Unit 1 `Referensi Pembina (Opsional)`), and Job Aids (`/alat-bantu` -> `Kumpulkan Karya 20 JP`)
- **Observed:** Visible user-facing text inside `Referensi Pembina (Opsional)` contains internal project/misconception IDs: `"cegah M-09"` (Unit 1), `"pembedaan DEC-012 ... (cegah M-04)"` (Unit 2), `"karantina erratum M-14 (Modul 2 Kualitas Data Jan 2024 hal. 51 L505-507)"` (Unit 3), `"Worked Example State A (IP-02)"` (Unit 4), and `"bias cakupan register administrasi (M-05)"` (`MOD-02` Unit 1). In `/alat-bantu` (`35-alat-bantu-20jp.png`), the 5-criteria rubric references `"JA-02, JA-03"`, `"JA-04"`, `"JA-05"`, `"JA-06"`, `"Paspor JA-01"`, and `"ceklis JA-07"`, while the Job Aid cards above do not display `JA-0x` labels.
- **Expected / Needed:** All visible coaching notes and rubric criteria should use plain, self-explanatory Indonesian domain names (e.g., `"Kartu Serah Terima"`, `"Formulir Standar Data"`) without internal IDs or line-number tags (`L505-507`).
- **Why It Matters (Persona Perspective):** BPS Pembina Data and Walidata reviewers who open `Referensi Pembina` expect crisp regulatory, GSBPM, and EPSS references, not internal curriculum engineering codes. Similarly, OPD staff scoring their own portfolio cannot tell which tool is `"JA-05"` vs `"JA-07"` when those codes are absent from the tool cards.
- **User / Learning Impact:** Causes minor cognitive friction and makes the facilitator notes and 20 JP rubric look partially unedited.
- **Suggested Direction:** Strip internal codes (`DEC-012`, `M-xx`, `L505-507`, `State A`, `IP-02`) from `Referensi Pembina (Opsional)` and replace `JA-01`..`JA-07` in the 20 JP rubric with the visible tool titles shown on `/alat-bantu`.
- **Confidence:** High
- **Evidence Basis:** Directly Observed (`23-topic1-u3-step4.png`, `32-topic2-u1-step4.png`, `35-alat-bantu-20jp.png`)

### [P5-04] Slight Perpres 39/2019 accuracy looseness in Onboarding Case 1 wording
- **Severity:** Minor
- **Location:** Onboarding (`/mulai` -> `Langkah 3 dari 3: Kasus 1 dari 5: Pemetaan Peran Penyelenggara Satu Data`)
- **Observed:** Option B (the correct answer) reads: `"Kurang tepat; Dinas Sosial adalah Produsen Data yang wajib menyiapkan standar, metadata, dan kebersihan tabel sebelum diperiksa Diskominfo, dan Diskominfo berhak mengembalikan berkas jika belum sesuai."`
- **Expected / Needed:** Under Perpres 39/2019 (Satu Data Indonesia), Pembina Data (BPS) establishes Standar Data, while Produsen Data *applies* existing Standar Data (checking INDAH/SDSN first, or proposing one if none exists) and compiles Metadata and clean data.
- **Why It Matters (Persona Perspective):** BPS domain specialists and Walidata trainers carefully distinguish who *establishes* Standar Data (Pembina Data) versus who *applies* it (Produsen Data), especially because Topic 1 Unit 1 immediately teaches OPD staff to reuse SDSN on INDAH rather than inventing new standards from scratch.
- **User / Learning Impact:** Slight risk that an attentive OPD or Walidata learner takes away the idea that each OPD must invent its own Standar Data.
- **Suggested Direction:** Refine Option B wording from `"wajib menyiapkan standar, metadata..."` to `"wajib menerapkan Standar Data yang berlaku, menyusun metadata, dan menjaga kebersihan tabel..."`.
- **Confidence:** High
- **Evidence Basis:** Directly Observed (Onboarding Case 1 snapshot)

### [P5-05] Duplicated labels, untranslated coaching terms on `/kesiapan`, and magenta styling for `"Lampu Merah"`
- **Severity:** Minor
- **Location:** Team Readiness (`/kesiapan`) and Topic 1 Unit 3 Step 3 (`MOD-01` Unit 3 `Inspektor Toleransi Quality Gates (QG) 1`)
- **Observed:** On `/kesiapan` (`37-kesiapan.png`), every agenda badge repeats `"MENIT"` (`"MENIT MENIT 00-10 (10 MNT)"`, `"MENIT MENIT 10-35 (25 MNT)"`, etc.), Menit 80-90 repeats `"Kartu Serah Terima Kartu Serah Terima (anti-amnesia mutasi)"`, Menit 00-10 refers to `"Catatan Batas Pelatihan & Kebijakan"` while the card above is titled `"Catatan: Peran Pelatihan dan Kebijakan Pimpinan"`, and Menit 10-35 / 35-65 contain untranslated pedagogical terms (`"Worked Example Bersama"`, `"koreksi FT + FP + FR"`). Separately, in Topic 1 Unit 3 Step 3 (`21-topic1-u3-step3.png`), the `"Lampu Merah"` status badge and alert panel are rendered in bright magenta rather than red.
- **Expected / Needed:** Clean Indonesian copy on the printable `/kesiapan` facilitator guide without duplicated words or unexplained abbreviations (`FT + FP + FR`), and a visually unmistakable red/crimson cue for `"Lampu Merah"`.
- **Why It Matters (Persona Perspective):** `/kesiapan` is designed to be printed (`Cetak Agenda Klinik (PDF)`) and used by Walidata and BPS Pembina Data during 90-minute multi-OPD Klinik Data workshops. Copy duplication and unexplained terms reduce facilitator confidence, while magenta on `"Lampu Merah"` weakens the intuitive traffic-light mental model.
- **User / Learning Impact:** Minor readability and polish friction during live coaching sessions and Quality Gate practice.
- **Suggested Direction:** Remove the duplicated `"MENIT"` prefix and `"Kartu Serah Terima"` repetition on `/kesiapan`, replace `"Worked Example Bersama"` and `"FT + FP + FR"` with plain Indonesian explanations (e.g., `"Bedah Kasus Bersama"`, `"umpan balik tugas, proses, dan pengendalian diri"`), align the heading reference, and shift `"Lampu Merah"` styling to a distinct red tone.
- **Confidence:** High
- **Evidence Basis:** Directly Observed (`37-kesiapan.png`, `21-topic1-u3-step3.png`)

### [P5-06] Topic progress count mismatch between `/beranda`, `/belajar`, and `/saya`, plus non-contextual `/alat-bantu` deep link and minor layout quirks
- **Severity:** Minor
- **Location:** Beranda (`/beranda`), Learning Map (`/belajar`), Profile (`/saya`), Topic 2 Unit 1 Step 4 -> Job Aids (`/alat-bantu`)
- **Observed:** After completing `/mulai` with 5/5 correct, `/beranda` (`06-beranda.png`) shows `"1 dari 2 topik utama selesai"` (counting `Penyesuaian Peran & Cek Awal` as `TOPIK 02`), whereas `/belajar` (`07-belajar-map.png`) shows `"0 DARI 1 TOPIK UTAMA SELESAI"` and lists `Penyesuaian Peran & Cek Awal` under `Topik Tambahan (Opsional)`. After completing `MOD-02` Unit 1, `/saya` (`38-profile-saya.png`) still shows `2. Menyiapkan Tabel Rapi & Kelengkapan Data` as `"DILEWATI OTOMATIS"` with no unit counter. Clicking `"Buka Daftar Cek Tabel Rapi di Alat Kerja"` from Topic 2 Unit 1 Step 4 (`32-topic2-u1-step4.png`) navigates to `/alat-bantu` showing `"Serah Terima Mutasi"` (`33-alat-bantu.png`) instead of opening `"Daftar Cek Tabel Rapi & Kode Wilayah"`. Additionally, on `/alat-bantu` -> `Referensi 38 Indikator EPSS` (`36-alat-bantu-epss.png`), every indicator card includes a self-referential `"Buka Alat Kerja: Referensi 38 Indikator EPSS"` button while already on that tab, and in `Formulir 5 Komponen Standar Data` (`34-alat-bantu-sds.png`), field `3. Klasifikasi Baku` appears before `2. Definisi Tegas`.
- **Expected / Needed:** Consistent topic completion counts across `/beranda` and `/belajar`, unit-level progress visibility when revisiting an auto-skipped optional topic, contextual opening of the linked checklist on `/alat-bantu`, sequential numbering (`1 -> 2 -> 3 -> 4 -> 5`) in the Standar Data form, and removal of self-linking buttons inside the EPSS directory tab.
- **Why It Matters (Persona Perspective):** Busy OPD learners who dip into specific topics (for example opening Topic 2 Unit 1 to clean Puskesmas Excel files after passing Cek Awal) benefit from accurate progress cues and one-click routing to the exact checklist promised by the unit link.
- **User / Learning Impact:** Minor navigation friction and brief confusion over how many required topics remain.
- **Suggested Direction:** Align the `"topik utama"` calculation between `/beranda` and `/belajar`, support URL query/hash targeting on `/alat-bantu` links from learning units so the matching checklist or form opens automatically, order the 5 SDS fields numerically (`1` through `5`), and omit the `"Buka Alat Kerja: Referensi 38 Indikator EPSS"` button when already viewing the EPSS tab.
- **Confidence:** High
- **Evidence Basis:** Directly Observed (`06-beranda.png`, `07-belajar-map.png`, `32-topic2-u1-step4.png`, `33-alat-bantu.png`, `34-alat-bantu-sds.png`, `36-alat-bantu-epss.png`, `38-profile-saya.png`)

### [P5-07] Default `"TERTAHAN PRIVASI"` label on `/saya` before submitting work, tangential Topic 1 Unit 2 job aid link, and local kecamatan count check
- **Severity:** Minor
- **Location:** Profile (`/saya` -> `Progres Sertifikat 20 JP Saya`), Topic 1 Unit 2 Step 4 (`MOD-01` Unit 2), and Topic 1 Unit 4 (`MOD-01` Unit 4)
- **Observed:** On `/saya` (`38-profile-saya.png`), step 3 of 20 JP (`Karya Nyata OPD Lolos Cek Privasi`) displays an orange `"TERTAHAN PRIVASI"` badge even when zero work packages have been saved (`Riwayat Ringkasan Dokumen Kerja (0)`). In Topic 1 Unit 2 Step 4 (`18-topic1-u2-step4.png`), the unit about ROMANTIK decisions links to `"Buka Kartu Serah Terima 10 Menit di Alat Kerja"` rather than a ROMANTIK-focused reference. In Topic 1 Unit 4 (`25-topic1-u4-step2.png`, `26-topic1-u4-step3.png`), the Disdik case combines Solok Selatan BPS regency/district codes (`131101`, `131102`, `131103`) with `"Rekap 12 Korwil (214 SD)"` (**Verification Needed**: Kabupaten Solok Selatan comprises 7 administrative kecamatan; if `"12 Korwil"` is meant to represent school clusters or another regional example, local Disdik and BPS staff may question the mismatch with `1311xx`).
- **Expected / Needed:** Step 3 of 20 JP should show `"BELUM DIKUMPULKAN"` until a draft is scanned or blocked by privacy rules; Topic 1 Unit 2 should link to the most relevant ROMANTIK/EPSS reference; and local Solok Selatan scenario figures should align with the 7-kecamatan administrative reality (or be framed explicitly as school clusters/korwil).
- **Why It Matters (Persona Perspective):** `"TERTAHAN PRIVASI"` sounds like the learner committed a NIK violation before they have uploaded anything. Meanwhile, matching local Solok Selatan administrative realities strengthens trust among regional BPS and OPD practitioners.
- **User / Learning Impact:** Minor status alarm on `/saya` and minor local realism friction.
- **Suggested Direction:** Reserve `"TERTAHAN PRIVASI"` for cases where a scanned submission actually failed the privacy check (using `"BELUM ADA KARYA"` initially), and verify `"12 Korwil (214 SD)"` against Solok Selatan Disdik unit counts or adjust to `7 Kecamatan`.
- **Confidence:** Medium (High for UI status and link observations; Medium / Verification Needed for local Solok Selatan Korwil count)
- **Evidence Basis:** Directly Observed (`18-topic1-u2-step4.png`, `25-topic1-u4-step2.png`, `26-topic1-u4-step3.png`, `38-profile-saya.png`); Verification Needed on local Disdik Korwil structure

### [P5-08] Opportunity to surface `Produsen Data` terminology in role selection and offer a direct `Pembina Data (BPS)` view
- **Severity:** Observation / Enhancement
- **Location:** Onboarding (`/mulai` Step 1), Profile (`/saya`), and top navigation
- **Observed:** `/mulai` Step 1 (`02-onboarding-mulai.png`) labels the first role `"Pengelola Data OPD"` without mentioning `"Produsen Data"` in the role card, even though Onboarding Case 1 and Topic 2 glossary test `"Produsen Data"`. Additionally, BPS Pembina Data is referenced inside `Referensi Pembina (Opsional)` and `/kesiapan`, but there is no role option or quick header entry for `"Pembina Data (BPS)"` to jump straight into `/kesiapan` and `Referensi 38 Indikator EPSS` (currently `/kesiapan` is only reachable via the Landing Page, Footer, or a link at the bottom of `/saya`).
- **Expected / Needed:** Clear linkage between everyday OPD titles (`Pengelola Data OPD`) and formal SDI statutory roles (`Produsen Data`), plus easy top-level discoverability of `/kesiapan` for Walidata and BPS Pembina Data.
- **Why It Matters (Persona Perspective):** Helping OPD staff connect their daily title (`Pengelola Data OPD`) to their statutory SDI role (`Produsen Data`) reinforces accountability in Forum Satu Data and EPSS verification, while making `/kesiapan` easier to find supports BPS Pembina Data facilitating Klinik Data sessions.
- **User / Learning Impact:** Improves institutional role clarity and reduces navigation clicks for facilitators.
- **Suggested Direction:** Add `(Produsen Data)` in the subtitle of `"Pengelola Data OPD"` on `/mulai` and `/saya`, and expose a secondary link to `Kesiapan Tim` in the main app header or `/beranda` when Walidata, TPI, or Pembina roles are selected.
- **Confidence:** High
- **Evidence Basis:** Directly Observed (`02-onboarding-mulai.png`, `06-beranda.png`, `37-kesiapan.png`, `38-profile-saya.png`)

## F. Step-by-Step Experience

### Homepage (`/`)
- **What was experienced and interacted with:** Inspected full desktop (`1440x900`, `01-landing-top.png`, `01-landing-full.png`) and mobile (`390x844`, `39-mobile-home.png`), tested FAQ tabs and accordion items (`@e26` through `@e31`).
- **Notable findings:** `P5-01` (pre-existing active profile for `"Rahmi"` / `"DINAS KOMUNIKASI DAN INFORMATIKA"` on first visit).
- **Positive observations:** Crisp Solok Selatan cultural branding (Minangkabau headgear mascots in BPS/Diskominfo field vests), clear 4-step workflow explanation, explicit non-punitive adult framing (`"Tanpa papan peringkat publik, tanpa poin semu, dan tanpa hukuman jika Anda sibuk karena rangkap tugas"`), strict NIK prohibition in FAQ, and tailored executive policy-brief option for `Kepala OPD / Pimpinan Daerah`.

### Onboarding (`/mulai`)
- **What was experienced and interacted with:** Navigated via `"Mulai Sekarang"`, reviewed Step 1 role selection (`02-onboarding-mulai.png`), switched to `"Pengelola Data OPD"`, reviewed Step 2 field-survey and 30-day mutation toggles (`03-onboarding-step2.png`), answered all 5 diagnostic cases in Step 3 (`04-onboarding-step3.png`), and verified the RPL learning plan result (`05-onboarding-result.png`).
- **Notable findings:** `P5-01` (no name/OPD input), `P5-04` (Option B wording on Standar Data in Case 1), `P5-08` (`Produsen Data` label in Step 1). Also observed a full-page screenshot stitch artifact of the sticky top bar in `05-onboarding-result.png`.
- **Positive observations:** Step 2 cleanly distinguishes sample surveys from routine administrative data (`Kompromin`) and highlights `Kartu Serah Terima 10 Menit` for newly rotated staff (`<= 30 hari`). Step 3 cases reflect genuine regional statistical scenarios, and scoring 5/5 triggers respectful RPL fast-tracking (`Jalur Cepat Tata Kelola`) without forcing experienced staff to repeat basics.

### Beranda (`/beranda`) and Learning Map (`/belajar`)
- **What was experienced and interacted with:** Entered `/beranda` (`06-beranda.png`) and `/belajar` (`07-belajar-map.png`), inspected topic cards, status badges, optional `Survei & Big Data` section, and practice/exam cards (`Latihan Pengingat 2 Menit`, `Ujian Studi Kasus`).
- **Notable findings:** `P5-06` (`"1 dari 2 topik utama selesai"` on `/beranda` vs `"0 DARI 1 TOPIK UTAMA SELESAI"` on `/belajar`). Also, for a `Pengelola Data OPD` on the fast track, having the sole primary topic titled `"Tata Kelola Walidata & Persiapan Bukti EPSS"` could benefit from clarifying how OPD Produsen Data contribute to Walidata/EPSS evidence.
- **Positive observations:** Clean separation of primary path, optional GSBPM-aligned reference stages (Tahap 1-4), optional survey/big data module, and offline local persistence indicator.

### Topic 1: Perencanaan & Standar Data (`/belajar/MOD-01`, Units 1 to 4)
- **What was experienced and interacted with:** Completed all 4 units in sequence (16 sub-steps total), opened glossary dialogs (`INDAH`, `Standar Data Statistik (SDS)`, `Metadata Statistik`, `ROMANTIK`, `Kompromin`, `Quality Gates (QG)`, `Kode Referensi`, `Walidata Pendukung`, `Interoperabilitas Data`), opened the `Tahap 1 dari 4: Perencanaan` workflow popover (`09-topic1-u1-cues.png`), tested wrong/incomplete states before solving in Unit 1 Step 3 (`12-topic1-u1-step3-wrong.png`), Unit 2 Step 3 (`17-topic1-u2-step3-verify.png`), and Unit 3 Step 3 (`21-topic1-u3-step3.png`), inspected all 4 Before/After pins in Unit 4 Step 3 (`26-topic1-u4-step3.png`), expanded `Referensi Pembina (Opsional)` in every unit, and reached the completion screen (`28-topic1-complete.png`).
- **Notable findings:** `P5-03` (internal codes `DEC-012`, `M-04`, `M-09`, `M-14`, `L505-507`, `State A`, `IP-02` in `Referensi Pembina`), `P5-05` (magenta color on `Lampu Merah`), `P5-07` (`12 Korwil` vs 7 Solok Selatan kecamatan check; Unit 2 Step 4 linking to `Kartu Serah Terima`). Minor layout observation: sticky footer slightly overlaps bottom cards before scrolling, and side-by-side comparison toggles are visible even when both panels render simultaneously on desktop.
- **Positive observations:** Exceptionally accurate BPS domain pedagogy. Unit 1 covers INDAH anti-duplication and the 5 SDS components with a concrete PUPR road-unit vs classification example; Unit 2 nails PP 51/1999 vs voluntary strategic Kompromin with an interactive rule simulator; Unit 3 explicitly catches and corrects the real BPS Jan 2024 Quality Data manual p. 51 Red Light erratum; Unit 4 delivers a cohesive Disdik case connecting Kemenag MI definition alignment, `BELUM_LAPOR` (`NA` vs `0`), small-cell suppression, and annual review evidence.

### Topic 2 Sample Unit: Menyiapkan Tabel Rapi & Kelengkapan Data (`/belajar/MOD-02`, Unit 1)
- **What was experienced and interacted with:** Completed Unit 1 (`Rekap WhatsApp 14 Puskesmas di Dinas Kesehatan`) across Steps 1 to 4 (`29-topic2-u1-step1.png` to `32-topic2-u1-step4.png`) and inspected `Referensi Pembina (Opsional)`.
- **Notable findings:** `P5-03` (`M-05` code in `Referensi Pembina`), `P5-06` (`DILEWATI OTOMATIS` status unchanged on `/saya` after Unit 1 completion; `Buka Daftar Cek Tabel Rapi di Alat Kerja` did not pre-select the checklist on `/alat-bantu`).
- **Positive observations:** Addresses two massive real-world OPD bottlenecks: receiving WhatsApp PDF photos from Puskesmas/field units, and administrative register coverage bias (`"UMKM Terdaftar Pemohon Izin Usaha"` vs claiming `"Seluruh UMKM Kabupaten"`).

### Job Aids (`/alat-bantu`)
- **What was experienced and interacted with:** Explored `Kartu Serah Terima Tugas (10 Menit)` (`33-alat-bantu.png`), `Formulir 5 Komponen Standar Data` (`34-alat-bantu-sds.png`), `Paket Dokumen Kerja Nyata (20 JP)` (`35-alat-bantu-20jp.png`), and `Referensi 38 Indikator EPSS` (`36-alat-bantu-epss.png`), plus mobile view (`41-mobile-alat-bantu.png`).
- **Notable findings:** `P5-02` (self-selectable `"Lulus Verifikasi Klinik Data"`), `P5-03` (`JA-01`..`JA-07` codes in rubric), `P5-06` (SDS field `3` placed above field `2`; redundant self-link button on all 38 EPSS indicator cards).
- **Positive observations:** Practical, printable, offline-capable operational tools. The client-side privacy scanner checks for 16-digit NIK and small cells (`n <= 2`) before saving; Criterion 4 (`Kerahasiaan 6.4`) is rightly enforced as a `SYARAT GUGUR` veto; and the searchable `Referensi 38 Indikator EPSS` directory with IPS weights (`7.00% IPS` down to `1.32% IPS`), Level 3-5 criteria, and evidence lists is immediately valuable to Walidata and TPI teams.

### Team Readiness (`/kesiapan`) and Profile (`/saya`)
- **What was experienced and interacted with:** Opened `/kesiapan` (`37-kesiapan.png`) and `/saya` (`38-profile-saya.png`).
- **Notable findings:** `P5-01` (locked to `Rahmi` / Diskominfo), `P5-05` (`MENIT MENIT`, duplicated `Kartu Serah Terima`, untranslated `Worked Example` / `FT + FP + FR`, mismatched note title), `P5-07` (`TERTAHAN PRIVASI` shown before any submission), `P5-08` (`/kesiapan` not easily reachable from main nav).
- **Positive observations:** `/kesiapan` sets an honest boundary between training outcomes and leadership policy (Perkada, SK Tim Data, APBD, functional staff, mutation handover, INDAH/SIPD-RI alignment) and enforces `n < 3` privacy suppression so team readiness dashboards cannot be used to shame individual civil servants. `/saya` provides a clear 20 JP breakdown (`6 + 4 + 10 JP`) and local JSON backup with automatic NIK-16 rejection.

## G. Positive Findings
1. **Authentic Indonesian sectoral statistics grounding:** Accurately operationalizes Perpres 39/2019 (SDSN, INDAH, 5 SDS components, Metadata MS-Keg/MS-Var/MS-Ind), PP 51/1999 (ROMANTIK survey mandate vs voluntary strategic Kompromin), UU 16/1997 Ps. 21 and UU 27/2022 PDP (privacy & small-cell disclosure control), PerLAN 6/2023 (20 JP structure), and all 38 EPSS indicators with IPS weights.
2. **Respectful, non-patronizing adult civil-servant tone:** No childish streaks, public leaderboards, or punitive timers. Experienced staff can fast-track via the 5-case diagnostic, and wrong lab attempts return calm, constructive explanations rather than penalties.
3. **High-value progressive disclosure (`Referensi Pembina`):** Keeps core learning units concise and jargon-light for busy OPD staff while giving BPS Pembina Data and Walidata exact EPSS indicator codes and regulatory mappings one click away.
4. **Workplace-first practical artifacts:** The `Kartu Serah Terima Tugas (10 Menit)`, `Formulir 5 Komponen Standar Data` CSV export, client-side NIK/`n <= 2` privacy scanner, OPD archive naming templates (`[NamaOPD]_01_Perencanaan_SDS_Metadata`), and 90-minute Klinik Data agenda bridge directly from microlearning into real OPD work.
5. **Institutional honesty and team privacy:** `/kesiapan` explicitly guards against blaming training for structural leadership gaps (Perkada, APBD, mutation rules, portal interoperability) and suppresses team analytics when `n < 3`.

## H. Recommendations

### Priority 1: Necessary Fixes
1. **Enable custom Name/OPD selection and clean first-time initialization (`P5-01`)**
   - *Outcome:* Every first-time OPD staff member across Solok Selatan sees their own agency identity on dashboards, exported job aids, and team readiness summaries rather than inheriting a pre-seeded Diskominfo profile.
2. **Require verifiable session details (or separate learner claim from official sign-off) for 20 JP Klinik Data verification (`P5-02`)**
   - *Outcome:* Preserves PerLAN 6/2023 audit integrity for BKPSDM, Walidata, and BPS Pembina Data by preventing self-declared `"Lulus Verifikasi"` status without facilitator/session evidence.

### Priority 2: High-Value Improvements
3. **Remove leaked internal curriculum/job-aid codes (`DEC-012`, `M-xx`, `L505-507`, `State A`, `IP-02`, `JA-01`..`JA-07`) (`P5-03`)**
   - *Outcome:* `Referensi Pembina (Opsional)` and the 20 JP rubric read like polished official BPS/Walidata guidance rather than internal draft notes.
4. **Polish `/kesiapan` facilitator copy and `"Lampu Merah"` visual cue (`P5-05`)**
   - *Outcome:* Removes duplicated words (`MENIT MENIT`, `Kartu Serah Terima`), translates remaining English instructional jargon, and makes Quality Gate Red Light visually unmistakable.
5. **Tighten Perpres 39/2019 wording in Onboarding Case 1 and clarify `Produsen Data` role title (`P5-04`, `P5-08`)**
   - *Outcome:* Accurately reinforces that Pembina Data establishes SDSN while Produsen Data applies SDSN and compiles metadata, strengthening Satu Data role clarity.
6. **Fix cross-page topic counts, contextual `/alat-bantu` deep links, SDS field ordering, and pre-submission `"TERTAHAN PRIVASI"` badge (`P5-06`, `P5-07`)**
   - *Outcome:* Eliminates navigation and status discrepancies between `/beranda`, `/belajar`, `/alat-bantu`, and `/saya`.

### Priority 3: Optional Enhancements
7. **Surface `/kesiapan` and a dedicated `Pembina Data (BPS)` view more prominently (`P5-08`)**
   - *Outcome:* Allows BPS Pembina Data and Walidata facilitators to reach the 90-minute Klinik Data agenda and anonymous team readiness view in one click from the main workspace.
8. **Verify Solok Selatan local Disdik `12 Korwil` vs `7 Kecamatan` framing (`P5-07`)**
   - *Outcome:* Ensures regional OPD examples match Kabupaten Solok Selatan's administrative structure cleanly.

## I. Final Verdict
1. **Does the homepage work for this persona?** Yes, with one notable caveat. Its domain framing, offline readiness, NIK safety stance, and anti-bloat messaging resonate strongly with BPS sectoral coaching goals, though greeting a brand-new visitor with a pre-saved profile for `"Rahmi"` at `"DINAS KOMUNIKASI DAN INFORMATIKA"` undermines multi-OPD first impressions (`P5-01`).
2. **Does Class 0 / Target Modules work for this persona?** Yes. Onboarding (`/mulai`), Topic 1 (`MOD-01`), and Topic 2 Unit 1 (`MOD-02`) reflect deep, accurate understanding of real OPD data problems, PP 51/1999 vs Kompromin, INDAH/SDSN reuse, BPS Quality Gates (including the Jan 2024 p. 51 erratum), and disclosure control.
3. **Would this persona realistically continue or complete the experience?** Yes. A BPS Pembina Data or Walidata specialist would value the app as both a self-paced onboarding aid for rotated OPD staff and an operational toolkit (`Referensi 38 Indikator EPSS`, `Kartu Serah Terima`, `Agenda Klinik Data`), provided the fixed profile (`P5-01`) and self-declared Klinik Data pass (`P5-02`) are addressed.
4. **What is the strongest aspect of the product?** The tight integration between practical, non-jargon OPD problem-solving (`0` vs `BELUM_LAPOR`, merged Excel headers, WhatsApp PDF chaos, mutation handover) and rigorous BPS/SDI/EPSS governance standards (5-component SDS, ROMANTIK rules, Quality Gates, `n <= 2` privacy control, and weighted 38-indicator EPSS mapping).
5. **What is the most important unresolved concern?** The locked pre-populated `"Rahmi - Dinas Komunikasi dan Informatika"` profile with no OPD/name selection (`P5-01`), followed closely by the unconstrained self-selectable `"Lulus Verifikasi Klinik Data"` status in the 20 JP portfolio packager (`P5-02`).
