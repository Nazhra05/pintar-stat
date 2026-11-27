> **Archived (2026-11-27, D-21):** history only. The current reference is `PRD.md` v5.

# PRODUCT REQUIREMENTS DOCUMENT (PRD)
## PINTAR-STAT — Digitalisasi Pembinaan Statistik Sektoral Berbasis Fun Theory

| Item | Keterangan |
|---|---|
| Nama Dokumen | Product Requirements Document (PRD) |
| Versi | 3.0 (User-Centered Maturation) |
| Tanggal | 10 November 2026 |
| Penyusun | Tim IT — Aksi Perubahan PINTAR-STAT (PKA Pusdiklat BPS 2026) |
| Status | Draf final untuk lampiran RAP (rancang bangun aplikasi) |
| Integrasi | LMS WARKOP BPS (Moodle) |

---

## Log Keputusan (Dasar Penyusunan)

| # | Keputusan | Sumber/Dasar |
|---|---|---|
| D1 | Produk = aplikasi web mandiri (PWA) PINTAR-STAT, bukan modifikasi/plugin LMS Warkop | Keputusan peserta: produk standalone berintegrasi |
| D2 | Integrasi hanya via mekanisme standar Moodle (LTI/Web Services), tanpa akses core | Konsekuensi D1; Warkop sistem terpusat |
| D3 | Reward = utilitas & rekognisi zero-budget; undian merchandise ditolak | Koreksi proporsionalitas reward |
| D4 | Gamifikasi = "gamifikasi profesional": berbasis tim/OPD default, kompetitif individu opt-in | Demografi end-user (dominan Milenial–Gen X) |
| D5 | Aplikasi hanya penunjang jangka pendek; menengah/panjang = tindak lanjut organisasi | Aturan template RAP Bab 1.2 |
| D6 | Sertifikat, JP, dan master user tetap di Warkop | Batasan produk |

---

## 1. Ringkasan Eksekutif

PINTAR-STAT adalah aplikasi web mandiri (Progressive Web App) yang menunjang pembinaan statistik sektoral Kabupaten Solok Selatan melalui microlearning 3–5 menit berbasis Fun Theory. Aplikasi terintegrasi dengan LMS WARKOP BPS (Moodle) sebagai sistem induk untuk autentikasi, pencatatan kelulusan, dan sertifikat. Tujuan bisnis: mengatasi loss of knowledge akibat mutasi dan mendorong Indeks Pembangunan Statistik (IPS) dari 2,49 ("Cukup") menjadi > 2,60 ("Baik"). Dokumen ini menjadi acuan desain UI/UX, pengembangan, pengujian integrasi, serta lampiran "rancang bangun aplikasi" pada RAP.

---

## 2. Kajian End-User dan Implikasi Desain

Profil pengguna: pegawai pengelola data di OPD Solok Selatan — dominan Milenial (±28–40 th) dengan porsi signifikan Gen-X ujung (±40–55 th); Gen-Z minoritas. Gamifikasi gaya arcade akan ditolak kelompok senior sebagai "tidak serius", sementara UI kering ala e-learning lama tidak mengubah perilaku kelompok Milenial. Keseimbangan: **"Gamifikasi Profesional"** — mekanika game sebagai bumbu untuk progres, rekognisi, dan kolaborasi; bukan wajah utama produk. Persona di bawah adalah asumsi kerja dan akan divalidasi melalui survei pada milestone jangka pendek.

| Persona | Karakter & Motivasi | Sikap thd Gamifikasi | Implikasi Desain |
|---|---|---|---|
| P1 Milenial pengelola data | Mobile-first, terbiasa aplikasi chat; motivator: efisiensi kerja & pengakuan karier | Positif bila tidak kekanakan | UX modern-cepat, akses mobile, reward utilitas (template hemat waktu) |
| P2 Staf senior/Gen-X ujung | Desktop kantor, WhatsApp-sentris; motivator: kepatuhan tugas, hormat, menghindari teguran/revisi | Skeptis visual game; responsif pada kejelasan progres & apresiasi formal | Framing "progres kompetensi" bukan "skor game"; badge = kredensial berdeskripsi skills; apresiasi terlihat pimpinan |
| P3 Pengelola data baru/mutasi | Butuh cepat kompeten; motivator: rasa mampu secepatnya | Tinggi untuk jalur terbimbing | Learning path onboarding mandiri 1–2 minggu |

**Prinsip Desain:**
1. Hormati profesionalisme pengguna.
2. Kejelasan > kebaruan.
3. Tim di atas individu.
4. Utilitas di atas cenderamata.
5. Nudge lembut, tanpa hukuman.
6. Inklusif & aksesibel.

