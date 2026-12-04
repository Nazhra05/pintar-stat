# Kelas 0, Langkah 3: "Dua Jalur: Kompromin vs Survei"

Last updated: 2026-12-04. Authority: `D-31`, `docs/curriculum-blueprint.md`.

## 0. Lesson Specification
- **Placement:** Kelas 0 (*Pengenalan GSBPM & Ekosistem*), Langkah 3 of 6.
- **Pedagogical approach (distinct from Langkah 1 & 2):** Uses an interactive **Dual-Track Switchboard & Process Pruner** (`Live Rule Toggle` + animated SVG circuit + single-card rapid triage). Learners experience resource/data consequences before seeing official terms, prune unnecessary survey steps without spoiler labels, and classify 3 OPD cases one card at a time to keep cognitive load low.
- **Curriculum grounding:**
  - `docs/kurikulum/modul-03-proses-bisnis-statistik.md` Bab 2.2 & Tabel 2 (*Perbandingan Pelaksanaan Survei dan Kompilasi Produk Administrasi*: Kerangka Sampel, Pemilihan Sampel, Metode Pengumpulan, Instrumen Kuesioner vs Dummy Table, Menghitung Penimbang).
  - `docs/kurikulum/ringkasan-pembelajaran-pss.md` section 01 (*Cara Pengumpulan Data*: Sensus, Survei, Kompromin, Cara Lain).
- **Anti-spoiler & cognitive load rules:**
  - 6 lightweight micro-screens, 1 atomic decision per screen, max 1 short prompt sentence per screen.
  - Neutral option and module labels (never tag options with hints like "khusus survei" before the learner tests them).
  - Concise 1-sentence Pandu feedback appears only after action.
- **Primary visual primitive:** `DualTrackBoard` (`src/components/learning/dual-track-board.tsx`) with animated SVG dual-rail flow, live resource meter, clickable module pruner, and single-card triage deck.
- **Pustaka output:** Takeaway Card *"Dua Jalur: Kompromin vs Survei"*.

---

## Screen 1: Catatan Sudah Ada di Lapangan
- **Context:** `Tugas OPD: Hitung cakupan imunisasi balita dari 10 puskesmas bulan ini.`
- **Visual stage:** Two tactile path cards (neutral wording, no official terms yet):
  1. `Himpun laporan rutin puskesmas`
  2. `Datangi rumah warga satu per satu`
  Paired with a live visual **Meter Sumber Daya** (Waktu, Biaya, Duplikasi Kerja) that reacts when tested.
- **Interaction:** Learner picks a path and clicks **Coba Jalur**.
- **Consequence loop:** Choosing house-to-house spikes Waktu/Biaya red (*Catatan layanan sebenarnya sudah rutin dicatat puskesmas*); choosing routine records turns lime green and introduces **Kompromin** (*Kompilasi Produk Administrasi*).

---

## Screen 2: Kapan Catatan Saja Tidak Cukup?
- **Context:** `Tugas OPD: Ketahui alasan wisatawan batal menginap di Solok Selatan.`
- **Visual stage:** Two tactile path cards:
  1. `Ambil catatan jumlah kamar hotel`
  2. `Tanyakan langsung ke sampel pengunjung`
  Paired with a live **Pratinjau Hasil** panel.
- **Interaction:** Learner picks a path and clicks **Coba Jalur**.
- **Consequence loop:** Hotel records display `Jumlah tamu: 420` with `Alasan batal: [Tidak tercatat]` (visual blank gap); asking a sample of visitors captures real reasons and names **Survei**.

---

## Screen 3: Pangkas Aktivitas di Jalur Kompromin
- **Context:** `Jalur aktif: Kompromin (Rekap data puskesmas).`
- **Visual stage:** Interactive animated SVG circuit board displaying 6 neutral GSBPM activity switches (all ON initially, zero hints):
  - `Identifikasi Kebutuhan` (keep ON)
  - `Kerangka Sampel` (turn OFF)
  - `Dummy Table` (keep ON)
  - `Pemilihan Sampel` (turn OFF)
  - `Menghitung Penimbang` (turn OFF)
  - `Pemeriksaan Data` (keep ON)
- **Interaction:** Learner taps switches ON/OFF directly on the circuit and clicks **Uji Jalur**.
- **Consequence loop:** Deterministic evaluator checks all 64 toggle combinations. Leaving a survey-only block ON flags wasted sampling work; turning off a required Kompromin block breaks output integrity. All 3 survey-only blocks dimmed + 3 core blocks active lights the circuit lime green.

---

## Screen 4: Audit Rencana Kegiatan (Spot the Mismatch)
- **Context:** `Rencana Kompromin: Jumlah Guru Sekolah Negeri per Kecamatan.`
- **Visual stage:** Compact 3-part plan card with clickable rows (no hint badge):
  1. `Sumber: Laporan rutin tiap sekolah`
  2. `Instrumen: Kuesioner wawancara 40 pertanyaan`
  3. `Output: Tabel jumlah guru per kecamatan`
- **Prompt:** *"Satu bagian rencana ini tidak cocok dengan jalur Kompromin. Ketuk bagian itu."*
- **Consequence loop:** Tapping rows 1 or 3 confirms they already fit; tapping row 2 morphs it cleanly into `Instrumen: Dummy Table (tabel rancangan isian)` and unlocks **Lanjut**.

---

## Screen 5: Pilih Jalur untuk 3 Kasus OPD
- **Visual stage:** Single-card rapid triage desk (`Kasus 1 dari 3` -> `3 dari 3`, one card visible at a time to keep cognitive load minimal) above two track switches (`Kompromin` | `Survei`):
  1. `Jumlah penerima bantuan sosial bulanan dari catatan Dinsos` -> `Kompromin`
  2. `Tingkat kepuasan warga terhadap layanan angkutan umum` -> `Survei`
  3. `Rekap luas tanam padi dari laporan rutin penyuluh pertanian` -> `Kompromin`
- **Consequence loop:** Selecting a track routes the card onto the corresponding SVG rail with instant localized feedback; wrong route bounces back gently with 1-sentence reason.

---

## Screen 6: Peta Dua Jalur & Kartu Pustaka
- **Visual stage:** Interactive live comparison switch (`Kompromin` <-> `Survei`) toggling 3 clean visual rows (Sumber Data, Instrumen Utama, Tahap Sampel & Penimbang) so learners can flip back and forth freely.
- **Takeaway Card saved to Pustaka:**
  - **Title:** `Dua Jalur: Kompromin vs Survei`
  - **One-line rule:** `"Pakai Kompromin saat catatan administrasi sudah tersedia (pakai dummy table tanpa tahap sampel); pakai Survei saat informasi harus digali langsung dari responden."`
- **Primary CTA:** **`Selesai Langkah 3`** (persists completion to `step_completions`, unlocks Langkah 4 on Beranda).
