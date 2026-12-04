# Kelas 0, Langkah 5: "Paruh Akhir Peta: Dari Angka Mentah ke Siklus Baru (Fase 5-8)"

Last updated: 2026-12-04. Authority: `D-31`, `docs/curriculum-blueprint.md`.

## 0. Lesson Specification
- **Placement:** Kelas 0 (*Pengenalan GSBPM & Ekosistem*), Langkah 5 of 6.
- **Pedagogical approach (distinct from Langkah 1-4):** Uses an **Interactive Data Lab** (live table-to-chart cleaner, privacy cross-tab disclosure lab, before/after release tester) culminating in a **Rive-Animated Annual GSBPM Cycle Engine** (`public/learning/gsbpm-cycle.riv`) that lets learners visually experience why cutting Fase 8 repeats last year's errors in Year 2.
- **Curriculum grounding:**
  - `docs/kurikulum/modul-03-proses-bisnis-statistik.md` Bab 5 & Bab 6:
    - Fase 5 (*Proses*): integrasi, penyuntingan (editing/duplikat/outlier), agregat (`5.1`).
    - Fase 6 (*Analisis*): tabulasi & penyahihan, interpretasi objektif, *disclosure control* (`5.2.3`).
    - Fase 7 (*Diseminasi*): sinkronisasi data & metadata, format terbuka, manajemen rilis (`6.1`).
    - Fase 8 (*Evaluasi*): masukan evaluasi, evaluasi hasil, rencana aksi perbaikan ke siklus berikutnya (`6.2`).
- **Anti-spoiler & cognitive load rules:**
  - 6 lightweight micro-screens, 1 visual sandbox per screen, max 1 short prompt sentence.
  - No hint badges on rows, cells, or options before interaction; learner discovers via live visual feedback (distorted bar chart, privacy exposure callout, copy-to-Excel test, and Rive cycle crash vs smooth loop).
- **Visual tooling:** Custom Rive `.riv` state machine (`tools/rive/gsbpm-cycle/scene.rml` -> `public/learning/gsbpm-cycle.riv`) rendered via `@rive-app/react-canvas` with accessible reduced-motion SVG parity, paired with crisp `motion` SVG data-lab components (`src/components/learning/downstream-cycle-lab.tsx`).
- **Pustaka output:** Takeaway Card *"Peta Paruh Akhir & Siklus Evaluasi"*.

---

## Screen 1: Bersihkan Tabel, Lihat Grafiknya (Fase 5: Proses)
- **Context:** `Data mentah masuk: Jumlah Posyandu Aktif di 4 kecamatan.`
- **Visual stage:** Split **Tabel Mini + Grafik Batang Live**. Four rows appear (`Sangir: 12`, `Sangir: 12` duplicate, `Pauh Duo: 420` typo outlier, `Sungai Pagu: 10`, `KPGD: 9` -> 5 compact rows total, clean layout). The live SVG bar chart visibly stretches out of scale because of `420`.
- **Prompt:** *"Grafik ini terlihat tidak wajar. Ketuk 2 baris bermasalah di tabel untuk membersihkannya."*
- **Consequence loop:** Tapping clean rows confirms they are consistent; tapping the duplicate row removes the duplicate, tapping `420` corrects it to `11`. The bar chart immediately rescales smoothly to balanced bars -> names **Fase 5: Proses**.

---

## Screen 2: Lindungi Identitas di Tabel Silang (Fase 6: Analisis)
- **Context:** `Draft tabel publikasi: Penerima Bantuan Khusus per Kecamatan.`
- **Visual stage:** Compact 4-row cross-tab (`Sangir: 18`, `Sungai Pagu: 14`, `Pauh Duo: 1`, `KPGD: 22`; zero pre-warning highlight).
- **Prompt:** *"Tabel ini siap terbit, tetapi ada risiko identitas warga mudah ditebak. Pilih tindakan yang tepat."*
- **Interaction:** Three neutral action buttons:
  1. `Terbitkan apa adanya`
  2. `Gabungkan kelompok kecil`
  3. `Hapus seluruh tabel`
