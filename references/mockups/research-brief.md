# Research Brief & Creative Direction: PINTAR-STAT (U-01a)

Tanggal: 2026-11-24
Penyusun: `design-researcher` (Senior Design Researcher & Art Director)
Sasaran pembaca: Lead Designers (`designer-a`, `designer-b`, `designer-c`), `mascot-artist`, dan `coordinator` untuk gerbang 3-mockup `U-01`.

Dokumen ini menyarikan hasil audit visual menyeluruh terhadap seluruh aset brand resmi BPS Kabupaten Solok Selatan di `references/brand/`, 6 referensi visual lokal di `references/inspiration/`, serta 4 hasil web study langsung (`web-study-1.png` sampai `web-study-4.png`) agar ketiga opsi mockup hadir sebagai **full-viewport web application dashboard yang matang, modern, dan siap produksi** pada `desktop 1440x900` dan `mobile 390x844`.

---

## 1. Brand DNA & Character Bible (BPS Kabupaten Solok Selatan)

### 1.1 Identitas Visual & Palet Warna Terverifikasi
Dari inspeksi langsung `references/brand/Logo BPS-no bg.png` dan `Logo BPS Horizontal-no bg.png`:
- **Bentuk Logo:** Tiga pita geometris berundak naik (melambangkan grafik pertumbuhan data) yang dipeluk dua busur orbit elips, diikuti tipografi miring (*italic bold uppercase*) `BADAN PUSAT STATISTIK / KABUPATEN SOLOK SELATAN`.
- **Warna Resmi Terverifikasi (D-10):**
  - **BPS Blue:** `#0093DD` (varian terang pada logo horizontal `#18A4F4` sampai `#1AB0FF`)
  - **BPS Orange:** `#EB891B`
  - **BPS Green:** `#68B92E`
- **Turunan Anchor Kontras Tinggi (WCAG AA/AAA):**
  - Turunkan **BPS Navy** dari spektrum biru BPS (rentang `#0A2540`, `#0B2A4A`, atau `#0F2942`) untuk teks utama, heading, sidebar gelap (bila digunakan), dan anchor kontras `>= 7:1` di atas permukaan terang.
  - **Larangan tegas:** Dilarang menggunakan warna ungu/lavender generik AI (OKLCH hue 270 sampai 330) yang sering muncul di referensi `ref3.jfif` dan `ref5.jfif`. Semua elemen ungu pada referensi wajib ditranslasikan ke spektrum BPS Navy, BPS Blue, BPS Green, atau BPS Orange.
- **Wordmark PINTAR-STAT:** Belum resmi; setiap opsi wajib menyajikan usulan tipografi `PINTAR-STAT` berdampingan dengan logo resmi BPS serta memberi tanda kecil yang jujur dan tidak mengganggu: `USULAN - perlu persetujuan`.
- **Rasio Warna (`DESIGN.md`):** 92% sampai 95% permukaan netral (`--bg`, `--surface`, `--surface-subtle`), 4% sampai 6% ink dan border hairline `1px` (opasitas ink 10% sampai 14%), dan maksimal 3% accent (`--accent`) khusus tombol aksi utama dan indikator state aktif.

### 1.2 Character Bible (Maskot Resmi BPS Kabupaten Solok Selatan)
Ketiga karakter memiliki gaya ilustrasi yang konsisten: **digital editorial semi-flat dengan soft cel-shading halus, outline berwarna hangat tipis (bukan tinta komik hitam tebal), proporsi kepala sedikit lebih besar yang ramah namun tetap profesional, dan ekspresi wajah bersih bergaya ilustrasi edukasi modern Indonesia.**

