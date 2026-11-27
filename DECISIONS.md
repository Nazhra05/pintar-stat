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
- **Pemasangan untuk Claude Code (2026-11-27):** `CLAUDE.md` memuat `AGENTS.md` dan memetakan istilah Antigravity ke Claude Code (`invoke_subagent` menjadi tool `Agent`; model `inherit`/`pro` menjadi `inherit`, `flash` menjadi `sonnet`, `flash_lite` menjadi `haiku`). `.claude/skills/` dan `.claude/agents/` hanya berisi penunjuk ke `.agents/`, sehingga isi skill dan peran tetap diubah di `.agents/`. Penjaga `.env` untuk Claude Code ada di `.claude/settings.json` dan memanggil `tools/env-guard.js` yang sama; skrip itu kini menerima format input Antigravity maupun Claude Code.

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

### D-10 Verifikasi warna resmi logo BPS dan spesifikasi 3-mockup UI gate dengan maskot BPS (Decided, 2026-11-24; menutup D-01 dan memperbarui D-02)
- **Alasan:** Pemilik menempatkan aset resmi Logo BPS, sheet maskot resmi BPS (`Pandu`, `Tani`, `Susi`), dan 6 screenshot inspirasi di `references/`, serta menetapkan arah 3-mockup UI gate berbasis mekanika Duolingo yang didewasakan untuk ASN OPD.
- **Keputusan:**
  1. Warna utama resmi BPS diverifikasi langsung dari pixel `references/brand/Logo BPS-no bg.png`: Blue `#0093DD`, Orange `#EB891B`, dan Green `#68B92E` (ditambah Navy gelap yang diturunkan dari spektrum biru BPS untuk teks dan kontras WCAG AA).
  2. Memperbarui D-02: maskot kartun sembarangan/baru tetap dilarang, namun **maskot resmi BPS** (`Pandu`, `Tani`, `Susi`) diolah menjadi aset pose/adegan turunan yang menyatu dengan desain (bukan sekadar tempel crop mentah, tetap tanpa arcade, sound effect, atau spin-wheel).
  3. 3-mockup UI gate (`U-01`) memproduksi 3 tampilan **aplikasi web dashboard layar penuh yang production-ready** (full-viewport desktop `1440x900` yang responsif rapi ke mobile `390x844`, dengan navigasi interaktif antara `S1 Home Dashboard Peserta` dan `S2 Module Player [Teks | Video ±3 menit | Kuis]`): Opsi A `Duolingo Adaptif` (`A-`), Opsi B `Clean Professional` (`B-`), dan Opsi C `Data-Playful Hybrid` (`C-`), beserta usulan tipografis wordmark PINTAR-STAT ("USULAN - perlu persetujuan").
- **Konsekuensi:** `DESIGN.md`, `TODO.md` (`D-01` selesai, `U-01` dipecah menjadi `U-01a`..`U-01c`).

### D-11 Pola Hybrid Swarm Efektif di bawah kendali Router (Decided, 2026-11-24; melengkapi W-04 dan W-10)
- **Alasan:** Pekerjaan besar yang paralel dan kreatif (seperti riset visual + pengolahan pose karakter + 3 tampilan aplikasi lengkap) terlalu sempit bila dipaksakan pada satu subagent tunggal, namun swarm bebas tanpa kendali boros token dan berisiko melemahkan pagar kualitas.
- **Keputusan:** Router tetap menjadi koordinator tunggal (mengatur ticket, brief, pembagian kerja, verifikasi, merge, dan penutupan worker), tetapi boleh mengaktifkan `swarm` secara selektif untuk pekerjaan paralel besar dengan pola efisien:
  1. **Riset satu pintu lalu `fork`:** 1 worker melakukan riset/inspeksi aset dan browsing dulu, lalu worker paralel di-`fork` dari histori riset tersebut agar tidak mengulang pembacaan aset besar.
  2. **Layanan spesialis bersama:** peran spesialis (misalnya `mascot-artist` untuk pose karakter BPS) berjalan sebagai satu worker bersama di papan Swarm yang bisa diminta oleh beberapa designer lewat `@mention`.
  3. **Helper turunan terbatas:** worker utama boleh merekrut maksimal 1 sampai 2 helper komponen lewat `swarm add` hanya untuk sub-komponen kompleks, dan wajib mematikannya/merapikannya setelah tugas selesai.
  4. **Pagar kualitas tetap wajib:** seluruh perubahan kode tetap tunduk pada `tools/guard.sh` dan `tools/verify.sh`; seluruh hasil UI tetap diverifikasi di browser nyata (`1440x900` dan `390x844`) sebelum diajukan ke pemilik.
