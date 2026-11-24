# DECISIONS: log keputusan untuk PINTAR-STAT

Dua seri. **W-xx** adalah keputusan workflow yang diwarisi dari plugin App Project Workflow; isinya menjelaskan mengapa aturan di `AGENTS.md`, `WORKFLOW.md`, dan subagent berbentuk seperti sekarang. Ubah hanya dengan menulis keputusan project baru yang menggantikannya, beserta alasannya. **D-xx** adalah keputusan project ini sendiri, mulai dari D-01.

Format per entri: judul dengan status dan tanggal, lalu Alasan, Keputusan, Konsekuensi (file yang berubah).

## A. Keputusan workflow (diwarisi saat setup, 2026-11-24)
Setiap aturan ditambahkan setelah kegagalan nyata dalam pemakaian. Buktinya ditulis singkat supaya alasannya tidak diperdebatkan ulang.

### W-01 Verifikasi lewat tool; test tidak dianggap asli
- **Alasan:** agent melaporkan "selesai" dan "lulus" untuk pekerjaan yang ternyata belum. Dalam pemakaian nyata, mematikan verifikasi tanda tangan sepenuhnya tetap membuat seluruh suite hijau, dan seorang tester dua kali melaporkan escape string yang tidak ada di file.
- **Keputusan:** klaim butuh output perintah yang baru dijalankan. Laporan agent dan dokumen lama bukan bukti. Angka status dikutip dari output perintah beserta tanggal, atau tidak ditulis. Setiap test baru dibuktikan merah sebelum perbaikan; logika otorisasi dan keamanan juga mendapat mutation check (rusak pengecekannya, test harus gagal, kembalikan, bandingkan dengan backup). Test yang sudah ada diaudit bertahap saat menjadi relevan.

### W-02 YAGNI untuk kode baru dan lama
- **Alasan:** agent sebelumnya menambahkan banyak baris yang tidak dipakai siapa pun. Mengaudit test saja tidak menyentuh kode berlebih yang masih berjalan.
- **Keputusan:** setiap baris harus punya pemakai nyata hari ini: persyaratan di `PRD.md` atau pemanggil di kode. Tiga pertanyaan per kandidat: (1) siapa yang memanggil atau memakainya (dibuktikan dengan grep atau test)? (2) ID persyaratan mana di `PRD.md` yang dilayaninya? (3) apa yang rusak kalau dihapus (dibuktikan dengan suite hijau)? Tanpa jawaban untuk (1) dan (2), kode itu menjadi kandidat penghapusan. Tidak ada refactor besar atas nama YAGNI. Daftar "fungsi tanpa referensi" dari tool hanya titik awal (banyak positif palsu dari template dan entry point framework).

### W-03 Kode lama: kunci perilaku dulu; TDD untuk logika baru
- **Keputusan:** sebelum mengubah kode lama yang kualitasnya tidak diketahui: pahami perilaku pentingnya, kunci dengan test yang terbukti jujur lewat mutation (W-01), ubah dalam langkah kecil, review diff dengan YAGNI (W-02), jalankan seluruh suite. Logika baru dengan aturan jelas: TDD murni (test gagal dulu). Test tidak menggantikan code review: test menjawab "apakah perilakunya benar", review menjawab "apakah kode ini layak dipertahankan".

### W-04 Alur ticket dengan router, worktree, dan subagent
- **Alasan:** bekerja satu item per satu item lambat begitu papan sudah berbentuk ticket, tetapi agent tanpa pengawasan membuat banyak kesalahan.
- **Keputusan:** sesi utama router (`.agents/skills/router/`) merencanakan dan memverifikasi; subagent worker, tester, reviewer, dan Explore (`.agents/agents/`) masing-masing mengerjakan satu ticket di git worktree yang dibuat `tools/wt.sh`. `tools/guard.sh` mengecek lingkup dan integritas test secara deterministik; `tools/verify.sh` menjalankan done criteria ticket. Laporan subagent adalah klaim; router menjalankan ulang guard dan verify. Di luar alur router, subagent dibuat hanya kalau pemilik meminta.

