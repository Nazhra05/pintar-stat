# First-Time User Review: The BPS Domain Expert

## A. Review Metadata
- **Reviewer Persona:** The BPS Domain Expert (Badan Pusat Statistik, Satu Data Indonesia, PSS, EPSS, and OPD Sectoral Statistics Specialist)
- **Review Date:** 2026-12-08
- **Application URL:** `http://localhost:3050`
- **Review Scope:** Landing Page (`/`), Onboarding (`/mulai`), Beranda (`/beranda`), Learning Map (`/belajar`), Topic 1 (`Perencanaan & Standar Data`: all 5 units in sequence including visual interactive cues, testing wrong/exploratory answers before solving, and interactive labs), one sample unit in Topic 2 (`Menyiapkan Tabel Rapi & Kelengkapan Data`, Unit 1), Job Aids (`/alat-bantu`), Team Readiness (`/kesiapan`), and Profile (`/saya`)
- **Browser Skill Used:** Vercel `agent-browser` CLI (version `0.43.0`) via Microsoft Edge (`C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe`), isolated session `ftur2-05-bps`
- **Execution Status:** Completed
- **Steps Successfully Reviewed:**
  - Landing Page (`/`) at Desktop `1440x900` and Mobile `390x844`
  - Onboarding (`/mulai`: Steps 1, 2, 3 including all 5 diagnostic cases and adaptive plan output)
  - Beranda (`/beranda`)
  - Learning Map (`/belajar`)
  - Topic 1 (`/belajar/MOD-01`: Unit 1, Unit 2, Unit 3, Unit 4, Unit 5, and Topic Completion screen, plus Mobile `390x844` spot-check)
  - Topic 2 (`/belajar/MOD-02`: Unit 1 across all 4 steps)
  - Job Aids (`/alat-bantu`: Standar Data form, 3 Jenis Metadata sheet, 20 JP Portfolio + local NIK/small-cell scanner, Daftar Cek Tabel Rapi, Referensi 38 Indikator EPSS, and Mobile `390x844` spot-check)
  - Team Readiness (`/kesiapan`: privacy threshold, structural policy note, and 90-minute Klinik Data guide)
  - Profile (`/saya`: 20 JP tracker, role/OPD settings, private topic progress, and offline JSON backup)
- **Limitations Encountered:**
  - At `1440x900`, two Practice step controls (`Periksa Susunan` in Topic 1 Unit 2 Step 3 and `Batas Cakupan Data` / `Periksa Susunan` in Topic 2 Unit 1 Step 3) were covered by the sticky bottom navigation bar (`ps-player-footer-inner`) and required `scrollintoview` before clicking could succeed.
  - Because this is a strictly black-box browser review, external regional regulations or internal BPS Kabupaten Solok Selatan office procedures outside visible on-screen citations are noted as **Verification Needed** where relevant.

---

## B. Executive Summary

From a BPS sectoral statistics coaching (Pembinaan Statistik Sektoral / PSS) and Evaluasi Penyelenggaraan Statistik Sektoral (EPSS) perspective, **PINTAR-STAT** is remarkably grounded in the actual day-to-day operational reality of Indonesian regional government agencies (OPD). Rather than lecturing busy civil servants (ASN) on abstract probability sampling or dry regulatory articles, it frames standards around real OPD pain points: duplicate data collection across divisions, crooked WhatsApp photos from Puskesmas, `"142 anak"` text-polluted cells, `"Baik/Sedang/Rusak"` placed in the `"Satuan"` column, lost calculation formulas when staff rotate (`mutasi`), false zeros (`0` vs `NA`), and accidental leaks of 16-digit NIKs or small village cells (`n <= 2`).

The homepage (`/`) works very well for both OPD staff and Walidata/BPS coaches. It establishes institutional legitimacy (`BPS KABUPATEN SOLOK SELATAN` and `DINAS KOMUNIKASI DAN INFORMATIKA`), explains the 5 to 10 minute microlearning rhythm without fake leaderboards, and highlights concrete work outputs (`Tabel Rapi Tanpa Merge Cells`, `Privasi NIK Terjaga`, `Siap 20 JP`).

As a BPS domain specialist, I would realistically recommend this application to OPD data managers, Walidata Pendukung, and Diskominfo Walidata teams across Solok Selatan. The target learning loop (`/mulai` -> `/beranda` -> Topic 1 -> `/alat-bantu` -> `/kesiapan`) delivers strong practical alignment with Perpres 39/2019 (Satu Data Indonesia), PP 51/1999 Ps. 26(2) (ROMANTIK for surveys vs voluntary Kompromin), PerBPS 4/2020 (5 components of SDS), PerBPS 5/2020 (MS-Keg, MS-Var, MS-Ind), UU 16/1997 & UU 27/2022 PDP (Statistical Disclosure Control), Perka BPS 117/2023 (Quality Gates), and the 38 EPSS indicators.

The most significant overall concerns are (1) a pre-loaded default profile (`"Rahmi"` at `"Dinas Komunikasi dan Informatika"` as `"Pemeriksa Data OPD"`) that greets a brand-new user before any onboarding occurs, risking role/OPD confusion across Produsen Data OPDs, and (2) sticky-footer overlap that blocks clicks on bottom-most Practice buttons at `1440x900`, alongside minor polish issues such as leaked internal mitigation IDs (`M-09`, `DEC-012`, `M-04`, `M-14`, `L505-507`, `M-05`) inside the optional `Referensi Pembina` accordion and one inconsistent GSBPM code (`GSBPM 3.1.5` vs `GSBPM 1.1-1.6`).

---

## C. First-Time User Experience

Opening `http://localhost:3050/` in a clean desktop session immediately gave a clear, respectful first impression. The visual pairing of BPS Solok Selatan and Diskominfo, paired with Minangkabau cultural mascot illustrations and practical promises (`"Sering pusing rapikan Excel dari bidang atau puskesmas?"`, `"Baru pindah tugas mengurus data tanpa catatan dari petugas lama?"`), immediately spoke to real regional data governance rather than generic e-learning.

