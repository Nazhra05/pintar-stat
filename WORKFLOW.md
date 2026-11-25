# WORKFLOW.md: alur ticket untuk PINTAR-STAT

Berlaku sejak setup (2026-11-24, W-04). Aturan project di `AGENTS.md` tetap berlaku penuh; file ini hanya menambahkan cara membagi kerja. Papan kerjanya `TODO.md`, satu file per ticket di `tickets/`.

## Starting a router session
Skill router adalah `.agents/skills/router/SKILL.md`. Alurnya sama di setiap surface Antigravity (Antigravity 2.0 desktop app, Antigravity IDE, dan Antigravity CLI `agy`):
- Panggil skill `router` (`/router` atau minta agent untuk "mulai sesi router dan kerjakan `TODO.md`"). Untuk peran vital (plans, check, review, security), wajib memakai **`Gemini 4 Neon (High)`** (`gemini-4-neon-high`, bukan orchestrator); untuk eksekusi/`worker` sedang memakai **`Gemini 4 Hydrogen (High)`** (`gemini-4-hydrogen-high`); dan untuk tugas ringan memakai **`Gemini 4 Hydrogen (Medium)`** (`gemini-4-hydrogen-medium`), sesuai `D-14`. Sesi biasa tanpa memanggil `router` tetap bekerja seperti biasa untuk diskusi atau pekerjaan singkat.

## Peran
| Peran | Kebijakan model (`D-14` & pemetaan tool) | Tugas | Batas |
|---|---|---|---|
| router (sesi utama) | `Gemini 4 Neon (High)` (`gemini-4-neon-high`, bukan orchestrator) | merencanakan, menulis brief, dispatch, check, verify, merge, menulis `TODO.md` | satu-satunya penulis `TODO.md`, `HANDOFF.md`, `DECISIONS.md`, `tickets/`; di `PRD.md` hanya Status dan Bukti sebuah persyaratan; tidak membaca file kode mentah |
| scoper | `Gemini 4 Hydrogen (Medium)` via `swarm` atau `flash_lite` via `invoke_subagent` | mencari `path:line` dan mengembalikan draf ticket siap pakai | read-only, laporan maksimal 35 baris |
| designer | `Gemini 4 Hydrogen (High)` via `swarm` atau `flash` via `invoke_subagent` (review/check akhir oleh router Neon High) | memeriksa `references/` + `agent-browser`, membuat mockup HTML/komponen UI, mengunci `DESIGN.md` | hanya mengubah `DESIGN.md` dan `references/` (atau Allow ticket UI); standar numerik 99.99% |
| worker | `Gemini 4 Hydrogen (High)` untuk tugas sedang / `Medium` untuk ringan via `swarm` (atau `flash` via `invoke_subagent`) | mengerjakan satu ticket di worktree | hanya file di Allow, tanpa commit |
| tester | `Gemini 4 Hydrogen (High)` via `swarm` (`flash` via `invoke_subagent`); `Gemini 4 Neon (High)` (`inherit`/`pro`) untuk test security/otorisasi | test red-green, mutation check | hanya file test |
| reviewer | `Gemini 4 Neon (High)` (`inherit`/`pro`, bukan orchestrator) untuk review vital, check & security; `Gemini 4 Hydrogen (Medium)` hanya untuk cek dokumen/tugas sangat ringan | review read-only atas ticket dan diff | tidak menulis, tidak menjalankan test |
| Explore | `Gemini 4 Hydrogen (Medium)` via `swarm` atau `flash_lite` via `invoke_subagent` | mencari lokasi (`path:line`) | bukan untuk menilai logika atau keamanan |

## Siklus ticket
`Ready` → `In progress` (worktree dibuat) → `Review` (worker/tester selesai) → `Verified` (guard, verify, reviewer bersih) → `Merged` → `Done`. Dua kali gagal: router mengambil alih, memecah ticket, atau mendiagnosis lalu menulis brief perbaikan baru (menaikkan model worker ke `pro` kalau perlu); tidak ada percobaan ketiga yang sama tanpa diagnosis, dan router tidak berhenti untuk menunggu pemilik (W-06).

### Antrian, merge, dan push (W-06)
- Router menjalankan "Execution order" di `TODO.md` sampai kosong, tanpa `Ready` per ticket. Item Inbox atau `Proposed` boleh dinaikkan menjadi ticket berikutnya kalau tidak butuh keputusan pemilik dan bisa dibatalkan; alasannya ditulis satu baris di antrian.
- Merge `--no-ff` ke working branch tanpa persetujuan setelah guard, verify, dan reviewer bersih. Merge dianggap berhasil kalau suite setelah merge hijau, worktree sudah dihapus, dan data test sudah dibersihkan; baru setelah itu ticket lain di repo yang sama boleh di-merge atau dimulai.
- Push otomatis setelah satu ticket kalau repo punya remote. Ticket kecil boleh berbagi push dengan ticket berikutnya; tidak boleh ada commit working branch yang belum di-push di akhir sesi. Dokumen di-commit di akhir setiap ticket.
- Laporan ke pemilik: satu ringkasan singkat (maksimal 8 sampai 10 baris) per pasang ticket dan satu ketika antrian kosong, selalu menulis `<ID> (<judul singkat>)` (bukan ID saja), dengan 3 butir: (1) **Done**, (2) **Next** (ditambah pengingat `/compact` setiap selesai sepasang ticket), dan (3) **Needs your decision**.