- **Konsekuensi:** `WORKFLOW.md`, `.agents/skills/router/SKILL.md`, `TODO.md`.

### D-12 Tech stack PWA modern, PostgreSQL lokal, target deploy VPS Hostinger, serta DDD + TDD (Decided, 2026-11-25; menutup A-01)
- **Alasan:** PINTAR-STAT mengejar pengalaman *fun learning* berbasis vektor, animasi mulus 60 fps, dan maskot bergerak yang ringan di jaringan 4G (< 3 detik) serta kompatibel dengan browser desktop/mobile dan integrasi LTI Warkop. Flutter Web berat di muat awal dan kurang natural untuk teks/tabel web; kombinasi web modern (meniru pola produksi Brilliant & Duolingo dengan React/TS + SVG + Motion + Rive) paling stabil dan siap dibungkus Capacitor bila suatu hari butuh Play Store. Pemilik sudah memiliki PostgreSQL lokal untuk pengembangan dan VPS Hostinger untuk deploy produksi nanti, serta menghendaki struktur domain DDD dipadukan dengan disiplin TDD.
- **Keputusan:**
  1. **Framework & UI:** Next.js (App Router, TypeScript) dengan **`npm`** (lingkungan lokal Node.js `v24.22.1` / `npm 11.19.1`, tanpa pnpm) + Tailwind CSS + `Motion` (Framer Motion) + Inline `SVG` + dukungan siap pakai `Rive` (`@rive-app/react-canvas`) untuk animasi maskot vektor bertahap; disiapkan sebagai PWA (siap `Capacitor` di masa depan).
  2. **Database & ORM:** PostgreSQL lokal saat pengembangan + Drizzle ORM (`pg`), dengan target hosting produksi di **VPS Hostinger** (Node/Docker + PostgreSQL).
  3. **Test & Kualitas:** **Vitest** (unit/domain TDD) + **Playwright** (E2E browser test, memakai Microsoft Edge lokal di Windows) + verifikasi visual `agent-browser`.
  4. **Arsitektur kode:** *Domain-Driven Design* (DDD) ringan (`src/domain/`, `src/application/`, `src/infrastructure/`, `src/app/`) dikombinasikan dengan TDD (W-01, W-03).
- **Konsekuensi:** `AGENTS.md`, `TODO.md` (`A-01` selesai, `A-02` dan `A-03` disiapkan), `HANDOFF.md`.

### D-13 Arah desain bertahap berbasis acuan `prefix-A`, nama resmi maskot `Jojo`, dan catatan `Concept Lab` (Decided, 2026-11-25; memperbarui D-10 dan menutup fase eksplorasi U-01c)
- **Alasan:** Pemilik menginginkan arah desain khas PINTAR-STAT yang hidup (animasi, vektor, karakter bergerak) sehingga tidak mengunci secara kaku dari 3 mockup statis sekaligus, melainkan menjadikan `prefix-A` (Jalur Taktil) sebagai acuan awal sambil mengeksekusi dan memoles arah khasnya satu per satu secara bertahap. Selain itu, nama resmi maskot hijau diubah dari `Tani` menjadi `Jojo`, dan arsitektur pembelajaran *Concept-first Learning* disimpan sebagai rujukan fase pembelajaran.
- **Keputusan:**
  1. Menjadikan Opsi A (`prefix-A` / `Jalur Taktil`) sebagai acuan dasar kerangka luar (`DESIGN.md` berstatus `Baseline Active`), lalu membangun arah khas PINTAR-STAT secara bertahap lewat ticket `U-02` sampai `U-04` (mematuhi standar anti-slop di `.agents/skills/ui-design/SKILL.md`).
  2. Menetapkan nama resmi trio maskot BPS Solok Selatan: **Pandu** (Biru - pemandu jalur & sapaan), **Jojo** (Hijau - mentor analitis & dokumentasi, menggantikan nama lama Tani), dan **Susi** (Oren - selebrasi & cerita dampak data), dibungkus 1 *component* `<Mascot />` agar mudah di-upgrade bertahap dari pose + `Motion` ke `.riv` (Rive).
  3. Menyimpan hipotesis pedagogi *Concept-first Learning* (5 ketukan *Learning Loop*, 6 *Interaction Archetypes*, 4-layer *Content Engine*) di `docs/concept-lab-architecture.md` sebagai rujukan saat memasuki fase `P-02a` dan `P-02b` setelah kerangka luar selesai.
