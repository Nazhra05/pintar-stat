# AGENTS.md: PINTAR-STAT

Sengaja pendek. Detail ada di dokumen yang dirujuk; jangan disalin ke sini.
Terakhir diverifikasi: 2026-11-25. **Sesi baru atau setelah compact: baca `HANDOFF.md` dulu.** Angka status (jumlah test, versi) tidak ditulis di sini; ambil dari output perintah.

## Apa ini
PINTAR-STAT adalah aplikasi web mandiri (Progressive Web App) untuk menunjang pembinaan statistik sektoral Kabupaten Solok Selatan melalui microlearning 3-5 menit berbasis Fun Theory ("Gamifikasi Profesional"). Aplikasi ini ditujukan bagi pengelola data OPD dan Coach BPS, serta terintegrasi dengan LMS WARKOP BPS (Moodle) sebagai sistem induk autentikasi, pencatatan kelulusan, JP, dan sertifikat. Tujuan utamanya adalah mengatasi loss of knowledge akibat mutasi pegawai dan mendorong kenaikan Indeks Pembangunan Statistik (IPS) dari 2,49 ("Cukup") menjadi > 2,60 ("Baik").

| Alias repo | Path | Stack | Working branch |
|---|---|---|---|
| app | . | Next.js (App Router, TypeScript, npm), Tailwind CSS, Motion, SVG/Rive, PWA, PostgreSQL + Drizzle ORM, Vitest + Playwright E2E (DDD + TDD) | main |

Sumber kebenaran nama (tabel, kolom, route, type): Schema Drizzle (`src/infrastructure/db/schema.ts`), entitas domain (`src/domain/`), dan rujukan persyaratan di `PRD.md`.

## Cara bekerja dengan saya (pemilik: pengembang tunggal / solo developer)
1. **Diskusi vs eksekusi.** Default-nya diskusi: kalau saya bertanya, berdiskusi, atau membandingkan, jawab saja dan jangan mengubah file. Eksekusi hanya setelah ada perintah kerja yang jelas. Ragu? Tanyakan dalam satu kalimat.
2. **Task yang jelas dan bisa dibatalkan: kerjakan, jangan minta persetujuan per langkah.** Persetujuan hanya untuk yang tidak bisa dibatalkan: lihat "Still needs owner approval" di `WORKFLOW.md`. Dalam alur router, merge ke working branch dan push dilakukan router sendiri (W-06).
3. **Ubah hanya yang diminta.** Temuan lain dilaporkan, tidak dikerjakan. **Ganti** kode lama, jangan menumpuk versi baru di sampingnya; hapus yang jadi mati. **YAGNI:** setiap baris harus punya pemakai nyata hari ini (persyaratan di `PRD.md` atau pemanggil di kode); jangan menambah fitur, abstraksi, opsi, atau cadangan "untuk nanti". Pertanyaan yang sama berlaku saat meninjau kode yang sudah ada (W-02).
4. **Jangan mengarang** nama tabel, kolom, fungsi, file, atau angka. Verifikasi di sumber kebenaran di atas dan di kode.
5. **Verifikasi lewat tool, bukan laporan.** Klaim "selesai" atau "lulus" hanya dengan output perintah yang baru dijalankan (skill `verification-before-completion`). Laporan agent dan dokumen lama bukan bukti. Jangan melemahkan atau melewati test supaya lulus. **Test yang sudah ada tidak dianggap asli (W-01).** Untuk setiap perubahan: (a) buktikan red-green: test baru harus gagal pada kode sebelum perbaikan; (b) untuk logika otorisasi atau keamanan, jalankan mutation check (rusak pengecekannya sebentar, test harus gagal), lalu kembalikan dan bandingkan dengan backup; (c) bersihkan sisa test; (d) jalankan seluruh suite di akhir. Perubahan teks, dokumen, atau config tanpa logika tidak perlu test baru, cukup suite yang relevan.
6. **Jangan commit atau push kecuali diminta**, kecuali router dalam alur ticket (W-06). Conventional Commits, subject maksimal 72 karakter. Cek `git status` dulu; jangan menyentuh perubahan lokal di luar task.
7. **Ringkasan singkat untuk saya dalam bahasa sederhana (maksimal 8 sampai 10 baris)**: selalu tulis `<ID> (<judul singkat>)`, jangan pernah menulis ID saja (`T-xx`, `FR-xx`, `D-xx`). Sebutkan apa yang berubah, risikonya, dan keputusan apa yang dibutuhkan dari saya (tanpa dump log perintah atau daftar panjang path file). Kalau perubahan UI belum dicek di browser, katakan.
8. Bahasa: balas saya dalam Bahasa Indonesia, mengikuti "Istilah" di bawah. Dokumen dalam Bahasa Indonesia. Kode, identifier, komentar, dan commit dalam bahasa Inggris. Tanpa em dash di dokumen.