| Atribut | Pandu (Biru) | Tani (Hijau) | Susi (Oren) |
|---|---|---|---|
| **File Sumber** | `Biru/Pandu0.png` .. `Pandu5.png` | `Hijau/Tani_Sheet.png` (front bust, full front, back) | `Oren/Susi_Sheet.png` (front bust, full front, back) |
| **Penutup Kepala Minangkabau** | *Saluak / destar* runcing tinggi merah marun (`#A61C1C`) dengan bordir emas (*kaluak paku*) simetris mencolok di depan | *Deta / destar* merah marun berlipat horizontal (siluet puncak lebih datar/kotak, tanpa bordir emas) | *Tikuluak tanduak* (tanduk kerbau) merah marun dengan panel tengah kuning emas bergerigi, ujung tanduk emas, dan motif sulur emas di kedua sayap |
| **Ciri Wajah & Rambut** | Rambut hitam pendek di sisi, alis tegas ramah, mata bulat coklat gelap dengan highlight putih jernih, pipi peach lembut | Rambut coklat gelap rapi, **kacamata hitam frame kotak membulat (ciri khas utama)**, senyum tenang terukur, aura analitis dan senior-friendly | Rambut hitam rapi disanggul rendah ke samping dengan **bunga melati putih kecil** di dekat telinga kiri, bulu mata lentik, senyum ceria ekspresif |
| **Seragam & Rompi** | Kemeja lengan panjang **BPS Blue `#0093DD`**, rompi utilitas hitam ber-zipper & piping saku biru, dua saku flap bawah, logo BPS Kab. Solok Selatan di dada kanan | Kemeja lengan panjang **BPS Green `#68B92E`**, rompi utilitas hitam ber-zipper & piping saku hijau, dua saku bawah, logo BPS Kab. Solok Selatan di dada kanan (dada kiri bersih) | Kemeja lengan panjang **BPS Orange `#EB891B`**, rompi utilitas hitam ber-zipper & piping saku oranye, logo BPS Kab. Solok Selatan di dada kanan |
| **Bawahan & Sepatu** | Celana panjang charcoal gelap (`#21252B`), sneakers putih bersih | Celana panjang charcoal gelap, sneakers putih-abu terang | **Rok panjang hitam bermotif songket emas Minangkabau** vertikal dan di tepi bawah, sepatu flat hitam |
| **Properti Khas** | Tablet perak (`Pandu1/4/5`) atau laptop perak (`Pandu3`) | Tablet perak di lengan kanan, tangan kiri santai di saku | **Buku hardcover putih bertuliskan `STATISTIK` dengan ilustrasi bar chart 4 warna naik dan panah merah** |
| **Catatan Koreksi Wajib (`mascot-artist`)** | Pada file asli `Pandu0..5.png`, dada kiri rompi memuat ikon lama `Sensus Penduduk 2020`. Untuk ilustrasi bespoke PINTAR-STAT, **hilangkan logo SP2020** agar rompi bersih (cukup logo BPS Kab. Solok Selatan di dada kanan) dan evergreen | Sudah bersih tanpa logo event lama; pertahankan kacamata dan ketenangan posturnya | Sudah bersih tanpa logo event lama; buku `STATISTIK` adalah aset visual emas untuk storytelling data |
| **Peran Paling Cocok** | **Opsi A (Duolingo Adaptif):** pemandu jalur kompetensi yang ramah, energik, dan suportif | **Opsi B (Clean Professional):** pendamping analitis tenang untuk staf senior/Gen-X dan Coach BPS | **Opsi C (Data-Playful Hybrid):** pencerita data IPS & selebrasi pencapaian OPD |

### 1.3 Katalog Pose Eksisting Pandu (Siap Pakai atau Basis Adaptasi)
- `Pandu0.png`: Pinggang ke atas, pose menyambut dengan tangan kanan terbuka dan senyum lebar (cocok untuk greeting hero).
- `Pandu1.png`: Full-body tegas, telapak tangan kanan diangkat ("tunggu/perhatian"), memegang tablet (cocok untuk pengingat validasi metadata).
- `Pandu2.png`: Full-body berpikir/garuk kepala dengan tangan kiri terbuka (cocok untuk state petunjuk/remedial kuis).
- `Pandu3.png`: Full-body bekerja serius sambil mengetik di laptop perak dengan senyum tenang (sangat cocok untuk mode desktop kantor & Microlearning Player).
- `Pandu4.png` / `Pandu5.png`: Full-body memberi tips, jari telunjuk kanan terangkat ke atas sambil memeluk tablet (cocok untuk instant feedback & tips SDI).

