# TODO.md: satu-satunya papan kerja untuk PINTAR-STAT

Satu-satunya daftar kerja yang hidup. Keputusan ada di `DECISIONS.md`, status sesi di `HANDOFF.md`.

## Aturan pakai
1. **Temuan baru masuk Inbox dulu, tidak langsung dikerjakan.** Detailnya cukup: apa, bukti, dampak. Router boleh memilah item yang tidak butuh keputusan pemilik dan bisa dibatalkan (W-06); sisanya didiskusikan dengan pemilik.
2. **Router menjalankan "Execution order" sampai kosong** tanpa `Ready` per ticket (W-06), lalu menambahkan item Inbox atau `Proposed` yang cocok ke antrian dengan alasan satu baris. `In progress` maksimal dua, sesuai batas paralel di `WORKFLOW.md`. Item dengan `Blocked by` atau `Waiting decision` yang masih terbuka dilewati.
3. **Status:** `Inbox` · `Proposed` (disarankan; router boleh menaikkannya kalau tidak butuh keputusan pemilik) · `Ready` · `In progress` · `Done` · `Waiting decision` (butuh jawaban pemilik) · `Blocked` (menunggu task lain).
4. **Batas lingkup.** Temuan di tengah task berhenti di batas task, masuk Inbox, dan kerja berlanjut. Tidak ada perluasan lingkup diam-diam, tidak ada instalasi dependensi atau perubahan config yang tidak tertulis di task.
5. **Setiap task punya done criteria berupa perintah verifikasi.** Klaim selesai hanya dengan output perintah (aturan 5 di `AGENTS.md`). Perubahan yang tidak bisa dibatalkan selalu minta persetujuan terpisah (`WORKFLOW.md`).
6. **Owner:** `Owner` (aksi di server, akun, layanan eksternal) atau `Agent`.
7. **Eksekusi ticket** mengikuti `WORKFLOW.md`. Task yang dikerjakan worker/tester mendapat `tickets/<ID>.md` dari `tickets/_TEMPLATE.md`; papan ini tetap satu-satunya daftar.

---

## Execution order (Urutan Kerja Bertahap: Pondasi -> Kerangka Luar -> Concept Lab -> Gamifikasi -> Integrasi)

