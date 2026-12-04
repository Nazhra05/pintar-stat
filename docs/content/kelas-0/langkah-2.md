# Kelas 0, Langkah 2: "Siapa Bermain di Panggung Data?"

Last updated: 2026-12-03. Authority: `D-31`, `docs/curriculum-blueprint.md`.

## 0. Lesson Specification
- **Placement:** Kelas 0 (*Pengenalan GSBPM & Ekosistem*), Langkah 2 of 6.
- **Pedagogical approach (distinct from Langkah 1's sequential pipeline):** Uses an interactive **Ecosystem Stage & Distribution Desk** (`Role / Bucket Mapper` + document inspection switch) while preserving the same active `Pilih / Petakan -> Uji -> Lihat Akibat -> Perbaiki` loop, explicit `Tugas OPD` context, official BPS/SDI terminology paired with short operational sub-labels, and zero coding/puzzle jargon.
- **Curriculum grounding:**
  - `docs/kurikulum/ringkasan-pembelajaran-pss.md` section 01 (*Data* vs *Statistik* per Perpres 39/2019 & UU 16/1997).
  - `docs/kurikulum/modul-01-satu-data-indonesia.md` Bab 3.2 (*Penyelenggara SDI Tingkat Daerah*: Produsen Data, Walidata, Pembina Data, Forum SDI).
  - `docs/kurikulum/modul-05-sistem-statistik-nasional.md` Bab 2.2 (*Jenis-Jenis Statistik*: Statistik Dasar, Statistik Sektoral, Statistik Khusus).
- **Primary visual primitive:** `RoleMapper` (`src/components/learning/role-mapper.tsx`) reused across Screen 2 (3-actor stage mapping) and Screen 4 (3-lane statistical classification), paired with an interactive Meeting Desk document selector (Screen 1), Office Case Switchboard (Screen 3), and Interactive Ecosystem Map (Screen 5).
- **Pacing & ergonomics:** 5 micro-screens, 2 to 3 minutes total, free retries, ungraded, responsive on `390x844` and `1440x900`.
- **Pandu role:** compact inline avatar beside 1-sentence micro-feedback.
- **Pustaka output:** Takeaway Card *"Peta Peran Ekosistem Satu Data"*.

---

## Screen 1: Bedakan Data Mentah dan Statistik
- **Context:** `Tugas OPD: Kepala Dinas meminta persentase Posyandu aktif rutin bulan ini untuk rapat evaluasi.`
- **Visual stage:** 3 concrete office documents on the desk (`Catatan Kehadiran Harian`, `Ringkasan Capaian Kecamatan`, `Daftar Nama Kader`) above a live **Layar Rapat Pimpinan** preview panel.
- **Interaction:** Learner selects a document to inspect its snippet and clicks **Kirim ke Meja Rapat**.
- **Consequence loop:** Sending either raw document triggers a realistic meeting consequence (*Pimpinan harus menghitung manual karena ini masih Data mentah*), while sending `Ringkasan Capaian Kecamatan` renders a verified summary bar (`87,5%` / `35 dari 40 Posyandu aktif rutin`), contrasting **Data** (*kumpulan fakta mentah*) against **Statistik** (*data yang sudah diolah & diringkas*).

---

## Screen 2: Tiga Peran di Panggung Satu Data
- **Context:** `Tugas OPD: Terbitkan data Posyandu aktif Solok Selatan secara resmi di Portal Satu Data.`
- **Visual stage:** 3 actor stations (**OPD / Produsen Data**, **Diskominfo / Walidata**, **BPS / Pembina Data**) with distinct institutional icons and 3 assignable duty cards.
- **Interaction:** Learner assigns each duty card to an actor station (tap-to-place or drag-and-drop) and clicks **Uji Pembagian Peran**.
- **Consequence loop:** Deterministic simulator (`simulateActorRoles`) evaluates all 6 permutations and highlights the exact misrouted actor with an honest institutional consequence until all 3 roles align.

---

## Screen 3: Meja Koordinasi OPD (Siapa yang Kamu Hubungi?)
- **Visual stage:** Live Office Routing Desk presenting 3 realistic Solok Selatan situations one by one (`Survei minat baca Disdik butuh rekomendasi`, `Data jalan rusak PUPR siap tayang ke Portal SDI`, `Catatan bulanan puskesmas perlu dihimpun beserta metadatanya`) above the 3 actor stations.
- **Interaction:** Learner routes each case directly to **OPD (Produsen Data)**, **Diskominfo (Walidata)**, or **BPS (Pembina Data)** with free retries and localized feedback.

---

## Screen 4: Tiga Jenis Statistik (Dasar, Sektoral, atau Khusus?)
- **Visual stage:** 3-lane Bucket Mapper (**Statistik Dasar** oleh BPS, **Statistik Sektoral** oleh OPD, **Statistik Khusus** oleh Masyarakat) with 4 concrete real-world products (`Tingkat Kemiskinan & Inflasi Daerah`, `Jumlah Posyandu Aktif per Kecamatan`, `Data Ruang Kelas & Guru Sekolah Negeri`, `Survei Kepuasan Pelanggan Kedai Kopi Lokal`).
- **Interaction:** Learner places all 4 cards into the 3 buckets (tap-to-place or drag-and-drop) and clicks **Uji Pemetaan**.
- **Consequence loop:** Deterministic evaluator (`evaluateStatisticBuckets`) checks every placed card, flags misplaced cards in red with UU 16/1997 reasoning, and unlocks **Lihat Peta Ekosistem** when all 4 are accurately sorted.

---

## Screen 5: Peta Ekosistem Satu Data & Kartu Pustaka
- **Visual stage:** Interactive 3-actor ecosystem diagram connecting **Produsen Data (OPD)**, **Walidata (Diskominfo)**, and **Pembina Data (BPS)** through **Forum SDI**, plus a compact `Data -> Statistik` reminder. Tapping any actor reveals its statistical scope, main duties, and coordination point.
- **Takeaway Card saved to Pustaka:**
  - **Title:** `Peta Peran Ekosistem Satu Data`
  - **One-line rule:** `"OPD sebagai Produsen Data menghasilkan Statistik Sektoral beserta metadatanya, Diskominfo sebagai Walidata memeriksa dan merilis ke Portal SDI, dan BPS sebagai Pembina Data menjaga standar serta rekomendasi."`
- **Primary CTA:** **`Selesai Langkah 2`** (persists completion to `step_completions`, unlocks Langkah 3 on Beranda).