- **Konsekuensi:** `DESIGN.md`, `TODO.md`, `HANDOFF.md`, `docs/concept-lab-architecture.md`.

### D-14 Kebijakan pemilihan model agent: Gemini 4 Neon (High) untuk vital & Gemini 4 Hydrogen (High/Medium) untuk eksekusi/ringan (Decided, 2026-11-25; memperbarui D-09)
- **Alasan:** Pemilik menetapkan pembagian model agar pekerjaan berisiko tinggi mendapat penalaran terbaik sementara tugas eksekusi dan tugas ringan memakai kapasitas yang lebih efisien, serta secara tegas melarang model *orchestrator* (`gemini-pro-orchestrator*`) untuk pekerjaan vital.
- **Keputusan:**
  1. **Pekerjaan vital & penting (plans, check, review, security, auth/otorisasi, arsitektur):** gunakan **`gemini-4-neon-high`** (`Gemini 4 Neon (High)`), **bukan** model orchestrator.
  2. **Pekerjaan sedang (eksekusi implementasi / `worker`, `tester`, `designer`):** gunakan **`gemini-4-hydrogen-high`** (`Gemini 4 Hydrogen (High)`).
  3. **Pekerjaan ringan (pencarian lokasi `Explore`, `scoper`, `worker`/review ringan):** gunakan **`gemini-4-hydrogen-medium`** (`Gemini 4 Hydrogen (Medium)`).
  4. **Pemetaan tool:** Pada `swarm` (`swarm add` / `swarm model`) dan pemilih model sesi utama, gunakan nama model persis (`gemini-4-neon-high`, `gemini-4-hydrogen-high`, `gemini-4-hydrogen-medium`). Pada `invoke_subagent` (yang enum `Model`-nya hanya mendukung `inherit | pro | flash | flash_lite`), gunakan `inherit` (dari sesi utama `Gemini 4 Neon (High)`) atau `pro` untuk tugas vital/check/review/security, `flash` untuk eksekusi sedang (atau gunakan `swarm add` jika perlu mengunci tepat ke `gemini-4-hydrogen-high`/`medium`), dan `flash_lite` untuk pencarian ringan (`Explore`, `scoper`).
- **Konsekuensi:** `AGENTS.md`, `WORKFLOW.md`, `.agents/skills/router/SKILL.md`.

### D-15 Penetapan Logo Aktif V3-4 (Simpul Gelombang Data) & Penguatan Misi Kesadaran Data (Superseded bagian logo/visual oleh D-16, 2026-11-26)
- **Alasan:** Pemilik menilai kandidat huruf `P` (`v1`/`v2`) masih terlalu terikat inisial dan filosofi per warnanya dipaksakan (padahal biru, hijau, dan oranye adalah warna resmi 3 sensus BPS). Selain itu, di lapangan kesadaran agen statistik sektoral OPD terhadap data masih rendah karena beban tugas lain di luar statistik, sehingga PINTAR-STAT perlu mengajak mereka sadar data (*awareness*) sekaligus meningkatkan kompetensi, sementara nuansa Minang/Solok Selatan sudah kuat hadir pada trio maskot (`REF-05`).
- **Keputusan:**
  1. *(Digantikan oleh D-16)* Sempat menetapkan V3-4 sebagai logo sementara, namun pada evaluasi mendalam `D-16` dirombak dari awal agar lulus 4 uji keras logo craft (`brand-01`).
  2. *(Tetap berlaku)* Memasukkan prinsip *awareness* ("mengajak sadar data dari masalah harian kerja OPD sebelum menekan angka IPS") sebagai acuan konten dan microcopy.
- **Konsekuensi:** `DESIGN.md`, `TODO.md`, `HANDOFF.md`.