### 1.4 Aturan Integrasi Karakter ke UI (Anti "Tempel Kotak")
1. **Dilarang keras** menempelkan gambar PNG karakter mentah ke dalam kotak berbingkai putih kaku atau kartu terpisah tanpa konteks ruang.
2. **Integrasi Hero Scenic (Opsi A & C):** Karakter ditempatkan menyatu (*bleeding* di tepi bawah atau menyatu dengan gradien atmosfer) di sisi kanan hero banner berlatar lembut nuansa Solok Selatan (siluet lembut perbukitan Bukit Barisan / atap bagonjong tipis dengan opasitas rendah) seperti pola `ref2.jfif` (Lingora) dan `ref.jfif` (Kuest).
3. **Integrasi Editorial Halus (Opsi B):** Karakter tampil sebagai circular bust crop bersih berlatar tint lembut (diameter 48px sampai 64px) di samping pesan sapaan atau kartu feedback bernarasi, menjaga wibawa ruang kerja profesional.
4. **Integrasi Micro-Feedback (S2 Player):** Karakter berubah ekspresi secara kontekstual sesuai jawaban kuis (misal pose tips/senyum untuk jawaban benar, pose berpikir/suportif untuk koreksi jawaban) berdampingan dengan narasi 1 sampai 2 kalimat.

---

## 2. Sintesis Visual: 6 Referensi Lokal + 4 Live Web Study

### 2.1 Pelajaran Arsitektur dari 6 Referensi Lokal (`references/inspiration/`)
Temuan paling krusial: **seluruh 6 referensi lokal adalah full-viewport desktop/tablet web application dashboard, BUKAN bingkai ponsel sempit di atas slide putih.**

1. **`ref.jfif` (Kuest):**
   - **Yang diambil:** Struktur desktop 3 zona (sidebar kiri bersih dengan grup menu + active pill, kanvas utama tengah dengan diagonal-tint hero banner + ilustrasi menyatu di kanan, right rail untuk aktivitas/daftar), kartu **Overview 3 kolom** yang memuat **Radar/Spider Chart performa kompetensi**, serta split bawah **Leaderboard + Daily Quest checklist**.
   - **Yang dibuang:** Konsep duel/tantangan arcade, koin, dan tombol `GO PRO` komersial.
2. **`ref2.jfif` (Lingora):**
   - **Yang diambil:** Standar emas untuk **Opsi A**. Left sidebar terang yang ringan, hero banner lebar berlatar langit cerah dengan **karakter menyatu penuh ke pemandangan horizon**, tombol pill CTA kontras tinggi (`Lanjutkan Belajar ->`), kartu `Continue Learning` horizontal lebar dengan progress bar bersih, 4 micro-card kategori skill berlatar pastel halus, serta right rail berisi **Daily Goal circular ring + titik hari aktif (Senin sampai Minggu) + Leaderboard ringkas**.
   - **Yang dibuang:** Promosi `Upgrade Plus` dan visual maskot 3D berlebihan; gunakan ilustrasi 2D semi-flat resmi BPS.
3. **`ref3.jfif` (Workspace Produktivitas & Belajar):**
   - **Yang diambil:** Standar ketenangan spasial untuk **Opsi B**. Permukaan putih bersih dengan elevasi halus, sapaan tipografis lega di kiri atas, bento grid terstruktur untuk daftar tugas/modul + agenda, serta kartu **progress ring sirkular** kecil dengan angka persentase tegas.
   - **Yang dibuang:** Warna ungu/lavender; ganti total dengan BPS Navy dan BPS Blue.
4. **`ref4.jfif` (Dei - My Learning Plan):**
   - **Yang diambil:** Pola **Peta Jalur Belajar (Connected Node Canvas)** yang dewasa! Kartu modul tersusun zig-zag halus 2 kolom dihubungkan oleh **garis putus-putus (dotted branch connectors)** dengan state jelas (`Selesai`, `Sedang Dipelajari` dengan indikator durasi dan tombol putar, serta `Terkunci`), didampingi 3 tile KPI ringkas di atas (`Total`, `Selesai`, `Berikutnya`) dan panel kanan agenda/pengingat.
   - **Yang dibuang:** Efek kartu miring (*tilted*) berlebihan dan emoji acak; buat rapi agar kredibel bagi ASN.
5. **`ref5.jfif` (CourseCo):**
   - **Yang diambil:** Kontras tegas antara **sidebar gelap (diterjemahkan menjadi BPS Navy `#0A2540`)** dengan kanvas kerja putih bersih, daftar modul ber-**inline mini progress ring**, dan **panel kanan yang dijangkarkan oleh ilustrasi penuh di bagian atas** diikuti kalender mingguan dan daftar tindak lanjut.
   - **Yang dibuang:** Warna ungu pada pill aktif; gunakan BPS Blue/putih berkejelasan tinggi.