## Aturan kode dan test (berlaku untuk semua agent)
- **Anti-bloat:** tulis hanya yang diminta. Tidak ada elemen UI tambahan, fitur spekulatif, event listener khusus, atau state yang tidak diminta. Tidak ada abstraksi prematur: tidak ada fungsi pembungkus sekali pakai, subkomponen sekali pakai, atau prop `variant` yang tidak dipakai di lebih dari satu tempat nyata.
- **Test:** fokus pada logika bisnis. Lokasi test: `src/**/*.test.ts` (Vitest unit/domain TDD) dan `e2e/**/*.spec.ts` (Playwright E2E, diinisialisasi di `A-02`). Tidak ada test negatif untuk fitur atau label yang sudah dihapus (misalnya memastikan teks yang dihapus tidak ada). Tidak ada test rendering UI rapuh yang hanya menyimpan snapshot markup.
- **Dokumen:** baca hanya dokumen yang relevan dengan task (petanya di bawah). Tidak wajib membaca semuanya atau melaporkan skill di setiap balasan; sebut skill atau dokumen hanya kalau memengaruhi hasil.

## Istilah (Terms)
Berlaku untuk balasan, laporan, dan dokumen. Gunakan Bahasa Indonesia yang natural untuk penjelasan, tetapi **seluruh istilah workflow dan istilah teknis software engineering wajib tetap dalam bahasa Inggris** (jangan diterjemahkan secara kaku): ticket, task, worktree, branch, commit, merge, push, router, scoper, designer, worker, tester, reviewer, guard, verify, Inbox, Allow, done criteria, blocked by, nilai status (`Ready`, `In progress`, `Planned`, `Met`, `Locked`, dan seterusnya), PRD, ID (`FR-01`, `W-01`, `D-01`, `REF-01`), nama bagian (misalnya "Execution order"), serta istilah teknis pemrograman dan UI seperti endpoint, route, middleware, payload, request, response, query, schema, migration, index, state, props, component, hook, context, render, build, bundle, lint, type-check, runtime, auth, session, token, mock, mockup, viewport, layout, density, assertion, regression, dan refactor. Istilah project yang disepakati dengan pemilik:

| Pakai | Jangan campur dengan |
|---|---|
| Warkop | LMS lain atau singkatan tidak baku (tetap Warkop / LMS WARKOP BPS) |
| OPD | dinas, instansi daerah |
| LTI | plugin Moodle (integrasi standar adalah External Tool LTI, bukan modifikasi core) |
| microlearning | pembelajaran mikro |
| badge | lencana |
| leaderboard | papan peringkat |
| Coach Dashboard | dasbor pelatih, dasbor pembina |
| Reward Vault | brankas hadiah |

## Perintah (diverifikasi 2026-11-25)
- Init `.env` aman (copy `.env.example` + 32-byte hex secret): `npm run env:init`
- Dev server: `npm run dev`
- DB migration & seed lokal: `npm run db:generate`, `npm run db:migrate`, `npm run db:seed`
- Type-check: `npm run type-check` (`next typegen && tsc --noEmit`)
- Lint: `npm run lint` (`eslint`)
- Unit + DB integration TDD (Vitest): `npm test` (atau `npm run test:watch`)
- E2E browser Microsoft Edge (`1440x900` & `390x844`): `npm run test:e2e`
- Production build: `npm run build`