### W-05 Reviewer sesuai tingkat risiko
- **Alasan:** dalam pemakaian nyata reviewer memakai 56% sampai 80% token dari agent yang di-review-nya, dan model reviewer yang lebih ringan cukup tajam untuk ticket test.
- **Keputusan:** `pro` untuk auth, session, otorisasi, keamanan; `flash` untuk E2E, test, logika biasa; tanpa reviewer untuk perubahan teks saja. Satu putaran perbaikan boleh diverifikasi router dengan bukti, kecuali ticket keamanan, yang selalu di-review ulang. Ini hanya mengukur kesalahan yang tertangkap; kesalahan yang lolos dari semua lapisan tidak terukur. (Lihat D-09 untuk penyesuaian ke `inherit` pada proyek ini.)

### W-06 Router berjalan sendiri; persetujuan hanya untuk yang tidak bisa dibatalkan
- **Alasan:** meminta pemilik menyetujui merge, push, dan commit dokumen menambah gesekan tanpa menambah keamanan, karena semuanya bisa dibatalkan.
- **Keputusan:** router mengerjakan execution order tanpa `Ready` per ticket, merge `--no-ff` ke working branch setelah guard, verify, dan reviewer bersih, push setelah setiap ticket, dan menaikkan item Inbox yang tidak butuh keputusan pemilik. Setelah dua kegagalan, router mendiagnosis atau mengambil alih, bukan menunggu. Kedalaman test ditimbang per ticket. Tetap butuh persetujuan: daftar di `WORKFLOW.md`. Batas ticket dijaga siap compact. Laporan sekali per pasang ticket, ditambah laporan sesi.

### W-07 Ticket diukur agar muat dalam batas giliran agent
- **Alasan:** agent berhenti di `maxTurns` tanpa laporan; pada satu hari yang diukur, 36% token subagent terbuang di run yang terpotong. Menaikkan batas hanya memperbesar run yang gagal.
- **Keputusan:** budget di ticket sama dengan `maxTurns` agent; pekerjaan diukur sekitar 60% darinya (tester maksimal 6 sampai 8 mutasi, worker sekitar 8 file, reviewer 5 butir cek eksplisit). Setiap brief menyebut tool call tempat laporan harus dikirim (batas dikurangi 8). Setiap spawn memakan sekitar 20k sampai 25k token untuk membaca ulang, jadi kerja kecil dikerjakan router langsung.

### W-08 Lima skill disiplin, satu skill desain UI, ditambah penjaga hook `.env`
- **Keputusan:** project membawa lima skill disiplin di `.agents/skills/` (`verification-before-completion`, `systematic-debugging`, `test-driven-development`, `receiving-code-review`, `writing-plans`), skill `ui-design`, skill `router`, dan penjaga `.env` `PreToolUse` di `.agents/hooks.json`. Sengaja tidak dipasang: skill atau hook `SessionStart` yang memaksa ritual sebelum setiap balasan (menghabiskan konteks dan bertabrakan dengan "diskusi vs eksekusi"). Lisensi dan perubahan: `.agents/skills/NOTICE`.

### W-09 Satu tempat untuk status; file instruksi pendek
- **Keputusan:** status kerja hanya ada di `TODO.md` dan `HANDOFF.md`; dokumen lain tidak memuat angka status. `AGENTS.md` tetap pendek dan merujuk dokumen alih-alih menyalinnya. Tidak ada aturan yang mewajibkan agent membaca semua dokumen atau melaporkan skill di setiap balasan; ritual seperti itu diabaikan atau menghabiskan konteks dalam pemakaian nyata.

### W-10 Gate desain UI: 3 mockup nyata, angka keras, dan verifikasi browser
- **Alasan:** deskripsi desain berbasis teks semata ("bersih, modern") menghasilkan antarmuka generik khas AI dan tidak konsisten antar-ticket, sementara prompt yang terburu-buru atau tanpa batas membuat agent menghasilkan halaman yang terlalu kosong atau justru berlebihan.
- **Keputusan:** sebelum ticket fitur UI dijalankan, `designer` memeriksa referensi visual di `references/` (atau mencari inspirasi lewat `vercel-labs/agent-browser`) dan membangun 3 mockup HTML yang kontras (`references/mockups/option-1.html` sampai `option-3.html`) dengan patokan angka keras yang diadaptasi dari `Leonxlnx/taste-skill` (99.99% proportional fidelity, rasio warna 92% sampai 95% netral / <=3% accent, skala spacing ketat, serta batas bawah dan batas atas anatomi layar) dan diverifikasi di `agent-browser` pada `1440x900` dan `390x844`. Setelah pemilik memilih satu opsi, `DESIGN.md` dikunci (`Status: Locked`) dan ticket UI pertama membangun shared tokens serta base components.

