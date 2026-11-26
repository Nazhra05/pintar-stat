# U-02-research: Riset Referensi Live Web & GitHub untuk Dashboard, Tipografi, Palet, Vektor & Journey PINTAR-STAT

- **Repo:** app
- **Requirement:** Pondasi Design System & Arsitektur Dashboard Interaktif (`DESIGN.md`, `TODO.md` `U-02`..`U-04`, `D-13`, `D-15`)
- **Executor:** `design-researcher` (`gemini-4-hydrogen-high` via Swarm sesuai `D-14`); review & penguncian `DESIGN.md` oleh router (`Gemini 4 Neon`)
- **Model:** `gemini-4-hydrogen-high`
- **Budget:** maxTurns = 35, target sekitar 60%; laporan paling lambat di tool call 28; retry maksimal 2 (W-07)
- **Status:** Done (mendarat `--no-ff` di `main`, commit `08abde7`)
- **Blocked by:** -
- **Test depth:** Riset desain, kurasi tangkapan layar referensi, dan dokumen spesifikasi arsitektur tanpa kode aplikasi; verifikasi lewat keberadaan file non-empty, inspeksi visual PNG hasil tangkapan browser, dan cek kelengkapan spesifikasi.

## Goal
Mengumpulkan referensi visual dan teknis nyata dari browser (web publik) serta GitHub untuk merumuskan fondasi khas **PINTAR-STAT** (tipografi terkurasi, kalibrasi palet warna 1-aksen harmonis dengan logo resmi V3-4 & maskot Minang `REF-05`, katalog vektor Statistik/Data custom, pemetaan pose `<Mascot />`, dan cetak biru dashboard interaktif 4 menu beserta alur *Awareness-first* learning journey) sebelum eksekusi `U-02` dan `U-03/U-04`.

## Context
- **Worktree aktif:** `c:\Z_Hamdan\BPS\Pintar-Stat\_wt\U-02-research-app` (branch `t/U-02-research`). Tulis output HANYA di dalam worktree ini; JANGAN commit, push, atau merge.
- **Pemahaman inti produk yang wajib dipegang:**
  - PINTAR-STAT adalah PWA microlearning 3-5 menit BPS Kabupaten Solok Selatan untuk pengelola data OPD (Milenial mobile-first `P1` & staf senior desktop `P2`) yang sibuk merangkap banyak tugas non-statistik.
  - **Misi ganda (`D-15`):** Bukan sekadar mengejar angka IPS yang terasa jauh, melainkan **mengajak sadar data (*awareness*) dulu** dari masalah harian meja kerja OPD, lalu mengalir meningkatkan kompetensi (metadata, dokumentasi, kualitas data).
  - **Logo aktif resmi (`D-15`):** `public/brand/logo-pintar-stat.svg` (**V3-4 Simpul Gelombang Data**, 3 pita terpahat BPS `#68B92E`, `#0093DD`, `#EB891B`, non-huruf, modern & universal).
  - **Trio Maskot Resmi Solok Selatan (`REF-05`):** Pandu (Biru, deta Minang), Jojo (Hijau, berkacamata, saluak Minang), Susi (Oranye, tikuluak tanduak, buku STATISTIK) di `references/brand/canva-karakter/portrait-DAHb5IQU0sI/page-01..10.png` (dan pose bersih di `references/brand/generated/`).
  - **Acuan awal (`D-13`):** Berangkat dari `prefix-A` (`references/mockups/option-1-desktop.png` & `spec-a.md`) yang tenang, taktil, anti-slop (`.agents/skills/ui-design/SKILL.md`), lalu disempurnakan agar benar-benar terasa khas PINTAR-STAT (bukan klon polos Duolingo).
  - **Data domain lokal nyata:** Baca `src/infrastructure/db/seed-data.ts` (read-only) agar seluruh OPD Solok Selatan dan topik konsep pada blueprint dashboard selaras dengan database lokal.