## Jebakan yang sudah terbukti (jangan ditebak ulang)
Tambahkan entri hanya setelah terbukti oleh output perintah, dengan tanggal.
- **2026-11-24 (Windows PowerShell):** `bash` tidak ada di `PATH` default PowerShell (`CommandNotFoundException`), sementara Git Bash terpasang di `C:\Program Files\Git\bin\bash.exe`. Jalankan skrip shell di `tools/` memakai `& "C:\Program Files\Git\bin\bash.exe" tools/<script>.sh ...` (atau tambahkan `C:\Program Files\Git\bin` ke `PATH` Windows).
- **2026-11-24 (Windows `agent-browser`):** Auto-launch Chrome gagal karena Chrome tidak terpasang di mesin ini. Jalankan `agent-browser` dengan `--executable-path "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"` (atau set `$env:AGENT_BROWSER_EXECUTABLE_PATH`).
- **2026-11-25 (Windows `npm install` & `~/.npmrc`):** Mengunduh tarball besar (`next`, `@next/swc-win32-x64-msvc`) sambil langsung mengekstrak ke NTFS memicu `ECONNRESET`; panaskan cache dulu per paket lewat `npm cache add` + `$env:NODE_OPTIONS="--dns-result-order=ipv4first"` lalu jalankan `npm install --prefer-offline`. Selain itu, `~/.npmrc` lokal menyetel `legacy-peer-deps=true`, sehingga peer dependency seperti `vite` untuk Vitest harus ditulis eksplisit di `package.json`.

## Skill
- Di `.agents/skills/`: `router`, `verification-before-completion`, `systematic-debugging`, `test-driven-development`, `receiving-code-review`, `writing-plans`, `ui-design`. Alasan: `DECISIONS.md` W-08, W-10; lisensi: `.agents/skills/NOTICE`.
- TDD hanya untuk logika bisnis (lokasinya di atas). Desain UI mengikuti `DESIGN.md` dan `ui-design` (3-mockup gate sebelum ticket UI, standar numerik 99.99%, diverifikasi lewat `agent-browser`).
- Jangan menambah skill atau hook yang memaksa ritual sebelum setiap balasan, atau skill worktree atau subagent terpisah; alur ticket sudah mencakupnya (W-04, W-08).
- **Alur ticket & Super-Set tanpa Swarm (W-04, D-16):** jangan memakai `swarm`. Delegasi menggunakan `invoke_subagent` standar (maksimal 2 paralel) dengan brief berbasis tujuan, prinsip, dan rujukan `C:\Z_Hamdan\Agent Vault\INDEX.md` (bukan dikte mikro per baris). Aturan 1 sampai 8 berlaku untuk setiap agent.
- **Model agent (D-14, D-16):** pekerjaan vital/penting (plans, riset mendalam, desain, check, review, security) memakai `inherit`/`pro` pada sesi **`Gemini 4 Neon`** (bukan orchestrator); tugas rutin `worker`/`tester` memakai `flash`; pencarian ringan (`Explore`, `scoper`) memakai `flash_lite`.

## Peta dokumen (baca yang dibutuhkan task, bukan semuanya)
`C:\Z_Hamdan\Agent Vault\INDEX.md` (basis pengetahuan riset atomik: pedagogi, gamifikasi, logo, warna OKLCH, karakter, engineering - mulai dari Routing Table, hemat context) · `PRD.md` (apa dan mengapa) · `DESIGN.md` (design system UI & referensi `references/`) · `WORKFLOW.md` (alur ticket tanpa swarm) · `TODO.md` (satu-satunya papan kerja) · `HANDOFF.md` (status sesi terakhir, mulai dari sini) · `DECISIONS.md` (keputusan dan yang menunggu) · `AGENTS.md` (aturan kerja, kode, dan test untuk semua agent) · `docs/PRD-v3.0-draft.md` (arsip draf asli PRD v3.0) · `docs/kurikulum/README.md` (indeks materi resmi PSS/EPSS hasil konversi Markdown) · `docs/concept-lab-architecture.md` (catatan arsitektur pembelajaran Concept Lab)

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