## B. Keputusan project

### D-01 Produk berupa PWA mandiri terintegrasi Warkop (Decided, 2026-11-10, dari PRD v3.0)
- **Alasan:** Warkop BPS adalah LMS Moodle terpusat yang tidak boleh dimodifikasi core-nya.
- **Keputusan:** PINTAR-STAT dibangun sebagai aplikasi web mandiri (Progressive Web App), bukan plugin atau modifikasi core Warkop; integrasi hanya melalui mekanisme standar Moodle (LTI / Web Services) dengan fallback signed CSV bila izin API terlambat. Master user, JP, dan sertifikat tetap berada di Warkop.
- **Konsekuensi:** `PRD.md` (FR-01, FR-05, FR-06, Bagian 3 & 6).

### D-02 Gamifikasi profesional dan reward utilitas zero-budget (Decided, 2026-11-10, dari PRD v3.0)
- **Alasan:** Profil pengguna didominasi Milenial dan Gen-X ujung di OPD; visual arcade akan dianggap tidak serius dan pengadaan merchandise melampaui proporsionalitas anggaran.
- **Keputusan:** Menggunakan "Gamifikasi Profesional" (leaderboard OPD agregat default, leaderboard individu opt-in, badge sebagai kredensial skill, streak privat non-punitive, tanpa maskot/sound arcade/spin-wheel) serta reward berupa konten utilitas dan rekognisi tanpa anggaran fisik.
- **Konsekuensi:** `PRD.md` (FR-04, FR-09, FR-10, FR-13), `DESIGN.md`.

### D-03 Batas pengembangan aplikasi sesuai aturan RAP (Decided, 2026-11-10, dari PRD v3.0)
- **Alasan:** Menyelaraskan dengan aturan template RAP Bab 1.2 PKA Pusdiklat BPS 2026.
- **Keputusan:** Aplikasi hanya sebagai penunjang pada milestone jangka pendek; jangka menengah dan panjang berfokus pada tindak lanjut organisasi (SOP pembinaan, klinik coaching analitik, awarding Pemkab), bukan penambahan fitur aplikasi baru.
- **Konsekuensi:** `PRD.md` (Bagian 1 & 3).

### D-04 Layout repositori tunggal di root proyek (Decided, 2026-11-24)
- **Alasan:** Proyek baru dikelola solo developer; satu repo menjaga dokumentasi, ticket, dan kode tetap sinkron tanpa overhead multi-repo.
- **Keputusan:** Menggunakan 1 repositori Git di `c:\Z_Hamdan\BPS\Pintar-Stat` dengan alias `app`, working branch `main`, dan remote repository ditambahkan kemudian.
- **Konsekuensi:** `tools/workflow.conf`, `AGENTS.md`, `HANDOFF.md`.

### D-05 Bahasa dokumen Indonesia, kode Inggris, dan istilah domain terkunci (Decided, 2026-11-24)
- **Alasan:** Pemilik bekerja dalam Bahasa Indonesia, namun standar kode dan commit lintas-tool tetap Bahasa Inggris agar konsisten.
- **Keputusan:** Dokumen inti dalam Bahasa Indonesia (tanpa em dash); kode, identifier, komentar, dan pesan commit dalam Bahasa Inggris; istilah workflow/software engineering tetap Inggris dan istilah domain PRD (`Warkop`, `OPD`, `LTI`, `microlearning`, `badge`, `leaderboard`, `Coach Dashboard`, `Reward Vault`) dikunci satu bentuk.
- **Konsekuensi:** `AGENTS.md`, semua dokumen inti.