- **Moments of interest:**
  - In `/mulai` Step 2 (`03-onboarding-step2.png`), asking whether the OPD runs sample field surveys versus routine administrative compilation (`Kompromin`) and whether the user rotated into the job within the last 30 days (`mutasi`) felt genuinely tailored to Indonesian Pemda realities.
  - In `/mulai` Step 3 (`04-onboarding-step3.png`), all five diagnostic cases tested real institutional pitfalls (Produsen Data vs Walidata boundary in Dinas Sosial, Kompromin vs Survey in Dinas Pendidikan, tidy flat tables, NIK privacy in Nagari-level health data, and EPSS Level 3-5 evidence requirements). Answering all five accurately immediately routed the user to `"JALUR CEPAT TATA KELOLA"` (`05-onboarding-result.png`), respecting adult prior competence instead of forcing unnecessary basics.
  - Topic 1 Unit 4's `Simulator Keputusan ROMANTIK` (`26-u4-step3-practice.png`) and Unit 5's `Inspektor Toleransi Quality Gates (QG) 1` (`31-u5-step3-practice.png`) turned tricky legal and quality-assurance rules into interactive decision sandboxes.
  - `/alat-bantu` (`38-alat-bantu.png` through `41-alat-bantu-epss.png`) and `/kesiapan` (`42-kesiapan.png`) bridged learning straight to real OPD deliverables (CSV Standar Data export, Markdown 3-Metadata export, local NIK/small-cell scanner, 38 EPSS indicator directory with IPS weights, and a 90-minute Klinik Data agenda).

- **Moments of confusion:**
  - Seeing `"Profil aktif tersimpan untuk Rahmi. Anda dapat langsung melanjutkan di Beranda."` on the very first visit to `/` (`01-landing-top.png`) and `"DINAS KOMUNIKASI DAN INFORMATIKA"` pre-selected in `/mulai` (`02-onboarding.png`) made me wonder whether I had accidentally inherited someone else's session until I reached `/saya` and realized `"Rahmi"` is the default local starter profile.
  - In Topic 1 Unit 1 Step 4 (`Referensi Pembina`), seeing `GSBPM 3.1.5` for checking INDAH conflicted with `GSBPM 1.1-1.6` shown under EPSS 3.1.1 in `/alat-bantu`, and seeing internal tags like `(M-09)`, `DEC-012`, `(cegah M-04)`, and `M-14 (Modul 2 Kualitas Data Jan 2024 hal. 51 L505-507)` felt out of place in public copy.
  - In Topic 1 Unit 5 Step 1 (`29-u5-step1.png`), mentioning `"Buku pedoman cetak lama pun sempat salah tulis seolah Lampu Merah boleh lanjut"` before explaining what a Quality Gate `"Lampu Merah"` is felt abrupt for a novice learner.

- **Moments of friction:**
  - On `1440x900` desktop, clicking `Periksa Susunan` in Topic 1 Unit 2 Step 3 and `Batas Cakupan Data` / `Periksa Susunan` in Topic 2 Unit 1 Step 3 failed initially because the sticky bottom footer covered the bottom of the Practice card (`17-u2-step3-wrong.png`, `37-topic2-u1-step3.png`).
  - In Topic 1 Unit 3 Step 3 (`22-u3-step3-pins-done.png`), the Dinas Pendidikan sample table required horizontal scrolling inside a narrow left-hand panel to inspect `status_kelengkapan_unit` and `level_akses`.

- **Moments of disengagement:**
  - Topic 1 Unit 3 Step 3 (`Meja Kerja Kasus Dinas Pendidikan`) only required clicking 4 pins sequentially to read Before/After text rather than making an active judgment, which was noticeably less engaging than the card-sorting and rule-simulator labs in Units 2, 4, and 5.

- **Moments where the experience succeeds:**
  - The local Privacy Guard across `/alat-bantu` (`Kumpulkan Karya 20 JP`), `/` FAQ, and `/saya` offline backup genuinely enforces data protection principles locally in-browser (flagging 16-digit NIKs and `n <= 2` small cells and disabling PDF/save export when triggered).
  - `/kesiapan` explicitly honors the `n < 3` team privacy rule and includes `"Catatan: Peran Pelatihan dan Kebijakan Pimpinan"`, proving the product does not falsely claim that staff microlearning alone solves structural IPS bottlenecks like Perkada enforcement, APBD budget, or functional statistician staffing.

- **Understanding what to do and why throughout the journey:**
  - Across every unit, the 4-step pattern (`Situasi Nyata` -> `Cara yang Benar` -> `Praktik Langsung` -> `Terapkan di Meja Kerja`) consistently anchored *why* a statistical standard exists in daily OPD work before showing *how* to apply it. Wrong-answer feedback was consistently diagnostic, calm, and linked directly to actionable job aids.

---

## D. Major Concerns

### [P5-01] Pre-populated default profile ("Rahmi", Diskominfo, Pemeriksa Data OPD) on first visit creates institutional role and OPD confusion

- **Severity:** Major
- **Location:** Landing Page (`/`), Onboarding (`/mulai` Step 1), Beranda (`/beranda`), Learning Map (`/belajar`), Job Aids (`/alat-bantu`), Team Readiness (`/kesiapan`), and Profile (`/saya`)
- **Observed:** On a completely fresh isolated browser session opening `http://localhost:3050/`, the hero section immediately displays `"DINAS KOMUNIKASI DAN INFORMATIKA"` and `"Profil aktif tersimpan untuk Rahmi. Anda dapat langsung melanjutkan di Beranda."` (`01-landing-top.png`, `44-mobile-landing.png`). Clicking `"Mulai Sekarang"` to open `/mulai` (`02-onboarding.png`) already displays `"DINAS KOMUNIKASI DAN INFORMATIKA KABUPATEN SOLOK SELATAN"` in the header badge and pre-selects `"Pemeriksa Data OPD (Walidata Pendukung)"`. All downstream pages (`/beranda`, `/belajar`, `/alat-bantu`, `/kesiapan`, `/saya`) continue using `"Rahmi"` and `"Diskominfo"` unless the user manually navigates to `/saya` (`43-saya-profile.png`) to change their display name and OPD dropdown.
- **Expected / Needed:** A first-time visitor from any Solok Selatan OPD (such as Dinas Pendidikan, Dinas Kesehatan, Dinas Sosial, or PUPR) should not be greeted with another person's name and Diskominfo identity on arrival. Onboarding (`/mulai`) should explicitly capture or confirm the user's OPD (`OPD / Instansi`) and display name (or clearly label a temporary guest/demo mode with a one-click prompt to set their OPD) before routing them into `/beranda` and `/kesiapan`.
- **Why It Matters (Persona Perspective):** In the Satu Data Indonesia governance model (Perpres 39/2019), the distinction between *Produsen Data* (technical OPDs), *Walidata Pendukung* (OPD-level verifier), and *Walidata Daerah* (Diskominfo) is foundational. When an OPD data handler from Dinas Kesehatan sees `"Diskominfo"` and `"Pemeriksa Data OPD"` pre-selected, they can easily misinterpret the app as an internal Diskominfo tool or continue with the wrong role and OPD attribution.
- **User / Learning Impact:** First-time learners can end up routed into the Diskominfo/Walidata track instead of their true OPD workflow, while `/kesiapan` aggregates (`PESERTA TERDATA`) risk attributing learners from other OPDs to Diskominfo.
- **Suggested Direction:** Start fresh sessions without a pre-named personal identity on `/` (showing `"Mulai Cek Awal"` as the primary CTA until a profile is saved), and add an explicit `OPD / Instansi` selector (plus optional `Nama Tampilan`) in `/mulai` Step 1 alongside the 5 role options. If a demo preset is desired for evaluators or offline demos, offer it explicitly via a separate `"Coba Profil Contoh"` action rather than silently defaulting to `"Rahmi"`.
- **Confidence:** High
- **Evidence Basis:** Directly Observed