6. **`Splash CRM Gamification.jfif`:**
   - **Yang diambil:** Pola **Dompet Kredensial** berbasis grid badge heksagonal/geometris yang membedakan tegas antara **badge terbuka (berwarna utuh)** dan **badge belum tercapai (desaturasi lembut)**, serta tabel tren peringkat dengan **delta periode** (`+1 vs bulan lalu`) untuk Leaderboard OPD.
   - **Yang dibuang:** Estetika flat 2017 yang penuh border abu-abu padat dan bar ungu.

### 2.2 Pelajaran Craft Modern dari 4 Live Web Study (`agent-browser`, `1440x900`)
1. **`web-study-1.png` (`https://design.duolingo.com/`):**
   - Tombol taktil bertepi bawah tebal (`border-bottom: 3px solid`), tipografi display membulat yang ramah namun sangat terbaca, dan kartu artikel/modul dengan blok warna ilustrasi penuh tanpa bingkai ganda.
2. **`web-study-2.png` (`https://brilliant.org/`):**
   - Permukaan off-white hangat (`#F9F9F7`), navbar pill melayang yang lapang, tombol CTA hijau taktil dengan kedalaman halus, serta kartu microlearning visual yang menampilkan grafik data dan persoalan analitis secara ringkas dan mengundang interaksi.
3. **`web-study-3.png` (`https://brilliant.org/courses/`):**
   - Ikon topik geometris berlapis (paduan bentuk kubus/batang/lingkaran berdimensi ringan), daftar kurikulum ber-accordion dengan label status ringkas (`BARU` / `WAJIB`), dan ritme vertikal yang sangat mudah dipindai.
4. **`web-study-4.png` (`https://ourworldindata.org/`):**
   - Otoritas visual lembaga statistik kelas dunia: header navy dalam (`#002147`) dengan tekstur peta samar, kontras tipografi editorial yang tajam, dan kartu data hairline `1px` putih yang menyandingkan thumbnail grafik langsung dengan judul pertanyaan yang membumi.

### 2.3 Prinsip Craft Bersama untuk Ketiga Opsi
- **Full-Viewport Responsive Web App:**
  - `Desktop 1440x900`: App shell penuh (sidebar kiri 240px sampai 260px atau top navbar bersih + kanvas utama fluida + right rail 300px sampai 340px jika 3 kolom). Nol ruang kosong sia-sia di luar bingkai, nol scrollbar horizontal.
  - `Mobile 390x844`: Sidebar otomatis berubah menjadi top header ringkas + bottom navigation bar (4 sampai 5 item, tinggi touch target `>= 44px`), grid melebur menjadi 1 kolom dengan padding konsisten `16px`, semua grafik dan tab player tetap terbaca tanpa terpotong.
- **Disiplin Numerik `DESIGN.md`:**
  - Skala spacing ketat: `4, 8, 12, 16, 24, 32, 48, 64px`.
  - Teks bacaan utama dan narasi modul `>= 16px` (`line-height: 1.55`, lebar paragraf bacaan `<= 65ch`, kontras `>= 7:1`); metadata `12px` sampai `13px` (`font-weight: 500`, kontras `>= 4.5:1`).
  - Maksimal 4 kelompok component utama per layar dan maksimal 2 tingkat box nesting (dilarang kartu di dalam kartu di dalam kartu).
  - Nol widget dekoratif tanpa fungsi PRD, nol elemen arcade/koin/spin-wheel/hukuman streak.

---

## 3. Kontrak Fungsional & Data Domain Bersama (Wajib di Semua Opsi)

Setiap file mockup (`option-1.html`, `option-2.html`, `option-3.html`) adalah **prototipe aplikasi web interaktif mandiri** (HTML/CSS/JS bersih tanpa dependensi rapuh) yang memungkinkan pemilik mengklik dan merasakan alur nyata antara dua layar inti:

