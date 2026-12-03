# Kelas 0, Langkah 1: "Kenapa Data Tidak Bisa Langsung Jadi?"

Last updated: 2026-12-03. Authority: `D-31`, `docs/curriculum-blueprint.md`.
Supersedes the parked narrative script `docs/content/course-0/cerita-1.md` and the uncommitted 3D desk prototype for Kelas 0 Langkah 1.

## 0. Lesson Specification
- **Placement:** Kelas 0 (*Pengenalan GSBPM & Ekosistem*), Langkah 1 of 6.
- **Pedagogical mechanic (Susun -> Coba Proses -> Lihat Akibat -> Perbaiki):** every screen frames a concrete OPD statistical task (**Tugas OPD: Hitung jumlah Posyandu aktif di 3 kecamatan untuk laporan pimpinan**) using the 4 official SDI stages from `modul-03` section 2.1, each paired with a 3-to-4-word operational sub-label:
  1. **Perencanaan Data** (*Sepakati definisi & kriteria*)
  2. **Pengumpulan Data** (*Himpun angka dari kecamatan*)
  3. **Pemeriksaan Data** (*Cek duplikat & salah ketik*)
  4. **Penyebarluasan Data** (*Kirim laporan ke pimpinan*)
- **Curriculum grounding:** `docs/kurikulum/modul-03-proses-bisnis-statistik.md` section 2.1 (*Keselarasan antara SDI dan GSBPM*: 4 SDI stages aligned with 8 GSBPM phases) and `docs/kurikulum/ringkasan-pembelajaran-pss.md` section 05.
- **Primary visual primitive:** `Interactive Pipeline` (deterministic 4-stage SDI workflow simulator expanding into 8 GSBPM phases on Screen 5).
- **Visual encoding:** 3 kecamatan records use distinct geometric shapes (`circle`, `square`, `triangle`) with explicit calculation notes (`Hitung yg buka & tutup`, `Hanya yg buka bulan ini`, `Tanpa catatan kriteria`) when unaligned vs unified green `check` badges (`Definisi sama: buka rutin`) when aligned.
- **Pacing & ergonomics:** 5 micro-screens, 2 to 3 minutes total, free retries, ungraded, responsive on `390x844` and `1440x900`.
- **Pandu role:** compact inline avatar beside 1-sentence micro-feedback (lightweight, no VO required by default).
- **Pustaka output:** Takeaway Card *"Peta 4 Tahap SDI -> 8 Fase GSBPM"*.

---

## Screen 1: Samakan Definisi Sebelum Mengumpulkan
- **Context:** Explicit `Tugas OPD` bar plus 3 shape-coded kecamatan cards showing why `14 + 9 + 12` produces `?` (*Definisi berbeda*).
- **Interaction:** Stage 2 is locked to `Pengumpulan Data`; learner picks Stage 1 from 3 choices (`Kumpulkan Ulang`, `Perencanaan Data` with sub-label *Sepakati definisi & kriteria dulu*, `Langsung Jumlahkan`) and clicks **Coba Proses**.
- **Consequence loop:** Distractors keep the definitions mismatched (`?`); only `Perencanaan Data` aligns all 3 kecamatan onto one definition (`Seragam`) and unlocks **Lanjut**.

---

## Screen 2: Pemeriksaan Data Sebelum Penyebarluasan
- **Context:** Stages 1 and 2 (`Perencanaan Data`, `Pengumpulan Data`) are locked green, while raw records still carry visible red error badges (`Melati 2x`, `Kec. C: 120 Salah ketik`).
- **Interaction:** Learner arranges `Pemeriksaan Data` and `Penyebarluasan Data` into Stage 3 and Stage 4, then clicks **Coba Proses**.
- **Consequence loop:** Placing `Penyebarluasan Data` first sends an erroneous `144?` report to leadership; placing `Pemeriksaan Data` first cleans the errors and produces `35` (*Laporan valid*), unlocking **Lanjut**.

---

## Screen 3: Susun Alur Penyelenggaraan Data Utuh
- **Context:** Target report banner (`35 Posyandu aktif, definisi seragam, tanpa duplikat dan salah ketik`) above 4 empty stages.
- **Interaction:** Learner arranges all 4 official SDI stages (each showing its concrete sub-label) via tap-to-place or drag-and-drop and clicks **Uji Alur Kerja**.
- **Consequence loop:** The deterministic simulator (`simulateFullPipeline`) honestly simulates all 24 permutations (`empty-report`, `mismatched`, or `dirty-report`) and highlights the exact failing stage until the safe sequence succeeds.

---

## Screen 4: Diagnosis Kasus Kantor OPD
- **Visual stage:** 2 realistic OPD reporting problems with live status pills (`Ada duplikat & lonjakan` -> `Tersaring & wajar`, `Definisi belum seragam` -> `Definisi seragam`) above the 4 SDI stages (each with its concrete sub-label).
- **Interaction:** Learner selects the missing stage (`Pemeriksaan Data` for Case 1, `Perencanaan Data` for Case 2) with free retries and localized feedback.

---

## Screen 5: 4 Tahap SDI -> 8 Fase GSBPM & Kartu Pustaka
- **Visual stage:** The 4 official SDI stages expand directly into the **8 Fase GSBPM** (`modul-03` section 2.1), with tappable phase chips showing concise plain-language previews.
- **Takeaway Card saved to Pustaka:**
  - **Title:** `Peta 4 Tahap SDI -> 8 Fase GSBPM`
  - **One-line rule:** `"Jangan langsung mengumpulkan atau menyebarluaskan angka. Pastikan alur data utuh dari perencanaan, pengumpulan, pemeriksaan, hingga penyebarluasan."`
- **Primary CTA:** **`Selesai Langkah 1`** (persists completion to `step_completions`, unlocks Langkah 2 on Beranda).
