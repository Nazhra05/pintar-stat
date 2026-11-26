# D-02-final: Stage 2 Ekspor Paket Logo Resmi PINTAR-STAT (V3-4 Simpul Gelombang Data) ke public/ & PWA

- **Repo:** app
- **Requirement:** Identitas brand, favicon, & ikon PWA (`DESIGN.md`, `TODO.md` `D-02`, `D-13`)
- **Executor:** worker (`gemini-4-hydrogen-high` via Swarm sesuai `D-14`); review & verifikasi visual akhir oleh router (`Gemini 4 Neon`)
- **Model:** `gemini-4-hydrogen-high`
- **Budget:** maxTurns = 35, target sekitar 60%; laporan paling lambat di tool call 27; retry maksimal 2 (W-07)
- **Status:** Done (mendarat `--no-ff` di `main` `abce21e`)
- **Blocked by:** -
- **Test depth:** Ekspor aset brand/ikon PWA dan integrasi metadata Next.js tanpa logika bisnis baru; verifikasi wajib lewat `npm run type-check`, `npm run lint`, `npm test`, `npm run test:e2e`, `npm run build`, serta inspeksi visual PNG ikon & halaman live di Microsoft Edge (`1440x900` & `390x844`).

## Goal
Mengunci pilihan pemilik (**V3-4. Simpul Gelombang Data**, `references/brand/logo-candidates/logo-v3-4-kurva-data.svg`) sebagai logo resmi PINTAR-STAT untuk versi saat ini, mengekspor seluruh paket aset vektor dan raster PWA beresolusi presisi ke `public/brand/` dan `public/icons/`, serta menghubungkannya ke `src/app/icon.svg`, `src/app/layout.tsx`, `src/app/manifest.ts`, dan `src/app/page.tsx` dengan seluruh suite verifikasi lulus bersih.

## Context
- **Worktree aktif:** `c:\Z_Hamdan\BPS\Pintar-Stat\_wt\D-02-final-app` (branch `t/D-02-final`). Kerjakan seluruh perubahan HANYA di dalam worktree ini; JANGAN commit, push, atau merge.
- **Sumber kanonik logo terpilih:** `references/brand/logo-candidates/logo-v3-4-kurva-data.svg` (3 pita terpahat BPS `#68B92E`, `#0093DD`, `#EB891B`, `viewBox="0 0 64 64"`, non-huruf).
- **Paket aset yang wajib diekspor:**
  1. `public/brand/logo-pintar-stat.svg`: salinan kanonik bersih dari `logo-v3-4-kurva-data.svg` (`role="img"`, `aria-label="Logo PINTAR-STAT"`).
  2. `public/brand/logo-pintar-stat-wordmark.svg`: lockup horizontal bersih untuk latar terang (`viewBox="0 0 320 64"`), memadukan simbol `V3-4` di kiri (`48x48`) + wordmark `PINTAR` (`#0F172A`) + garis miring pemisah tipis (`#CBD5E1`) + `STAT` (`#0093DD`) + subjudul `BPS Kabupaten Solok Selatan` (`#64748B`).
  3. `public/brand/logo-pintar-stat-wordmark-dark.svg`: varian lockup horizontal untuk latar gelap (`#FFFFFF` + `#334155` + `#38BDF8` + `#94A3B8`).
  4. `src/app/icon.svg`: favicon SVG kanonik untuk Next.js App Router (identik dengan `logo-pintar-stat.svg`).
  5. Paket PNG tajam yang dirender langsung dari SVG memakai headless Microsoft Edge (Playwright `msedge.exe`, `deviceScaleFactor: 1`, latar `#FFFFFF` bersih dengan padding proporsional agar tajam & simetris di home screen/tab):
     - `public/icons/favicon-32.png` (`32x32` transparan atau padding ketat 2px agar tajam di tab)
     - `public/icons/apple-touch-icon.png` (`180x180`, latar `#FFFFFF`, simbol berpadding ~18% tiap sisi)
     - `public/icons/icon-192.png` (`192x192`, latar `#FFFFFF`, simbol berpadding ~16% tiap sisi)
     - `public/icons/icon-512.png` (`512x512`, latar `#FFFFFF`, simbol berpadding ~16% tiap sisi)
     - `public/icons/icon-maskable-512.png` (`512x512`, latar `#FFFFFF`, simbol di dalam safe zone 60% tengah agar aman saat dipotong lingkaran/squircle Android)
- **Integrasi Next.js App Router:**
  - `src/app/layout.tsx`: tambahkan `icons` metadata (`icon: [{ url: "/icon.svg", type: "image/svg+xml" }, { url: "/icons/favicon-32.png", sizes: "32x32", type: "image/png" }]`, `apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }]`).
  - `src/app/manifest.ts`: daftarkan `/icons/icon-192.png` (`192x192`), `/icons/icon-512.png` (`512x512`, `purpose: "any"`), dan `/icons/icon-maskable-512.png` (`512x512`, `purpose: "maskable"`).
  - `src/app/page.tsx`: tampilkan simbol `/brand/logo-pintar-stat.svg` rapi berdampingan dengan judul `<h1>PINTAR-STAT</h1>` (tanpa menghapus logo BPS maupun mengubah teks/struktur domain EPSS yang diuji di `e2e/foundation.spec.ts`!).