### 3.1 Navigasi Interaktif Aplikasi (Minimal 2 Layar Penuh + Modal/Panel Kontekstual)
1. **Layar S1: Beranda / Home Dashboard Peserta**
   - Identitas peserta realistis: misal **Rina Marlina, S.Stat.** (Pengelola Data, Dinas Kesehatan Kab. Solok Selatan) dengan badge status sinkronisasi **Terhubung Warkop BPS (LTI)** dan penanda persona/peran.
   - **Progres Kompetensi & Jalur Modul:** Minimal 5 sampai 6 modul nyata berbasis Perpres 39/2019 SDI dan standar metadata BPS:
     1. *Prinsip Satu Data Indonesia (Perpres 39/2019)* (Selesai, 4 menit)
     2. *Menyusun Metadata Kegiatan Statistik (MS-Keg)* (Selesai, 5 menit)
     3. *Standar Metadata Variabel & Indikator (MS-Var & MS-Ind)* (Sedang Dipelajari, 65%, 4 menit) -> CTA utama membuka **S2**!
     4. *Pemeriksaan Konsistensi & Validasi Tabel Sektoral* (Tersedia, 5 menit)
     5. *Kode Referensi & Interoperabilitas Data Antar-OPD* (Terkunci / Berikutnya, 4 menit)
     6. *Onboarding Mutasi: Serah Terima Aset Data OPD* (Jalur Onboarding 1-2 Minggu)
   - **Statistik Privat "Hari Aktif" (Non-Punitive):** Menampilkan konsistensi minggu ini (misal `4 hari aktif minggu ini`, indikator Senin sampai Minggu tanpa angka hukuman reset/streak hilang).
   - **Leaderboard Agregat Level OPD (Kabupaten Solok Selatan):** 5 sampai 6 OPD realistis dengan persentase partisipasi/penyelesaian dan tren:
     1. Dinas Kesehatan (`88%`, `+6%`) -> *OPD Anda*
     2. Bappeda (`84%`, `+4%`)
     3. Dinas Pendidikan (`76%`, `+5%`)
     4. Dinas Komunikasi & Informatika (`71%`, `+3%`)
     5. Dinas Pertanian (`64%`, `+2%`)
     6. Dinas PUPR (`58%`, `+1%`)
   - **Akses Cepat Dompet Kredensial & Reward Vault:** Preview 2 sampai 3 badge berdeskripsi skill terbukti (*Penyelaras Metadata MS-Var*, *Prinsip SDI Dasar*) serta status utilitas zero-budget (*Template Excel Validasi MS-Var siap unduh*, *Progres Tiket Fast-Track Klinik Konsultasi BPS: 3/4 modul*).

2. **Layar S2: Microlearning Player (Interaktif Penuh)**
   - Modul aktif: **Standar Metadata Variabel & Indikator (MS-Var & MS-Ind)** (durasi estimasi `4 menit`, progress step header jelas, tombol kembali ke Beranda S1).
   - **3 Mode / Tab Konten yang benar-benar bisa diklik:**
     - **Tab 1 - Teks Ringkas:** Bacaan terstruktur berbasis skenario nyata pengelola data OPD (lebar `<= 65ch`, font `>= 16px`, callout kunci Perpres 39/2019 & contoh isian MS-Var untuk data cakupan imunisasi / sarana kesehatan).
     - **Tab 2 - Video ±3 Menit + Toggle Transkrip:** Pemutar video simulasi yang rapi (kontrol play/pause simulasi timer `01:12 / 03:15`, chapter marker `00:00 Konteks`, `01:05 Beda Variabel & Indikator`, `02:20 Ceklis Validasi`, serta **tombol toggle Transkrip Teks** yang benar-benar membuka/menutup transkrip lengkap agar ramah jaringan 4G dan lingkungan kantor tanpa audio).
     - **Tab 3 - Kuis Skenario Nyata OPD + Instant Feedback Bernarasi:** Minimal 2 pertanyaan skenario nyata (bukan hafalan definisi kaku). Saat pengguna memilih opsi dan menekan `Periksa Jawaban`, muncul **panel instant feedback bernarasi 1 sampai 2 kalimat** disertai reaksi visual maskot yang sesuai (hijau BPS untuk tepat, oranye/navy suportif untuk koreksi plus penjelasan alasan metodologisnya), dan tombol `Lanjut Pertanyaan` / `Selesaikan Modul` (yang memperbarui status progres kembali ke S1 + simulasi `Sinkron ke Gradebook Warkop`).

---

## 4. Creative Direction Guardrails: 3 Opsi yang Benar-Benar Berbeda