### D-06 Pengarsipan PRD v3.0 dan strukturisasi ke template workflow (Decided, 2026-11-24)
- **Alasan:** Draf PRD v3.0 sudah memuat gambaran besar lengkap namun belum memiliki tabel ID `FR-xx`, status, dan kolom Bukti yang dibutuhkan alur ticket.
- **Keputusan:** Salinan utuh draf v3.0 diarsipkan di `docs/PRD-v3.0-draft.md`, sedangkan `PRD.md` disusun mengikuti tabel persyaratan workflow (`FR-01` sampai `FR-13`, status awal `Planned`).
- **Konsekuensi:** `PRD.md`, `docs/PRD-v3.0-draft.md`, `AGENTS.md`.

### D-07 Arah desain UI awal: Light mode responsif dan palet 4 warna BPS (Decided, 2026-11-24)
- **Alasan:** Pengguna terbagi antara Milenial mobile-first dan staf senior/Coach di desktop kantor; identitas visual perlu kredibel dan selaras dengan institusi BPS.
- **Keputusan:** Mulai dengan Light mode default yang responsif di `1440x900` dan `390x844` (lega untuk Microlearning Player, ringkas-terstruktur untuk Coach Dashboard), dengan palet brand bertumpu pada Navy, Blue, Green, dan Orange BPS setelah kode hex resminya diverifikasi.
- **Konsekuensi:** `DESIGN.md`, `TODO.md` (`D-01`, `U-01`).

### D-08 Batas aksi ireversibel dan folder laporan sesi (Decided, 2026-11-24)
- **Alasan:** Mencegah perubahan berisiko tinggi pada sistem eksternal BPS/OPD tanpa persetujuan pemilik, serta menjaga riwayat sesi tersimpan rapi di repo.
- **Keputusan:** Aksi yang selalu membutuhkan izin pemilik mencakup deploy produksi, tulis/sinkronisasi data ke LMS Warkop produksi, pengiriman notifikasi massal WhatsApp Gateway/email, dan penghapusan data. Laporan sesi router disimpan di `docs/sessions`.
- **Konsekuensi:** `WORKFLOW.md`, `HANDOFF.md`.

### D-09 Penggunaan `inherit` untuk subagent agar mengikuti model baru sesi utama (Decided, 2026-11-24; menyesuaikan W-05)
- **Alasan:** Antigravity menyediakan model baru (seperti Gemini 4 Neon, Carbon, Argon) di pemilih model sesi utama, sedangkan parameter `Model` pada `invoke_subagent` hanya menerima `inherit`, `pro`, `flash`, atau `flash_lite`. Memakai `inherit` memastikan subagent ikut memanfaatkan model pilihan terbaru pemilik di sesi utama.
- **Keputusan:** Router berjalan di model sesi utama pilihan pemilik; `designer`, `worker`, `tester`, dan `reviewer` risiko tinggi (auth/session/otorisasi/keamanan) menggunakan `Model: "inherit"`; `reviewer` logika/test biasa menggunakan `Model: "flash"`; `Explore` dan `scoper` tetap `Model: "flash_lite"`.
- **Konsekuensi:** `WORKFLOW.md`, `.agents/skills/router/SKILL.md`.

## C. Menunggu pemilik
- **Tech stack aplikasi (`A-01`):** Pilihan frontend PWA, backend/integrasi LTI, database, dan hosting belum diputuskan.
- **Kode hex resmi warna BPS (`D-01`):** Palet memakai Navy, Blue, Green, Orange BPS, namun BPS tidak mempublikasikan satu lembar hex resmi terbuka secara seragam di web. Perlu verifikasi hex resmi dari pedoman identitas visual BPS atau file vektor logo resmi BPS (simpan di `references/brand/`) sebelum 3-mockup gate `U-01`.
- **Verifikasi teknis LMS Warkop & notifikasi (`I-01`):** Versi Moodle & LTI 1.1/1.3, kebijakan token/Web Services Pusdiklat, keberadaan IdP enterprise BPS, format impor CSV Gradebook fallback, serta layanan WhatsApp Gateway/email yang diizinkan (`PRD.md` Bagian 7).
- **Remote repository Git:** URL remote repository bila sudah siap ditambahkan ke repo lokal.