- **Riset yang wajib dilakukan:**
  1. **Web & GitHub Research (`search_web`):** Cari pola arsitektur open-source di GitHub & studi desain untuk: (a) interactive stepping-stone / winding SVG learning path di React + Tailwind + Motion, (b) taktil 3D button & non-punitive habit rhythm UI, (c) tipografi modern untuk edtech dewasa (bandingkan `Plus Jakarta Sans` + `Nunito`, `Bricolage Grotesque` + `Plus Jakarta Sans`, `Outfit` + `Plus Jakarta Sans`, dll. dan tentukan pilihan terbaik yang jelas alasannya), dan (d) ilustrasi/ikon vektor bertema statistik & data.
  2. **Live Browser Study (Microsoft Edge nyata):** Gunakan Playwright Microsoft Edge (`C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe`, boleh memanggil Playwright dari `c:\Z_Hamdan\BPS\Pintar-Stat\node_modules\@playwright\test` lewat skrip di direktori scratch pribadi) atau `agent-browser` untuk mengunjungi **3 sampai 4 situs referensi publik** yang terbuka (misalnya `brilliant.org`, `roadmap.sh`, `ourworldindata.org`, `observablehq.com`, `khanacademy.org`, atau repositori/demo open-source GitHub UI learning path). **ATURAN KERAS:** Jika ada situs yang memunculkan CAPTCHA, Cloudflare bot check, atau login wall, JANGAN coba lewatkan — segera lewati dan pilih situs terbuka lain! Simpan 3-4 tangkapan layar bersih (`1440x900`) ke `_wt\U-02-research-app\references\inspiration\dashboard-study-1.png` s.d. `dashboard-study-4.png` dan **WAJIB inspeksi tiap PNG lewat `read_file`** (hapus/ganti jika kosong, rusak, atau tertutup pop-up cookie).
  3. **Audit Aset Maskot Lokal (`REF-05`):** Inspeksi singkat `references/brand/canva-karakter/portrait-DAHb5IQU0sI/page-01..10.png` (yang belum terlihat) untuk memetakan file PNG mana yang terbaik bagi tiap karakter & mood `<Mascot character="pandu|jojo|susi" mood="..." />`.
  4. **Tulis Blueprint Lengkap:** Simpan ke `_wt\U-02-research-app\references\inspiration\dashboard-research.md` (Bahasa Indonesia tanpa em dash, istilah teknis Inggris) mencakup:
     - Ringkasan riset GitHub & temuan dari tiap `dashboard-study-*.png` (apa yang diambil & apa yang dibuang).
     - Keputusan final **Tipografi** (display + body + tabular-nums, bobot Google Fonts, skala ukuran & line-height).
     - Keputusan final **Color Palette & Tactile Surface System** (CSS tokens persis, disiplin 1-aksen, kontras WCAG, efek lip 3D & radius).
     - **Katalog Vektor Statistik/Data Custom** (daftar 16-20 ikon/ilustrasi SVG custom yang akan dibangun di `stat-vectors.tsx` beserta gaya stroke/fill yang serasi dengan logo V3-4).
     - **Pemetaan Aset `<Mascot />`** (file sumber `REF-05` -> target `public/mascots/*.png` + perilaku animasi `Motion`).
     - **Cetak Biru Lengkap Dashboard Interaktif & Journey:** 4 menu (`Belajar`, `Peringkat OPD`, `Pencapaian`, `Utilitas`), struktur unit *Awareness-first* (Unit 1: Sadar Data di Meja Kerja, Unit 2: Metadata & Dokumentasi, Unit 3: Standar & Kualitas Data), anatomi S1 desktop (`1440x900`) & mobile (`390x844`), interaksi klik node + cuplikan 1 menit, panel kanan hening (maks 2 blok), serta isi interaktif tiap 3 menu lainnya berbasis data nyata Solok Selatan.

## Allow
- `references/inspiration/dashboard-research.md`
- `references/inspiration/dashboard-study-*.png`

Checklist router sebelum dispatch:
- [x] Hanya menambah file riset baru di `references/inspiration/`; file referensi lama utuh.
- [x] Aturan anti-CAPTCHA dan inspeksi PNG wajib tercantum jelas.
- [x] Nol em dash di dokumen hasil.

## Forbidden
- Jangan mengubah file referensi lama, `src/`, `public/`, `DESIGN.md`, `package.json`, atau `.env`.
- Jangan meninggalkan skrip sementara di dalam `_wt/U-02-research-app`.
- Jangan `git commit`, `git push`, atau `git merge`.

## Verify
```verify
node -e "const fs=require('fs'); const md=fs.readFileSync('references/inspiration/dashboard-research.md','utf8'); if(md.length<1500) throw new Error('Research doc too short'); if(md.includes('\u2014')) throw new Error('Em dash found in dashboard-research.md'); const imgs=fs.readdirSync('references/inspiration').filter(f=>/^dashboard-study-\d+\.png$/.test(f)); if(imgs.length<3) throw new Error('Need at least 3 dashboard-study-*.png, found '+imgs.length); for(const f of imgs){const st=fs.statSync('references/inspiration/'+f); if(st.size<10000) throw new Error('Image too small: '+f);} console.log('dashboard-research.md', md.length+' chars; studies:', imgs.join(', '));"
```

## Report (diisi router dari laporan design-researcher, maksimal 40 baris)
- Live browser Edge (`1440x900`): menangkap dan menginspeksi 4 studi publik (`dashboard-study-1.png` `roadmap.sh/data-analyst`, `dashboard-study-2.png` `brilliant.org`, `dashboard-study-3.png` `ourworldindata.org`, `dashboard-study-4.png` `observablehq.com`) plus riset pola GitHub (`pathlearn`, `nextjs-duolingo-clone`, `lingo`, `motion/react`).
- Blueprint lengkap `references/inspiration/dashboard-research.md` (26.517 chars, 0 em dash): tipografi `Bricolage Grotesque` + `Plus Jakarta Sans`, kalibrasi WCAG tokens (`--ink #0F172A`, `--muted #475569`, `--accent-ink-on-tint #005A8D`), katalog 18 vektor custom Statistik/Data, pemetaan `<Mascot />`, dan cetak biru dashboard interaktif 4 menu dengan Unit 1 *Awareness-first*.
- Output verify: `exit=0`.

## Router result
- guard: `guard: OK` (via `wt.sh check` dan `wt.sh land`).
- visual check (router): seluruh 4 PNG studi live browser diverifikasi langsung lewat `read_file`; bersih, tajam, tanpa pop-up/CAPTCHA.
- Merge: mendarat `--no-ff` di `main` (`08abde7`), worktree dihapus bersih, `design-researcher` di-`kill`, dan spesifikasi dikunci ke `DESIGN.md`.