Ketiga opsi tidak boleh sekadar mengganti warna primer pada layout yang sama. Masing-masing harus memiliki **arsitektur layout, ritme visual, tipografi, kedalaman permukaan, dan gaya kehadiran maskot yang berbeda secara fundamental**.

### Opsi A (Prefix `A-`): "Duolingo Adaptif" - Hangat, Terarah, Berbasis Jalur Kompetensi
- **Target Psikologis:** Mendorong kebiasaan belajar 3 sampai 5 menit yang menyenangkan bagi Milenial (`P1`) dan pegawai mutasi (`P3`), tanpa pernah terlihat seperti game anak-anak atau arcade bagi `P2`.
- **Inspirasi Utama:** `ref2.jfif` (Lingora) + `ref4.jfif` (Dei connected path) + `web-study-1.png` (Duolingo tactile craft) + `web-study-2.png` (Brilliant cards).
- **Arsitektur Layout Desktop (`1440x900`):**
  - 3 kolom seimbang: **Left Sidebar ringan** (putih/tint biru sangat lembut `#F8FBFF`, navigasi dengan active pill lembut), **Center Workspace** dibuka dengan **Illustrated Scenic Hero Banner** (latar biru langit lembut gradasi BPS Blue halus dengan siluet tipis Bukit Barisan / atap bagonjong + **Pandu** menyatu organik di sisi kanan banner tanpa kotak, tombol taktil `Lanjutkan Modul ->`), diikuti **Peta Jalur Kompetensi Interaktif** (node/kartu modul terhubung oleh garis alur putus-putus vertikal-bercabang ala Dei namun rapi dan terstruktur), dan **Right Rail** berisi widget **Target Mingguan (progress ring + 7 titik hari aktif non-punitive)**, **Leaderboard OPD ringkas**, serta **Kartu Progres Reward Vault**.
- **Karakter & Visual Craft:**
  - Maskot utama: **Pandu (BPS Blue)** hadir aktif di hero banner dan sebagai coach kecil di panel feedback S2.
  - Tipografi: Kombinasi display ramah namun modern (misal `Plus Jakarta Sans` bold/extrabold untuk judul + `Inter` atau `Plus Jakarta Sans` regular/medium untuk teks bacaan `16px`).
  - Kedalaman: Permukaan putih bersih di atas kanvas `#F4F8FC`, sudut membulat hangat (`16px` sampai `20px`), tombol aksi utama bertaktil lembut (`border-bottom` 3px lebih gelap pada BPS Blue `#0093DD`, hover terangkat halus).
- **Khas Layar S2 Player:** Fokus penuh dengan progress bar segmen di atas, segmented pill tabs (`Teks | Video 3 mnt | Kuis`), dan kartu pilihan kuis taktil dengan feedback drawer bernarasi + pose Pandu yang berubah sesuai benar/salah.

### Opsi B (Prefix `B-`): "Clean Professional" - Tenang, Editorial, Berwibawa untuk ASN Senior
- **Target Psikologis:** Menghilangkan seluruh skeptisisme staf senior / Gen-X (`P2`) dan memberi kenyamanan membaca jangka panjang di desktop kantor serta kredibilitas tinggi saat dilihat pimpinan OPD atau Coach BPS.
- **Inspirasi Utama:** `ref3.jfif` (clean bento & progress rings) + `ref5.jfif` (CourseCo structured contrast) + `web-study-4.png` (Our World in Data institutional navy & crisp hairline typography).
- **Arsitektur Layout Desktop (`1440x900`):**
  - **Structured 2-Column Editorial Workspace dengan Dark BPS Navy Sidebar (`#0A2540`) atau Crisp Top Institutional Bar** (pilih satu yang paling kuat dan lapang; sidebar BPS Navy gelap bertepi tajam/halus dengan active indicator garis aksen BPS Blue sangat membedakan Opsi B dari Opsi A).
  - Header sapaan bersih tanpa banner ilustrasi raksasa: digantikan oleh **Executive Competency Summary Strip** (3 kartu hairline `1px` dengan **circular progress ring tipis**: Progres Jalur SDI `58%`, Hari Aktif Minggu Ini `4/5 hari`, Peringkat OPD `#1 Kab. Solok Selatan`).
  - Di bawahnya: **2 kolom asimetris (65% / 35%)** berisi daftar **Kurikulum Modul Terstruktur** (format tabel/baris kartu bersih dengan status badge formal, estimasi durasi, dan tombol aksi yang jelas) di kiri, serta **Panel Dompet Kredensial + Leaderboard OPD + Catatan Pembina** di kanan.
