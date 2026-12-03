# Kelas 0, Langkah 1: "Kenapa Data Tidak Bisa Langsung Jadi?"

Last updated: 2026-12-03. Authority: `D-31`, `docs/curriculum-blueprint.md`.
Supersedes the parked narrative script `docs/content/course-0/cerita-1.md` and the uncommitted 3D desk prototype for Kelas 0 Langkah 1.

## 0. Lesson Specification
- **Placement:** Kelas 0 (*Pengenalan GSBPM & Ekosistem*), Langkah 1 of 6.
- **Pedagogical goal:** learner experiences directly that producing a usable statistic requires an ordered workflow, sees what breaks when planning or checking is skipped, and meets the **GSBPM** map as the official 8-phase expansion of that workflow (manipulate first, name later).
- **Curriculum grounding:** `docs/kurikulum/modul-03-proses-bisnis-statistik.md` section 2.1 (*Keselarasan antara SDI dan GSBPM*: 4 SDI stages aligned with 8 GSBPM phases) and `docs/kurikulum/ringkasan-pembelajaran-pss.md` section 05.
- **Primary visual primitive:** `Interactive Pipeline` (4 high-level stages expanding into 8 GSBPM phases on Screen 5).
- **Example dataset (Kompromin-first):** active *posyandu* count across 3 fictional *kecamatan* (`Kecamatan A`, `Kecamatan B`, `Kecamatan C`) requested for a department meeting. Neutral, administrative, relatable across OPDs, zero personal-data sensitivity.
- **Pacing & ergonomics:** 5 micro-screens, 2 to 3 minutes total, at most 2 short sentences per screen, free retries, ungraded, responsive on `390x844` and `1440x900`.
- **Pandu role:** compact inline avatar beside the 1-sentence micro-feedback (lightweight, no VO required by default), preserving canvas space on mobile.
- **Pustaka output:** Takeaway Card *"Peta 4 Tahap Kerja Data -> 8 Fase GSBPM"*.

---

## Screen 1: Visual Hook (Skip Planning)
- **Beat:** Visual Hook (direct manipulation, zero lecture preamble).
- **Visual stage (60% of screen):**
  - Clean 4-block pipeline track: `[1. Rencanakan]` -> `[2. Kumpulkan]` -> `[3. Olah & Cek]` -> `[4. Sebarluaskan]`.
  - Block 1 (`Rencanakan`) is visibly dimmed/bypassed with a dashed jump arrow straight into Block 2 (`Kumpulkan`).
  - Below the track sits an empty 3-row mini table (`Kec. A`, `Kec. B`, `Kec. C`).
  - Primary interactive trigger right on the visual: button **`Langsung Kumpulkan`**.
- **Prompt copy (Indonesian, 2 short sentences):**
  > "Pak Kadis minta jumlah posyandu aktif di 3 kecamatan hari ini. Coba lewati tahap **Rencanakan** dan langsung klik **Kumpulkan**."
- **Instant visual reaction after tap:**
  - Three mismatched rows animate into the mini table, with yellow/red mismatch tags highlighted on each row:
    - `Kec. A`: `14` *(termasuk posyandu tutup sementara)*
    - `Kec. B`: `9` *(hanya yang buka bulan ini)*
    - `Kec. C`: `12` *(tanpa keterangan kriteria)*
  - Total slot displays `?` instead of a clean sum.
- **Micro-feedback (1 sentence) + CTA `Lanjut`:**
  > "Tanpa kesepakatan di tahap **Rencanakan**, tiap kecamatan menghitung dengan aturan sendiri sehingga angkanya tidak bisa dijumlahkan."

---

## Screen 2: Guided Discovery 1 (Skip Checking)
- **Beat:** Guided Discovery (test skipping a second stage on the same pipeline).
- **Visual stage:**
  - Same 4-block pipeline. Block 1 (`Rencanakan`) and Block 2 (`Kumpulkan`) are now green/checked (all 3 kecamatan use the same definition).
  - Block 3 (`Olah & Cek`) is dimmed with a dashed jump arrow straight to Block 4 (`Sebarluaskan`).
  - Interactive trigger on the visual: button **`Langsung Sebarluaskan`**.
- **Prompt copy (Indonesian, 2 short sentences):**
  > "Sekarang definisinya sudah seragam. Coba lewati tahap **Olah & Cek** dan langsung kirim hasilnya ke pimpinan."
- **Instant visual reaction after tap:**
  - A compact "Laporan ke Pak Kadis" output card pops up with two pulsing red callouts directly on the rows:
    - `Posyandu Melati` listed twice (`Duplikat`).
    - `Kec. C` shows `120` instead of `12` (`Salah ketik`).
  - Output total badge flashes `144?` in error tint.
- **Micro-feedback (1 sentence) + CTA `Lanjut`:**
  > "Data mentah hampir selalu membawa duplikat atau salah ketik; tahap **Olah & Cek** menyaringnya sebelum angka keluar dari OPD."

---

## Screen 3: Guided Discovery 2 (Build the Safe Sequence)
- **Beat:** Guided Discovery (learner actively orders the 4 blocks).
- **Visual stage:**
  - Four empty numbered slots (`1` -> `2` -> `3` -> `4`) connected by arrows.
  - Below the slots sit the 4 shuffled stage tokens: `Sebarluaskan`, `Olah & Cek`, `Rencanakan`, `Kumpulkan`.
  - Tap-to-place (mobile-friendly, no brittle drag-only interaction; optional drag on desktop).
