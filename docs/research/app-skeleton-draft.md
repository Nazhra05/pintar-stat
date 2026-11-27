# Draft: the skeleton of PINTAR-STAT (journey, courses, sessions, fun learning)

Task: P-03. Written 2026-11-27 by the router at the owner's request. Status: **draft for the owner to agree or reject part by part**, not a requirement. Agreed parts move into `PRD.md` (through P-01) and `DESIGN.md` (icons and components).

Same marking rule as `docs/research/epss-foundation.md`: **[Doc]** stated in `docs/kurikulum/` (file and section given), **[Decided]** already agreed (decision ID given), **[Proposal]** my recommendation, to be agreed or rejected.

Why this draft exists: the owner judged the icons and components of mockup option 1 too shallow, and named the cause: the app has no skeleton yet (journey, courses, fun learning concept). Products such as Brilliant feel distinctive because each icon and component comes from the content it teaches. So the skeleton comes first; the visual language follows it (section 7).

## 1. Principles the skeleton rests on
- [Decided] Direct goal: awareness and basic competence of OPD staff; IPS is long-term context (PRD section 1).
- [Decided] Core unit: a session built around one realistic OPD work case, inside an ordered learning path with visible progress (D-09, FR-02, FR-03).
- [Decided] Recognition at OPD level, never a ranking of people; no arcade points (D-09, FR-04, PRD section 3).
- [Doc] Most OPD data assessed in EPSS is compiled from administrative records (`epss-foundation.md` section 7).
- [Doc] Every EPSS indicator follows one ladder: do it, standardise it, document it, review it, update it (`epss-foundation.md` section 2). Solok Selatan is stuck at level 3 because the review step is missing in practice (same file, sections 7 and 8).
- [Proposal] So the app teaches **doing the work well**, not reciting the modules: the content follows the life of one data set, and the EPSS principles appear as checks inside that work.