- **Karakter & Visual Craft:**
  - Maskot utama: **Tani (BPS Green, berkacamata)** tampil sangat terukur dan subtil: circular portrait crop bersih di kartu sambutan pembina/pendamping dan avatar kecil di samping kotak penjelasan feedback S2. Tidak ada ilustrasi masif yang mendominasi layar.
  - Tipografi: Editorial modern yang sangat tegas dan nyaman dibaca di layar kantor (misal `Plus Jakarta Sans` atau `Source Sans 3` / `Inter` dengan *tabular-nums* untuk semua angka persentase dan skor, hierarki berat huruf yang tenang).
  - Kedalaman: Flat-minimal dengan **border hairline `1px solid` (`rgba(10, 37, 64, 0.12)`)**, sudut lebih terukur (`8px` sampai `12px`), latar kanvas neutral alabaster `#F7F8FA`, permukaan kartu `#FFFFFF`, minim bayangan, akurasi aksen <= 3%.
- **Khas Layar S2 Player:** Tata letak bergaya publikasi/dokumen terkurasi (outline/daftar bagian tipis di sisi kiri atau tab garis bawah *underline tabs* ala dokumen resmi), area bacaan bersih `60ch`, toggle transkrip video berupa panel lipat rapi, dan feedback kuis berupa kotak catatan metodologis berbingkai garis aksen kiri (`border-left: 4px`).

### Opsi C (Prefix `C-`): "Data-Playful Hybrid" - Storytelling Statistik BPS + Momentum Microlearning
- **Target Psikologis:** Merayakan identitas unik BPS sebagai lembaga data! Menjembatani antusiasme visual Milenial (`P1`) dengan kebanggaan kontribusi nyata pada **kenaikan IPS Kabupaten Solok Selatan (`2,49` menuju `> 2,60`)** yang relevan bagi pimpinan dan staf senior (`P2`).
- **Inspirasi Utama:** `ref.jfif` (Kuest overview & radar) + `Splash CRM Gamification.jfif` (hexagonal badges & rank deltas) + `web-study-4.png` (OWID data clarity) + `web-study-3.png` (Brilliant geometric topic icons).
- **Arsitektur Layout Desktop (`1440x900`):**
  - **Compact Left Navigation Rail + Rich Asymmetric Data-Bento Dashboard:**
  - **Top Hero Row (Split 7/5):**
    - Kiri: **Kartu Misi IPS Kabupaten Solok Selatan** yang menampilkan **semi-circular IPS Gauge (`2,49` Cukup -> Target `> 2,60` Baik)** dengan narasi kontribusi OPD peserta dan tombol `Lanjutkan Modul Berikutnya`, dipadukan organik dengan **Susi (BPS Orange, memegang buku `STATISTIK`)** yang menyatu ke sisi kanan kartu tanpa kotak pembatas.
    - Kanan: **Kartu Peta Kompetensi Domain SDI** (mini bar/radar indikator 5 domain SDI: Prinsip SDI, Metadata Kegiatan, Metadata Variabel, Validasi Kualitas, Interoperabilitas) + statistik privat Hari Aktif.
  - **Middle & Lower Bento Grid:**
    - **Grafik Batang Horizontal Interaktif Partisipasi OPD** (6 OPD Kab. Solok Selatan dengan bar perbandingan berwarna BPS Blue/Green/Orange terukur, label delta `+6%`, dan penanda target `70%` aktivasi PKA).
    - **Kartu Modul Aktif & Antrean Microlearning** (berikon geometris tipis ala Brilliant + durasi 3 sampai 5 menit).
    - **Preview Dompet Kredensial Heksagonal** (badge terbuka berwarna BPS vs badge terkunci desaturasi lembut) + progres Reward Vault.
