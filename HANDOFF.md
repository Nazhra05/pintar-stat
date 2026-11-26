# HANDOFF: status sesi terakhir

Mulai dari sini saat membuka sesi baru atau tepat setelah `/compact`. Buka Antigravity dari root project `c:\Z_Hamdan\BPS\Pintar-Stat` supaya `AGENTS.md`, subagent, dan skill project ikut termuat.
Diperbarui: 2026-11-26 (Perombakan Fondasi v2 **`R-00` s.d. `R-04`** selesai tuntas di `main`: Agent Vault 26 catatan atomik, aturan kerja Super-Set tanpa `swarm` `D-16`, Logo baru `V4-D Lapisan Jernih`, Sistem Warna OKLCH 3 Lapis *Highland Daylight Modernism*, 16 pose bersih Pandu/Jojo/Susi dari `REF-05` + `.mp4`, dan Prototipe Interaktif `S1` Studio Hub + `S2` Concept Lab Visual non-MCQ dengan `DESIGN.md` v2 `Locked`; siap `/compact` lalu langsung eksekusi implementasi Next.js `R-05` -> `R-06` -> `R-07`).

## Status saat ini (dicek dengan perintah & inspeksi visual, 2026-11-26)
- **Aturan kerja baru (`D-16`):** `swarm` dinonaktifkan penuh; semua delegasi memakai `invoke_subagent` standar (maks 2 paralel) dengan brief berbasis tujuan, prinsip, dan rujukan `C:\Z_Hamdan\Agent Vault\INDEX.md` (bukan dikte mikro).
- **Agent Vault (`R-00`, `C:\Z_Hamdan\Agent Vault`):** 26 catatan atomik hemat context + `INDEX.md` (*Routing Table* Progressive Disclosure) + `VAULT-PROTOCOL.md` mencakup pedagogi Fun Learning, psikologi gamifikasi White Hat/SDT/BJ Fogg, arsitektur layout non-Duolingo, logo craft, warna OKLCH 3 lapis, autopsi forensik & Character Bible Pandu/Jojo/Susi, rig `<LivingMascot>`, engineering interactive SVG, dan studi browser langsung (`seeing-theory.brown.edu`, `brilliant.org`, `explorabl.es`).
- **Logo v4 (`R-01`, `c8a42d0`, `Done`):** 4 kandidat baru dieksplorasi dan diaudit di Edge; pemenang **`V4-D · Lapisan Jernih`** (`39.5/40`, lulus Monokrom, Doodle Test, `16px-512px`, Slap-On, `reviewer` CLEAN) sudah aktif di `public/brand/`, `public/icons/`, dan `src/app/icon.svg`.
- **Sistem Warna & Bahasa Visual v2 (`R-02`, `8798253`, `Done`):** *Highland Daylight Modernism* berbasis `references/inspiration/banner.jpeg` + triad resmi BPS + tinta `#0B2545` + 5 domain pastel setara lightness (`L = 0.965..0.978`), `17/17` pasangan warna lulus WCAG AA/AAA, terverifikasi di Edge (`references/brand/design-system-v2/specimen-{desktop,mobile}.png`, overflow=0).
- **16 Aset Maskot Bersih & Manifest Rigging (`R-03`, `3cb3ca9`, `Done`):** 100% dari aset resmi `REF-05` + keyframe video `karakter-bps-landscape.mp4` (`420x560`, `19.6-37.1 KB`), 0% face drift, 0% sisa latar krem di celah kaki, logo rompi BPS Solok Selatan di-composite deterministik dalam safe-box kain hitam, eye-line `Y=33.9%` & `faceCenterX` terkunci, lengkap dengan `src/domain/mascot/mascot-manifest.ts` + 5 unit test piksel nyata (57/57 Vitest & `build` exit 0).
- **Prototipe Pengalaman `S1` & `S2` + Kunci `DESIGN.md` v2 (`R-04`, `Done`):** `references/mockups/v2-experience/index.html` & `experience-blueprint.md` terverifikasi melalui 10 screenshot Edge (`1440x900` & `390x844`, `0` overflow, `0` gambar rusak, anggaran kata lulus, lulus Uji Litmus Anti-MCQ) dan dikunci di `DESIGN.md` (`Status: Locked`).
- **Status Git (`main`):** Semua worktree bersih (`git worktree list` hanya `main`), tidak ada subagent aktif. Hanya workaround lokal `.agents/hooks.json` / `.agents/hooks.json.bak` yang dibiarkan tidak disentuh.