### D-16 Penghentian Swarm, Pola Kerja Super-Set + Agent Vault, & Mandat Perombakan Total Iterasi 2 (Decided, 2026-11-26; menggantikan D-11, D-13, dan bagian visual D-15)
- **Alasan:** Evaluasi pemilik atas hasil iterasi 1 (`U-02` s.d. `P-02b`) menunjukkan hasil masih jauh dari ekspektasi: bahasa desain menjiplak Duolingo secara tidak imbang, warna dingin & monoton (akibat menerapkan dogma 95% putih-abu + 1 aksen secara kaku), terlalu banyak teks (*Theater of Interactivity* di Concept Lab), aset Susi/Jojo mengalami *face drift* dan logo rompi AI rusak karena mengabaikan referensi tambahan `REF-05`, serta penggunaan `swarm` + brief yang terlalu mendikte mematikan kedalaman berpikir agent. Pemilik mengunggah `references/inspiration/banner.jpeg` sebagai jangkar rasa modern, cerah, ceria, dan lapang, serta menyediakan `C:\Z_Hamdan\Agent Vault` untuk menampung riset mendalam sebelum eksekusi.
- **Keputusan:**
  1. **Nonaktifkan `swarm` sepenuhnya (menggantikan `D-11`):** seluruh delegasi memakai alur super-set standar (`invoke_subagent` maksimal 2 subagent paralel sesuai `WORKFLOW.md` + skill disiplin `.agents/skills/`). Brief ke subagent berfokus pada masalah, tujuan, rujukan `Agent Vault`, batasan prinsipil, dan kriteria verifikasi, bukan mendikte implementasi baris per baris.
  2. **Basis Pengetahuan `C:\Z_Hamdan\Agent Vault`:** seluruh riset konkret (pedagogi Fun Learning, psikologi gamifikasi White Hat/SDT/BJ Fogg, arsitektur layout non-Duolingo, logo craft, sistem warna OKLCH 3 lapis, Character Bible & autopsi forensik `REF-05`/video `.mp4`, serta rekayasa visual interaktif) disimpan dalam format atomik hemat context (`INDEX.md` -> *Routing Table* -> 1-3 catatan atomik relevan). Setiap agent wajib merujuk `INDEX.md` sebelum merancang atau mengimplementasi.
  3. **Perombakan Total Berurutan Berdasarkan Urutan Kebutuhan (`R-01` s.d. `R-07`):**
     - `R-01`: Rombak total Logo PINTAR-STAT (lulus Uji Monokrom, Doodle Test 5 detik, skala 16px-512px, Slap-On).
     - `R-02`: Sistem Warna OKLCH 3 Lapis (terinspirasi kesegaran `banner.jpeg` + triad cahaya pagi BPS + Midnight Navy `#0B2545`), Tipografi, & Highland Daylight Modernism.
     - `R-03`: Perombakan Aset & Sistem Animasi Hidup Trio Maskot (**Pandu, Jojo, Susi**) 100% dari aset bersih `REF-05` + keyframe video animasi `.mp4` + compositing logo BPS Solok Selatan deterministik + framing seragam `3:4` + `<LivingMascot>` 6-layer Motion Hybrid Part-Rigging (siap upgrade Rive).
     - `R-04`: Eksplorasi & Penguncian Arsitektur Pengalaman Non-Duolingo (`S1` Dashboard Studio Hub/Concept Map & `S2` Concept Lab Visual) terverifikasi di browser `1440x900` & `390x844`.
     - `R-05`: Implementasi Fondasi Visual v2 (`globals.css`, komponen taktil/elevated, pustaka visual data, `<LivingMascot>`).
     - `R-06`: Implementasi Dashboard `S1` & 4 Menu Baru (seimbang, lapang, ceria, minim teks, terhubung PostgreSQL).
     - `R-07`: Implementasi Concept Lab `S2` Generasi Baru (4 ketukan mengalir + primitif interaksi visual nyata yang lulus *Uji Litmus Anti-MCQ*, menggantikan tampilan teks/MCQ lama).
- **Konsekuensi:** `WORKFLOW.md`, `.agents/skills/router/SKILL.md`, `AGENTS.md`, `DESIGN.md`, `TODO.md`, `HANDOFF.md`, `C:\Z_Hamdan\Agent Vault\INDEX.md`.