- **Karakter & Visual Craft:**
  - Maskot utama: **Susi (BPS Orange, tikuluak tanduak + buku `STATISTIK`)** menjadi wajah data-storytelling di kartu misi IPS dan momen selebrasi penyelesaian kuis S2.
  - Tipografi: Geometric sans modern yang tajam untuk angka KPI dan grafik (misal `Space Grotesk` atau `Outfit` untuk display angka/heading + `Plus Jakarta Sans` / `Inter` untuk isi `16px`, wajib `font-variant-numeric: tabular-nums`).
  - Kedalaman: Kanvas netral hangat `#F6F7F9`, kartu bento `#FFFFFF` ber-hairline `1px` dengan aksen warna fungsional berbasis data (BPS Blue untuk data utama, BPS Green untuk capaian/target terlampaui, BPS Orange untuk sorotan/misi aktif, tetap menjaga proporsi permukaan netral >= 92%).
- **Khas Layar S2 Player:** Dilengkapi **mini data-snippet / contoh tabel metadata nyata** langsung di dalam skenario bacaan dan soal kuis (sehingga terasa autentik seperti klinik statistik mikro), tab player modern dengan indikator progres, serta kartu feedback selebrasi yang langsung memperlihatkan simulasi kontribusi poin kompetensi ke profil OPD.

---

## 5. Spesifikasi Aset Maskot untuk `mascot-artist` (Jika Dibutuhkan)

Apabila `coordinator` menugaskan `mascot-artist` untuk menghasilkan pose/adegan khusus agar integrasi UI mencapai kualitas studio, seluruh gambar wajib menjaga konsistensi Character Bible di Bagian 1.2 (terutama detail penutup kepala Minangkabau, rompi hitam berlogo BPS Kab. Solok Selatan di dada kanan, **tanpa logo SP2020**, dan gaya soft cel-shading yang identik):

| Target Opsi | Karakter | Adegan / Pose Bespoke yang Disarankan | Latar & Integrasi |
|---|---|---|---|
| **Opsi A (`A-`)** | **Pandu** (Biru, *saluak* merah-emas) | Pose ramah setengah badan menyamping menyambut ke arah teks kiri sambil memegang tablet ringan dengan gestur tangan terbuka; varian kedua: bust kecil tersenyum memberi tips (untuk feedback S2). | Transparan PNG (alpha bersih) agar bisa menyatu langsung di atas gradien langit biru & siluet tipis Bukit Barisan / atap bagonjong pada hero banner Opsi A. |
| **Opsi B (`B-`)** | **Tani** (Hijau, *deta* merah lipat + kacamata) | Potret setengah dada tenang, senyum profesional menghadap sedikit ke kiri, memegang tablet rapi (aura pembina statistik senior). | Transparan PNG atau latar lingkaran pastel abu-hijau sangat lembut untuk circular avatar editorial 56px sampai 72px. |
| **Opsi C (`C-`)** | **Susi** (Oren, *tikuluak tanduak* + buku `STATISTIK`) | Pose antusias setengah badan/tiga-perempat menunjuk lembut ke arah kiri (menuju gauge IPS `2,49 -> >2,60`) sambil memeluk buku putih `STATISTIK` bergrafik naik. | Transparan PNG (alpha bersih) agar menyatu langsung di sisi kanan kartu Misi IPS dan kartu selebrasi feedback S2 tanpa kotak pemisah. |

---

## 6. Checklist Kesiapan Lead Designers Sebelum Menyerahkan Mockup

1. **Full-viewport desktop (`1440x900`) dan mobile (`390x844`)** terverifikasi di browser sungguhan (`agent-browser`), nol horizontal overflow.
2. **S1 dan S2 benar-benar interaktif** (pindah layar, klik 3 tab player `Teks | Video ±3 mnt | Kuis`, buka-tutup transkrip video, jawab kuis dan lihat instant feedback bernarasi 1 sampai 2 kalimat).
3. **100% domain nyata BPS Kabupaten Solok Selatan** (IPS `2,49` -> `> 2,60`, Perpres 39/2019 SDI, MS-Keg/MS-Var/MS-Ind, Warkop BPS, daftar OPD nyata, non-punitive Hari Aktif, nol `Lorem ipsum`).
4. **Wordmark `PINTAR-STAT`** bertanda jelas `USULAN - perlu persetujuan` berdampingan dengan logo resmi BPS.
5. **Nol warna ungu AI**, rasio netral 92% sampai 95%, aksen <= 3%, font bacaan `>= 16px`, kontras teks utama `>= 7:1`.
6. **Maskot menyatu organik** dengan layout dan palet opsi masing-masing, tanpa tempelan kotak kaku.