### [P5-02] Sticky bottom player footer covers interactive Practice controls at 1440x900 desktop viewport

- **Severity:** Major
- **Location:** Topic 1 Unit 2 Step 3 (`KELOMPOKKAN UNSUR STANDAR DATA OPD`) and Topic 2 Unit 1 Step 3 (`PILAH MASALAH PENGUMPULAN DATA OPD`)
- **Observed:** At the standard desktop viewport (`1440x900`), the lower controls inside tall Step 3 Practice cards sit underneath the fixed/sticky bottom footer bar (`"← Kembali"` / `"Lanjut ke Meja Kerja →"`). In Topic 1 Unit 2 Step 3, clicking `"Periksa Susunan"` failed with `"Element '@e197' is covered by <button.ps-btn.ps-btn--sm> at its click point"` until manually scrolled into view (`17-u2-step3-wrong.png`). In Topic 2 Unit 1 Step 3 (`37-topic2-u1-step3.png`), even the third sorting card's `"Batas Cakupan Data"` button was visibly clipped behind `<div.ps-player-footer-inner>`, blocking clicks until scrolled.
- **Expected / Needed:** Every interactive button inside a Practice card (sorting options, `"Periksa Susunan"`, `"Verifikasi Keputusan ROMANTIK"`, `"Kunci Keputusan Quality Gate"`) must have sufficient bottom clearance above the sticky footer bar, or automatically scroll clear when interacted with, so desktop users never hit blocked clicks on required exercises.
- **Why It Matters (Persona Perspective):** Busy OPD staff typically complete these 5-10 minute units on standard office laptops (`1366x768` or `1440x900`) between administrative tasks. If the primary `"Periksa"` action or last option button sits behind the footer bar, learners with less digital fluency may think the exercise is broken or unresponsive and abandon the unit.
- **User / Learning Impact:** Causes failed clicks and visual clipping on core required Step 3 interactive exercises that gate progression to Step 4.
- **Suggested Direction:** Add generous bottom padding/margin below the main learning card container equal to at least the height of the sticky footer bar plus spacing (e.g., `96px-112px`), and keep the `"Periksa Susunan"` CTA positioned cleanly above the footer safe zone when cards expand with feedback.
- **Confidence:** High
- **Evidence Basis:** Directly Observed

---

## E. Minor Concerns

### [P5-03] Inconsistent GSBPM sub-process citation ("GSBPM 3.1.5" vs "GSBPM 1.1-1.6") for INDAH pre-collection checks

- **Severity:** Minor
- **Location:** Topic 1 Unit 1 Step 4 (`Referensi Pembina (Opsional)`) vs Job Aids (`/alat-bantu` -> `Referensi 38 Indikator EPSS`, Indicator `3.1.1`)
- **Observed:** In Topic 1 Unit 1 Step 4, expanding `Referensi Pembina (Opsional)` displays: `"Pembina mendampingi pengecekan INDAH (GSBPM 3.1.5) dan penyusunan Daftar Data Forum SDI (Okt T-1 s.d. Jan T) untuk mencegah duplikasi kegiatan."` By contrast, on `/alat-bantu` under `Referensi 38 Indikator EPSS`, Indicator `3.1.1` (`Tingkat Kematangan Pendefinisian Kebutuhan Statistik`) states: `"Mencakup GSBPM 1.1-1.6 (identifikasi kebutuhan, konsultasi pemangku kepentingan, tujuan keluaran, pemetaan konsep, cek data eksisting di INDAH, KAK) secara baku lintas unit."`
- **Expected / Needed:** Consistent GSBPM sub-process citations across the learning modules and the EPSS reference directory.
- **Why It Matters (Persona Perspective):** In standard GSBPM, checking existing data availability before launching a new collection falls under Phase 1 *Specify Needs* (1.5 *Check data availability*), whereas Phase 3 is *Build*, and standard GSBPM uses two-digit sub-process codes (`1.5`), not `3.1.5`. BPS Pembina Data staff and Walidata reading `Referensi Pembina` expect accurate alignment with EPSS Domain 3 (Proses Bisnis Statistik).
- **User / Learning Impact:** Creates minor domain confusion for coaches or auditors cross-referencing Unit 1 against Indicator 3.1.1.
- **Suggested Direction:** Update `"GSBPM 3.1.5"` in Topic 1 Unit 1 Step 4 to `"GSBPM 1.5 (Cek Ketersediaan Data)"` so it matches Indicator `3.1.1` on `/alat-bantu`. (Verification Needed: confirm if `3.1.5` came from a specific local BPS workbook section numbering rather than GSBPM sub-process numbering, and label clearly either way.)
- **Confidence:** High
- **Evidence Basis:** Directly Observed (internal inconsistency between two screens; external GSBPM alignment Verification Needed if referencing a local BPS workbook code)

### [P5-04] Internal mitigation and decision codes ("M-09", "DEC-012", "M-04", "M-14", "L505-507", "M-05") exposed in Referensi Pembina copy

