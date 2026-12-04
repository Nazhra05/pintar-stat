# Kelas 0, Langkah 6: "Pekerjaan Saya Ada di Fase Mana?"

Last updated: 2026-12-04. Authority: `D-31`, `docs/curriculum-blueprint.md`.

## 0. Lesson Specification
- **Placement:** Kelas 0 (*Pengenalan GSBPM & Ekosistem*), Langkah 6 of 6 (final step of Kelas 0, awarding *Melek Data* milestone).
- **Pedagogical approach (distinct from Langkah 1-5):** Avoids overwhelming learners with 8 buckets + 8 cards at once (high cognitive load on `390x844`). Uses **Progressive-Narrowing Workplace Triage -> Full 8-Phase GSBPM Compass**:
  - Screen 1 teaches the 2-step mental shortcut (*Paruh Awal 1-4* vs *Paruh Akhir 5-8*, then zoom into 4 phases).
  - Screens 2-4 present 1 concrete daily OPD desk task per screen on a focused 4-phase dial.
  - Screen 5 opens the full 8-segment **Kompas GSBPM** (official numbers & phase names only, zero spoiler clues) for 2 cross-cycle synthesis tasks.
  - Screen 6 delivers the interactive **Kompas Pustaka 8 Fase** plus the **Kelas 0 Tuntas (`Melek Data`)** milestone card.
- **Curriculum grounding:** Full synthesis of all 8 GSBPM phases (`docs/kurikulum/modul-03-proses-bisnis-statistik.md` Tabel 1 and `docs/kurikulum/ringkasan-pembelajaran-pss.md` section 05).
- **Anti-spoiler & cognitive load rules:**
  - 6 clean micro-screens, 1 desk task visible at a time.
  - Phase tiles show only phase number + official Indonesian GSBPM name (never include giveaway verbs or clues underneath during challenge screens).
  - Concise 1-sentence Pandu feedback appears only after selection.
- **Primary visual primitive:** `GsbpmCompass` (`src/components/learning/gsbpm-compass.tsx`) supporting 2-half triage, 4-phase half-dial, and full 8-phase interactive compass.
- **Pustaka output:** Takeaway Card *"Kompas 8 Fase GSBPM untuk Kerja Harian OPD"*.

---

## Screen 1: Pintasan Dua Paruh (Sempitkan Dulu)
- **Visual stage:** Single **Kartu Tugas Meja Kerja** at top: `"Menyamakan kode kecamatan dari 3 berkas laporan puskesmas."`
- **Two-step interaction (low cognitive load):**
  1. Learner first selects the half: `Paruh Awal (Fase 1-4)` or `Paruh Akhir (Fase 5-8)`.
  2. Once `Paruh Akhir` is chosen, the dial zooms into `5. Proses`, `6. Analisis`, `7. Diseminasi`, `8. Evaluasi` (names only) -> learner taps `5. Proses`.
- **Consequence loop:** Instant 1-sentence feedback confirms why cleaning/integrating incoming files sits in **Fase 5: Proses**.

---

## Screen 2: Meja Kerja 1 (Paruh Awal)
- **Visual stage:** Single desk card: `"Memeriksa apakah indikator yang diminta pimpinan sudah tersedia di BPS."`
- **Interaction:** 4-phase Paruh Awal dial (`1. Identifikasi Kebutuhan`, `2. Perancangan`, `3. Pembangunan`, `4. Pengumpulan`; names only).
- **Answer:** `1. Identifikasi Kebutuhan`.

---

## Screen 3: Meja Kerja 2 (Paruh Awal)
- **Visual stage:** Single desk card: `"Menguji coba formulir isian baru ke 2 petugas desa sebelum dipakai se-kabupaten."`
- **Interaction:** 4-phase Paruh Awal dial (`1` to `4`, names only).
- **Answer:** `3. Pembangunan`.

---

## Screen 4: Meja Kerja 3 (Paruh Akhir)
- **Visual stage:** Single desk card: `"Menyatukan tabel akhir dengan catatan metadata lalu menyerahkannya ke Walidata."`
- **Interaction:** 4-phase Paruh Akhir dial (`5` to `8`, names only).
- **Answer:** `7. Diseminasi`.

---

## Screen 5: Kompas Penuh 8 Fase (2 Kasus Lintas Siklus)
- **Visual stage:** Full 2x4 **Kompas GSBPM** showing all 8 official phases (`1` to `8`, clean numbered tiles, zero spoiler descriptions), paired with 1 desk card at a time (`Kasus 1 dari 2` -> `2 dari 2`):
  1. `"Menyamarkan sel berjumlah 1 orang agar identitas warga tidak mudah ditebak."` -> `6. Analisis`
  2. `"Menyusun catatan perbaikan SOP setelah rilis data tahunan selesai."` -> `8. Evaluasi`
- **Consequence loop:** Each accurate placement lights up its compass tile and records the phase on the compass ring.

---

## Screen 6: Kompas Pustaka & Gelar Melek Data
- **Visual stage:**
  1. Interactive **Kompas Pustaka 8 Fase GSBPM** grouped by the 4 SDI stages (tapping any phase reveals 1 crisp OPD work example for quick desk reference).
  2. Compact **Kelas 0 Tuntas** milestone card showing the official `/icons/title-0-melek-data.svg` emblem and title **`Melek Data`**.
- **Takeaway Card saved to Pustaka:**
  - **Title:** `Kompas 8 Fase GSBPM untuk Kerja Harian OPD`
  - **One-line rule:** `"Setiap pekerjaan data OPD punya rumah di 8 fase GSBPM: mulai dari cek kebutuhan, rancang, bangun, kumpulkan, proses, analisis, diseminasi, hingga evaluasi."`
- **Primary CTA:** **`Selesai Kelas 0`** (persists completion of Langkah 6 to `step_completions`, returning to Beranda with all 6 Langkah done).
