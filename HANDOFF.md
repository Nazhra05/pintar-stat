# HANDOFF: status sesi terakhir

Mulai dari sini saat membuka sesi baru. Buka Antigravity dari root project `c:\Z_Hamdan\BPS\Pintar-Stat` supaya `AGENTS.md`, subagent, dan skill project ikut termuat.
Diperbarui: 2026-11-24 (setup workflow). File ini hanya memuat status saat ini; riwayat ada di Done log `TODO.md` dan `git log`.

## Status saat ini (dicek dengan perintah, 2026-11-24)
- Proyek masih kosong dari kode aplikasi; App Project Workflow sudah dipasang melalui `bootstrap`.
- Draf asli PRD v3.0 diarsipkan di `docs/PRD-v3.0-draft.md`; `PRD.md` telah distrukturkan ke format tabel workflow (`FR-01` sampai `FR-13`, semua `Planned`).
- `DESIGN.md` berstatus `Proposed (awaiting 3-mockup gate)` dengan arah palet 4 warna BPS (Navy, Blue, Green, Orange; hex resmi masih menunggu verifikasi).
- Repo Git tunggal diinisialisasi di root proyek (`main`, belum ada remote). `agent-browser` terdeteksi sudah terpasang di mesin ini.

## Langkah berikutnya
1. Pemilik memutuskan `A-01 (Putuskan tech stack)` dan `D-01 (Verifikasi kode hex resmi warna BPS)` di `DECISIONS.md` bagian C.
2. Setelah `D-01` selesai, mulai sesi router (`/router`) untuk menjalankan `U-01 (3-mockup UI gate dan kunci DESIGN.md)`.
3. Setelah `A-01` selesai, lanjutkan ke `A-02 (Inisialisasi struktur aplikasi dan test runner)` lalu pengembangan MVP (`P-01` sampai `P-06`).

## Cara bekerja
- Alur ticket: `WORKFLOW.md`. Router: panggil skill `router` (`/router` atau minta untuk memulai sesi router; gunakan model sesi utama pilihan Anda seperti Gemini 4 Neon / Carbon / Argon, lihat `WORKFLOW.md`, "Starting a router session"). Sesi diskusi atau dokumen boleh berjalan tanpa router.
- Laporan sesi untuk pemilik: `docs/sessions`.

## Menunggu pemilik
- **A-01:** Pilihan tech stack (frontend PWA, backend/LTI, database) dan hosting (`DECISIONS.md` bagian C).
- **D-01:** Kode hex resmi warna BPS (Navy, Blue, Green, Orange) atau file vektor logo resmi BPS di `references/brand/` (`DECISIONS.md` bagian C).
- **I-01:** Hasil verifikasi teknis LMS Warkop BPS (versi Moodle & LTI 1.1/1.3, kebijakan token/Web Services, IdP enterprise BPS, format impor CSV Gradebook) dan pilihan layanan WhatsApp Gateway/email (`PRD.md` Bagian 7).
- **Remote Git:** Tambah remote repository bila sudah siap.

## Belum dicek di browser
Perubahan UI yang belum dilihat di browser sungguhan. Hapus barisnya setelah dicek.
- Belum ada (belum ada implementasi UI).