## 2. Two ways to cut the courses
| | A. One EPSS module = one course | B. Courses follow the data cycle (recommended) |
|---|---|---|
| Shape | Course 0 plus five courses named after modules 1 to 5 (the owner's wish in the old D-17, git `282d36c`) | Course 0 plus four courses for the four SDI stages, plus one course on making it a routine in the OPD |
| Strength | Maps one-to-one to the official curriculum and EPSS domains | Matches how a data manager actually works; one case can use several principles at once; the "review" gap gets its own course |
| Weakness | Modules 4 and 5 are mostly about the institution, which one data manager cannot change (`epss-foundation.md` section 3, group C); topics feel like a syllabus | Each course draws from several modules, so traceability needs the mapping column below |

[Proposal] Choose B. Every chapter keeps a source column back to the modules, so nothing from the official curriculum is lost and a Coach can still see which EPSS domain a session serves.

## 3. The journey (option B)
Names are plain everyday Indonesian as they would appear in the app.

| Course | Chapters (proposal) | Main sources |
|---|---|---|
| 0. Kenalan dengan data OPD | 1. Data apa yang dipegang OPD saya · 2. Statistik dasar, sektoral, khusus · 3. Kenapa data harus bisa dilacak orang lain | `modul-05` 2.2; `modul-01` 6.2 (metadata survives rotation) |
| 1. Merencanakan data | 1. Siapa yang butuh data ini dan untuk apa · 2. Satu definisi untuk semua · 3. Cek dulu, mungkin datanya sudah ada · 4. Lapor rencana ke BPS | `modul-03` Bab 3; `modul-01` 2.2.1 and Bab 5; `modul-05` Bab 3 |
| 2. Mengumpulkan dari catatan administrasi | 1. Register, formulir, dan rekap · 2. Kode yang sama: NIK dan kode wilayah · 3. Data dari kantor lain · 4. Dua kantor, dua angka | `modul-03` 2.2 and Bab 4; `modul-01` 2.2.3, 2.2.4 |
| 3. Memeriksa data | 1. Data ganda dan data hilang · 2. Total yang tidak cocok · 3. Bisa dibandingkan dengan tahun lalu? · 4. Titik periksa sebelum data keluar | `modul-02` Bab 3 (quality gates) and 4.2, 4.5 |
| 4. Menyajikan dan menjaga data | 1. Metadata yang menempel pada data · 2. Tepat waktu: jadwal rilis · 3. Format yang bisa dipakai orang lain · 4. Yang tidak boleh dibuka | `modul-01` 2.2.2; `modul-02` 4.3, 4.4; `modul-04` 2.4 |
| 5. Jadikan kebiasaan di OPD | 1. Tulis caranya sekali (SOP) · 2. Tinjau rutin, bukan saat penilaian saja · 3. Bekerja dengan walidata dan BPS | maturity chapters of all modules; `modul-04` Bab 4; `epss-foundation.md` sections 2 and 7 |

- [Proposal] Size: 3 to 4 chapters per course, 3 to 4 sessions per chapter, so about 60 to 80 sessions in total. Writing good cases is the real cost of this app.
- [Proposal] First version: Course 0 and Course 2 complete (administrative data is what OPDs actually handle), the other courses visible on the path as later steps. Course order on the path stays 0 to 5.
- [Proposal] A rotated or new data manager (P3) starts at Course 0 like everyone else; no separate onboarding path in the first version.

## 4. Anatomy of one session
[Proposal] Every session has the same four beats, so users learn the rhythm once:
1. **Kasus:** a short situation from OPD work, with the real artefact (a table, a form, two numbers, a request letter). Example cases: "Kepala dinas minta satu angka kelahiran, dua kantor memberi angka berbeda" (Dinkes vs Disdukcapil); "Rekap bantuan bibit dari 11 kecamatan, totalnya tidak sama dengan jumlah baris"; "Petugas lama pindah, file Excel-nya tidak ada keterangan kolom".
2. **Kerjakan:** one interaction from the catalogue in section 5.
3. **Kenapa:** feedback on every choice, right or wrong, in one or two sentences each, with the source principle named in plain words.
4. **Bawa ke kerja:** one concrete habit for the user's own desk (for example "Tulis definisi dan periode di baris pertama setiap rekap").

Rules: little text per screen; retry is free and has no penalty; no timer.

## 5. Fun learning: what makes it fun without arcade
[Proposal] "Fun" here means the satisfaction of solving a real puzzle and seeing your own progress, not points. The sources of fun, and what we deliberately leave out:

| Source of fun | How it shows in the app |
|---|---|
| Curiosity ("kok bisa beda?") | Every session opens with a puzzling case, not a definition |
| The "aha" of solving | The user acts on real-looking data, then sees why |
| Feeling competent | Cases get harder inside a chapter; free retry; feedback explains instead of judging |
| Visible progress | The path fills from 0%; chapters close with a clear "tuntas" moment |
| Belonging | The OPD finishes chapters together; recognition goes to the OPD (FR-04) |
| Left out on purpose | Points, streak pressure, lives, timers, individual rankings, sound effects (PRD section 3) |

**Interaction catalogue** (each type becomes one reusable component and one icon motif):
1. **Susun langkah:** choose the right steps and put them in order (already in FR-03).
2. **Bandingkan dua catatan:** two tables or definitions side by side; mark what differs (period, area, definition).
3. **Temukan yang janggal:** tap the wrong cells in a small table (duplicate NIK, wrong region code, total that does not add up).
4. **Lengkapi keterangan:** attach the right metadata labels to a data set.
5. **Pilah:** sort items into groups (survey or compilation; basic, sectoral, or special statistics).
6. **Baca angkanya:** a table or chart and a claim; is the claim supported?

Note: types 2 to 6 go beyond "choosing and ordering steps" in FR-03; adding them changes FR-03 and needs the owner's agreement.

## 6. Progress and recognition
- [Proposal] Personal: percentage per course and for the whole path, chapter marks (`4/4`), and "continue where you stopped" (FR-02). Private by default.
- [Proposal] OPD: share of sessions finished by the OPD's active members, and a shared milestone when the OPD finishes a chapter together ("Dinas Kesehatan tuntas Bab 1 bersama"). OPDs are listed side by side; no person is ranked (FR-04).
- [Proposal] Badges, certificates, or study hours wait for the owner's open question (PRD section 7, question 2).

## 7. What this means for the visual language
- [Decided] Colour and background direction: mockup option 1 "Langit Pagi" (D-12).
- [Proposal] A custom vector icon set built from this skeleton instead of generic emoji: one emblem per course (6), one icon per interaction type (6), one per data-cycle stage (4), and state icons (done, locked, current, retry). All drawn on one grid with one stroke and fill rule in the option 1 palette.
- [Proposal] One component per interaction type in section 5, designed at the gate together with the icons.
- [Proposal] Simple geometric icons can be drawn as SVG by the designer; detailed illustrations in the style of `Referensi Warna dan Gaya.png` are better sourced from Canva or an illustrator (D-10).

## 8. Questions for the owner
1. Course cut A or B (section 2)?
2. Is the journey in section 3 right: courses, chapter names, and the first-version scope (Course 0 and Course 2)?
3. Is the four-beat session (section 4) right?
4. Which interaction types (section 5) belong in the first version? Each one beyond type 1 changes FR-03.
5. Is the OPD recognition in section 6 the right shape?
