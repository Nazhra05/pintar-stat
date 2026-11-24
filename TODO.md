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

## Execution order
| # | Task | Owner | Alasan urutan |
|---|---|---|---|
| 1 | A-01 (Putuskan tech stack frontend PWA, backend/LTI, dan database) | Owner | Fondasi seluruh scaffolding kode, test runner, dan pola guard |
| 2 | D-01 (Verifikasi kode hex resmi warna BPS: Navy, Blue, Green, Orange) | Owner | Syarat sebelum 3-mockup UI gate agar palet brand akurat |
| 3 | I-01 (Tutup verifikasi teknis integrasi LMS Warkop Bab 12 PRD) | Owner | Menentukan protokol FR-01 (LTI 1.1 vs 1.3, token/OAuth2) dan FR-05/FR-06 |
| 4 | U-01 (3-mockup UI gate dan kunci DESIGN.md untuk layar utama PINTAR-STAT) | Agent | Harus selesai dan `Locked` sebelum ticket fitur UI dijalankan (W-10) |
| 5 | A-02 (Inisialisasi struktur aplikasi dan test runner sesuai tech stack terpilih) | Agent | Menyediakan perintah build, lint, type-check, dan test untuk `AGENTS.md` |

## Tasks
Kelompokkan per jalur saat papan membesar (`A` Arsitektur/Setup, `D` Desain, `I` Integrasi, `U` UI, `P` Produk). Prefix ID = huruf jalur.

| ID | Task | Owner | Status | Blocked by | Done criteria |
|---|---|---|---|---|---|
| A-01 | Putuskan tech stack (frontend PWA, backend/LTI, database) dan hosting | Owner | Waiting decision | - | Keputusan tercatat di `DECISIONS.md` bagian B dan stack terisi di `AGENTS.md` |
| D-01 | Verifikasi kode hex resmi warna BPS (Navy, Blue, Green, Orange) dan simpan referensi ke `references/brand/` | Owner | Waiting decision | - | File pedoman/vektor resmi ada di `references/brand/` atau hex resmi tercatat di `DECISIONS.md` bagian B dan `DESIGN.md` |
| I-01 | Verifikasi teknis Warkop: versi Moodle & LTI 1.1/1.3, kebijakan Web Services/token, IdP enterprise BPS, dan format CSV Gradebook (FR-01, FR-05, FR-06) | Owner | Waiting decision | - | Hasil verifikasi tercatat di `PRD.md` (menutup Pertanyaan Terbuka #1-#4) dan `DECISIONS.md` |
| U-01 | Jalankan 3-mockup UI gate via `designer` (layar utama: Beranda + Microlearning Player / Coach Dashboard) dan kunci `DESIGN.md` (FR-02, FR-04, FR-07) | Agent | Proposed | D-01 | `references/mockups/option-{1,2,3}.html` + screenshot `1440x900` dan `390x844` lolos verifikasi `agent-browser` (overflow=0) dan `DESIGN.md` berstatus `Locked` |
| A-02 | Setup struktur proyek awal, test runner, lint, type-check, dan perbarui `AGENTS.md` serta `tools/workflow.conf` | Agent | Proposed | A-01 | Suite test, lint, dan build berjalan dan mengembalikan exit 0; `AGENTS.md` dan `tools/workflow.conf` terisi perintah terverifikasi |
| P-01 | Bangun fondasi Auth Bridge Warkop + consent UU PDP (FR-01) | Agent | Proposed | A-02, I-01 | Test red-green + mutation check otorisasi lulus (exit 0) dan `guard.sh` OK |
| P-02 | Bangun Microlearning Player 3-5 menit + instant feedback bernarasi (FR-02, FR-03) | Agent | Proposed | A-02, U-01 | Test logika bisnis lulus (exit 0) dan verifikasi visual `agent-browser` di `1440x900` & `390x844` |
| P-03 | Bangun progres kompetensi pribadi, hari aktif privat, dan Leaderboard OPD (FR-04) | Agent | Proposed | P-02 | Test logika agregasi OPD & progres lulus (exit 0) dan verifikasi browser bersih |
| P-04 | Bangun sinkronisasi nilai Warkop + fallback signed CSV & nightly sync cohort (FR-05, FR-06) | Agent | Proposed | P-01, I-01 | Test unit/integrasi sinkronisasi & validasi CSV lulus (exit 0) dan `guard.sh` OK |
| P-05 | Bangun Coach Dashboard: partisipasi OPD, heatmap topik tersulit, daftar ASN pasif > 7 hari (FR-07) | Agent | Proposed | P-03, U-01 | Test logika analitik & otorisasi Coach (mutation check) lulus (exit 0) + cek browser |
| P-06 | Bangun pengingat lembut WhatsApp Gateway/email dengan frequency cap maks 2x/minggu (FR-08) | Agent | Proposed | P-01 | Test rate-limit/frequency cap lulus (exit 0) tanpa pengiriman nyata ke produksi |

## Inbox (belum dipilah; jangan dikerjakan)
- [2026-11-24] Validasi persona P1-P3 melalui survei singkat OPD (PRD Pertanyaan Terbuka #5) sebelum desain final konten dan onboarding path (FR-11).
- [2026-11-24] Tentukan layanan WhatsApp Gateway atau email yang diizinkan instansi untuk FR-08 (PRD Pertanyaan Terbuka #6).
- [2026-11-24] Fitur Should Have & Could Have (FR-09 Dompet Kredensial, FR-10 Reward Vault, FR-11 Onboarding Path, FR-12 Ekspor OPD Teraktif, FR-13 Opt-in/PDF) akan dipecah menjadi ticket setelah MVP (FR-01 sampai FR-07) stabil.

## Done log
Terbaru di atas: tanggal, ID, satu baris, commit.
