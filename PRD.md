# PRD: PINTAR-STAT

Terakhir diperbarui: 2026-11-24. Dokumen ini hanya menjawab **apa dan mengapa**. Bagaimana dibangun: kode dan `AGENTS.md`. Mengapa sebuah keputusan diambil: `DECISIONS.md`. Pekerjaan berikutnya: `TODO.md`. Tidak ada angka status di sini (W-09); kolom Bukti menunjuk file atau perintah yang bisa dijalankan ulang.

Persyaratan berubah hanya dengan persetujuan pemilik, dan setiap perubahan dicatat satu baris di Riwayat. Persyaratan yang dihapus tetap memegang ID-nya; ID tidak pernah dipakai ulang. Kode yang tidak melayani persyaratan di sini dan tidak punya pemanggil adalah kandidat YAGNI (W-02).

## 1. Masalah dan tujuan
- **Masalah:** Terjadi *loss of knowledge* akibat mutasi pegawai pengelola data di OPD Kabupaten Solok Selatan, sementara e-learning tradisional yang kering tidak mendorong perubahan perilaku dan gamifikasi bergaya arcade ditolak oleh staf senior.
- **Tujuan:** Membangun PINTAR-STAT sebagai aplikasi web mandiri (Progressive Web App) yang menunjang pembinaan statistik sektoral melalui microlearning 3-5 menit berbasis Fun Theory ("Gamifikasi Profesional"), terintegrasi dengan LMS WARKOP BPS (Moodle) sebagai sistem induk untuk autentikasi, pencatatan kelulusan, JP, dan sertifikat. Sasaran bisnis utamanya adalah mendorong Indeks Pembangunan Statistik (IPS) Kabupaten Solok Selatan dari 2,49 ("Cukup") menjadi > 2,60 ("Baik").
- **Tanda keberhasilan:**
  - **Jangka pendek (s.d. berakhir PKA):** >= 70% pengelola data OPD sasaran aktivasi; >= 60% completion modul; gain pre-post test >= 20 poin persentase; Coach Dashboard dipakai mingguan.
  - **Jangka menengah (6-12 bulan):** penurunan tingkat revisi/pengembalian dokumen data sektoral; terlaksananya siklus awarding "OPD Teraktif" bersama Pemkab.
  - **Jangka panjang (1-2 tahun):** kontribusi pada IPS > 2,60 dan replikasi metode pembinaan berbasis analitik ke kabupaten/kota lain.

## 2. Pengguna
Persona P1 sampai P3 di bawah merupakan asumsi kerja yang akan divalidasi lewat survei singkat pada milestone jangka pendek.
- **P1 - Milenial pengelola data OPD (28-40 th):** mobile-first, terbiasa aplikasi chat, termotivasi efisiensi kerja dan pengakuan karier; membutuhkan UX cepat di mobile serta reward utilitas (template hemat waktu).
- **P2 - Staf senior / Gen-X ujung (40-55 th):** bekerja di desktop kantor, WhatsApp-sentris, skeptis visual game; membutuhkan framing "progres kompetensi" formal, badge sebagai kredensial berdeskripsi skill, dan apresiasi yang terlihat pimpinan.
- **P3 - Pengelola data baru / mutasi:** butuh cepat kompeten; membutuhkan jalur onboarding mandiri 1-2 minggu.
- **Coach / Pembina Statistik BPS:** memantau partisipasi per OPD, heatmap topik tersulit, daftar ASN pasif > 7 hari, serta mengekspor paket apresiasi OPD.
- **Tim TU / Admin Operasional (fallback sementara):** mengimpor batch nilai berformat signed CSV ke Gradebook Warkop apabila izin API terlambat pada milestone jangka pendek.

## 3. Ruang lingkup
- **Masuk ruang lingkup (versi pertama / jangka pendek):**
  - **Must Have (F1-F7; pilot 2-3 OPD memprioritaskan F1-F5):** Auth Bridge ke Warkop (Mode A LTI & Mode B akses langsung/mobile token/OAuth2 + fallback signed CSV), Microlearning Player 3-5 menit berbasis skenario nyata OPD (Perpres 39/2019 SDI & standar metadata BPS), instant feedback bernarasi, progress bar & peta kompetensi pribadi + statistik privat "hari aktif" non-punitive + leaderboard agregat level OPD, sinkronisasi kelulusan/nilai & nightly sync user/cohort Warkop, Coach Dashboard, dan pengingat lembut via WhatsApp Gateway/email (maks 2x/minggu).
  - **Should Have (F8-F11):** Dompet Kredensial (badge berdeskripsi skill), Reward Vault (template Excel/narasi metadata siap pakai + tiket fast-track klinik konsultasi deterministik), Onboarding Path mutasi 1-2 minggu, paket ekspor apresiasi "OPD Teraktif".
  - **Could Have:** leaderboard individu opt-in, easter egg konten utilitas, ekspor PDF progres pribadi.
  - **8 layar target untuk panduan mockup & lampiran RAP:** login/auth bridge, beranda (progres + leaderboard OPD), Microlearning Player, layar feedback, Dompet Kredensial, Reward Vault, Coach Dashboard, dan pengaturan notifikasi.