- **Severity:** Minor
- **Location:** `Referensi Pembina (Opsional)` accordions in Topic 1 Unit 3 Step 4, Topic 1 Unit 4 Step 4, Topic 1 Unit 5 Step 4, and Topic 2 Unit 1 Step 4
- **Observed:** Visible text inside the expandable `Referensi Pembina (Opsional)` panels includes internal authoring/mitigation tags:
  - Topic 1 Unit 3 Step 4: `"...untuk mencegah ketergantungan pada satu staf (M-09)."`
  - Topic 1 Unit 4 Step 4: `"Tekankan pembedaan DEC-012: kewajiban hukum ketat PP 51/1999 Ps. 26(2) berlaku untuk Survei (cegah M-04)..."`
  - Topic 1 Unit 5 Step 4: `"Fokus pada karantina erratum M-14 (Modul 2 Kualitas Data Jan 2024 hal. 51 L505-507): Lampu Merah wajib TAHAN..."`
  - Topic 2 Unit 1 Step 4: `"...serta antisipasi bias cakupan register administrasi (M-05)."`
- **Expected / Needed:** Clean, human-readable BPS coaching notes without internal project tracking IDs or source-document line numbers (`L505-507`).
- **Why It Matters (Persona Perspective):** Even though `Referensi Pembina` is collapsed by default, it is visible to OPD learners, Walidata, and BPS coaches. Opaque IDs such as `DEC-012` or `L505-507` look like unedited design-document shorthand rather than official sectoral statistics guidance.
- **User / Learning Impact:** Slightly reduces institutional polish and can puzzle curious OPD staff or external BPS coaches who open the optional panel.
- **Suggested Direction:** Strip all internal tags (`(M-09)`, `DEC-012`, `(cegah M-04)`, `M-14`, `L505-507`, `(M-05)`) from the `Referensi Pembina` strings while preserving the regulatory citations (`PerBPS 5/2020`, `PP 51/1999 Ps. 26(2)`, `Pedoman Kualitas Data Jan 2024 hal. 51`).
- **Confidence:** High
- **Evidence Basis:** Directly Observed

### [P5-05] Unexpanded GSBPM/EPSS shorthand ("4.4", "6.4", "N-2", "ARC") in Klinik Data 90-Minute Guide

- **Severity:** Minor
- **Location:** Team Readiness (`/kesiapan` -> `Panduan Sesi Klinik Data (90 Menit)`, `42-kesiapan.png`)
- **Observed:** While the learning player carefully simplifies GSBPM into plain Indonesian workflow stages (`Perencanaan`, `Pengumpulan`, `Pemeriksaan & Privasi`, `Rilis & Evaluasi`), the 90-minute Klinik Data guide on `/kesiapan` uses unexplained shorthand: `"Kerja Pasangan Audit Kelengkapan 4.4 & Privasi 6.4"` (`kelengkapan unit 4.4`, `kontrol privasi 6.4`) and `"Penyelarasan Bukti N-2 & Komitmen ARC"` (`2 kegiatan N-2`, `tanggal komitmen rilis ARC`).
- **Expected / Needed:** Plain-language expansions or brief parenthetical definitions for `GSBPM 4.4`, `GSBPM 6.4`, `N-2` (2-year/2-activity EPSS sampling window), and `ARC` (Advance Release Calendar / Jadwal Rilis Data) so non-BPS participants in a Klinik Data session immediately follow along.
- **Why It Matters (Persona Perspective):** `/kesiapan` is designed to be printed or exported (`Cetak Agenda Klinik (PDF)` / `Unduh Agenda (.md)`) and shared across Walidata, BPS Pembina Data, and OPD staff. Unexplained codes create unnecessary jargon barriers for newly rotated OPD staff attending their first Klinik Data.
- **User / Learning Impact:** Minor comprehension friction when OPD staff read the Klinik Data agenda without a BPS facilitator translating the acronyms aloud.
- **Suggested Direction:** Spell out `"kelengkapan unit (GSBPM 4.4)"`, `"kontrol privasi (GSBPM 6.4)"`, `"2 kegiatan tahun sebelumnya (N-2)"`, and `"jadwal komitmen rilis (ARC)"` on `/kesiapan`.
- **Confidence:** High
- **Evidence Basis:** Directly Observed

### [P5-06] Self-editable "Catatan Pembina / Verifikator BPS" and Klinik Data status blur 20 JP verification integrity

- **Severity:** Minor
- **Location:** Profile (`/saya`, `43-saya-profile.png`) and Job Aids (`/alat-bantu` -> `Kumpulkan Karya 20 JP`, `40-alat-bantu-20jp.png`)
- **Observed:** On `/saya`, under `"Progres Sertifikat 20 JP Saya"`, the learner sees an open input `"Catatan Pembina / Verifikator BPS (opsional)"` and `"Simpan Catatan Pembina"` directly editable by themselves. Similarly, on `/alat-bantu` under `Kumpulkan Karya 20 JP`, `"Status Verifikasi Klinik Data"` is a user-selectable dropdown containing `"Lulus Verifikasi Klinik Data bersama Walidata dan BPS"`.
- **Expected / Needed:** Clear framing that on-device verification notes and Klinik Data status are self-recorded tracking drafts until signed off offline by Walidata/BPS at a Klinik Data session (or protected behind a simple coach confirmation step), rather than appearing as authoritative verifier attestations.
- **Why It Matters (Persona Perspective):** Competency hour recognition (`20 JP` under PerLAN 6/2023) in regional ASN administration requires auditable separation between participant self-assessment and Pembina Data / Walidata verification.
- **User / Learning Impact:** Low immediate learning impact, but could cause misunderstandings when OPD staff submit exported `.json` or PDF summaries to BKPSDM or supervisors expecting official JP credit.
- **Suggested Direction:** Clarify the label on `/saya` and `/alat-bantu` as `"Catatan Pendampingan Klinik Data (Diisi saat Sesi Klinik bersama Pembina BPS)"` and add a small note that official 20 JP recognition relies on signed Klinik Data attendance/Berita Acara rather than self-selected app status alone.
- **Confidence:** Medium
- **Evidence Basis:** Directly Observed (governance implication grounded in visible PerLAN 6/2023 framing)

### [P5-07] Mismatched job-aid link in Topic 1 Unit 4 Step 4 and abrupt erratum reference in Unit 5 Step 1

