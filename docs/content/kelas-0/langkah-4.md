# Kelas 0, Langkah 4: "Paruh Awal Peta: Sebelum Data Dikumpulkan (Fase 1-4)"

Last updated: 2026-12-04. Authority: `D-31`, `docs/curriculum-blueprint.md`.

## 0. Lesson Specification
- **Placement:** Kelas 0 (*Pengenalan GSBPM & Ekosistem*), Langkah 4 of 6.
- **Pedagogical approach (distinct from Langkah 1, 2, 3):** Avoids repeating Langkah 1's drag-and-drop pipeline. Uses a **Blueprint X-Ray, Spot & Fix Mini-Spreadsheet, and Domino Causal Timeline Rail (Fase 1 -> 2 -> 3 -> 4)**. Learners diagnose broken workplace artifacts and trace root causes upstream before data collection begins.
- **Curriculum grounding:**
  - `docs/kurikulum/modul-03-proses-bisnis-statistik.md` Bab 3 & Bab 4:
    - Fase 1 (*Identifikasi Kebutuhan*): konfirmasi kebutuhan, cek ketersediaan data (`3.1.5`), proposal/KAK.
    - Fase 2 (*Perancangan*): pengajuan rekomendasi BPS/ROMANTIK & Standar Data (`3.2.1`), konsep & definisi variabel (`3.2.3`).
    - Fase 3 (*Pembangunan* / *Implementasi Rancangan*): instrumen pengumpulan (*dummy table* rapi), uji coba instrumen (`3.3.3`).
    - Fase 4 (*Pengumpulan*): pelatihan/penyamakan persepsi petugas (`4.2`), pengumpulan data (`4.3`).
- **Anti-spoiler & cognitive load rules:**
  - 6 lightweight micro-screens, 1 focused visual manipulation per screen, max 1 short prompt sentence.
  - Timeline nodes display only official phase names (`1. Identifikasi Kebutuhan`, `2. Perancangan`, `3. Pembangunan`, `4. Pengumpulan`) without clue subtitles during diagnosis screens.
  - Concise 1-sentence Pandu feedback shown only after interaction.
- **Primary visual primitive:** `UpstreamTimelineLab` (`src/components/learning/upstream-timeline-lab.tsx`) with interactive 4-phase domino rail, clickable proposal card, toggleable design desk, and clickable 3x3 spreadsheet defect fixer.
- **Pustaka output:** Takeaway Card *"Peta Paruh Awal: Fase 1 sampai 4"*.

---

## Screen 1: Gejala Muncul Saat Pengumpulan
- **Context:** `Tugas OPD: Himpun jumlah ruang belajar aktif dari 7 kecamatan.`
- **Visual stage:** Compact **Pratinjau Isian Masuk** showing 3 messy rows (`"12 ruang"`, `"dua belas"`, `[Kosong]`) linked to a 4-node horizontal domino rail (`1. Identifikasi Kebutuhan` -> `2. Perancangan` -> `3. Pembangunan` -> `4. Pengumpulan`, neutral labels only).
- **Prompt:** *"Formulir sudah disebar, tetapi petugas mengisi dengan format beragam. Ketuk fase yang terlewat sebelum disebar."*
- **Consequence loop:** Tapping other phases shows honest partial feedback; tapping **Fase 3: Pembangunan** (uji coba instrumen) sends a lime repair wave into Fase 4 and standardizes the preview entries.

---

## Screen 2: Audit Kartu Usulan (Cek Sebelum Mulai)
- **Context:** `Usulan OPD: Survei Baru Jumlah Ruang Kelas SD se-Kabupaten.`
- **Visual stage:** Tactile **Kartu Usulan Kegiatan** with 3 clickable sections (no clue highlights):
  1. `Estimasi Biaya: Rp 45 juta`
  2. `Cek Data Tersedia: Belum diperiksa`
  3. `Jadwal Rapat Internal: Pekan depan`
- **Prompt:** *"Data ruang kelas sebenarnya sudah rutin tercatat di sistem pendidikan. Bagian mana yang harus diperiksa lebih dulu?"*
- **Consequence loop:** Tapping `Cek Data Tersedia` flips it to `Ditemukan di Dapodik & BPS -> Hindari survei ganda`, naming **Fase 1: Identifikasi Kebutuhan**.

---

## Screen 3: Meja Rancangan (Dua Keputusan Kunci)
- **Context:** `Tahap: Fase 2 (Perancangan) untuk kegiatan statistik baru OPD.`
- **Visual stage:** Compact 2-switch **Panel Rancangan** wired to a live **Gerbang Walidata & BPS** indicator:
  - Switch A: `Definisi Variabel` (`Belum baku` / `Ditetapkan baku`)
  - Switch B: `Rekomendasi BPS (ROMANTIK)` (`Lewati` / `Ajukan`)
- **Interaction:** Learner toggles switches and clicks **Jalankan Simulasi**.
- **Consequence loop:** Deterministic 4-state evaluator shows exact downstream failure when either switch is OFF; turning both ON opens the green gate and anchors **Fase 2: Perancangan**.

---

## Screen 4: Perbaiki Template Tabel (Spot & Fix)
- **Context:** `Instrumen Kompromin: Template Rekap Fasilitas Kesehatan.`
- **Visual stage:** Interactive 3x3 mini spreadsheet (`Kecamatan`, `Jumlah & Satuan` merged header, rows with clean cells like `Sangir` alongside 2 concrete machine-unfriendly defects: merged header `Jumlah & Satuan`, and mixed text-number value `"14 buah"`).
- **Prompt:** *"Ketuk 2 sel yang akan menyulitkan pengolahan otomatis."*
- **Consequence loop:** Tapping a clean cell gives 1-sentence confirmation that it is already clean; tapping each defective cell repairs it in place (`Jumlah` | `Satuan`, and `14` | `unit`). Fixing both turns the sheet status to `Siap Uji Coba` and names **Fase 3: Pembangunan**.

---

## Screen 5: Detektif Akar Masalah (2 Kasus Cepat)
- **Visual stage:** Single-case focus card (`Kasus 1 dari 2` -> `2 dari 2`) above the clean 4-node rail (`Fase 1` to `Fase 4`, official phase names only, zero spoiler sub-labels):
  1. `Petugas lapangan berbeda cara menafsirkan pertanyaan saat pengumpulan berjalan.` -> `Fase 4: Pengumpulan`
  2. `Setelah angka masuk, baru disadari definisi dan satuan variabel belum disepakati.` -> `Fase 2: Perancangan`
- **Consequence loop:** Tapping the right phase lights the domino rail and advances cleanly; wrong taps shake gently with 1-sentence cause-and-effect guidance.

---

## Screen 6: Peta Paruh Awal & Kartu Pustaka
- **Visual stage:** Interactive 4-station rail (`Fase 1` -> `Fase 2` -> `Fase 3` -> `Fase 4`) where tapping any phase displays 1 concise OPD deliverable chip.
- **Takeaway Card saved to Pustaka:**
  - **Title:** `Peta Paruh Awal: Fase 1 sampai 4`
  - **One-line rule:** `"Pastikan kebutuhan dan ketersediaan data dicek (Fase 1), rancangan dan rekomendasi jelas (Fase 2), instrumen diuji coba (Fase 3), baru petugas dibekali dan mengumpulkan data (Fase 4)."`
- **Primary CTA:** **`Selesai Langkah 4`** (persists completion to `step_completions`, unlocks Langkah 5 on Beranda).
