# HANDOFF: status sesi terakhir

Mulai dari sini saat membuka sesi baru atau tepat setelah `/compact`. Buka Antigravity dari root project `c:\Z_Hamdan\BPS\Pintar-Stat` supaya `AGENTS.md`, subagent, dan skill project ikut termuat.
Diperbarui: 2026-11-25 (`A-02` selesai terverifikasi, `D-14` kebijakan model tercatat, aset Canva `Karakter BPS` terunduh di `REF-05`, dan ticket `D-02` logo + arah vektor Statistik/Data masuk antrian). File ini hanya memuat status saat ini; riwayat ada di Done log `TODO.md` dan `git log`.

## Status saat ini (dicek dengan perintah, 2026-11-25)
- **Pondasi aplikasi selesai (`A-02`):** Proyek Next.js (App Router, TypeScript) via `npm`, Tailwind CSS v4, `Motion`, PWA manifest + ikon (`192`/`512`), struktur ringan DDD (`src/domain`, `src/application`, `src/infrastructure`, `src/app`), Vitest TDD, dan Playwright E2E (Microsoft Edge `1440x900` & `390x844`) sudah aktif dan terverifikasi lewat `type-check`, `lint`, `test`, `test:e2e`, dan `build`.
- **Kebijakan model agent (`D-14`):** Wajib `Gemini 4 Neon (High)` (`gemini-4-neon-high`, bukan orchestrator) untuk pekerjaan vital (plans, check, review, security); `Gemini 4 Hydrogen (High)` untuk eksekusi/`worker` sedang; `Gemini 4 Hydrogen (Medium)` untuk tugas ringan. Tercatat di `DECISIONS.md`, `WORKFLOW.md`, `AGENTS.md`, dan `.agents/skills/router/SKILL.md`.
- **Aset Canva & identitas visual (`REF-05`, `D-02`, `U-02`):** Aset folder Canva `Karakter BPS` sudah diunduh ke `references/brand/canva-karakter/` (10 PNG transparan `1080x1350` Pandu/Jojo/Susi berpakaian adat Minangkabau & rompi BPS Solok Selatan, 10 slide `1920x1080`, dan 2 MP4). Ticket baru **`D-02`** ditambahkan untuk pembuatan logo simple bertema "Statistik" / "Data" ala Brilliant/Duolingo, dan `U-02` diperluas mencakup pustaka vektor Statistik/Data khas BPS.
- **Kurikulum & catatan pembelajaran siap dipakai:** 7 file Markdown resmi BPS di `docs/kurikulum/` + arsitektur pedagogi *Concept Lab* di `docs/concept-lab-architecture.md`.
- **Status Git (`main`, belum di-commit):** Menyimpan dokumen, `docs/kurikulum/`, `references/` (termasuk `canva-karakter/`), serta scaffold kode `A-02` (`package.json`, `src/`, `e2e/`, `public/`). `.agents/hooks.json` sementara berstatus `.agents/hooks.json.bak` (Inbox `TODO.md`).

## Langkah berikutnya
1. **`A-03 (Setup PostgreSQL lokal, Drizzle ORM, schema inti domain & seed Solok Selatan)`:** Menunggu konfirmasi nama DB lokal, port, dan preferensi user dari pemilik sebelum menyiapkan `.env` dan schema Drizzle.
2. **`D-02 (Pembuatan Logo PINTAR-STAT)`:** Menyiapkan 2-3 kandidat logo simple bertema "Statistik" / "Data" khas BPS (mengacu Brilliant/Duolingo) lalu memanen persetujuan pemilik sebelum masuk `U-02`..`U-04`.

## Cara bekerja
- Alur ticket: `WORKFLOW.md` (termasuk pola Hybrid Swarm Efektif `D-11` dan kebijakan model `D-14`). Router: panggil skill `router`.
- Laporan sesi untuk pemilik: `docs/sessions`.

## Menunggu pemilik
- **Detail PostgreSQL lokal untuk `A-03`:** Nama database lokal, port, dan user untuk konfigurasi lokal `.env`.
- **Pilihan prioritas lanjut & commit:** Lanjut `D-02` atau `A-03` dulu, serta izin `git commit` fondasi `A-02` + dokumen.
- **I-01 (paralel, tidak memblokir Fase 0-3):** Hasil verifikasi teknis LMS Warkop BPS (`PRD.md` Bagian 7).
- **Remote Git:** Tambah remote repository bila sudah siap.

## Belum dicek di browser
Perubahan UI yang belum dilihat di browser sungguhan. Hapus barisnya setelah dicek.
- Tidak ada (`/` dan `/manifest.webmanifest` pada pondasi `A-02` sudah dicek di Microsoft Edge `1440x900` & `390x844` via Playwright E2E).