| # | Fase | Task | Owner | Alasan urutan |
|---|---|---|---|---|
| 1 | Fase 0: Pondasi | A-02 (Inisialisasi Next.js TS via npm, Tailwind, Motion, PWA, Vitest, Playwright E2E & struktur DDD) | Agent | Fondasi kode, test runner TDD & E2E, lint, type-check, dan struktur folder DDD sebelum UI/domain |
| 2 | Fase 0: Pondasi | A-03 (Setup PostgreSQL lokal, Drizzle ORM, schema inti domain & seed Solok Selatan) | Agent | Menyiapkan persistensi nyata lokal tanpa menunggu server produksi Hostinger atau Warkop |
| 3 | Fase 1: Identitas & Kerangka Luar | D-02 (Pembuatan Logo PINTAR-STAT bertema Statistik/Data khas BPS, simple ala Brilliant/Duolingo) | Agent | Mengunci identitas logo & ikon PWA khas PINTAR-STAT (di Canva/SVG) sebelum mengunci Design System |
| 4 | Fase 1: Identitas & Kerangka Luar | U-02 (Design System khas PINTAR-STAT berbasis `prefix-A`, vektor Statistik/Data & `<Mascot />` bergerak) | Agent | Mengunci token warna/tipografi/taktil anti-slop, pustaka vektor statistik, serta animasi Pandu, Jojo, Susi |
| 5 | Fase 1: Identitas & Kerangka Luar | U-03 (App Shell & navigasi responsif: desktop rail + mobile bottom bar + transisi halus) | Agent | Membangun kerangka menu utama (`Belajar`, `Peringkat OPD`, `Pencapaian`, `Utilitas`) dengan Progressive Disclosure |
| 6 | Fase 1: Identitas & Kerangka Luar | U-04 (Beranda Jalur Belajar `S1` khas PINTAR-STAT: jalur interaktif, Pandu hidup, ringkasan kanan) | Agent | Menghadirkan halaman utama yang benar-benar terasa khas PINTAR-STAT dan langsung bisa diuji di browser |
| 7 | Fase 2: Concept Lab | P-02a (Domain Engine `Concept Lab` DDD + TDD: 5 ketukan Learning Loop + 3 archetype awal) | Agent | Membuktikan logika domain (`Reveal`, `Compare`/`Manipulate`, `Diagnose`) lewat red-green TDD sebelum UI |
| 8 | Fase 2: Concept Lab | P-02b (Panggung UI `Concept Lab` `S2` + 2 lab uji lapangan: Metadata & Dokumentasi) | Agent | Menguji hipotesis *Concept-first Learning* secara nyata di browser bersama Jojo & Susi sebelum produksi massal |
| 9 | Fase 2: Concept Lab | P-02c (Perluasan archetype `Construct` & `Predict` + konten konsep inti 7 topik `docs/kurikulum/`) | Agent | Mengisi jalur belajar secara tuntas setelah 2 lab awal terbukti intuitif pada evaluasi lapangan |
| 10 | Fase 3: Gamifikasi & Utilitas | P-03 (Domain progres kompetensi, hari aktif privat non-punitive & Leaderboard OPD - FR-04) | Agent | Melengkapi loop motivasi profesional berbasis data nyata di PostgreSQL |
| 11 | Fase 3: Gamifikasi & Utilitas | P-07 (Dompet Kredensial & Reward Vault zero-budget: ceklis dokumentasi & template Excel - FR-09, FR-10) | Agent | Memberi nilai guna praktis langsung bagi pekerjaan harian & review triwulanan/tahunan OPD |
| 12 | Fase 4: Integrasi & Coaching | P-05 (Coach Dashboard BPS: partisipasi OPD, heatmap konsep tersulit, ASN pasif > 7 hari - FR-07, FR-12) | Agent | Memungkinkan pembina BPS memantau dan menindaklanjuti titik lemah OPD secara proaktif |
| 13 | Fase 4: Integrasi & Coaching | I-01 (Verifikasi teknis LMS Warkop Bab 12 PRD: Moodle, LTI 1.1/1.3, WS, CSV) | Owner | Menutup prasyarat integrasi resmi Warkop (berjalan paralel, tidak memblokir Fase 0-3) |
| 14 | Fase 4: Integrasi & Coaching | P-01 (Auth Bridge Warkop + consent UU PDP - FR-01) | Agent | Menghubungkan autentikasi resmi Warkop & persetujuan UU PDP dengan mutation check keamanan |
| 15 | Fase 4: Integrasi & Coaching | P-04 (Sinkronisasi nilai Warkop + fallback signed CSV & nightly sync cohort - FR-05, FR-06) | Agent | Memastikan kelulusan/nilai tercatat resmi di Gradebook Warkop dan mutasi pegawai tersinkron |
| 16 | Fase 4: Integrasi & Coaching | P-06 (Pengingat lembut WA Gateway/email maks 2x/minggu - FR-08) | Agent | Menjaga ritme belajar mingguan tanpa mengganggu pegawai OPD |
| 17 | Fase 4: Integrasi & Coaching | A-04 (Persiapan konfigurasi deploy VPS Hostinger: Docker, env template, healthcheck) | Agent | Menyiapkan paket deploy rapi ke VPS Hostinger (eksekusi deploy produksi tetap menunggu izin pemilik) |

---

## Tasks
Kelompokkan per jalur (`A` Arsitektur/Setup, `D` Desain/Aset, `U` UI Kerangka & Identitas, `P` Produk/Domain DDD, `I` Integrasi).