---

## 3. Matriks Intensitas Gamifikasi

| Mekanika | Setting Default | Rasional |
|---|---|---|
| Progress bar & peta kompetensi per topik SDI/metadata | ON semua user | Instrumental; memenuhi needs competence (SDT) tanpa terasa "game" |
| Instant feedback + penjelasan singkat saat salah | ON semua | Efektivitas belajar, bukan hiburan |
| Badge sebagai Kredensial Kompetensi (deskripsi skill terbukti, dapat ditampilkan ke atasan) | ON semua | Rekognisi bermakna bagi P1 & P2 |
| Leaderboard level OPD (agregat) | ON semua | Social influence berbasis kebanggaan unit; aman dari rasa malu individu |
| Leaderboard individu | OPT-IN | Menghormati otonomi; menghindari demotivasi staf senior |
| "Hari aktif" (streak tanpa hukuman publik; statistik privat) | ON, non-punitive | Pembiasaan lembut tanpa loss-aversion berlebihan |
| Variable reward berupa unlock konten utilitas (tips, template) | ON, intensitas rendah | Kuriositas tanpa mekanika judi |
| Tiket fast-track klinik konsultasi | Earned by threshold (deterministik), bukan random | Terasa adil bagi profesional |
| Maskot kartun, sound effect arcade, spin-wheel | OFF | Menolak kesan kekanakan |

---

## 4. Fitur Produk (MoSCoW)

### 4.1 Must Have
- **F1** Auth Bridge ke Warkop (lihat Bab 5).
- **F2** Microlearning Player 3–5 menit berbasis kasus nyata OPD (andragogi; soal skenario mis. "data Anda ditolak karena…?"); materi merujuk regulasi SDI (Perpres 39/2019) dan standar metadata BPS.
- **F3** Instant feedback bernarasi (penjelasan 1–2 kalimat tiap jawaban).
- **F4** Progres & Peta Kompetensi pribadi + Leaderboard OPD.
- **F5** Sinkronisasi kelulusan/nilai ke Warkop (JP & sertifikat tetap resmi).
- **F6** Coach Dashboard: partisipasi per OPD, topik tersulit (heatmap), daftar ASN pasif >7 hari untuk tindak lanjut pembinaan.
- **F7** Pengingat lembut via WhatsApp Gateway/email, frequency-capped (maks 2x/minggu), bahasa semi-formal.

### 4.2 Should Have
- **F8** Dompet Kredensial (badge berdeskripsi skills).
- **F9** Reward Vault (template Excel/narasi metadata siap pakai).
- **F10** Onboarding Path mutasi (jalur mandiri 1–2 minggu).
- **F11** Paket ekspor apresiasi "OPD Teraktif" untuk siklus awarding pimpinan.

### 4.3 Could Have
- Leaderboard individu opt-in; easter egg konten; ekspor PDF progres pribadi.

### 4.4 Won't (periode ini)
- Aplikasi native mobile; chat/AI bot; sosial feed; marketplace poin.

---

## 5. Integrasi dengan LMS WARKOP (Moodle)

- **Mode A (akses dari dalam Warkop):** PINTAR-STAT didaftarkan sebagai External Tool (LTI). User meluncurkan modul dari course Warkop; konteks user terbawa aman; nilai mengalir balik ke Gradebook via LTI Outcome Services (1.1) atau AGS (1.3) — tergantung versi Moodle Warkop [VERIFIKASI].
- **Mode B (akses langsung/bookmark mobile):** autentikasi gaya Moodle Mobile (token endpoint yang dipakai app resmi Moodle) dengan service token ber-scope minimal untuk PINTAR-STAT [VERIFIKASI kebijakan Pusdiklat]; alternatif OAuth2 bila BPS memiliki IdP enterprise [VERIFIKASI].
- **Sinkronisasi master:** job nightly menarik user & pengelompokan OPD/cohort via Web Services (fungsi core pembacaan user/cohort; daftar fungsi final disesuaikan versi Warkop [VERIFIKASI]), sehingga mutasi pegawai otomatis terpantul di leaderboard OPD.
- **Fallback (manajemen risiko):** bila izin API terlambat pada milestone pendek, sinkronisasi nilai dilakukan batch via file impor format Gradebook Warkop (signed CSV) — proses manual sementara oleh Tim TU, dihentikan setelah API aktif.
- **Keamanan & privasi:** HTTPS, penyimpanan token terenkripsi, scope minimal, log audit, persetujuan pemrosesan data pribadi (nama, NIP, OPD) saat login pertama sesuai UU PDP.

