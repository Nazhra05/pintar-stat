> **Archived (2026-11-27, D-21):** history only. The current reference is `PRD.md` v5. The Course 0 session list in section 6 is input for the later course discussion, not a decision.

# Draft: app architecture (menus, courses, home) and Course 0 in depth

Task: P-04. Written 2026-11-27. Status: sections 1 to 5 **agreed by the owner on 2026-11-27** ("Setuju", focus on Course 0 first; Course 1 visible as an icon only, not clickable; progress step by step, no rush). Section 6 (Course 0 in depth) and the mascot roles in section 7 **agreed by the owner on 2026-11-27** ("Cocok"); the owner judges each piece as it is built, one at a time. Replaces the first-journey table of `app-skeleton-draft.md` section 3 (D-17).

Marking: **[Doc]** stated in `docs/kurikulum/` (file and page), **[Owner]** stated or agreed by the owner (date), **[Proposal]** to be agreed or rejected.

## 1. Starting points
- [Owner, 2026-11-27] Users are only the sectoral statistics agents in the OPDs. There is no BPS coach role in the app.
- [Owner, 2026-11-27] The problem: many agents are indifferent to running sectoral statistics well; they do what they are told and never ask why. They are not to blame: statistics is one task among many.
- [Owner, 2026-11-27] Success is measured inside the app: progress and activity of agents and OPDs, shown as a ranking (OPD and individual). The ranking formula comes later from BPS; not designed now. Local development uses dummy data.
- [Owner, 2026-11-27] GSBPM is the base of everything. The five modules are a knowledge base retrieved when the journey needs them (for example, planning needs metadata, so a session on metadata opens there).
- [Owner, 2026-11-27] The current `PRD.md` is not a reference for this; it will be rewritten from these drafts (P-01).

## 2. The thread of the journey
- One story continues through all courses: one data set (births in one kecamatan) with the same official mascot characters.
- Each step is driven by a **need**: the story hits something the learner does not know yet, and only then a short **bekal** session opens, drawn from the modules.
- Two node types on the path: **cerita** (story session, the case) and **bekal** (short knowledge session triggered by the story). Every bekal, once opened, is kept in **Pustaka**.

## 3. Courses (a chain, like Brilliant's course list)
Courses 1 to 4 follow the 4 SDI stages, each a group of GSBPM phases ([Doc] `modul-03` 2.1 Tabel 1; `ringkasan-pembelajaran-pss.md` Hal. 22 to 26).

| Course | GSBPM phases | Status now |
|---|---|---|
| 0. Kenapa Data Perlu Diurus | short tour of 1 to 8 | Built in depth first |
| 1. Perencanaan | 1 Identifikasi Kebutuhan, 2 Perancangan, 3 Pembangunan | Shown as icon and title only, not clickable |
| 2. Pengumpulan | 4 Pengumpulan | Not shown yet |
| 3. Pemeriksaan | 5 Proses, 6 Analisis | Not shown yet |
| 4. Penyebarluasan | 7 Diseminasi, 8 Evaluasi | Not shown yet |

- [Proposal, agreed] Survey-only subprocesses (2.4 sample design, 4.1 frame and sample, 5.6 weights) stay out of the basic courses: OPD data is almost all compilation of administrative records (EPSS indicator 10101 evidence, `docs/research/epss-foundation.md` section 7).
- Planned bekal per course (for later courses, kept here so nothing is lost): Course 1: Standar Data, Metadata, Kode Referensi (`modul-01`), Rekomendasi Kegiatan Statistik and ROMANTIK (`modul-05`, Hal. 37), quality gates (`modul-02`). Course 2: accuracy and timeliness (`modul-02`). Course 3: consistency and comparability (`modul-02`), confidentiality (GSBPM 6.4). Course 4: interoperability and open formats, walidata and the SDI portal (`modul-01`), Forum SDI (`modul-04`), periodic review.

## 4. Menus
Mobile: bottom nav. Desktop: top bar.
1. **Beranda**
2. **Belajar:** the course chain; opening a course shows its path of cerita and bekal nodes.
3. **Pustaka:** every bekal opened so far, reopenable as a reference at work; fills like a collection.
4. **Peringkat:** tabs OPD and Individu (dummy data for now).
5. **Saya:** through the avatar: own progress, finished courses, badges.
Session screens are full screen without navigation.