| ID | Task | Owner | Status | Blocked by | Done criteria |
|---|---|---|---|---|---|
| A-01 | Putuskan tech stack (PWA Next.js TS, Tailwind, Motion, SVG/Rive, PostgreSQL lokal + Drizzle, Vitest, VPS Hostinger, DDD + TDD) | Owner | Done | - | Tercatat di `DECISIONS.md` D-12 dan stack terisi di `AGENTS.md` |
| D-01 | Verifikasi kode hex resmi warna BPS dan simpan aset logo/maskot di `references/brand/` | Owner | Done | - | Hex `#0093DD`, `#EB891B`, `#68B92E` terverifikasi di `DECISIONS.md` D-10 & `DESIGN.md` |
| U-01a | Swarm Stage 1: riset visual 6 referensi lokal + 4 web study + Character Bible BPS | Agent | Done | - | `references/mockups/research-brief.md` dan `web-study-1..4.png` terverifikasi |
| U-01b | Swarm Stage 2 + rebuild v2 anti-slop: 8 pose transparan + 3 mockup interaktif (`option-1..3.html`) | Agent | Done | - | 9 screenshot `1440x900` & `390x844` lolos `agent-browser` (overflow=0, anti-slop) |
| U-01c | Penetapan baseline desain (`prefix-A` acuan awal -> bertahap jadi khas PINTAR-STAT) & nama resmi `Jojo` | Owner | Done | - | Tercatat di `DECISIONS.md` D-13 & `DESIGN.md` (`Status: Baseline Active`) |
| A-02 | Inisialisasi proyek Next.js (App Router, TS) via `npm`, Tailwind CSS, Motion, PWA manifest, Vitest (TDD), Playwright (E2E pakai Edge lokal), lint, type-check & struktur DDD (`src/domain`, `src/application`, `src/infrastructure`, `src/app`), plus perbarui perintah di `AGENTS.md` & `tools/workflow.conf` | Agent | Done | - | `npm run type-check`, `npm run lint`, `npm test`, `npm run test:e2e`, dan `npm run build` semuanya exit 0 dan tercatat di `AGENTS.md` |
| A-03 | Setup koneksi PostgreSQL lokal + Drizzle ORM, schema inti domain (`users`, `opds`, `concepts`, `progress`, `activity_days`, `credentials`), migration, seed Solok Selatan & test integrasi DB | Agent | Done | A-02 | Migration berjalan bersih di Postgres lokal, seed idempoten, dan test integrasi DB lulus (exit 0) |
| D-02 | Pembuatan Logo PINTAR-STAT (simple, terinspirasi kesederhanaan Brilliant/Duolingo, bertema "Statistik" / "Data" khas BPS; boleh dibuat via Canva MCP, SVG, atau tools lain) + ekspor paket aset (`SVG`, wordmark, favicon, ikon PWA `192`/`512`) | Agent | Done | - | 2-3 kandidat logo simple disajikan ke pemilik; logo terpilih diekspor rapi ke `public/brand/` & `public/icons/`, terverifikasi render browser, dan tercatat di `DESIGN.md` |
| U-02 | Bangun Design System khas PINTAR-STAT (`tokens.css`, font, tombol taktil, pustaka aset vektor bertema "Statistik" / "Data" khas BPS dari SVG buatan sendiri + sumber eksternal, serta `<Mascot character="pandu\|jojo\|susi" mood="..." />` memakai aset Canva `REF-05` + `Motion` siap Rive) dan perbarui `DESIGN.md` | Agent | Done | A-02, D-02 | Komponen pondasi lulus test/build, verifikasi visual `agent-browser` anti-slop di `1440x900` & `390x844`, serta disetujui pemilik |
| U-03 | Bangun App Shell & navigasi responsif (left rail desktop + mobile bottom bar `Belajar`, `Peringkat OPD`, `Pencapaian`, `Utilitas` + transisi `Motion` + placeholder view rapi) | Agent | Done | U-02 | Navigasi 4 menu bekerja lancar di `1440x900` & `390x844`, tap target `>= 44px`, overflow=0 |
| U-04 | Bangun Beranda Jalur Belajar `S1` khas PINTAR-STAT (jalur interaktif bertahap berbasis `prefix-A`, Pandu bergerak lembut, ringkasan target mingguan & pratinjau OPD Solok Selatan) | Agent | Done | U-03, A-03 | Data beranda terhubung ke domain/DB lokal, verifikasi `agent-browser` di `1440x900` & `390x844` bersih |
| P-02a | Bangun Domain Model & Engine `Concept Lab` (DDD + TDD): 5 ketukan `LearningLoop` (`Trigger->Explore->Observe->Understand->Transfer`) + 3 archetype awal (`Reveal`, `Compare`/`Manipulate`, `Diagnose`) + schema 4 lapis | Agent | Done | A-02 | Red-green unit test logika state machine & validasi payload lulus (exit 0) tanpa bergantung UI |
| P-02b | Bangun Panggung UI `Concept Lab` (`S2`) + 2 lab uji lapangan: **Metadata** & **Dokumentasi** (interaksi vektor SVG + `Motion` + reaksi Jojo & Susi) | Agent | Done | U-04, P-02a | Kedua lab bisa dimainkan penuh end-to-end di browser (`1440x900` & `390x844`), progres tersimpan ke DB, siap uji lapangan |
| P-02c | Tambah archetype `Construct` & `Predict` + isi konsep dasar inti lainnya dari `docs/kurikulum/` (Standar Data, Kualitas Data, Proses Bisnis, Kelembagaan, SSN/ROMANTIK) | Agent | Proposed | P-02b | Test engine untuk seluruh archetype lulus (exit 0) dan seluruh lab baru terverifikasi di browser |
| P-03 | Bangun domain Progres Kompetensi, Hari Aktif privat non-punitive & Leaderboard Agregat OPD + halaman `Peringkat OPD` (FR-04) | Agent | Proposed | A-03, U-03, P-02b | Red-green test kalkulasi progres, streak privat & agregasi OPD lulus (exit 0) + cek browser |
| P-07 | Bangun Dompet Kredensial (`Pencapaian`) & Reward Vault zero-budget (`Utilitas`: ceklis dokumentasi triwulanan/tahunan, template Excel, tiket klinik konsultasi) (FR-09, FR-10) | Agent | Proposed | P-03 | Test rule deterministik pembukaan badge/tiket lulus (exit 0) + cek browser & unduh utilitas berfungsi |
| P-05 | Bangun Coach Dashboard BPS: partisipasi OPD, heatmap konsep tersulit, daftar ASN pasif > 7 hari & ekspor paket apresiasi (FR-07, FR-12) | Agent | Proposed | P-03, U-03 | Test analitik + mutation check otorisasi role Coach lulus (exit 0) + cek browser `1440x900` & `390x844` |
| I-01 | Verifikasi teknis Warkop: versi Moodle & LTI 1.1/1.3, kebijakan Web Services/token, IdP enterprise BPS, format CSV Gradebook (FR-01, FR-05, FR-06) | Owner | Waiting decision | - | Hasil verifikasi tercatat di `PRD.md` Bagian 7 & `DECISIONS.md` |
| P-01 | Bangun Auth Bridge Warkop (Mode A LTI & Mode B akses langsung) + persetujuan UU PDP (FR-01) | Agent | Proposed | A-03, I-01 | Red-green test + mutation check otorisasi/session/verifikasi signature lulus (exit 0) dan `guard.sh` OK |
| P-04 | Bangun sinkronisasi nilai balik ke Gradebook Warkop + fallback signed CSV & nightly sync user/cohort (FR-05, FR-06) | Agent | Proposed | P-01, P-03, I-01 | Test sinkronisasi, verifikasi signed CSV & mutasi cohort lulus (exit 0) dan `guard.sh` OK |
| P-06 | Bangun pengingat lembut WhatsApp Gateway/email dengan frequency cap maks 2x/minggu (FR-08) | Agent | Proposed | P-01 | Test rate-limit/frequency cap lulus (exit 0) tanpa pengiriman nyata ke produksi |
| A-04 | Siapkan paket deploy VPS Hostinger (`Dockerfile`, `docker-compose.yml`, `.env.example`, `/api/health`, panduan deploy) | Agent | Proposed | P-02b, P-03 | Build produksi & healthcheck lulus lokal (exit 0); deploy produksi hanya setelah persetujuan pemilik |