- **Severity:** Minor
- **Location:** Topic 1 Unit 4 Step 4 (`28-u4-step4-meja-kerja.png`) and Topic 1 Unit 5 Step 1 (`29-u5-step1.png`)
- **Observed:** In Topic 1 Unit 4 (`Kapan Kegiatan OPD Wajib ROMANTIK?`), Step 4's action link reads `"Buka Kartu Serah Terima 10 Menit di Alat Kerja"`, even though Unit 4 focuses on distinguishing mandatory Survey ROMANTIK registration from voluntary Kompromin registration and checking INDAH. Separately, in Topic 1 Unit 5 Step 1 (`Templat Cacat Nyaris Disebar ke 20 Sekolah`), the opening paragraph introduces `"Buku pedoman cetak lama pun sempat salah tulis seolah Lampu Merah boleh lanjut"` before the learner has been introduced to the Quality Gates traffic-light system.
- **Expected / Needed:** Unit 4 Step 4 should point to the most relevant job aid (such as `"Buka Definisi & Metadata (Standar Data)"` or `"Buka Referensi 38 Indikator EPSS"`), and Unit 5 Step 1 should focus strictly on the realistic school template problem (missing NPSN column and merged headers), leaving the printed handbook erratum notice inside Step 3's `"KOREKSI PEDOMAN"` box (`31-u5-step3-practice.png`) where it has full context.
- **Why It Matters (Persona Perspective):** First-time OPD staff rarely carry the Jan 2024 BPS Quality Data handbook; opening Unit 5 with a meta-reference to a handbook typo distracts from the practical lesson, while linking Unit 4 ROMANTIK to a handover card misses a chance to reinforce Standar Data/EPSS preparation.
- **User / Learning Impact:** Minor narrative and navigation disconnect between learning units and practical tools.
- **Suggested Direction:** Point Unit 4 Step 4's button to `/alat-bantu?tab=epss` (or the Standar Data / Metadata workspace) and tighten Unit 5 Step 1's vignette so `"Lampu Merah"` and the Jan 2024 page 51 erratum are introduced cleanly in Steps 2 and 3.
- **Confidence:** High
- **Evidence Basis:** Directly Observed

### [P5-08] Unit 3 Step 3 ("Meja Kerja Kasus Dinas Pendidikan") relies on passive pin reading and clips the sample table horizontally

- **Severity:** Observation / Enhancement
- **Location:** Topic 1 Unit 3 Step 3 (`21-u3-step3-practice.png`, `22-u3-step3-pins-done.png`)
- **Observed:** Unlike Units 1, 2, 4, and 5 (which require choosing an answer, sorting cards, configuring a ROMANTIK decision tree, or tuning Quality Gate sliders), Unit 3 Step 3 asks learners only to click Pins 1 through 4 to read Before/After summaries (`Pin ditinjau: 1 dari 4`). Additionally, the sample Dinas Pendidikan table (`kode_kecamatan`, `npsn`, `putus_sekolah_sd`, `status_kelengkapan_unit`, `level_akses`) is horizontally clipped inside the left card, requiring sideways scrolling to see the key status columns (`LENGKAP_TERVERIFIKASI`, `SUSULAN_TERTUNDA`, `NIHIL_TERVERIFIKASI`).
- **Expected / Needed:** At least one quick interactive check (e.g., deciding how to handle `131102` with `NA` or verifying numerator/denominator alignment) and a clearer view of `status_kelengkapan_unit` without awkward horizontal clipping at `1440x900`.
- **Why It Matters (Persona Perspective):** The Dinas Pendidikan dropout & classroom Kompromin case is one of the strongest, most realistic BPS/OPD case studies in the entire application (covering MI Kemenag reconciliation, anti-false-zero completeness status, and village small-cell disclosure control). Having learners actively decide one issue in that case would deepen retention of metadata and completeness concepts.
- **User / Learning Impact:** Learners can click all four pins mechanically in seconds without actively testing their understanding of the metadata formula or completeness rule.
- **Suggested Direction:** Add a 1-question micro-decision at the end of the 4-pin walkthrough (or allow toggling the Before/After table view cleanly at full card width above the 4 pins) so `status_kelengkapan_unit` and `level_akses` are immediately legible.
- **Confidence:** High
- **Evidence Basis:** Directly Observed

### [P5-09] Minor mobile header truncation on Learning Player and Job Aids at 390x844

- **Severity:** Observation / Enhancement
- **Location:** Topic 1 Player (`/belajar/MOD-01`, `45-mobile-mod01.png`) and Job Aids (`/alat-bantu`, `46-mobile-alat-bantu.png`) at `390x844`
- **Observed:** At `390x844`, the progress label in the learning player top bar truncates to `"Langka..."` beside the 4-bar indicator, and the top-right OPD pill on `/alat-bantu` truncates to `"Dinas Komunikasi dan I..."`. No horizontal page overflow occurred on any tested mobile screen.
- **Expected / Needed:** Concise mobile labels (such as `"1/4: Situasi Nyata"`) so progress context stays readable without mid-word ellipsis.
- **Why It Matters (Persona Perspective):** Many kecamatan, nagari, and Puskesmas data handlers in Solok Selatan access web tools on smartphones between field or service duties.
- **User / Learning Impact:** Minimal impact (content remains fully readable and navigable), mostly visual polish.
- **Suggested Direction:** Use a compact step label on narrow mobile screens (`"Langkah 1/4"`) and hide or abbreviate the duplicate header OPD pill on `/alat-bantu` mobile since the full OPD name already appears in the hero banner directly below.
- **Confidence:** High
- **Evidence Basis:** Directly Observed

### [P5-10] Topic 1 lacks a quick visual distinction between INDAH, Portal Satu Data Daerah, and SIPD-RI e-Walidata