## 5. Beranda (first screen)
1. **Mascot with a "Lanjutkan" card.** The mascot has a job, not decoration: it greets according to the learner's state (new, away for a while, OPD rising in the ranking) and points to the next session in one tap. This is where mascot animation matters (amends D-16).
2. **Short course chain** with "you are here".
3. **Ranking snippet:** my OPD's position and the top 5.

Features left out on purpose: lives, timers, arcade points, sound effects.

## 6. Course 0 "Kenapa Data Perlu Diurus" in depth [Owner, 2026-11-27: agreed, judged piece by piece]
Goal: awareness of *why*: why a number needs a definition, why the OPD is a statistics producer, why a shared process exists. No skill drills. The name GSBPM appears only in session 5, after the learner has felt the problem.

Every cerita keeps the beats Situasi, Coba, Kenapa, Bawa ke kerja (`app-skeleton-draft.md` section 4). Bekal sessions are 1 to 2 minutes: one idea, one small interaction, one line to remember.

| # | Node | What happens | Interaction | Opens bekal (source) |
|---|---|---|---|---|
| 1 | Cerita: Satu angka, dua versi | The head of office needs the number of births in one kecamatan for tomorrow's meeting. The health office says 412, the civil registry says 389. Why? | Pick the reasons the numbers differ: definition (born alive vs registered), period, place (where born vs where resident); each choice explained | Data dan Statistik ([Doc] Hal. 3) |
| 2 | Cerita: Kamu juga produsen statistik | The agent thinks "statistics is BPS's job" | Sort examples into statistik dasar, sektoral, khusus | Jenis Statistik ([Doc] Hal. 5, UU 16/1997) |
| 3 | Cerita: Dari mana angkamu datang? | The 412 comes from a register at the health centre | Match sources to census, survey, compilation of administrative records, other | Cara Pengumpulan Data ([Doc] Hal. 6) |
| 4 | Cerita: Kalau tiap OPD punya angkanya sendiri | Each office publishes its own number; the regency has three versions | Choose what would prevent it: one standard, metadata, shared codes, data that can be shared | Satu Data Indonesia, at awareness level ([Doc] Hal. 11 to 12) |
| 5 | Cerita: Ternyata ada urutannya | The steps skipped in session 1 fall onto an 8-phase map; the name GSBPM and why statistics offices use it | Susun langkah: order the steps of the births story | GSBPM ([Doc] Hal. 21) and Tahapan SDI ([Doc] Hal. 22) |
| 6 | Cerita: Kalau satu langkah dilewati | Skip phase 1: data nobody uses. Skip validation: a wrong number goes public. Skip evaluation: the same mistake next year | Apa yang terjadi kalau dilewati | none (uses what was opened) |
| 7 | Cerita: Pekerjaan saya ada di mana? | The learner's own tasks (recapping a register, sending a report) | Pilah ke peta: sort own tasks onto the phases | none; course complete, badge, Course 1 visible |

Changes from D-13: sessions 3 to 6 of the old first journey (one data set through the phases, two phases per session) move to Courses 1 to 4, where they get depth. Course 0 spends that time on the "why" (sessions 2 to 4 and 6), as the owner asked.

## 7. Mascots in the story [Owner, 2026-11-27]
- **Pandu** (blue): the learner's colleague in the OPD and the guide on Beranda.
- **Susi** (orange): the head of division who asks for the data.
- **Tani** (green): the health centre officer who holds the register.
- Sources: official files in `references/brand/Karakter BPS (Maskot)/`, plus the two Canva designs already exported to `references/brand/canva-karakter/` (portrait and landscape, 10 pages and one MP4 each). The owner's Canva projects also hold one video per character, not exported yet. Pandu has many official poses; Susi and Tani have fewer references, so generated variants of them drifted in the Gemini era: never generate new poses.

## 8. Earlier open questions (answered)
1. The official mascots in `references/brand/Karakter BPS (Maskot)/` are Pandu (blue, 6 poses), Susi (orange, sheet), and Tani (green, sheet). Which roles do they play in the story (for example the learner's colleague, the head of office, the health centre officer)? "Jojo" in the old `public/mascots/` is not among the official files and is not used.
2. Is the Course 0 session list in section 6 right, and is 7 cerita plus 6 bekal the right size?