---

## Inbox (belum dipilah; jangan dikerjakan)
- [2026-11-26] Flaky lazy-load image race E2E (`mobile-edge`): saat `next start` merender sangat cepat, `assertCleanLayoutAndImages` di `e2e/foundation.spec.ts` sempat mengecek `img.complete` sebelum `<Image loading="lazy">` (`/mascots/pandu-greeting.png` di `mascot.tsx`) selesai decode (lulus penuh pada run ulang 14/14). Pertimbangkan prop `priority` pada maskot hero S1 atau tunggu `img.decode()` di E2E.
- [2026-11-26] Next.js 16 `.next/dev/lock` vs `playwright.config.ts`: ketika pemilik sedang menjalankan `npm run dev` di `localhost:3000`, `npm run test:e2e` yang memicu `npm run dev -- --port 3100` gagal mengambil lock dev; pertimbangkan memakai `next start` atau port/reuse fleksibel untuk E2E.
- [2026-11-26] Flaky cold-compile E2E timeout: test `desktop-edge` pertama di `e2e/foundation.spec.ts` sempat terkena timeout default `30s` saat Next.js `npm run dev` melakukan cold compile pertama di Windows NTFS (`playwright.config.ts`), lalu lulus penuh pada run kedua (16.4s). Pertimbangkan menaikkan timeout webServer/test atau menjalankan E2E terhadap `next start` / warmup.
- [2026-11-26] Framing *awareness* ("mengajak sadar data") di awal jalur belajar (`U-04` / `P-02b`): pastikan konsep pembuka & microcopy memihak pengalaman harian agen OPD yang merangkap banyak tugas (bukan langsung menekan angka IPS), lalu mengalir ke peningkatan kompetensi.
- [2026-11-24] Perbaiki kompatibilitas Windows pada `.agents/hooks.json` (`env-guard` sempat mengembalikan exit status 1 setelah restart Antigravity 2.0 dan dinonaktifkan sementara sebagai `.agents/hooks.json.bak`) lalu catat hasilnya di `AGENTS.md`.
- [2026-11-25] Sinkronisasi `PRD.md` (dengan persetujuan pemilik) saat fase `P-02b` selesai: selaraskan `FR-02` dengan arsitektur *Concept Lab*, nama maskot resmi (`Pandu`, `Jojo`, `Susi`), dan prioritas dokumentasi review triwulanan/tahunan.
- [2026-11-25] Upgrade aset maskot bertahap: tambah paket pose inti (4 ekspresi untuk Pandu, Jojo, Susi) dan siapkan 1 file vektor `.riv` (Rive State Machine) pertama untuk menggantikan PNG statis di dalam `<Mascot />`.
- [2026-11-24] Validasi persona P1-P3 melalui survei singkat OPD (PRD Pertanyaan Terbuka #5) dan uji coba 2 lab pertama (`P-02b`) ke petugas PSS / agen OPD.
- [2026-11-24] Tentukan layanan WhatsApp Gateway atau email yang diizinkan instansi untuk FR-08 (PRD Pertanyaan Terbuka #6).
- [2026-11-24] Fitur Could Have (`FR-13`: leaderboard individu opt-in, easter egg utilitas, ekspor PDF progres pribadi) & `FR-11` Onboarding Path mutasi dipecah setelah Fase 3 stabil.

---

## Done log
Terbaru di atas: tanggal, ID, satu baris, commit.
- 2026-11-26 | P-02b | Bangun Panggung UI `Concept Lab` `S2` (`/lab/[slug]`), 2 lab uji lapangan (**Metadata** & **Dokumentasi**) dengan reaksi Pandu/Jojo/Susi, API `GET`/`POST /api/concept-labs/progress` ke PostgreSQL, hidrasi dashboard, 52/52 Vitest, 14/14 Playwright Edge & `build` lulus | 70b7617
- 2026-11-26 | P-02a | Bangun Domain Model & Engine `Concept Lab` murni DDD + TDD (5 ketukan `LearningLoop`, 3 archetype awal `Reveal`/`Compare`+`Manipulate`/`Diagnose`, validator 4 lapis, & 2 pilot lab Metadata + Dokumentasi) 46/46 Vitest lulus | a3b2456
- 2026-11-26 | U-03-04 | Bangun Dashboard Interaktif penuh: App Shell responsif (`1440x900` & `390x844`), Jalur Belajar `S1` *Awareness-first* 3 Unit + Cuplikan 1 Menit interaktif + 3 menu (`Peringkat OPD`, `Pencapaian`, `Utilitas`), lulus `guard`, `reviewer`, 24/24 Vitest, 10/10 Playwright Edge & `build` | 891d0ef
- 2026-11-26 | U-02 | Riset live web/GitHub (`08abde7`), kunci `DESIGN.md` (`Bricolage Grotesque` + `Plus Jakarta Sans`, WCAG tokens), 18 vektor custom Statistik/Data, 8 PNG maskot Minang teroptimasi (`23`-`34 KB`), `<Mascot />`, `TactileButton`, & domain view model dashboard 24/24 Vitest lulus | cb4c4a3
- 2026-11-26 | D-02 | Eksplorasi 5 logo non-huruf v3 (`c41f93a`) dan ekspor logo terpilih **V3-4 Simpul Gelombang Data** (SVG, wordmark terang/gelap, favicon, ikon PWA `192`/`512`/maskable) ke `public/brand/` & `public/icons/` lulus `guard`, `reviewer`, Vitest 10/10, Playwright Edge 4/4 & `build` | abce21e
- 2026-11-25 | A-03 | Setup PostgreSQL 18 lokal, Drizzle ORM, 6 tabel inti domain, migration, seed Solok Selatan idempoten & 4 test integrasi DB lulus | d17d0ef
- 2026-11-25 | A-02 | Inisialisasi Next.js App Router TS, Tailwind CSS, Motion, PWA manifest, Vitest TDD, Playwright E2E Edge & struktur DDD selesai dan seluruh verifikasi lulus | 6203165
- 2026-11-25 | A-01 | Tech stack diputuskan: Next.js (App Router, TS), Tailwind CSS, Motion, SVG/Rive, PWA, PostgreSQL lokal + Drizzle ORM, Vitest, target VPS Hostinger, DDD + TDD (`DECISIONS.md` D-12) | c82d6e8
- 2026-11-25 | U-01c | Arah desain ditetapkan bertahap berbasis acuan `prefix-A` menuju identitas khas PINTAR-STAT, nama resmi `Jojo`, & catatan `docs/concept-lab-architecture.md` (`DECISIONS.md` D-13) | c82d6e8
- 2026-11-25 | CUR-01 | Konversi 7 PDF resmi (KAM, Ringkasan 41 hal, & Modul 1-5 EPSS 400 hal) ke Markdown terindeks di `docs/kurikulum/` | c82d6e8
- 2026-11-24 | U-01b | 8 pose karakter BPS transparan + 3 mockup v2 anti-slop (`option-1..3.html`) & 9 screenshot lolos `agent-browser` | c82d6e8
- 2026-11-24 | U-01a | Riset visual 6 referensi lokal + 4 web study + Character Bible BPS di `references/mockups/research-brief.md` | c82d6e8
- 2026-11-24 | D-01 | Verifikasi hex resmi logo BPS (#0093DD, #68B92E, #EB891B) dan inventaris aset di `references/brand/` | c82d6e8