- **Consequence loop:** `Terbitkan apa adanya` triggers a realistic visual callout pointing to the `1` cell (*1 warga di Pauh Duo mudah dikenali*); `Hapus seluruh tabel` blanks all insights; `Gabungkan kelompok kecil` merges small cells safely (`Pauh Duo & KPGD: 23`) -> names **Fase 6: Analisis** (*disclosure control*).

---

## Screen 3: Uji Dua Berkas Rilis (Before / After: Fase 7 Diseminasi)
- **Context:** `Pilih berkas yang siap tayang di Portal Satu Data.`
- **Visual stage:** Two side-by-side release cards: **Berkas A** (`PDF Scan Tabel`) and **Berkas B** (`CSV Terbuka + Kartu Metadata`). Two interactive test buttons (`Uji olah di Excel`, `Cek definisi & sumber`) reveal live pass/fail badges on both cards before/when the learner picks the release-ready file.
- **Prompt:** *"Uji kedua berkas, lalu pilih berkas yang layak dirilis ke publik."*
- **Consequence loop:** Choosing Berkas A shows why scanned PDFs without metadata fail usability; choosing Berkas B confirms open format + metadata sync -> names **Fase 7: Diseminasi**.

---

## Screen 4: Putar ke Tahun Berikutnya (Rive Cycle Engine: Fase 8 Evaluasi)
- **Context:** `Tahun 1 selesai dirilis, tetapi sempat ada salah ketik & keterlambatan.`
- **Visual stage:** **Rive Interactive Cycle Wheel** (`public/learning/gsbpm-cycle.riv`) displaying the circular loop `Fase 5 -> Fase 6 -> Fase 7 -> [Jembatan Fase 8] -> Tahun 2 (Fase 1)`. A tactile switch toggles **Jembatan Evaluasi** (`Lewati` / `Aktifkan`) above button **`Putar ke Tahun 2`**.
- **Prompt:** *"Atur jembatan menuju Tahun 2, lalu putar siklusnya."*
- **Consequence loop:** Running with `Lewati` animates the cycle crashing into Tahun 2 with the exact same Tahun 1 error repeating; toggling `Aktifkan` lights the Fase 8 bridge lime green, feeds lessons back to Tahun 2 Fase 1, and names **Fase 8: Evaluasi**.

---

## Screen 5: Detektif Paruh Akhir (2 Kasus Cepat)
- **Visual stage:** Single-case card (`Kasus 1 dari 2` -> `2 dari 2`) above the 4-node rail (`5. Proses`, `6. Analisis`, `7. Diseminasi`, `8. Evaluasi`; official phase names only, no hint subtitles):
  1. `Tabel akhir sudah bersih, tetapi dirilis tanpa catatan definisi dan jadwal terbit.` -> `Fase 7: Diseminasi`
  2. `Kesalahan salah input yang sama terus terulang setiap tahun.` -> `Fase 8: Evaluasi`

---

## Screen 6: Siklus Utuh & Kartu Pustaka
- **Visual stage:** Interactive `5 -> 6 -> 7 -> 8 -> 1` summary loop (tapping any phase reveals 1 crisp OPD action).
- **Takeaway Card saved to Pustaka:**
  - **Title:** `Peta Paruh Akhir & Siklus Evaluasi`
  - **One-line rule:** `"Angka mentah dibersihkan (Fase 5), dicek kewajaran dan privasinya (Fase 6), dirilis terbuka bersama metadata (Fase 7), lalu dievaluasi agar tahun depan lebih baik (Fase 8)."`
- **Primary CTA:** **`Selesai Langkah 5`** (persists completion to `step_completions`, unlocks Langkah 6 on Beranda).