- **Severity:** Observation / Enhancement
- **Location:** Topic 1 (`/belajar/MOD-01`) and Learning Map (`/belajar`)
- **Observed:** Topic 1 (`1. Perencanaan & Standar Data`) references `INDAH` (Unit 1), `Portal Satu Data Daerah` (Units 1 & 3), and `SIPD-RI` (Unit 3 Pin 1), while `/kesiapan` rightly notes `"keselarasan portal pusat (INDAH dan SIPD-RI e-Walidata)"`. However, Topic 1 never gives OPD staff a simple 3-line comparison of which portal does what (INDAH/ROMANTIK by BPS, Portal Satu Data Daerah by Diskominfo, and SIPD-RI e-Walidata by Kemendagri).
- **Expected / Needed:** A brief clarification in Unit 1 or Unit 4 showing how checking `INDAH` and `Portal Satu Data Daerah` connects to `SIPD-RI e-Walidata` reporting.
- **Why It Matters (Persona Perspective):** In practice, OPD staff frequently confuse Kemendagri's SIPD-RI e-Walidata submission with BPS's INDAH/ROMANTIK metadata and Diskominfo's local Satu Data portal, leading to duplicated effort or "portal fatigue."
- **User / Learning Impact:** Adding a crisp 3-portal reference note would further reduce real-world confusion for OPD data handlers.
- **Suggested Direction:** Add a compact 3-item comparison box or glossary pill for `"SIPD-RI e-Walidata vs INDAH vs Portal Satu Data"` in Topic 1 Unit 1 or Unit 4.
- **Confidence:** Medium
- **Evidence Basis:** Directly Observed (external portal fatigue context based on BPS domain expertise)

---

## F. Step-by-Step Experience

### Landing Page (`/`)
- **What was experienced and interacted with:** Inspected desktop (`1440x900`, `01-landing-top.png`, `01-landing-full.png`) and mobile (`390x844`, `44-mobile-landing.png`), tested FAQ accordion items (including NIK upload prohibition, 20 JP recognition pathway, and Kepala OPD 1-page policy brief) and tabs.
- **Notable findings:** `P5-01` (pre-loaded `"Rahmi"` / `"Dinas Komunikasi dan Informatika"` profile banner on initial load).
- **Positive observations:** Clear institutional co-branding (`BPS Kabupaten Solok Selatan` + `Dinas Komunikasi dan Informatika`), explicit rejection of fake leaderboards/point-grinding, honest offline/≤ 5 MB framing, and clear role segmentation (`Pengelola Data OPD`, `Walidata & Pemeriksa`, `Staf Baru & Mutasi`).

### Onboarding (`/mulai`)
- **What was experienced and interacted with:** Navigated from `"Mulai Sekarang"` through Step 1 (5 OPD roles, `02-onboarding.png`), Step 2 (2 operational context toggles for sample survey vs administrative compilation and <30 days mutasi status, `03-onboarding-step2.png`), Step 3 (all 5 diagnostic cases, `04-onboarding-step3.png`), and the adaptive result screen (`05-onboarding-result.png`).
- **Notable findings:** `P5-01` (Diskominfo and `Pemeriksa Data OPD` pre-selected on arrival).
- **Positive observations:** Superb domain triage in Step 2 (distinguishing Kompromin from sample surveys and catching recently rotated staff) and authentic diagnostic cases in Step 3 that unlock `"JALUR CEPAT TATA KELOLA"` when fundamentals are already mastered.

### Beranda (`/beranda`)
- **What was experienced and interacted with:** Entered `/beranda` from `/mulai` (`06-beranda.png`), inspected the active learning focus card (`Tata Kelola Walidata & Persiapan Bukti EPSS`), optional reference cards, and the 3 quick-access workplace tools (`Kartu Serah Terima 10 Menit`, `Formulir Standar Data`, `Daftar Cek Privasi Data`).
- **Notable findings:** None beyond `P5-01` carried over from the default profile.
- **Positive observations:** Calm, uncluttered workspace that puts practical forms right alongside the learning path.

### Learning Map (`/belajar`)
- **What was experienced and interacted with:** Navigated via top nav `"Belajar"` (`07-belajar-map.png`), inspected `"Jalur Utama Anda"`, `"Topik Tambahan (Opsional)"` (Topics 1-4 plus collapsible `Topik Tambahan: Survei & Big Data`), and `"Latihan & Evaluasi"` (`Latihan Pengingat 2 Menit`, `Ujian Studi Kasus`).
- **Notable findings:** Topic 1 is titled `"1. Perencanaan & Standar Data"` (very clear, though slightly different phrasing from `"Perencanaan & Persiapan Data"`).
- **Positive observations:** Isolating survey/big data sampling material into an optional collapsible module prevents overwhelming Kompromin-only OPD staff.

### Topic 1 (`Perencanaan & Standar Data`, `/belajar/MOD-01`: Units 1 to 5 + Completion)
- **What was experienced and interacted with:** Completed all 5 units sequentially, expanded glossary pills (`INDAH`, `Standar Data Statistik (SDS)`, `Metadata Statistik`, `Walidata Pendukung`, `ROMANTIK`, `Kompromin`, `Quality Gates (QG)`, `Kode Referensi`), opened the `"Tahap 1 dari 4: Perencanaan"` workflow popover, tested wrong/incomplete choices in Units 1, 2, 4, and 5 before solving, expanded `"Referensi Pembina (Opsional)"` in every unit, and reached the Topic Completion screen (`34-topic1-complete.png`).
  - **Unit 1 (`Cek Data Lama Sebelum Mendata Ulang`):** Tested wrong choice (`12-u1-step3-wrong.png`), verified constructive feedback, completed Step 4 (`13-u1-step4-meja-kerja.png`).
  - **Unit 2 (`Kunci 5 Unsur Standar Data`):** Used Dinas PUPR `"Baik/Sedang/Rusak"` vs `"Kilometer"` example (`15-u2-step2.png`), tested wrong card-sort (`17-u2-step3-wrong.png`), solved all 3 cards (`Konsep & Definisi`, `Klasifikasi`, `Ukuran & Satuan`), completed Step 4.
  - **Unit 3 (`Tulis Draf Metadata Anti-Mutasi`):** Toggled the mutasi resilience simulation (`19-u3-step2.png` -> `20-u3-step2-toggled.png`), inspected all 4 pins in `Meja Kerja Kasus Dinas Pendidikan` (`21-u3-step3-practice.png`, `22-u3-step3-pins-done.png`), completed Step 4.
  - **Unit 4 (`Kapan Kegiatan OPD Wajib ROMANTIK?`):** Toggled the Step 2 ROMANTIK switch (`24-u4-step2.png` -> `25-u4-step2-toggled.png`), tested `"Belum Dicek"` INDAH blocker in `Simulator Keputusan ROMANTIK` (`27-u4-step3-belum-indah.png`), verified Survey legal obligation (`PP 51/1999 Ps. 26(2)`), regional jurisdiction (`BPS Kab/Kota vs Provinsi vs Pusat`), and completed Step 4 (`28-u4-step4-meja-kerja.png`).
  - **Unit 5 (`Uji Templat & Tahan Lampu Merah`):** Tested Red Light (`12%/8%`, `32-u5-step3-red-light.png`) and Yellow Light (`3%/2%`) blocking in `Inspektor Toleransi Quality Gates (QG) 1`, set both sliders to `0%` + Sign-off Person approval to unlock Green Light (`33-u5-step3-green.png`), and completed Topic 1 (`34-topic1-complete.png`).