---

## 6. Batasan Produk

- Tidak memodifikasi core Warkop.
- Tidak menduplikasi master user, sertifikat, dan JP.
- Bukan aplikasi native mobile.
- Tidak ada reward fisik/anggaran pengadaan.
- Tidak menambah fitur pada jangka menengah–panjang (sesuai aturan RAP; pengembangan lanjutan hanya tindak lanjut organisasi).
- Data yang disimpan minimal dan bersifat turunan pembelajaran.

---

## 7. Persyaratan Non-Fungsional

- Load < 3 detik di jaringan 4G.
- Responsif mobile & desktop kantor.
- Aksesibilitas dasar: kontras memadai, font >= 16px, dapat diperbesar.
- Ketersediaan pada jam kerja; backup harian.
- Microcopy bahasa Indonesia semi-formal (ramah, tidak slang).

---

## 8. Metrik Keberhasilan

- **Jangka pendek:** >=70% pengelola data OPD sasaran aktivasi; >=60% completion modul; gain pre-post test >=20 poin persentase; dashboard coach dipakai mingguan.
- **Jangka menengah:** penurunan tingkat revisi/pengembalian dokumen data sektoral; terlaksananya siklus awarding "OPD Teraktif".
- **Jangka panjang:** kontribusi pada IPS > 2,60 dan replikasi pembinaan berbasis analitik ke kabupaten/kota lain.

---

## 9. Milestone (Selaras Template RAP)

- **Jangka pendek (s.d. berakhir PKA):** survei profil & literasi digital user [validasi persona]; surat koordinasi ke Pusdiklat untuk akses integrasi; MVP (F1–F5) + pilot 2–3 OPD; UAT; peluncuran terbatas + sosialisasi.
- **Jangka menengah (6–12 bulan):** rollout seluruh OPD; tindak lanjut organisasi: klinik coaching terbimbing analitik dashboard, SOP pembinaan berbasis data, institusionalisasi awarding bersama Pemkab — bukan penambahan fitur app.
- **Jangka panjang (1–2 tahun):** standardisasi metode pembinaan (replikasi), policy brief pemanfaatan analitik pembelajaran untuk pembinaan SDI daerah.

---

## 10. Risiko Utama dan Mitigasi

| Risiko | Mitigasi |
|---|---|
| Keterlambatan izin API Pusdiklat | Fallback CSV + surat dini + libatkan admin Warkop sebagai konsultan |
| Adopsi staf senior rendah | Endorsement pimpinan OPD, framing formal "kredensial kompetensi", helpdesk WA |
| Persepsi "aplikasi game tidak serius" | UI profesional & komunikasi menekankan efisiensi kerja |
| Beban produksi konten coach | Tool templating & daur ulang materi bimtek existing |
| Keamanan data integrasi | Scope minimal, log audit, consent UU PDP |

---

## 11. Pemetaan ke Dokumen RAP (untuk Tim Penyusun)

- Bab 2–3 PRD → Bab IV.1 RAP (narasi terobosan: gamifikasi profesional sebagai unsur kebaharuan).
- Bab 9 PRD → Bab IV.2 RAP (milestone & kegiatan).
- Bab 5 & 7 PRD → Bab IV.3 RAP (pemanfaatan IT).
- Bab 10 PRD → Bab IV.4 RAP (manajemen risiko).
- Kebutuhan pelatihan coach (analitik), OPD (konten mikro), Tim IT (LTI/WS) → Tabel 4.1 Bab IV.5 RAP.

---

## 12. Daftar Verifikasi Teknis (Wajib Ditutup Sebelum Development Minggu ke-2)

1. Versi Moodle Warkop & dukungan LTI 1.1/1.3.
2. Kebijakan token endpoint/Web Services untuk sistem eksternal.
3. Keberadaan IdP enterprise BPS.
4. Format impor nilai Gradebook untuk fallback.
5. Validasi persona via survei singkat ke OPD.

---

## 13. Panduan Mockup & Lampiran untuk Tim IT

- Siapkan 8 layar: login/auth bridge, beranda (progres + papan OPD), player microlearning, layar feedback, dompet kredensial, reward vault, coach dashboard, pengaturan notifikasi.
- Diagram arsitektur & sequence diagram integrasi LTI/Web Services sebagai lampiran RAP.
- Screenshot Warkop + anotasi titik integrasi sebagai bukti realisme (tanpa modifikasi core).