- **Prompt copy (Indonesian, 1 sentence):**
  > "Susun 4 tahap kerja ini dalam urutan yang aman agar angkanya siap dipakai."
- **Validation & localized feedback (free retry):**
  - If learner places a block in the wrong slot, the token gently nudges back with a 1-sentence reason:
    - Placing `Kumpulkan` before `Rencanakan`: *"Tentukan aturan dan definisinya dulu di **Rencanakan** sebelum mengumpulkan data."*
    - Placing `Olah & Cek` before `Kumpulkan`: *"Belum ada data yang bisa diperiksa sebelum tahap **Kumpulkan** berjalan."*
    - Placing `Sebarluaskan` before `Olah & Cek`: *"Jangan kirim data mentah sebelum dibersihkan di tahap **Olah & Cek**."*
  - Once all 4 slots match (`Rencanakan` -> `Kumpulkan` -> `Olah & Cek` -> `Sebarluaskan`), the pipeline lights up green sequentially left to right and outputs a clean verified badge: **`35 posyandu aktif (siap pakai)`**.
- **Micro-feedback (1 sentence) + CTA `Lanjut`:**
  > "Urutan ini menjaga satu angka tetap konsisten dari awal permintaan sampai ke tangan pengambil keputusan."

---

## Screen 4: Applied Check (Quick Pipeline Diagnosis)
- **Beat:** Applied Check (transfer to 2 mini OPD desk symptoms, ungraded, free retry).
- **Visual stage:**
  - The completed 4-block pipeline sits at the bottom as 4 tappable answer targets (`Rencanakan`, `Kumpulkan`, `Olah & Cek`, `Sebarluaskan`).
  - Above it, one crisp symptom card appears at a time (Item `1/2`, then `2/2`).
- **Prompt copy (Indonesian, 1 sentence):**
  > "Masalah ini muncul di kantor. Klik tahap mana yang terlewat."
- **Items & localized feedback:**

| # | Symptom card (Indonesian) | Expected tap | Feedback on correct tap | Feedback on wrong tap (hint) |
|---|---|---|---|---|
| 1 | "Rekap 3 puskesmas sudah masuk, tapi ada 2 desa tercatat ganda dan totalnya melonjak." | **`Olah & Cek`** | "Tepat. Duplikat dan lonjakan angka seharusnya tertangkap di tahap **Olah & Cek**." | "Di sini datanya sudah terkumpul, tapi belum diperiksa dan dibersihkan. Coba pilih tahap pemeriksaannya." |
| 2 | "Dua staf mengumpulkan data sekolah dengan batasan berbeda karena tidak ada kesepakatan di awal." | **`Rencanakan`** | "Tepat. Kesepakatan apa yang dihitung dan batasannya ditetapkan di tahap **Rencanakan**." | "Masalahnya terjadi sebelum data dikumpulkan karena aturannya belum disepakati. Coba pilih tahap paling awal." |

- After item `2/2` is tapped correctly, CTA **`Lihat Peta Lengkap`** appears.

---

## Screen 5: Reveal & Takeaway Card (Saved to Pustaka)
- **Beat:** Name the concept after experience + save Takeaway Card to Pustaka (`FR-08`).
- **Visual stage:**
  - The 4-block pipeline smoothly expands vertically/horizontally to reveal the **8 Fase GSBPM** nested directly under those 4 stages (`modul-03` section 2.1):
    - **Rencanakan** -> `1. Identifikasi Kebutuhan` · `2. Perancangan` · `3. Pembangunan`
    - **Kumpulkan** -> `4. Pengumpulan`
    - **Olah & Cek** -> `5. Proses` · `6. Analisis`
    - **Sebarluaskan** -> `7. Diseminasi` · `8. Evaluasi`
  - Tapping any of the 8 phase chips shows a 5-word plain-language preview tooltip (optional exploration, zero clutter).
- **Reveal copy (Indonesian, 2 short sentences):**
  > "Dalam statistik resmi, 4 tahap tadi dirinci menjadi **8 fase baku bernama GSBPM**. Di Langkah berikutnya, kita kenali siapa saja aktornya dan bagaimana peta ini dipakai di OPD."
- **Takeaway Card saved to Pustaka:**
  - **Title:** `Peta 4 Tahap Kerja Data -> 8 Fase GSBPM`
  - **Visual:** compact 4-to-8 mapping diagram above.
  - **One-line rule:** `"Jangan langsung kumpul atau langsung kirim. Pastikan urutan prosesnya utuh dari perencanaan sampai evaluasi."`
- **Primary CTA:** **`Selesai Langkah 1`** (marks Kelas 0 Langkah 1 complete, saves Takeaway Card to Pustaka, unlocks Langkah 2).

---

## Owner Approvals (2026-12-03)
1. **Dataset choice (Approved):** *jumlah posyandu aktif di 3 kecamatan* is approved as a neutral, relatable Kompromin example across OPDs.
2. **Pandu role (Approved):** Pandu appears as a compact inline avatar beside the 1-sentence micro-feedback (lightweight, no VO required by default).