- **Notable findings:** `P5-02` (sticky footer blocking `Periksa Susunan` in Unit 2 Step 3), `P5-03` (`GSBPM 3.1.5` vs `1.1-1.6`), `P5-04` (leaked tags `M-09`, `DEC-012`, `M-04`, `M-14`, `L505-507`), `P5-07` (Unit 4 Step 4 link & Unit 5 Step 1 abrupt erratum mention), `P5-08` (passive Unit 3 case workbench & table clipping), `P5-09` (mobile `"Langka..."` truncation), `P5-10` (INDAH/Portal SDI/SIPD-RI distinction).
- **Positive observations:** Deeply authentic Solok Selatan scenarios (39 nagari, 12 Korwil / 214 SD, MI Kemenag reconciliation, PUPR road conditions), precise legal citations (`PP 51/1999 Ps. 26(2)`, `PerBPS 4/2020`, `PerBPS 5/2020`, `Perka BPS 117/2023`, `UU 16/1997 Ps. 21`, `UU 27/2022`), and standardized OPD archive naming templates (`[NamaOPD]_01_Cek_INDAH_DaftarData`, etc.).

### Sample Unit in Topic 2 (`Menyiapkan Tabel Rapi & Kelengkapan Data`, `/belajar/MOD-02`, Unit 1)
- **What was experienced and interacted with:** Entered via Topic 1 completion CTA (`35-topic2-u1-step1.png`), walked through `"Rekap WhatsApp 14 Puskesmas di Dinas Kesehatan"` (`36-topic2-u1-step2.png`), solved the 3-card sorting exercise (`37-topic2-u1-step3.png`), and inspected Step 4 including `Referensi Pembina (Opsional)`.
- **Notable findings:** `P5-02` (sticky footer overlapping card 03's `"Batas Cakupan Data"` button at `1440x900`) and `P5-04` (leaked `(M-05)` tag in `Referensi Pembina`).
- **Positive observations:** Addressing register scope inflation (`"UMKM Pemohon Izin Usaha"` vs all UMKM in the regency) alongside `"142 anak"` messy Excel cells shows genuine statistical rigor in plain language.

### Job Aids (`/alat-bantu`)
- **What was experienced and interacted with:** Opened from Topic 2 Unit 1 Step 4 (`38-alat-bantu.png`), inspected `Definisi & Metadata` (5-component Standar Data CSV exporter + 3-Metadata Markdown exporter, `39-alat-bantu-standar.png`), `Kumpulkan Karya 20 JP` (`40-alat-bantu-20jp.png`), tested pasting a synthetic 16-digit NIK and small cell `n = 1` (`1311010101900001,Sangir,1`) to verify local Privacy Guard blocking (`Cetak / Simpan PDF` disabled), inspected `Referensi 38 Indikator EPSS` (`41-alat-bantu-epss.png`), and spot-checked mobile (`46-mobile-alat-bantu.png`).
- **Notable findings:** `P5-06` (self-selected Klinik Data verification status), `P5-09` (mobile OPD pill truncation).
- **Positive observations:** Immediately usable offline-ready forms (`CSV`, `Markdown`, `PDF`), automatic 16-digit NIK and small-cell (`n <= 2`) privacy guard, and a searchable 38-indicator EPSS directory showing exact IPS percentage weights and Domain 2 Level 4 annual-review reminders.

### Team Readiness (`/kesiapan`)
- **What was experienced and interacted with:** Opened via top navigation (`42-kesiapan.png`), reviewed the OPD readiness summary, privacy threshold notice, leadership policy caveat, and 5-block 90-minute Klinik Data agenda.
- **Notable findings:** `P5-05` (unexpanded `4.4`, `6.4`, `N-2`, `ARC` acronyms).
- **Positive observations:** Enforces `n < 3` anonymity protection, clearly separates staff technical readiness from structural leadership responsibilities (Perkada, APBD, functional statisticians, mutasi handover policy, INDAH & SIPD-RI alignment), and equips BPS/Walidata coaches with a concrete 90-minute Klinik Data facilitation guide.

### Profile (`/saya`)
- **What was experienced and interacted with:** Opened via `"Profil: Rahmi"` (`43-saya-profile.png`), inspected the 3-part 20 JP certificate tracker (`Ujian Studi Kasus` 6 JP, `2x Klinik Data` 4 JP, `Karya Nyata OPD` 10 JP), OPD/role settings (with 10 Solok Selatan OPDs listed), private topic progress list, and offline `.json` backup/restore section.
- **Notable findings:** `P5-01` (default `"Rahmi"` starter profile), `P5-06` (self-editable `"Catatan Pembina / Verifikator BPS"`).
- **Positive observations:** Complete local/offline backup portability (`.json` export with automatic NIK rejection) and explicit `"PRIVAT - TIDAK DITAMPILKAN DI PAPAN PUBLIK"` reassurance that respects civil-servant dignity.

---

## G. Positive Findings

1. **Authentic Operational Alignment with Regional OPD Realities:** Every scenario reflects genuine Solok Selatan and Pemda workflows: 39 nagari, 14 Puskesmas sending WhatsApp photos, 12 Korwil (214 SD) with MI Kemenag reconciliation, PUPR road condition vs unit length confusion, and register scope over-claiming in Dinas Koperasi/UMKM.
2. **Accurate Regulatory & Technical Grounding Without Bureaucratic Dryness:** The app accurately teaches Perpres 39/2019 role boundaries (Produsen Data vs Walidata vs Pembina Data), PP 51/1999 Ps. 26(2) (mandatory ROMANTIK for surveys vs voluntary strategic Kompromin), PerBPS 4/2020 (5 SDS components), PerBPS 5/2020 (MS-Keg/Var/Ind), Perka BPS 117/2023 (Quality Gates), and UU 16/1997 + UU 27/2022 PDP without feeling like a stiff regulatory lecture.
3. **Adaptive Respect for Adult ASN Learners:** The 5-case diagnostic in `/mulai` unlocks `"JALUR CEPAT TATA KELOLA"` so experienced staff or Walidata are not forced through introductory topics, while still leaving Topics 1-4 available as optional references.
4. **Anti-Mutasi Continuity Built Into Tools & Pedagogy:** Rather than treating metadata as a compliance chore, Unit 3 frames metadata as anti-mutasi memory, paired with the `"Kartu Serah Terima 10 Menit"` job aid and standardized OPD folder-naming templates (`[NamaOPD]_01_...`).
5. **Working Local Privacy Guard & Team Privacy Thresholds:** Pasting a 16-digit NIK or small cell (`n <= 2`) into the portfolio scanner immediately blocks export/submission locally, and `/kesiapan` suppresses team breakdowns below `n = 3` to prevent individual staff shaming.
6. **Honest Boundaries Around Training vs Structural Policy:** `/kesiapan` explicitly reminds leaders and coaches that microlearning improves staff skills and document tidiness, while IPS advancement still depends on Perkada, SK Tim Data, APBD budget, functional statisticians, mutasi rules, and INDAH/SIPD-RI alignment.

---

## H. Recommendations

### Priority 1: Necessary Fixes
1. **Replace silent pre-loaded `"Rahmi"` / Diskominfo identity on fresh visits with explicit OPD + role confirmation in `/mulai` (`P5-01`)**
   - *Intended outcome:* Every first-time OPD staff member (Dinas Kesehatan, Disdik, PUPR, Dinsos, etc.) begins with their own OPD and role accurately configured, preventing role misrouting and skewed `/kesiapan` counts.
2. **Fix sticky bottom footer overlap on Practice steps (`P5-02`)**
   - *Intended outcome:* Desktop learners at `1440x900` can click every card-sorting option and `"Periksa Susunan"` button cleanly without encountering blocked clicks behind the sticky footer bar.
3. **Clean up internal IDs (`M-09`, `DEC-012`, `M-04`, `M-14`, `L505-507`, `M-05`) and reconcile `GSBPM 3.1.5` vs `GSBPM 1.5` (`P5-03`, `P5-04`)**
   - *Intended outcome:* `Referensi Pembina` reads as authoritative, consistent BPS coaching guidance aligned with EPSS Indicator `3.1.1`.

### Priority 2: High-Value Improvements
4. **Clarify self-tracking vs official Pembina verification on `/saya` and `/alat-bantu` (`P5-06`)**
   - *Intended outcome:* Learners and supervisors clearly understand that in-app Klinik Data notes and verification status support offline 20 JP portfolio preparation and still require formal Pembina/Walidata sign-off.
5. **Expand unexplained shorthand (`GSBPM 4.4`, `GSBPM 6.4`, `N-2`, `ARC`) in `/kesiapan` (`P5-05`)**
   - *Intended outcome:* Both BPS coaches and non-specialist OPD staff reading the printed 90-minute Klinik Data agenda understand every step without jargon friction.
6. **Align Topic 1 Unit 4 Step 4 job-aid link and move Unit 5's handbook-erratum intro out of Step 1 (`P5-07`)**
   - *Intended outcome:* Learners see a cohesive bridge from ROMANTIK/Unit 4 to Standar Data/EPSS job aids, and encounter the Jan 2024 handbook erratum only after Quality Gates Lampu Merah is introduced.

### Priority 3: Optional Enhancements
7. **Make Topic 1 Unit 3 Step 3 (`Meja Kerja Kasus Dinas Pendidikan`) interactive and widen its table view (`P5-08`)**
   - *Intended outcome:* Learners actively practice judging `NA` vs `0` and metadata formulas on the Disdik table without horizontal clipping.
8. **Add a concise 3-portal note (`INDAH`, `Portal Satu Data Daerah`, `SIPD-RI e-Walidata`) in Topic 1 and shorten mobile step header text (`P5-09`, `P5-10`)**
   - *Intended outcome:* OPD staff avoid portal confusion in daily work and smartphone learners no longer see `"Langka..."` truncation.

---

## I. Final Verdict

1. **Does the homepage work for this persona?**
   Yes, strongly. With BPS Solok Selatan and Diskominfo institutional framing, role-specific entry cards, zero fake gamification, and clear offline/20 JP expectations, it speaks directly to regional ASN data managers and Walidata, aside from the confusing pre-loaded `"Rahmi"` banner (`P5-01`).
2. **Does the target learning module (Onboarding + Topic 1 + sample Topic 2 + Job Aids/Team Readiness) work for this persona?**
   Yes. The operational scenarios, Kompromin vs Survey differentiation, 5-component Standar Data sorting, ROMANTIK decision simulator, Quality Gates inspector, and downloadable job aids are exceptionally faithful to real BPS PSS and EPSS coaching objectives, with only the sticky-footer click blockage (`P5-02`) and minor copy polish (`P5-03`, `P5-04`, `P5-07`) needing fixes.
3. **Would this persona realistically continue or complete the experience?**
   Yes. Adaptive fast-tracking (`Jalur Cepat Tata Kelola`), 2 to 3 minute unit lengths, offline `.json` portability, and direct workplace templates give both experienced Walidata and busy OPD staff genuine reasons to finish and return to `/alat-bantu` during routine reporting cycles.
4. **What is the strongest aspect of the product?**
   Its tight, authentic translation of national statistical regulations (Perpres 39/2019, PP 51/1999, PerBPS 4/2020 & 5/2020, Perka BPS 117/2023, UU 27/2022 PDP, and 38 EPSS indicators) into concrete local Solok Selatan OPD problem-solving and ready-to-use workplace tools.
5. **What is the most important unresolved concern?**
   Pre-populating a default `"Rahmi"` / `"Dinas Komunikasi dan Informatika"` / `"Pemeriksa Data OPD"` profile for brand-new visitors before onboarding (`P5-01`), combined with the sticky footer obscuring bottom Practice buttons at `1440x900` (`P5-02`).