### D-17 Arsitektur 1 Modul = 1 Course/Journey, Bahasa Sehari-hari Jelas, Animasi Karakter Asli & Ikon Ilustrasi Berlapis, serta Eksekusi Bertahap (Decided, 2026-11-27; menyempurnakan D-16 dan menggantikan cetak biru layar R-04)
- **Alasan:** Evaluasi pemilik terhadap prototipe `R-04` menunjukkan 4 masalah mendasar: (1) karakter masih berupa 1 gambar PNG statis utuh yang hanya digoyang CSS (`translateY`/`scaleY`), bukan animasi karakter sesungguhnya; (2) pemakaian `icon` garis tipis generik membuat antarmuka terasa kaku seperti dashboard admin tanpa rasa *fun*; (3) memadatkan modul kurikulum 52-126 halaman menjadi 4 kotak lepas tanpa alur `journey` dan tanpa titik mulai `0%` membuat konsep pembelajaran tidak jelas; serta (4) pemilihan istilah karangan membingungkan pengguna dan cara kerja borongan membuat setiap bagian dangkal.
- **Keputusan:**
  1. **Struktur `1 Modul = 1 Course` (`Journey` tersendiri):** mengacu langsung pada isi `docs/kurikulum/` (`Course 0: Mengenal Data & Statistik` sebagai pondasi awal, dilanjutkan `Course 1: Satu Data Indonesia`, `Course 2: Kualitas Data`, `Course 3: Proses Bisnis Statistik`, `Course 4: Kelembagaan Statistik`, dan `Course 5: Sistem Statistik Nasional`). Setiap `Course` dipecah menjadi beberapa **Bab** dan **Sesi** pendek berurutan mulai dari `0%` sehingga satu sesi fokus menanamkan **1 konsep tunggal** sampai tuntas.
  2. **Bahasa Indonesia sehari-hari yang wajar dan langsung jelas:** melarang istilah abstrak karangan (*"Studio Konsep Statistik"*, *"Lensa X-Ray"*, *"Saringan Mutu"*, *"Ritme Minggu Ini"*); seluruh menu, judul, dan instruksi memakai kata sehari-hari yang jernih (*Belajar*, *Pilih Modul*, *Bab 1*, *Mulai Belajar*, *Target Mingguan*, *Peringkat OPD*, *Pencapaian*, *Template Kerja*).
  3. **Animasi karakter asli & pustaka `icon` ilustrasi hidup:** menghentikan goyangan CSS pada gambar tunggal kaku; membangun animasi karakter sesungguhnya dari ekstraksi sekuens gerak 2D asli `karakter-bps-landscape.mp4` berlatar transparan bersih (dengan logo rompi BPS Solok Selatan tajam) yang dipadukan artikulasi mata berkedip/senyum `^ ^`, mulut berbicara, gerak lengan menunjuk/menjelaskan, dan anggukan kepala, serta mengganti ikon garis tipis dengan `icon` ilustrasi berlapis penuh warna yang ekspresif.
  4. **Pengerjaan fokus bertahap (tidak borongan):** membagi implementasi menjadi 4 ticket berurutan yang masing-masing diverifikasi tuntas di browser sebelum lanjut: `R-05` (Sistem Animasi Karakter Asli, Pustaka `Icon` Ilustrasi Fun & Token v2) -> `R-06` (Kurikulum `Course & Journey` dari `0%` & Halaman `Belajar` Utama) -> `R-07` (Sesi Belajar Pembuka Pertama dari Nol yang Interaktif & Mengajar Konsep) -> `R-08` (Perombakan Halaman `Peringkat OPD`, `Pencapaian` & `Template Kerja`).
- **Konsekuensi:** `DESIGN.md`, `TODO.md`, `HANDOFF.md`, `tickets/R-05.md` s.d. `tickets/R-08.md`.

## C. Menunggu pemilik
- **Verifikasi teknis LMS Warkop & notifikasi (`I-01`):** Versi Moodle & LTI 1.1/1.3, kebijakan token/Web Services Pusdiklat, keberadaan IdP enterprise BPS, format impor CSV Gradebook fallback, serta layanan WhatsApp Gateway/email yang diizinkan (`PRD.md` Bagian 7). Tidak memblokir pembangunan kerangka luar (`A-02` s.d. `U-04`) maupun prototipe *Concept Lab* (`P-02a`, `P-02b`).
- **Remote repository Git:** URL remote repository bila sudah siap ditambahkan ke repo lokal.
- **Penyesuaian `PRD.md` bertahap:** Selaraskan `FR-02`, misi *awareness*, dan nama maskot resmi (`Pandu`, `Jojo`, `Susi`) bersama pemilik saat fase `P-02b` selesai.