- **Di luar ruang lingkup (Won't & batasan produk):**
  - Tidak memodifikasi core LMS Warkop dan tidak menduplikasi master user, sertifikat, maupun JP.
  - Bukan aplikasi native mobile.
  - Tidak ada chat/AI bot, sosial feed, marketplace poin, maskot kartun, sound effect arcade, atau spin-wheel.
  - Tidak ada reward fisik atau undian beranggaran pengadaan.
  - Tidak menambah fitur aplikasi pada jangka menengah-panjang (pengembangan lanjutan berupa tindak lanjut organisasi sesuai aturan template RAP).

## 4. Persyaratan fungsional
Status: `Planned` (belum dibangun) · `Met` (ditegakkan di kode, terlihat di bukti) · `Partial` (ada celah, tercatat di `TODO.md`) · `Not checked` (diklaim, belum diverifikasi ke kode).

| ID | Persyaratan | Status | Bukti |
|---|---|---|---|
| FR-01 | [F1 - Must] Pengguna dapat masuk melalui Auth Bridge Warkop: Mode A sebagai External Tool (LTI 1.1/1.3) dari dalam course Warkop, atau Mode B akses langsung/bookmark mobile via autentikasi token Moodle/OAuth2 enterprise, dengan persetujuan pemrosesan data pribadi (nama, NIP, OPD) saat login pertama sesuai UU PDP. | Planned | - |
| FR-02 | [F2 - Must] Pengguna dapat menyelesaikan modul Microlearning Player berdurasi 3-5 menit berbasis skenario nyata OPD (merujuk Perpres 39/2019 SDI dan standar metadata BPS) di perangkat mobile maupun desktop kantor. | Partial | `P-02b` (`70b7617`): 2 lab uji lapangan `/lab/metadata-statistik` & `/lab/dokumentasi-proses-data` lulus 14/14 Playwright Edge (`1440x900` & `390x844`) + persistensi DB; 5 konsep inti lain di `P-02c` |
| FR-03 | [F3 - Must] Setiap jawaban pengguna pada Microlearning Player menampilkan instant feedback bernarasi (penjelasan 1-2 kalimat) untuk mendukung efektivitas belajar. | Met | `P-02a` (`a3b2456`) & `P-02b` (`70b7617`): `ConceptualFeedback` bernarasi pada 5 ketukan Concept Lab (`src/domain/concept-lab/engine.ts`, `src/components/concept-lab/concept-lab-stage.tsx`) & Cuplikan 1 Menit; 52/52 Vitest + 14/14 Playwright Edge |
| FR-04 | [F4 - Must] Pengguna dapat melihat progress bar, peta kompetensi pribadi per topik SDI/metadata, statistik privat "hari aktif" (streak non-punitive tanpa hukuman publik), dan Leaderboard agregat level OPD. | Planned | - |
| FR-05 | [F5 - Must] Sistem menyinkronkan kelulusan/nilai balik ke Gradebook Warkop via LTI Outcome Services (1.1) atau AGS (1.3), serta menyediakan fallback ekspor signed CSV format Gradebook Warkop untuk impor manual sementara jika izin API terlambat; sertifikat dan JP tetap resmi di Warkop. | Planned | - |
| FR-06 | [F5/Sync - Must] Job nightly menarik master user dan pengelompokan OPD/cohort dari Warkop via Web Services agar mutasi pegawai otomatis tercermin di Leaderboard OPD. | Planned | - |
| FR-07 | [F6 - Must] Coach BPS dapat mengakses Coach Dashboard untuk melihat partisipasi per OPD, heatmap topik tersulit, dan daftar ASN pasif > 7 hari guna tindak lanjut pembinaan. | Planned | - |
| FR-08 | [F7 - Must] Sistem mengirim pengingat lembut via WhatsApp Gateway atau email dengan bahasa Indonesia semi-formal dan batas frekuensi maksimal 2x/minggu. | Planned | - |
| FR-09 | [F8 - Should] Pengguna memiliki Dompet Kredensial berisi badge kompetensi berdeskripsi skill terbukti yang dapat ditampilkan kepada atasan. | Planned | - |
| FR-10 | [F9 - Should] Pengguna dapat membuka Reward Vault berisi konten utilitas zero-budget (template Excel, narasi metadata siap pakai) dan memperoleh tiket fast-track klinik konsultasi secara deterministik berdasarkan threshold. | Planned | - |
| FR-11 | [F10 - Should] Pengelola data baru atau mutasi dapat mengikuti jalur Onboarding Path mandiri berdurasi 1-2 minggu. | Planned | - |
| FR-12 | [F11 - Should] Coach atau admin dapat mengekspor paket apresiasi "OPD Teraktif" untuk mendukung siklus awarding pimpinan. | Planned | - |
| FR-13 | [Could] Pengguna dapat mengaktifkan Leaderboard individu secara opt-in, menemukan easter egg konten utilitas, dan mengekspor PDF progres pribadi. | Planned | - |

## 5. Persyaratan non-fungsional
| Aspek | Persyaratan | Status | Bukti |
|---|---|---|---|
| Performa | Waktu muat halaman < 3 detik pada jaringan 4G. | Planned | - |
| Platform & Responsivitas | Aplikasi web mandiri (PWA) yang responsif pada mobile (390x844) dan desktop kantor (1440x900). | Planned | - |
| Aksesibilitas & Bahasa | Kontras memadai, ukuran font >= 16px, dapat diperbesar, dan microcopy bahasa Indonesia semi-formal (ramah, tanpa slang, tanpa nuansa arcade). | Planned | - |
| Keamanan & Privasi | HTTPS, penyimpanan token terenkripsi, scope API minimal, log audit akses, dan consent pemrosesan data pribadi (nama, NIP, OPD) sesuai UU PDP; data yang disimpan minimal dan bersifat turunan pembelajaran. | Planned | - |
| Ketersediaan & Backup | Tersedia pada jam kerja dengan backup harian. | Planned | - |

## 6. Ketergantungan dan asumsi
- **LMS WARKOP BPS (Moodle):** sistem induk untuk autentikasi (LTI / token / OAuth2), master user & cohort OPD (Web Services), Gradebook nilai, pencatatan JP, dan sertifikat.
- **Layanan notifikasi:** WhatsApp Gateway dan/atau layanan email resmi yang disetujui instansi untuk FR-08.
- **Asumsi pengguna:** profil persona P1-P3 perlu divalidasi melalui survei singkat ke OPD pada milestone jangka pendek.
- **Arsitektur teknis:** pilihan tech stack (frontend PWA, backend, database) dan hosting belum diputuskan (tercatat `Waiting decision` di `DECISIONS.md` bagian C).

## 7. Pertanyaan terbuka
Pertanyaan yang mengubah apa yang dibangun (berasal dari Bab 12 Daftar Verifikasi Teknis draf v3.0, wajib ditutup sebelum pengembangan integrasi). Keputusan yang menunggu pemilik ada di `DECISIONS.md` bagian C.
1. Versi Moodle Warkop saat ini dan dukungan protokol LTI 1.1 atau LTI 1.3 (memengaruhi FR-01 dan FR-05).
2. Kebijakan Pusdiklat BPS terkait token endpoint / Web Services untuk sistem eksternal dan daftar fungsi core pembacaan user/cohort yang diizinkan (memengaruhi FR-01 dan FR-06).
3. Keberadaan IdP enterprise BPS sebagai alternatif OAuth2 pada Mode B (memengaruhi FR-01).
4. Format baku file impor nilai Gradebook Warkop untuk fallback signed CSV (memengaruhi FR-05).
5. Hasil survei singkat validasi persona dan literasi digital pengelola data OPD Kabupaten Solok Selatan.
6. Layanan WhatsApp Gateway atau email yang tersedia dan diizinkan instansi untuk pengingat lembut (memengaruhi FR-08).

## 8. Riwayat
- `2026-11-24`: v3.1, disusun ke format tabel workflow saat bootstrap dari draf PRD v3.0 (10 November 2026); salinan utuh draf v3.0 diarsipkan di `docs/PRD-v3.0-draft.md`.