## Langkah berikutnya (setelah `/compact`)
1. **`R-05 (Implementasi Design System v2 & `<LivingMascot>` 6-layer Motion)`:** migrasi `tokens-v2.css` ke `src/app/globals.css`, `Bricolage Grotesque` + `Plus Jakarta Sans`, komponen elevated/taktil dewasa, `GonjongWhisper` & `SongketHairline`, pustaka ikon/visual v2, serta `<LivingMascot>` (napas torso, auto-blink prosedural dari koordinat `mascot-manifest.ts`, condong `lookAt`, spring swap pose, *talk-pulse*, siap Rive).
2. **`R-06 (Implementasi Dashboard `S1` Studio Hub & 4 Menu v2)`:** ganti jalur bulatan Duolingo lama dengan `StudioHubView` (`68/32`, Sunlit Hero + 4 kartu domain pastel + 2 blok aside tenang), `Peringkat OPD` ternormalisasi, `Pencapaian` bersongket, dan `Utilitas` (Reward Vault + Onboarding Mutasi) terhubung ke PostgreSQL lokal.
3. **`R-07 (Implementasi Concept Lab `S2` Generasi Baru 4 Ketukan Visual Non-MCQ)`:** bangun pure `VisualSimulator` (DDD+TDD) + 4 ketukan visual nyata (*Live X-Ray Lens*, *Parameter Slider & Live Chart 7 Kecamatan*, *Inline Concept Annotation*, *Direct Artifact Red-Pen Audit*, *Time-Scrub Mutasi*) + selebrasi Susi `^ ^` terhubung ke PostgreSQL lokal.

## Cara bekerja
- Alur kerja: `WORKFLOW.md` (`D-16`, tanpa `swarm`, `invoke_subagent` maks 2 paralel, wajib merujuk `C:\Z_Hamdan\Agent Vault\INDEX.md`, brief berbasis tujuan tanpa dikte mikro).
- Laporan sesi terbaru: `docs/sessions/Session_2026-11-26_v2-research-brand-mascots-experience.md`.

## Menunggu pemilik
- **(Opsional / bila ada penyesuaian sebelum masuk kode `R-05`..`R-07`):** Pemilik dapat membuka langsung [index.html](file:///c:/Z_Hamdan/BPS/Pintar-Stat/references/mockups/v2-experience/index.html) atau 10 screenshot `R-04` serta `logo-v4-comparison.png` / `contact-sheet.png` bila ingin memberi catatan; jika sudah sesuai, langsung lanjut `/compact` lalu eksekusi `R-05` sampai `R-07`.
- **I-01 (paralel, tidak memblokir Fase perombakan & Fase 2-3):** Verifikasi teknis LMS Warkop BPS (`PRD.md` Bagian 7).

## Belum dicek di browser
- Aplikasi Next.js (`src/`) belum diubah ke desain v2 (masih iterasi 1 dengan logo `V4-D` & 16 PNG maskot v2); implementasi penuh ke Next.js dan verifikasi Playwright Edge dijadwalkan pada `R-05`, `R-06`, dan `R-07`. Seluruh prototipe HTML v2 (`R-01`, `R-02`, `R-04`) dan `contact-sheet.png` (`R-03`) sudah diverifikasi langsung di Microsoft Edge (`1440x900` & `390x844`).