### Gate desain UI (3 mockup sebelum ticket UI, W-10, D-11)
- Ketika status `DESIGN.md` adalah `Proposed (awaiting 3-mockup gate)`, router belum men-dispatch `worker` untuk ticket fitur UI.
- Untuk eksplorasi UI production-ready yang melibatkan banyak aset visual, browsing mendalam, dan 3 tampilan aplikasi penuh, router dapat menggunakan pola **Hybrid Swarm Efektif (D-11)**: (1) `design-researcher` menginspeksi seluruh aset `references/` dan melakukan browsing inspirasi nyata, (2) 3 designer utama (`designer-a`, `designer-b`, `designer-c`) di-`fork` dari hasil riset agar bekerja paralel selayaknya senior designer dengan otonomi arah visual, (3) 1 `mascot-artist` bersama di papan Swarm melayani permintaan pose/adegan karakter BPS dari ketiga designer, dan tiap designer boleh merekrut maksimal 1 sampai 2 helper komponen kompleks lewat `swarm add`.
- Setiap opsi diverifikasi di browser nyata pada `1440x900` (full-viewport desktop app) dan `390x844` (mobile). Setelah pemilik memilih satu opsi (atau gabungan), router men-dispatch `designer` untuk mengunci `DESIGN.md` (`Status: Locked`) dan menjalankan ticket pondasi UI pertama (tokens + base components) sebelum ticket fitur UI lainnya.

### Pola Hybrid Swarm Efektif (D-11)
- Router tetap menjadi koordinator tunggal untuk pembagian ticket, brief, pembatasan jumlah worker, verifikasi, merge, dan penutupan (`kill`) worker setelah selesai.
- Gunakan `swarm` hanya untuk pekerjaan paralel besar yang nyata manfaatnya (misalnya 3 opsi desain studio atau modul independen besar); pekerjaan kecil dan ticket rutin tetap memakai `invoke_subagent` + `tools/wt.sh`.
- Untuk menghemat token, gunakan pola **riset 1 tahap lalu `fork`** dan **layanan spesialis bersama** (1 worker spesialis dipakai ramai-ramai lewat `@mention`).
- Perubahan kode yang dihasilkan lewat `swarm` (`workspace: "share"` atau worktree) tetap wajib melewati `tools/guard.sh`, `tools/verify.sh`, dan reviewer sebelum di-merge ke `main`.

### Tingkat risiko reviewer (W-05, disesuaikan oleh D-14)
| Jenis ticket | Reviewer (`D-14`) |
|---|---|
| Plans, check, review logika, auth, session, otorisasi, keamanan | `Gemini 4 Neon (High)` (`gemini-4-neon-high` di `swarm` / `inherit` atau `pro` di `invoke_subagent`, bukan orchestrator) |
| Test / E2E / logika standar | `Gemini 4 Neon (High)` untuk review utama (`inherit`/`pro`), atau `Gemini 4 Hydrogen (High)` untuk cek pendukung |
| Hanya teks atau dokumen | tidak ada |

Satu putaran perbaikan atas temuan reviewer boleh diverifikasi router tanpa review kedua, asalkan setiap temuan punya bukti (output perintah atau baris kode). Pengecualian: ticket auth, session, otorisasi, dan keamanan selalu di-review ulang.

### Bukti test
- Router menimbang kedalaman test per ticket (W-06): teks, dokumen, atau config tanpa logika tidak perlu test baru, cukup suite yang relevan; test baru hanya di tempat perilakunya bisa salah. Alasannya ditulis satu baris di ticket.
- Logika auth/keamanan: red-green dan mutation check (aturan 5 di `AGENTS.md`).
- E2E: setiap assertion baru dibuktikan merah dengan merusak alurnya sebentar; test harus gagal. Hijau saja bukan bukti (assertion kosong tetap lulus).

## Tools (`tools/`)
Di Windows, `run_command` berjalan di PowerShell; selalu jalankan skrip shell lewat Git Bash (`& "C:\Program Files\Git\bin\bash.exe" tools/<script>.sh ...`, atau `bash tools/<script>.sh ...` bila `C:\Program Files\Git\bin` sudah masuk `PATH`).
- `workflow.conf`: repo (alias, path, working branch), file yang disalin ke worktree, perintah install, pola guard.
- `wt.sh add|rm|check|land <repo-alias> <ID> [argumen...]`:
  - `add`: membuat worktree di `_wt/<ID>-<alias>`, branch `t/<ID>` dari working branch, menyalin `COPY_FILES` tanpa membacanya, menjalankan `INSTALL_CMD`.
  - `check`: menjalankan `guard.sh`, `verify.sh`, dan `git diff --stat` dalam satu perintah sebelum commit apa pun.
  - `land "<pesan-commit>"`: mengecek `guard.sh`, commit di branch `t/<ID>`, merge `--no-ff` ke working branch, menghapus worktree dan branch ticket, serta menjalankan ulang `verify.sh` di working branch dalam satu perintah.
  - `rm`: menolak worktree dengan perubahan yang belum di-commit (`WT_DISCARD=1` untuk sengaja membuangnya), lalu menghapusnya dan menjalankan `branch -d` (menolak kalau belum di-merge).