- **Verifikasi visual wajib:**
  - Inspeksi langsung via `read_file` atas `public/icons/icon-192.png`, `public/icons/icon-512.png`, `public/icons/icon-maskable-512.png`, dan `public/icons/apple-touch-icon.png` untuk memastikan tidak terpotong, tidak gepeng, dan tajam.
  - Simpan screenshot pratinjau halaman `/` (desktop `1440x900` & mobile `390x844`) dan papan verifikasi 3 SVG + 5 PNG di direktori scratch pribadi (di luar worktree!), inspeksi dengan `read_file`, dan pastikan nol file scratch tersisa di `_wt/D-02-final-app`.

## Allow
- `public/brand/logo-pintar-stat.svg`
- `public/brand/logo-pintar-stat-wordmark.svg`
- `public/brand/logo-pintar-stat-wordmark-dark.svg`
- `public/icons/favicon-32.png`
- `public/icons/apple-touch-icon.png`
- `public/icons/icon-192.png`
- `public/icons/icon-512.png`
- `public/icons/icon-maskable-512.png`
- `src/app/icon.svg`
- `src/app/layout.tsx`
- `src/app/manifest.ts`
- `src/app/page.tsx`

Checklist router sebelum dispatch:
- [x] File BPS lama (`public/brand/logo-bps*.png`) tidak disentuh.
- [x] Seluruh file aset baru + 4 file App Router tercakup di Allow.
- [x] Seluruh perintah verifikasi (type-check, lint, test, E2E Edge, build, dan cek dimensi PNG) ada di Verify.

## Forbidden
- Jangan mengubah `public/brand/logo-bps.png`, `public/brand/logo-bps-horizontal.png`, `package.json`, `e2e/`, `src/domain/`, atau `.env`.
- Jangan meninggalkan skrip atau gambar sementara di dalam worktree `_wt/D-02-final-app`.
- Jangan `git commit`, `git push`, atau `git merge`.

## Verify
```verify
node -e "const fs=require('fs'); const pngDims=(p)=>{const b=fs.readFileSync(p); if(b.slice(0,8).toString('hex')!=='89504e470d0a1a0a') throw new Error('Not PNG: '+p); return [b.readUInt32BE(16),b.readUInt32BE(20)];}; for(const f of ['public/brand/logo-pintar-stat.svg','public/brand/logo-pintar-stat-wordmark.svg','public/brand/logo-pintar-stat-wordmark-dark.svg','src/app/icon.svg']){const s=fs.statSync(f).size; if(s<=0) throw new Error('Empty: '+f); console.log(f,s+'B');} for(const [f,w,h] of [['public/icons/favicon-32.png',32,32],['public/icons/apple-touch-icon.png',180,180],['public/icons/icon-192.png',192,192],['public/icons/icon-512.png',512,512],['public/icons/icon-maskable-512.png',512,512]]){const [aw,ah]=pngDims(f); if(aw!==w||ah!==h) throw new Error(f+' expected '+w+'x'+h+' got '+aw+'x'+ah); console.log(f,aw+'x'+ah);}"
npm run type-check
npm run lint
npm test
npm run test:e2e
npm run build
```

## Report (diisi router dari laporan worker, maksimal 40 baris)
- Ringkasan diff: 12 file Allow (`public/brand/logo-pintar-stat.svg`, `logo-pintar-stat-wordmark.svg`, `logo-pintar-stat-wordmark-dark.svg`, `src/app/icon.svg`, `public/icons/{favicon-32,apple-touch-icon,icon-192,icon-512,icon-maskable-512}.png`, `src/app/layout.tsx`, `src/app/manifest.ts`, `src/app/page.tsx`).
- Output verify worker: SVG/PNG dimensions PASS, `type-check` PASS, `lint` PASS, Vitest 10/10 PASS, Playwright Edge 4/4 PASS (setelah warm compile; run pertama sempat cold-compile timeout 30s), `build` PASS.
- Visual check: seluruh ikon PNG (termasuk safe zone 60% maskable), wordmark terang/gelap, dan halaman live `/` (`1440x900` & `390x844`) bersih dan tajam.
- Temuan Inbox: Cold-compile timeout `30s` pada `playwright.config.ts` (`npm run dev` di Windows NTFS) masuk Inbox `TODO.md`.

## Router result
- guard: `guard: OK` (via `wt.sh check` dan `wt.sh land`).
- reviewer (`Gemini 4 Neon`, read-only): `APPROVED` (0 blocking issues pada 5 poin cek: Allow scope, metadata/manifest, kebersihan SVG, `page.tsx` YAGNI/E2E safety, dan keamanan/config).
- visual check (router): `d02-final-assets.png`, `d02-final-home-desktop.png`, dan `d02-final-home-mobile.png` diverifikasi langsung lewat `read_file`.
- verify pasca-merge di `main`: SVG/PNG dimensions exit 0, `type-check` exit 0, `lint` exit 0, Vitest 10/10 exit 0, Playwright Edge 4/4 exit 0 (`desktop-edge` & `mobile-edge`), `build` exit 0.
- Merge: mendarat `--no-ff` di `main` (`abce21e`); worktree `_wt/D-02-final-app` dan branch `t/D-02-final` sudah dihapus bersih, worker Swarm di-`kill`.