- `guard.sh <wt> <base> <ticket>`: gagal kalau ada file di luar Allow, test yang dihapus, penanda skip/only/todo yang ditambahkan, baris assertion yang berkurang, atau commit apa pun di branch ticket di atas base (subagent tidak boleh commit). Karena itu router menjalankan guard **sebelum** commit.
- `verify.sh <wt> <ticket>`: menjalankan blok `verify` ticket, mencetak 25 baris terakhir dan exit code setiap baris.
- `env-guard.js`: skrip hook `PreToolUse` di `.agents/hooks.json` yang memblokir pembacaan, pengeditan, penulisan, atau pencetakan file `.env`.

## Batas paralel dan sumber daya bersama
- Maksimal 2 subagent sekaligus, hanya untuk ticket yang benar-benar independen. Ticket kecil (teks, satu baris) dikerjakan router langsung (`Executor: router`).
- Sumber daya bersama (masing-masing hanya boleh dipakai satu ticket pada satu waktu): Belum ada saat ini (saat implementasi nanti: database lokal, port dev server, dan koneksi sandbox LMS Warkop / WhatsApp Gateway).
- Verifikasi akhir (seluruh suite sebelum merge) hanya berjalan ketika tidak ada ticket lain yang berjalan.
- Kegagalan yang hilang saat dijalankan ulang masuk Inbox di `TODO.md`; tidak diabaikan.

## Pengecekan sebelum mulai
Tambahkan satu baris di sini untuk setiap prasyarat yang dibuktikan oleh run yang gagal; hapus setelah penyebabnya diperbaiki.
- Di mesin Windows ini, `bash` tidak tersedia di `PATH` PowerShell (diverifikasi 2026-11-24). Gunakan `& "C:\Program Files\Git\bin\bash.exe" tools/<script>.sh ...` kecuali `C:\Program Files\Git\bin` sudah ditambahkan ke `PATH`. Jangan `cd` ke worktree dan bertahan di sana; pakai `git -C <wt>` atau jalankan dalam subshell. Proses yang masih berada di folder itu membuat `wt.sh rm` gagal (folder terkunci di Windows).
- Commit ticket dan `wt.sh rm` dijalankan sebagai perintah terpisah; cek `git -C <wt> log` dulu.

## Context and tokens
- Router membaca `TODO.md`, ticket aktif, dan laporan subagent (maksimal 40 baris). Router tidak membaca transkrip atau diff lengkap.
- Status terkini ada di file ticket, jadi `/compact` di batas ticket tidak menghilangkan apa pun.
- Subagent tidak melihat percakapan; semua konteks ada di ticket.
- Budget per ticket ada di ticket (`maxTurns`, retry maksimal 2). Ukuran ticket mengikuti W-07: muat dalam sekitar 60% batas giliran agent (tester maksimal 6 sampai 8 mutasi, worker sekitar 8 file, reviewer 5 butir cek eksplisit); brief menyebut batas tool call untuk laporan.
- **Batas ticket siap-berhenti (W-06):** jaga setiap batas ticket siap compact (`TODO.md`, ticket, dan `HANDOFF.md` terkini; dokumen sudah di-commit; tidak ada subagent berjalan). Ketika percakapan mulai panjang, minta pemilik menjalankan `/compact`. Ketika platform menampilkan pemberitahuan batas kuota atau pemakaian, selesaikan bagian yang sedang dipegang saja, perbarui ticket, `TODO.md`, dan `HANDOFF.md`, commit dokumen, lalu berhenti dengan laporan sisa pekerjaan.
- **Laporan sesi:** di akhir sesi router menulis `docs/sessions/Session_<date>_<topic>.md`: ticket yang selesai, keputusan, temuan Inbox, dan jumlah spawn/retry per ticket (W-07).

## Still needs owner approval
Deploy ke server produksi, tulis atau sinkronisasi data ke LMS Warkop produksi, pengiriman notifikasi massal via WhatsApp Gateway atau email, dan penghapusan data, `reset --hard`, force-push, penghapusan massal di luar data test sendiri, menghapus atau melemahkan test, instalasi global, biaya, dan setiap item berstatus `Waiting decision`. Merge ke working branch dan push dilakukan router. Subagent tidak pernah commit, push, atau merge.

## Batasan yang diketahui
- `.agents/hooks.json` memblokir panggilan `read_file`, `edit_file`, `write_file`, dan `run_command` yang menyentuh file `.env` lewat `tools/env-guard.js`. Commit oleh subagent ditangkap `guard.sh`, bukan oleh deny global, karena deny global juga akan memblokir commit yang diperintahkan pemilik di sesi utama.
- Tool `edit_file`/`write_file` milik router tidak bisa dibatasi per path oleh platform; disiplinnya ada di prompt.
