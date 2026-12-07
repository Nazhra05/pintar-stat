import {
  assertValidFeedbackPayload,
  validateGate1Advisory,
} from "@/domain/assessment/feedback-validator";
import type { FeedbackPayload } from "@/domain/curriculum/types";

export type SpacedWave = "H0" | "H7" | "H21" | "H60";
export type DrillOptionKey = "A" | "B" | "C";
export type DrillWorkflowType = "Kompromin" | "Survei" | "Lintas";
export type DrillDomainFocus = "Production" | "Privacy" | "Governance";
export type JobAidCode =
  | "JA-01"
  | "JA-02"
  | "JA-03"
  | "JA-04"
  | "JA-05"
  | "JA-06"
  | "JA-07";

export interface SpacedDrillOption {
  key: DrillOptionKey;
  label: string;
}

export interface SpacedDrillCategory {
  workflow: DrillWorkflowType;
  focus: DrillDomainFocus;
}

export interface SpacedRetrievalDrill {
  drillId: string;
  wave: SpacedWave;
  moduleRef: string;
  epssCodes: readonly string[];
  category: SpacedDrillCategory;
  misconceptionTag: string;
  linkedJobAid: JobAidCode;
  title: string;
  prompt: string;
  options: readonly SpacedDrillOption[];
  correctOptionKey: DrillOptionKey;
  correctFeedback: FeedbackPayload;
  incorrectFeedback: FeedbackPayload;
}

export interface SpacedScheduleEntry {
  itemId: string;
  wave: SpacedWave;
  dueAt: Date;
  lastResult: "correct" | "incorrect" | null;
  remediatedAt: Date | null;
  requeueCount: number;
}

export interface SpacedDrillEvaluation {
  drill: SpacedRetrievalDrill;
  isCorrect: boolean;
  chosenOptionKey: DrillOptionKey;
  feedback: FeedbackPayload;
  linkedJobAid: JobAidCode;
  updatedItem: SpacedScheduleEntry;
}

export interface PendingSpacedTray {
  trayLabel: string;
  dueItems: SpacedScheduleEntry[];
  upcomingItems: SpacedScheduleEntry[];
  completedCount: number;
  totalCount: number;
  overdueCount: number;
  progressPreserved: true;
  modulesLocked: false;
}

export const WAVE_ORDER: readonly SpacedWave[] = ["H0", "H7", "H21", "H60"];

export const WAVE_LABELS: Readonly<Record<SpacedWave, string>> = {
  H0: "Hari 0 (Penguatan Awal)",
  H7: "Hari +7 (Meja Kerja)",
  H21: "Hari +21 (Pra-Klinik)",
  H60: "Hari +60 (Lintas Domain)",
};

const WAVE_OFFSET_DAYS: Readonly<Record<SpacedWave, number>> = {
  H0: 0,
  H7: 7,
  H21: 21,
  H60: 60,
};

const MS_PER_DAY = 24 * 60 * 60 * 1000;

function addDays(base: Date, days: number): Date {
  return new Date(base.getTime() + days * MS_PER_DAY);
}

function makeFeedback(
  state: "correct" | "incorrect",
  ft: string,
  fp: string,
  fr: string,
): FeedbackPayload {
  const payload: FeedbackPayload = {
    correctness_state: state,
    task_correction_ft: ft,
    process_guidance_fp: fp,
    self_regulation_fr: fr,
    validator_flag: "NO_FS_PRAISE",
  };
  assertValidFeedbackPayload(payload);
  return payload;
}

export const SPACED_DRILLS: readonly SpacedRetrievalDrill[] = [
  // ==================== WAVE 1: HARI 0 (12 DRILLS) ====================
  {
    drillId: "H0-01",
    wave: "H0",
    moduleRef: "MOD-01",
    epssCodes: ["1.1.1"],
    category: { workflow: "Kompromin", focus: "Production" },
    misconceptionTag: "M-01",
    linkedJobAid: "JA-02",
    title: "Standar Data Statistik Peternakan",
    prompt:
      "Staf Dinas Peternakan menyusun tabel Produksi Daging Sapi di kabupaten tetapi lupa menuliskan apakah angka mencakup berat karkas bersih atau berat hidup ternak, serta mencampur satuan kg dan ton antar-kecamatan. Komponen Standar Data (PerBPS 4/2020) mana yang dilanggar?",
    options: [
      {
        key: "A",
        label: "Hanya Klasifikasi dan Satuan karena pengertian berat ternak sudah umum dipahami.",
      },
      {
        key: "B",
        label: "Komponen Definisi (karkas vs hidup), Ukuran (jumlah berat), dan Satuan (kg vs ton).",
      },
      {
        key: "C",
        label: "Hanya Konsep karena rekap catatan administrasi tidak membutuhkan satuan seragam.",
      },
    ],
    correctOptionKey: "B",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat. Pelanggaran mencakup Definisi (karkas vs hidup), Ukuran (jumlah berat), dan Satuan (kg vs ton). Tanpa membakukan 5 komponen Standar Data mengacu Standar Data Statistik Nasional (PerBPS 10/2023), angka tidak sah dijumlahkan lintas kecamatan.",
      "Isi lengkap 5 kolom Standar Data dan samakan definisinya dengan kamus INDAH sebelum meminta setoran data dari kecamatan.",
      "Cek satu tabel unggulan di bidang Anda hari ini: apakah seluruh barisnya memakai definisi dan satuan yang persis sama?",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Tanpa membakukan seluruh 5 komponen Standar Data (konsep, definisi, klasifikasi, ukuran, satuan) sesuai PerBPS 4/2020, perbedaan berat karkas vs hidup dan campuran kg vs ton membuat total kabupaten tidak sah.",
      "Lengkapi 5 kolom Standar Data dengan menyandingkan definisi serta satuan resmi dari portal INDAH.",
      "Cek satu tabel unggulan di bidang Anda hari ini: apakah kolom Ukuran dan Satuan sudah seragam di seluruh kecamatan?",
    ),
  },
  {
    drillId: "H0-02",
    wave: "H0",
    moduleRef: "MOD-01",
    epssCodes: ["3.1.1", "5.2.1"],
    category: { workflow: "Survei", focus: "Governance" },
    misconceptionTag: "M-04",
    linkedJobAid: "JA-01",
    title: "Cek Ketersediaan Data & Rekomendasi ROMANTIK",
    prompt:
      "Sebuah OPD akan menjalankan survei sampel mandiri tingkat kabupaten memakai dana APBD murni tentang minat tenaga kerja lokal. Staf X ingin langsung mencetak kuesioner karena anggarannya kecil; Staf Y ingin mengecek portal INDAH dahulu lalu mendaftar ke ROMANTIK. Siapa yang benar secara aturan?",
    options: [
      {
        key: "A",
        label: "Staf X, karena survei memakai APBD murni berskala kecil tidak wajib rekomendasi BPS.",
      },
      {
        key: "B",
        label: "Keduanya keliru karena survei OPD cukup dilaporkan setelah laporan akhir dicetak.",
      },
      {
        key: "C",
        label: "Staf Y, karena survei wajib cek duplikasi di INDAH dan mengajukan rekomendasi ROMANTIK (PP 51/1999 Ps. 26).",
      },
    ],
    correctOptionKey: "C",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat. PP 51/1999 Pasal 26 mewajibkan setiap penyelenggara survei statistik sektoral meminta rekomendasi BPS (ROMANTIK) terlepas besar atau kecil anggaran APBD, dan pemeriksaan di portal INDAH mencegah duplikasi dengan survei BPS.",
      "Periksa dulu ketersediaan data ketenagakerjaan (SAKERNAS) di portal INDAH sebelum mengajukan pendaftaran ROMANTIK.",
      "Adakah rencana survei dinas Anda tahun ini yang datanya sebenarnya sudah diterbitkan BPS setiap semester?",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Besar kecilnya anggaran APBD tidak membebaskan kewajiban PP 51/1999 Pasal 26 untuk mendaftar ke ROMANTIK dan mengecek ketersediaan data di portal INDAH.",
      "Cek portal INDAH terlebih dahulu lalu ajukan rekomendasi ROMANTIK sebelum pengumpulan data lapangan dimulai.",
      "Periksa daftar kegiatan tahun berjalan di OPD Anda: kegiatan survei mana yang belum memiliki nomor rekomendasi ROMANTIK?",
    ),
  },
  {
    drillId: "H0-03",
    wave: "H0",
    moduleRef: "MOD-02",
    epssCodes: ["1.3.1"],
    category: { workflow: "Kompromin", focus: "Production" },
    misconceptionTag: "M-07",
    linkedJobAid: "JA-04",
    title: "Tabel Rapi XLSX Siap Masuk Portal",
    prompt:
      "Anda menerima rekap UPTD berformat XLSX berisi 3 baris judul yang digabung (merged cells), 1 kolom gabungan Nagari/Desa dan Kecamatan, serta baris Jumlah Sementara di baris 12 dan baris 27. Mengapa berkas ini ditolak mesin unggah Portal Satu Data (Permenkominfo 1/2023)?",
    options: [
      {
        key: "A",
        label: "Melanggar kaidah tabel rapi karena sel digabung, dua informasi dicampur dalam satu kolom, dan baris subtotal sisipan merusak pembacaan otomatis.",
      },
      {
        key: "B",
        label: "Hanya karena berkas XLSX wajib diubah namanya menjadi PDF sebelum diunggah ke Portal Satu Data.",
      },
      {
        key: "C",
        label: "Karena mesin Portal Satu Data melarang penggunaan baris judul kolom di baris pertama.",
      },
    ],
    correctOptionKey: "A",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat. Mesin portal membutuhkan 1 baris judul kolom unik, 1 nilai per sel (nagari dan kecamatan dipisah), tanpa sel digabung, dan tanpa baris subtotal sisipan di tengah tabel.",
      "Terapkan 5 aturan tabel rapi sebelum menggabungkan laporan UPTD menjadi berkas CSV atau XLSX bersih.",
      "Buka templat pengumpulan Excel terbaru di meja kerja Anda: berapa banyak sel digabung yang masih ada di baris kepala tabel?",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Mengubah ke PDF justru memperburuk keterbacaan mesin; penolakan Portal Satu Data disebabkan oleh sel digabung, kolom gabungan, dan baris subtotal sisipan yang merusak struktur tabel rapi.",
      "Jalankan daftar periksa tabel rapi untuk memisahkan kolom wilayah dan menghapus baris jumlah sementara.",
      "Periksa satu rekap Excel dari UPTD bulan ini: apakah baris data murni sudah bebas dari sel digabung dan jumlah sementara?",
    ),
  },
  {
    drillId: "H0-04",
    wave: "H0",
    moduleRef: "MOD-02",
    epssCodes: ["2.2.1", "3.2.1"],
    category: { workflow: "Kompromin", focus: "Production" },
    misconceptionTag: "M-06",
    linkedJobAid: "JA-05",
    title: "Kelengkapan Unit Pelapor & Larangan Nol Palsu",
    prompt:
      "Total puskesmas target berjumlah 10 unit. Baru 8 unit menyetor data cakupan imunisasi dasar lengkap (total sementara 2.400 bayi); 2 unit masih gangguan listrik. Staf langsung menghitung persentase kabupaten dengan membagi 2.400 terhadap total sasaran 10 puskesmas. Apa kesalahannya?",
    options: [
      {
        key: "A",
        label: "Tidak ada salah karena 2 puskesmas yang belum melapor otomatis dianggap berjumlah nol bayi.",
      },
      {
        key: "B",
        label: "Terjadi bias pembagi dan nol palsu: pembilang hanya berasal dari 8 unit sedangkan penyebut 10 unit sehingga capaian tampak anjlok semu.",
      },
      {
        key: "C",
        label: "Kesalahannya hanya pada kurangnya grafik tren bulanan di laporan kepala dinas.",
      },
    ],
    correctOptionKey: "B",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat. Pembilang berasal dari 8 puskesmas sedangkan penyebut mencakup 10 puskesmas, memicu bias pembagi dan nol palsu seolah 2 puskesmas terpencil memiliki 0 bayi yang diimunisasi.",
      "Tahan rilis final hingga seluruh 10 unit berstatus lengkap, atau catat status belum melapor dan sesuaikan pembaginya dengan label angka sementara.",
      "Bagaimana berkas rekap harian di dinas Anda membedakan unit yang memang bernilai nol dengan unit yang belum melapor?",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Menganggap 2 puskesmas yang gangguan listrik bernilai nol menghasilkan nol palsu yang menjatuhkan persentase kabupaten secara semu.",
      "Gunakan kolom status pelaporan terpisah agar sel kosong atau belum melapor tidak pernah diisi dengan angka nol.",
      "Periksa tabel rekap bulanan dinas Anda: apakah unit yang terlambat menyetor sudah ditandai kosong atau NA alih-alih angka 0?",
    ),
  },
  {
    drillId: "H0-05",
    wave: "H0",
    moduleRef: "MOD-03",
    epssCodes: ["1.4.1"],
    category: { workflow: "Kompromin", focus: "Production" },
    misconceptionTag: "M-08",
    linkedJobAid: "JA-04",
    title: "Keseragaman Kode Referensi Wilayah Antar-Bidang",
    prompt:
      "Bidang A di Dinas Pertanian memakai kode KEC-01, sedangkan Bidang B di dinas yang sama memakai nama teks Kec. Koto Baru pada tabel lahan sawah. Apakah dinas ini memenuhi syarat keseragaman kode wilayah satu instansi?",
    options: [
      {
        key: "A",
        label: "Tidak memenuhi, karena seluruh unit dalam satu instansi wajib memakai satu kode referensi wilayah yang seragam.",
      },
      {
        key: "B",
        label: "Memenuhi, asalkan kedua bidang masih berada di bawah satu Kepala Dinas yang sama.",
      },
      {
        key: "C",
        label: "Memenuhi, karena penulisan kode wilayah bebas sepanjang mudah dibaca staf.",
      },
    ],
    correctOptionKey: "A",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat. Seluruh unit dalam satu dinas wajib memakai satu kode referensi seragam sesuai kesepakatan Forum Satu Data (Kode Wilayah Kemendagri atau jembatan Wilkerstat di sig.bps.go.id).",
      "Unduh daftar master kode wilayah resmi dan wajibkan seluruh bidang menggunakan kode numerik baku yang sama.",
      "Bandingkan dua berkas dari bidang berbeda di dinas Anda: apakah penulisan nama dan kode kecamatannya sudah identik?",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Perbedaan format kode internal antar-bidang menggagalkan penggabungan data dan tidak memenuhi syarat keseragaman kode referensi satu instansi.",
      "Gunakan daftar kode wilayah resmi dan samakan kode Kemendagri-Wilkerstat lintas seluruh bidang.",
      "Cek dua berkas berbeda bidang di folder kerja dinas Anda: apakah masih ada singkatan lokal seperti KEC-01?",
    ),
  },
  {
    drillId: "H0-06",
    wave: "H0",
    moduleRef: "MOD-03",
    epssCodes: ["3.3.2", "4.1.4"],
    category: { workflow: "Kompromin", focus: "Privacy" },
    misconceptionTag: "M-10",
    linkedJobAid: "JA-06",
    title: "Risiko Tebakan Identitas Sel Kecil (n = 1) Tanpa Kolom Nama",
    prompt:
      "Dalam tabel terbuka Jumlah Kasus Kekerasan Terhadap Anak per Nagari/Kelurahan, terdapat Nagari Makmur dengan nilai sel n = 1, kolom jenis kelamin Perempuan, dan rentang usia 13-15 tahun. Tanpa kolom nama pun, mengapa tabel ini ditolak pada uji privasi?",
    options: [
      {
        key: "A",
        label: "Aman diterbitkan karena kolom Nama dan NIK sudah dihapus seluruhnya.",
      },
      {
        key: "B",
        label: "Berisiko membocorkan identitas secara tidak langsung: sel n = 1 ditambah jenis kelamin dan usia memungkinkan warga mengenali korban.",
      },
      {
        key: "C",
        label: "Ditolak hanya karena rentang usia 13-15 tahun tidak menggunakan angka Romawi.",
      },
    ],
    correctOptionKey: "B",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat. Di wilayah kecil, gabungan sel n = 1 dengan jenis kelamin dan rentang usia memungkinkan warga menebak identitas korban secara tidak langsung, yang dilarang UU 16/1997 Pasal 21 dan UU Perlindungan Data Pribadi.",
      "Gabungkan wilayah ke tingkat kecamatan atau lakukan penyamaran sel kecil (n <= 2) beserta sel pasangannya sebelum dirilis terbuka.",
      "Adakah tabel kasus sensitif per nagari atau desa di portal OPD Anda yang masih memuat angka sel bernilai 1 atau 2?",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Menghapus Nama dan NIK tidak cukup jika tabulasi silang tingkat nagari/kelurahan menyisakan sel n = 1 yang membuka peluang warga mengenali korban.",
      "Jalankan pemeriksaan privasi untuk menyamarkan sel n <= 2 atau menggabungkan rincian ke tingkat kecamatan sebelum rilis terbuka.",
      "Periksa tabel silang sensitif di bidang Anda hari ini: apakah masih ada sel kecil n = 1 atau n = 2 pada berkas terbuka?",
    ),
  },
  {
    drillId: "H0-07",
    wave: "H0",
    moduleRef: "MOD-04",
    epssCodes: ["2.4.1", "3.4.1"],
    category: { workflow: "Kompromin", focus: "Production" },
    misconceptionTag: "M-09",
    linkedJobAid: "JA-03",
    title: "Keselarasan Data dan Metadata Sebelum Rilis",
    prompt:
      "Data anggaran bantuan pangan yang sudah bersih CSV diunggah ke Portal Satu Data pada bulan Juni, namun dokumen Metadata Indikator (MS-Ind) yang tertaut masih memakai definisi proyeksi lama tahun lalu sehingga cakupan rumah tangga sasaran berbeda. Apa masalah utamanya?",
    options: [
      {
        key: "A",
        label: "Data dan metadata gagal disinkronkan sebelum rilis sehingga definisi di metadata menyesatkan pengguna atas angka terbaru.",
      },
      {
        key: "B",
        label: "Tidak ada masalah selama angka CSV berasal dari bendahara resmi.",
      },
      {
        key: "C",
        label: "Kesalahannya hanya karena metadata wajib diunggah dalam format video presentasi.",
      },
    ],
    correctOptionKey: "A",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat. Menerbitkan data tanpa menyamakan definisi dan cakupan pada metadata sebelum rilis membuat pembaca salah menafsirkan angka terbaru.",
      "Padankan rumus dan cakupan di MS-Var serta MS-Ind dengan kolom berkas CSV final tepat sebelum tayang di portal.",
      "Kapan terakhir kali staf Anda membuka dan mencocokkan isi MS-Var terhadap kolom aktual berkas Excel yang diunggah?",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Angka CSV yang bersih tetap cacat guna jika dokumen metadata yang tertaut masih memakai definisi lama yang tidak cocok dengan angkanya.",
      "Cocokkan definisi, rumus, dan cakupan wilayah pada MS-Var dan MS-Ind dengan tabel final sebelum rilis.",
      "Bandingkan satu file rilis terbaru OPD Anda dengan dokumen MS-Ind terkait: apakah cakupan sasarannya sudah identik?",
    ),
  },
  {
    drillId: "H0-08",
    wave: "H0",
    moduleRef: "MOD-04",
    epssCodes: ["2.3.2"],
    category: { workflow: "Lintas", focus: "Governance" },
    misconceptionTag: "M-13",
    linkedJobAid: "JA-07",
    title: "Batas Nilai Level 3 vs Level 4 pada Jadwal Rilis",
    prompt:
      "Dinas telah menerbitkan seluruh dataset tepat waktu sepanjang tahun berdasarkan jadwal rilis tahunan (ARC) yang diumumkan di situs Pemda, tetapi tidak pernah membuat berita acara evaluasi ketepatan waktu maupun perbaikan jadwal tahun depan. Level berapakah batas maksimal capaian tersebut?",
    options: [
      {
        key: "A",
        label: "Level 5, karena seluruh dataset sudah terbit tepat waktu sesuai jadwal.",
      },
      {
        key: "B",
        label: "Maksimal Level 3, karena naik ke Level 4 kualitas data mewajibkan evaluasi berkala minimal 1 kali setahun disertai berita acara.",
      },
      {
        key: "C",
        label: "Level 1, karena jadwal rilis harus dicetak di koran lokal setiap bulan.",
      },
    ],
    correctOptionKey: "B",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat. Penerbitan jadwal rilis dan pemantauan ketepatan waktu memenuhi Level 3; untuk mencapai Level 4 wajib ada evaluasi berkala minimal 1 (satu) kali dalam setahun disertai berita acara dan notulen kinerja rilis.",
      "Jadwalkan rapat evaluasi akhir tahun pada pekan kedua Desember dan arsipkan berita acara serta pembaruan jadwal tahun berikutnya.",
      "Sudahkah dinas Anda mempublikasikan jadwal rilis tahun berjalan sekaligus menjadwalkan tanggal evaluasi ketepatannya?",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Rilis tepat waktu tanpa bukti evaluasi berkala minimal 1 (satu) kali dalam setahun tertahan di Level 3 dan belum sah diklaim sebagai Level 4 atau Level 5.",
      "Lengkapi bundel bukti dengan undangan, daftar hadir, notulen evaluasi ketepatan rilis, dan pembaruan jadwal tahun berikutnya.",
      "Periksa folder bukti jadwal rilis dinas Anda: apakah sudah memuat berita acara evaluasi ketepatan rilis tahun lalu?",
    ),
  },
  {
    drillId: "H0-09",
    wave: "H0",
    moduleRef: "MOD-05",
    epssCodes: ["2.2.1", "3.1.2"],
    category: { workflow: "Survei", focus: "Production" },
    misconceptionTag: "M-04",
    linkedJobAid: "JA-01",
    title: "Sampel Kebetulan di Pintu Pasar & Klaim Margin of Error",
    prompt:
      "Survei persepsi pedagang pasar dilakukan dengan mewawancarai 120 pedagang yang bersedia diwawancara di pintu masuk 2 pasar terbesar. Laporan menuliskan: Margin of error Kabupaten = +-3% pada tingkat kepercayaan 95%. Mengapa klaim ini keliru secara ilmiah?",
    options: [
      {
        key: "A",
        label: "Rumus Standard Error dan Margin of Error hanya sah untuk sampel acak dari daftar populasi utuh; wawancara pintu masuk hanya gambaran indikatif.",
      },
      {
        key: "B",
        label: "Karena jumlah responden kurang dari 150 orang sehingga batas kesalahannya otomatis menjadi 10%.",
      },
      {
        key: "C",
        label: "Tidak keliru selama tingkat kepercayaannya ditulis 95%.",
      },
    ],
    correctOptionKey: "A",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat. Rumus Standard Error dan Margin of Error secara matematis hanya sah bila responden ditarik secara acak terukur dari daftar populasi utuh; wawancara sukarela di pintu pasar hanya bersifat indikatif.",
      "Susun daftar kios resmi sebagai daftar populasi dan terapkan penarikan sampel acak jika ingin memperkirakan angka tingkat kabupaten.",
      "Periksa laporan survei dinas Anda tahun lalu: apakah responden benar-benar ditarik secara acak dari daftar populasi?",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Wawancara sukarela di pintu masuk pasar bukan sampel acak terukur, sehingga penghitungan Margin of Error +-3% tidak sah secara statistik dan wajib dijelaskan keterbatasannya di metadata.",
      "Tinjau ulang cara penarikan sampel serta konsultasikan melalui alur ROMANTIK sebelum turun lapangan.",
      "Cek rancangan survei aktif di bidang Anda: apakah daftar populasi dan cara pemilihan acaknya sudah tertulis jelas?",
    ),
  },
  {
    drillId: "H0-10",
    wave: "H0",
    moduleRef: "MOD-05",
    epssCodes: ["5.3.3"],
    category: { workflow: "Survei", focus: "Governance" },
    misconceptionTag: "M-13",
    linkedJobAid: "JA-07",
    title: "Lima Syarat Wajib Pemanfaatan Big Data",
    prompt:
      "Seorang analis IT OPD membuat program pengambilan data lowongan kerja daring dan melampirkan skrip Python beserta tangkapan layar grafik internal sebagai bukti Level 4 pemanfaatan Big Data. Mengapa klaim tersebut ditolak tim penilai?",
    options: [
      {
        key: "A",
        label: "Karena pengambilan data daring wajib memakai bahasa R, bukan Python.",
      },
      {
        key: "B",
        label: "Karena pemanfaatan Big Data menuntut 5 syarat sekaligus (kebijakan resmi, SOP metodologi, tim khusus, laporan uji kualitas, dan rilis publik), bukan sekadar skrip internal.",
      },
      {
        key: "C",
        label: "Karena pengolahan Big Data hanya boleh dikerjakan oleh Diskominfo provinsi.",
      },
    ],
    correctOptionKey: "B",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat. Klaim matang pada pemanfaatan Big Data menuntut 5 syarat sekaligus: kebijakan resmi, SOP metodologi, tim khusus, laporan evaluasi kualitas atau pengendalian bias, dan produk statistik yang diterbitkan untuk publik.",
      "Lengkapi seluruh dokumen dari kebijakan, laporan uji bias, hingga rilis publik sebelum mengajukan klaim Level 3 ke atas di SIMBATIK.",
      "Apakah inisiatif pemanfaatan data modern di Pemda Anda sudah memiliki dokumen SOP metodologi dan laporan uji kualitas tertulis?",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Skrip dan grafik internal saja tidak memenuhi 5 syarat wajib kematangan Big Data sehingga diturunkan nilainya oleh tim penilai.",
      "Pastikan kelima syarat Big Data tersedia lengkap sebelum mengklaim Level 3 ke atas, atau dahulukan pembenahan data rutin OPD.",
      "Cek folder bukti inovasi data OPD Anda: syarat mana di antara 5 pilar Big Data yang belum terdokumentasi?",
    ),
  },
  {
    drillId: "H0-11",
    wave: "H0",
    moduleRef: "MOD-06",
    epssCodes: ["4.2.1", "4.3.1"],
    category: { workflow: "Lintas", focus: "Governance" },
    misconceptionTag: "M-13",
    linkedJobAid: "JA-07",
    title: "Bukti Kolaborasi Nyata Tim Kerja Daerah",
    prompt:
      "Saat pemeriksaan internal SIMBATIK, seorang tim daerah mengunggah SK Tim Pengelola Satu Data Kabupaten yang diteken Bupati tahun lalu untuk membuktikan kerja sama pada dua kegiatan tuntas yang dievaluasi. Mengapa tim penilai masih berpeluang menurunkan nilai ke Level 2?",
    options: [
      {
        key: "A",
        label: "Karena SK saja tanpa bukti pelaksanaan kerja sama nyata pada kegiatan (jadwal bersama, notulen rancangan, laporan pelaksanaan) tidak membuktikan tim bekerja.",
      },
      {
        key: "B",
        label: "Karena SK Bupati wajib diperbarui setiap triwulan meskipun susunan tim tidak berubah.",
      },
      {
        key: "C",
        label: "Karena kerja sama penyelenggaraan data tidak memerlukan SK, cukup foto rapat daring.",
      },
    ],
    correctOptionKey: "A",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat. SK kolektif tanpa bukti pelaksanaan kolaborasi nyata pada dua kegiatan tuntas terpilih tidak cukup membuktikan Level 3 atau Level 4.",
      "Lengkapi tiap SK dengan bundel 3 lapis bukti: SK atau aturan, undangan/notulen/daftar hadir rapat kerja, serta hasil nyata pelaksanaan kegiatan.",
      "Periksa folder bukti kolaborasi di OPD Anda: apakah baru berisi dokumen SK tanpa notulen pelaksanaan kerja sama?",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Ketiadaan bukti pelaksanaan nyata di kegiatan statistik tuntas membuat tim penilai menurunkan nilai ke Level 2 meskipun SK Bupati sudah diunggah.",
      "Susun bundel 3 lapis bukti per aspek sebelum pengisian akhir di SIMBATIK.",
      "Cek dokumen kerja sama kegiatan tahun lalu di unit Anda: sudahkah notulen rapat lintas bidang terarsip bersama SK?",
    ),
  },
  {
    drillId: "H0-12",
    wave: "H0",
    moduleRef: "MOD-06",
    epssCodes: ["4.3.4"],
    category: { workflow: "Lintas", focus: "Governance" },
    misconceptionTag: "M-13",
    linkedJobAid: "JA-07",
    title: "Aturan Memilih 2 Kegiatan Unggulan & Ambang IPS 2,60",
    prompt:
      "Kabupaten S memperoleh nilai IPS 2,42 (Cukup) tahun lalu. Dalam pemilihan 2 kegiatan statistik sektoral untuk penilaian tahun ini, apakah keduanya boleh langsung dipilih dari satu dinas yang paling rapi saja tanpa mengecek aturan PerBPS 3/2022?",
    options: [
      {
        key: "A",
        label: "Boleh sepenuhnya tanpa pemeriksaan karena nilai IPS 2,42 bebas memilih kegiatan apa saja termasuk yang belum selesai.",
      },
      {
        key: "B",
        label: "Tim penilai daerah wajib memastikan aturan PerBPS 3/2022: kegiatan harus tuntas 1 sampai 2 tahun lalu, lengkap bukti produksi dan ROMANTIK, serta mematuhi ketentuan rentang skor < 2,60 vs >= 2,60.",
      },
      {
        key: "C",
        label: "Tidak boleh ada kegiatan kompilasi administrasi, wajib semuanya survei lapangan tahun berjalan.",
      },
    ],
    correctOptionKey: "B",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat. Tim daerah wajib mematuhi aturan PerBPS 3/2022 dan pedoman tahun berjalan: kegiatan harus tuntas sampai publikasi dalam rentang 1 sampai 2 tahun terakhir, lengkap bukti proses hingga ROMANTIK, serta selaras aturan nilai IPS < 2,60 vs >= 2,60.",
      "Gunakan daftar kriteria pemilihan kegiatan bersama Pembina Data BPS sebelum mengunci dua kegiatan unggulan di SIMBATIK.",
      "Sudahkah tim penilai daerah Anda menyiapkan 2 kegiatan cadangan yang tuntas seandainya 1 kegiatan utama kurang lengkap buktinya?",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Pemilihan 2 kegiatan penilaian terikat aturan PerBPS 3/2022 (harus tuntas publikasi 1 sampai 2 tahun lalu, lengkap bukti lintas tahap, serta sesuai ketentuan nilai IPS < 2,60 vs >= 2,60).",
      "Verifikasi setiap kandidat kegiatan tuntas dan konsultasikan dengan Pembina Data BPS sebelum penguncian.",
      "Cek daftar kandidat kegiatan penilaian daerah Anda: apakah seluruhnya sudah tuntas sampai publikasi pada 1 atau 2 tahun lalu?",
    ),
  },

  // ==================== WAVE 2: HARI +7 (4 DRILLS) ====================
  {
    drillId: "H7-01",
    wave: "H7",
    moduleRef: "MOD-01",
    epssCodes: ["1.1.1"],
    category: { workflow: "Kompromin", focus: "Production" },
    misconceptionTag: "M-01",
    linkedJobAid: "JA-02",
    title: "5 Komponen Standar Data Tanpa Mencampur Ukuran & Satuan",
    prompt:
      "Anda diminta membuat draf indikator baru Persentase Koperasi Aktif yang Melaksanakan Rapat Anggota Tahunan. Pasangan komponen Ukuran dan Satuan mana yang tepat sesuai PerBPS 4/2020?",
    options: [
      {
        key: "A",
        label: "Ukuran: Persen (%); Satuan: Persentase koperasi aktif.",
      },
      {
        key: "B",
        label: "Ukuran: Persentase; Satuan: Persen (%), terpisah jelas dari Konsep, Definisi, dan Klasifikasi Jenis Koperasi serta Kecamatan.",
      },
      {
        key: "C",
        label: "Ukuran dan Satuan digabung menjadi satu kolom bertuliskan % Koperasi.",
      },
    ],
    correctOptionKey: "B",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat. Memisahkan Ukuran (Persentase atau Jumlah) dari Satuan (Persen atau Unit) melengkapi 5 komponen wajib Standar Data Statistik sesuai PerBPS 4/2020.",
      "Salin pola 5 baris Standar Data ini pada satu indikator aktif di OPD Anda hari ini.",
      "Cek satu formulir Standar Data dinas Anda hari ini: apakah kolom Ukuran dan Satuan masih tertukar?",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Ukuran menyatakan besaran seperti Persentase atau Jumlah, sedangkan Satuan menyatakan unit ukur seperti Persen (%) atau Unit; mencampur keduanya melanggar PerBPS 4/2020.",
      "Pisahkan Konsep, Definisi, Klasifikasi, Ukuran, dan Satuan secara tegas pada formulir Standar Data.",
      "Tinjau kembali satu draf Standar Data bidang Anda minggu ini: apakah Ukuran dan Satuan sudah menempati kolom terpisah?",
    ),
  },
  {
    drillId: "H7-02",
    wave: "H7",
    moduleRef: "MOD-01",
    epssCodes: ["5.2.1"],
    category: { workflow: "Kompromin", focus: "Governance" },
    misconceptionTag: "M-04",
    linkedJobAid: "JA-01",
    title: "Manfaat ROMANTIK untuk Kegiatan Rekap Administrasi",
    prompt:
      "Mengapa dinas yang seluruh kegiatannya hanya kompilasi administrasi (Kompromin) tetap disarankan mendaftar ke ROMANTIK, padahal PP 51/1999 Pasal 26 mewajibkan rekomendasi secara hukum untuk survei?",
    options: [
      {
        key: "A",
        label: "Karena pendaftaran sukarela ke ROMANTIK memberi pendampingan metode dari BPS sekaligus menjadi bukti tata kelola kegiatan statistik sektoral yang sah.",
      },
      {
        key: "B",
        label: "Karena seluruh berkas rekap administrasi akan otomatis berubah menjadi survei sampel nasional.",
      },
      {
        key: "C",
        label: "Agar dinas tidak perlu lagi menyusun metadata maupun Standar Data Statistik.",
      },
    ],
    correctOptionKey: "A",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat. Meski kewajiban hukum ketat menyasar survei lapangan, mendaftarkan rekap administrasi strategis ke ROMANTIK selaras dengan PP 18/2016 untuk memperoleh pendampingan metode serta bukti tata kelola yang diakui saat evaluasi.",
      "Catat status pengajuan ROMANTIK untuk daftar kegiatan rekap administrasi strategis dinas tahun berjalan.",
      "Adakah kegiatan rekap utama OPD Anda di Daftar Data tahun ini yang belum didaftarkan di romantik.bps.go.id?",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Pendaftaran ROMANTIK untuk rekap administrasi tidak menghapus kewajiban Standar Data atau mengubah jenis kegiatan, melainkan memberi pendampingan metode sekaligus mengamankan bukti tata kelola.",
      "Catat status ROMANTIK untuk kegiatan rekap unggulan OPD Anda agar bukti dukung evaluasi lengkap.",
      "Periksa Daftar Data tahun ini di unit Anda: kegiatan rekap prioritas mana yang belum diajukan ke ROMANTIK?",
    ),
  },
  {
    drillId: "H7-03",
    wave: "H7",
    moduleRef: "MOD-02",
    epssCodes: ["1.3.1"],
    category: { workflow: "Kompromin", focus: "Production" },
    misconceptionTag: "M-07",
    linkedJobAid: "JA-04",
    title: "Tiga Kesalahan Bentuk Excel Penolak Unggah CSV",
    prompt:
      "Manakah kombinasi 3 kesalahan bentuk Excel paling umum yang menyebabkan berkas XLSX ditolak sistem Portal Satu Data walau angkanya sudah benar?",
    options: [
      {
        key: "A",
        label: "Memakai huruf Arial, ukuran font 11 pt, dan menyimpan berkas di folder lokal.",
      },
      {
        key: "B",
        label: "Sel digabung (merged cells), baris subtotal sisipan di tengah tabel, dan pencampuran angka plus satuan dalam satu sel (misal 14 ton).",
      },
      {
        key: "C",
        label: "Memakai nama file huruf kecil dan memisahkan kolom angka dari kolom satuan.",
      },
    ],
    correctOptionKey: "B",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat. Sel digabung, baris subtotal sisipan di badan tabel, dan dua informasi dalam satu sel membuat sistem Portal Satu Data membaca kolom sebagai teks rusak.",
      "Terapkan pemeriksaan cepat tabel rapi sebelum mengekspor lembar kerja Excel ke format CSV standar.",
      "Coba simpan satu sheet laporan dinas Anda menjadi format CSV hari ini: apakah seluruh baris dan kolomnya tetap sejajar rapi?",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Penolakan mesin portal bukan soal jenis huruf, melainkan struktur non-atomik: sel digabung, baris subtotal sisipan, serta teks satuan atau wilayah yang dicampur dalam satu sel.",
      "Bersihkan lembar kerja memakai 5 aturan tabel rapi sebelum mengonversi berkas ke CSV.",
      "Buka satu rekap Excel terakhir dinas Anda: apakah masih ada angka yang ditulis bersama teks satuan di sel yang sama?",
    ),
  },
  {
    drillId: "H7-04",
    wave: "H7",
    moduleRef: "MOD-02",
    epssCodes: ["2.2.1", "2.5.1"],
    category: { workflow: "Kompromin", focus: "Production" },
    misconceptionTag: "M-06",
    linkedJobAid: "JA-05",
    title: "Aturan Kolom Status Unit & Larangan Angka 0 untuk Belum Lapor",
    prompt:
      "Jika sebuah nagari atau sekolah hingga batas waktu H+3 belum mengirimkan laporan, apa yang wajib diisi pada kolom status_unit dan kolom angkanya saat pemeriksaan kelengkapan?",
    options: [
      {
        key: "A",
        label: "Isi status_unit dengan BELUM_LAPOR atau SUSULAN dan biarkan sel angkanya kosong (NA/NULL), bukan angka 0.",
      },
      {
        key: "B",
        label: "Isi angka 0 pada kolom nilai agar rumus penjumlahan Excel berjalan tanpa pesan error.",
      },
      {
        key: "C",
        label: "Hapus baris nagari tersebut dari tabel target agar persentase kelengkapan terlihat 100%.",
      },
    ],
    correctOptionKey: "A",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat. Angka 0 bermakna peristiwa benar-benar terjadi nol kali setelah dicek (nol riil). Mencampur nol riil dengan unit belum melapor memalsukan rata-rata serta tren penurunan.",
      "Aktifkan catatan daftar seluruh unit target sebelum menjumlahkan kolom capaian.",
      "Cek rekap bulan lalu di bidang Anda: berapa angka 0 yang sebenarnya belum pernah dikonfirmasi apakah memang nihil?",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Mengisi angka 0 atau menghapus baris unit belum melapor menciptakan nol palsu serta bias pembagi yang merusak keakuratan dan keterbandingan data.",
      "Gunakan pemisahan kolom status_unit = BELUM_LAPOR/SUSULAN dan sel nilai NA pada templat pelacakan unit.",
      "Periksa templat rekap unit pelapor di dinas Anda: kolom mana yang menandai status keterlambatan tanpa menimpa angka dengan 0?",
    ),
  },

  // ==================== WAVE 3: HARI +21 (4 DRILLS) ====================
  {
    drillId: "H21-01",
    wave: "H21",
    moduleRef: "MOD-03",
    epssCodes: ["1.4.1", "2.5.1", "4.3.2"],
    category: { workflow: "Kompromin", focus: "Production" },
    misconceptionTag: "M-08",
    linkedJobAid: "JA-04",
    title: "Pemekaran Wilayah & Jembatan Kode Kemendagri-Wilkerstat",
    prompt:
      "Dinas Anda memiliki data tingkat nagari/desa, namun tahun lalu 2 nagari induk baru saja dimekarkan sehingga kode lama tidak cocok dengan peta Wilkerstat BPS maupun Kemendagri. Apa langkah resmi yang harus dilakukan?",
    options: [
      {
        key: "A",
        label: "Membuat kode lokal sementara seperti NAGARI-BARU-01 di internal bidang hingga tahun depan.",
      },
      {
        key: "B",
        label: "Menggunakan kode Kemendagri terbaru tervalidasi jembatan Wilkerstat di sig.bps.go.id, mencatat kesepadanan antar-tahun, dan melaporkan konflik kode ke Forum Satu Data.",
      },
      {
        key: "C",
        label: "Menghapus 2 nagari pemekaran dari tabel agar kode lama tetap utuh.",
      },
    ],
    correctOptionKey: "B",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat. Dilarang mengarang kode pemekaran sendiri. Gunakan kode Kemendagri terbaru lewat jembatan Wilkerstat di sig.bps.go.id, catat kesepadanan historisnya, dan bawa konflik kode ke Forum Satu Data.",
      "Lakukan pengecekan master kode wilayah dan catat kesepadanan pemekaran di keterangan seri waktu.",
      "Adakah nagari atau desa pemekaran di kabupaten Anda yang masih memakai kode lama atau kode lokal pada portal OPD?",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Mengarang kode lokal atau menghapus wilayah pemekaran merusak penggabungan data wilayah dan memutus keterbandingan angka antar-tahun.",
      "Cocokkan kode wilayah lewat sig.bps.go.id dan selesaikan pembaruannya melalui mekanisme Forum Satu Data.",
      "Cek daftar kode wilayah di portal kerja OPD Anda: apakah seluruh wilayah hasil pemekaran sudah memakai kode Kemendagri resmi?",
    ),
  },
  {
    drillId: "H21-02",
    wave: "H21",
    moduleRef: "MOD-03",
    epssCodes: ["3.3.2", "4.1.4"],
    category: { workflow: "Kompromin", focus: "Privacy" },
    misconceptionTag: "M-10",
    linkedJobAid: "JA-06",
    title: "Risiko Tebakan Identitas pada Tabel Silang (n = 1)",
    prompt:
      "Anda menemukan berkas rekap penerima beasiswa prestasi mahasiswa miskin yang hanya mencantumkan kolom: Kecamatan | Asal SMA | Jenis Disabilitas | Jumlah = 1. Apakah berkas ini aman diterbitkan terbuka karena kolom Nama dan NIK sudah dihapus?",
    options: [
      {
        key: "A",
        label: "Aman, karena tidak memuat Nama dan NIK sehingga bukan data pribadi.",
      },
      {
        key: "B",
        label: "Tidak aman, karena kombinasi Kecamatan, Asal SMA, dan Jenis Disabilitas pada sel n = 1 memungkinkan orang sekitar mengenali penerimanya.",
      },
      {
        key: "C",
        label: "Aman, asalkan berkas disimpan dalam format PDF terkunci.",
      },
    ],
    correctOptionKey: "B",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat. Menghapus Nama dan NIK tidak cukup apabila gabungan variabel pembeda (Kecamatan, Asal SMA, Jenis Disabilitas) menghasilkan sel n = 1 yang memungkinkan warga mengenali individu secara tidak langsung.",
      "Gabungkan kategori atau wilayah yang terlalu rinci, atau lakukan penyamaran sel untuk jumlah kecil n <= 2 sebelum terbit terbuka.",
      "Cek semua tabel silang publik di instansi Anda yang masih memuat sel bernilai 1 atau 2.",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Sel kecil n = 1 hasil persilangan Kecamatan, Asal SMA, dan Jenis Disabilitas tetap berisiko membocorkan identitas individu secara tidak langsung dan melanggar kerahasiaan data.",
      "Sederhanakan kategori atau samarkan sel n <= 2 sebelum berkas dirilis terbuka ke portal.",
      "Tinjau kembali tabel rincian penerima bantuan di dinas Anda: apakah sel kecil n = 1 sudah digabungkan atau disamarkan?",
    ),
  },
  {
    drillId: "H21-03",
    wave: "H21",
    moduleRef: "MOD-02",
    epssCodes: ["2.2.1", "3.2.1"],
    category: { workflow: "Kompromin", focus: "Production" },
    misconceptionTag: "M-14",
    linkedJobAid: "JA-05",
    title: "Aturan Benar Lampu Merah Gate 1 (Ralat Salah Cetak Modul Lama)",
    prompt:
      "Seorang peserta membaca cetakan modul PDF lama dan beranggapan bahwa status Lampu Merah pada pemeriksaan awal (Gate 1) berarti kegiatan sesuai jadwal dan siap lanjut tanpa eskalasi. Bagaimana Anda meluruskan kekeliruan ini?",
    options: [
      {
        key: "A",
        label: "Membenarkan isi PDF lama karena seluruh cetakan modul tidak pernah mengandung salah salin-tempel.",
      },
      {
        key: "B",
        label: "Meluruskan bahwa teks di PDF lama itu salah cetak: Lampu Merah wajib menghentikan atau menahan proses pengumpulan sementara dan eskalasi ke Sign-off Person.",
      },
      {
        key: "C",
        label: "Mengganti Lampu Merah menjadi kuning agar pengumpulan tetap berjalan tanpa persetujuan pimpinan.",
      },
    ],
    correctOptionKey: "B",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat. Teks pada cetakan modul lama merupakan ralat salah salin-tempel. Kaidah kendali mutu mewajibkan Lampu Merah: hentikan atau tahan proses pengumpulan sementara dan eskalasi kepada Sign-off Person untuk perbaikan.",
      "Selalu gunakan panduan Gate 1 versi bersih agar tim tidak terjebak salah cetak modul lama.",
      "Tentukan hari ini siapa Sign-off Person di unit Anda yang berwenang menahan pengumpulan jika templat ditemukan rusak.",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Anggapan bahwa Lampu Merah aman berasal dari salah cetak modul lama; aturan kendali mutu yang sah mewajibkan menahan atau hentikan pengumpulan sementara dan eskalasi ke Sign-off Person.",
      "Gunakan panduan Gate 1 versi bersih yang sudah meluruskan salah cetak modul lama.",
      "Pastikan prosedur eskalasi kepada Sign-off Person di unit Anda tertulis jelas ketika ambang risiko Gate 1 terlampaui.",
    ),
  },
  {
    drillId: "H21-04",
    wave: "H21",
    moduleRef: "MOD-04",
    epssCodes: ["2.2.1", "2.3.2", "2.5.1"],
    category: { workflow: "Kompromin", focus: "Governance" },
    misconceptionTag: "M-15",
    linkedJobAid: "JA-05",
    title: "SOP Revisi Data Terbuka vs Menimpa File Diam-Diam",
    prompt:
      "Setelah data luas tanam triwulan I terbit di Portal Satu Data, Kecamatan Barat menemukan salah ketik satuan (hektare tertulis are, selisih 100 kali lipat). Apa dua langkah wajib sesuai prosedur revisi data?",
    options: [
      {
        key: "A",
        label: "Menimpa berkas lama diam-diam di Portal Satu Data tanpa catatan agar publik tidak mengetahui kekeliruan satuan.",
      },
      {
        key: "B",
        label: "Menerapkan SOP Revisi Data terbuka (unggah versi revisi dengan tanggal, indikator berubah, alasan teknis) serta mengumumkan ralat lewat saluran resmi.",
      },
      {
        key: "C",
        label: "Membiarkan angka salah hingga tahun depan supaya seri waktu tidak berubah.",
      },
    ],
    correctOptionKey: "B",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat. Menimpa file diam-diam merusak kepercayaan pembaca; revisi wajib mencatat tanggal, baris atau indikator berubah, alasan teknis, dan diumumkan lewat saluran resmi portal.",
      "Isi dan lampirkan catatan revisi data satu halaman setiap kali ada koreksi angka pasca-rilis.",
      "Di mana riwayat koreksi atau ralat angka disimpan pada folder kerja dinas Anda selama ini?",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Mengganti berkas diam-diam atau membiarkan selisih 100 kali lipat merusak keakuratan, memutus keterbandingan data, dan meruntuhkan kepercayaan pengguna.",
      "Terapkan SOP Revisi Data dengan catatan perubahan terbuka dan pengumuman ralat pada portal.",
      "Periksa apakah unit Anda sudah memiliki log catatan revisi terbuka untuk dataset yang pernah diralat?",
    ),
  },

  // ==================== WAVE 4: HARI +60 (4 DRILLS) ====================
  {
    drillId: "H60-01",
    wave: "H60",
    moduleRef: "MOD-04",
    epssCodes: ["1.2.1", "6.1.1"],
    category: { workflow: "Lintas", focus: "Production" },
    misconceptionTag: "M-09",
    linkedJobAid: "JA-03",
    title: "Metadata dari Tahap Desain & Risiko Gagal Sinkronisasi",
    prompt:
      "Mengapa pengisian Metadata Variabel (MS-Var) dan Indikator (MS-Ind) yang dilakukan tergesa-gesa sekaligus pada akhir bulan Desember (setelah data terbit) sering gagal memperbaiki skor meskipun file metadata ikut diunggah?",
    options: [
      {
        key: "A",
        label: "Karena metadata mengawal sejak tahap rancangan hingga sebelum rilis; pengisian belakangan memicu ketidakcocokan rumus dengan angka terbit dan rawan hilang saat staf mutasi.",
      },
      {
        key: "B",
        label: "Karena MS-Var hanya berlaku untuk kegiatan survei kuesioner kertas.",
      },
      {
        key: "C",
        label: "Karena dokumen metadata tidak boleh diperbarui setelah bulan Januari.",
      },
    ],
    correctOptionKey: "A",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat. Metadata mengawal proses sejak tahap perancangan hingga pra-rilis. Pengisian di ujung tahun sering tidak cocok dengan kolom angka yang sudah terbit dan gagal menjaga ingatan kerja saat staf mutasi.",
      "Susun draf metadata sejak tahap awal lalu cocokan ulang tepat sebelum data dirilis ke Portal Satu Data.",
      "Jika Anda pindah tugas besok pagi, dapatkah pengganti Anda menghitung ulang 100% angka indikator unggulan dinas hanya dengan membaca MS-Var dan MS-Ind yang ada?",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Menyusun metadata di ujung Desember membuat definisi dan rumus sering bertabrakan dengan berkas yang sudah terlanjur terbit serta tidak melindungi memori kerja bila staf berganti.",
      "Terapkan pengisian draf metadata sejak tahap perencanaan dan periksa kesesuaiannya sebelum rilis.",
      "Periksa satu dataset unggulan dinas Anda: apakah isi MS-Var sudah cukup jelas untuk dipakai staf baru pasca-mutasi?",
    ),
  },
  {
    drillId: "H60-02",
    wave: "H60",
    moduleRef: "MOD-06",
    epssCodes: ["2.2.1", "2.3.2"],
    category: { workflow: "Lintas", focus: "Governance" },
    misconceptionTag: "M-13",
    linkedJobAid: "JA-07",
    title: "Syarat Mutlak Level 4 & Level 5 Kualitas Data (Reviu Tahunan)",
    prompt:
      "Untuk mencapai Level 4 lalu Level 5 pada aspek Kualitas Data dalam penilaian daerah, pasangan jadwal dan dokumen bukti apa yang mutlak wajib tersedia?",
    options: [
      {
        key: "A",
        label: "Foto rapat koordinasi mingguan staf tanpa notulen atau agenda evaluasi indikator.",
      },
      {
        key: "B",
        label: "Dokumentasi reviu dan evaluasi formal minimal 1 (satu) kali dalam setahun (undangan, daftar hadir, notulen, berita acara untuk Level 4) diikuti bukti tindak lanjut perbaikan (Level 5).",
      },
      {
        key: "C",
        label: "Surat pernyataan komitmen kepala bidang tanpa jadwal dan laporan evaluasi.",
      },
    ],
    correctOptionKey: "B",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat. Rubrik kualitas data mensyaratkan dokumentasi reviu dan evaluasi minimal 1 (satu) kali dalam setahun (undangan, daftar hadir, notulen, berita acara, laporan evaluasi untuk Level 4), diikuti bukti nyata perbaikan atau pemutakhiran (Level 5).",
      "Masukkan jadwal rapat evaluasi tahunan ke kalender kerja tetap dan siapkan templat berita acaranya.",
      "Sudahkah tanggal rapat reviu tahunan kualitas data dicantumkan di kalender kerja tahunan sekretariat OPD Anda?",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Foto rapat rutin atau surat pernyataan tanpa dokumentasi reviu dan evaluasi minimal 1 (satu) kali dalam setahun serta tindak lanjut pemutakhiran akan diturunkan tim penilai dari Level 4 atau 5 ke Level 3.",
      "Siapkan bundel bukti evaluasi tahunan yang lengkap agar Level 4 dan bukti perbaikan Level 5 sah terverifikasi.",
      "Cek kalender kegiatan sekretariat OPD Anda tahun ini: kapan jadwal resmi reviu tahunan indikator kualitas data dilaksanakan?",
    ),
  },
  {
    drillId: "H60-03",
    wave: "H60",
    moduleRef: "MOD-06",
    epssCodes: ["4.2.1", "4.2.2"],
    category: { workflow: "Lintas", focus: "Governance" },
    misconceptionTag: "M-13",
    linkedJobAid: "JA-07",
    title: "Beda Penilaian SDM Statistik vs Pengelolaan Data (DAMA)",
    prompt:
      "Diskominfo menugaskan 2 staf TI ahli jaringan dan keamanan server, namun dinas teknis belum memiliki JF Statistisi maupun pemetaan pelatihan 8 keahlian manajemen data (DAMA). Bagaimana keterpisahan penilaian antara keduanya?",
    options: [
      {
        key: "A",
        label: "Keduanya sama sehingga keberadaan 2 staf TI jaringan otomatis memenuhi nilai maksimal untuk SDM statistik dan manajemen data.",
      },
      {
        key: "B",
        label: "Satu bagian menilai SDM terlatih/JF bidang statistik (termasuk pelacakan mutasi), sedangkan bagian lain menilai kecukupan keahlian manajemen data pada 8 area DAMA secara terpisah.",
      },
      {
        key: "C",
        label: "Pemetaan manajemen data DAMA hanya menilai penguasaan Microsoft Excel dasar bagi staf administrasi.",
      },
    ],
    correctOptionKey: "B",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat. Penilaian kapasitas SDM memisahkan pemenuhan SDM statistik (JF Statistisi sesuai PermenPANRB 12/2022, sertifikat diklat statistik, pelacakan mutasi) dari pemenuhan kompetensi 8 area pengelolaan data DAMA.",
      "Isi kedua peta kompetensi SDM tersebut secara terpisah dan rencanakan usulan formasi JF Statistisi atau pelatihan terstruktur.",
      "Area mana di antara 8 keahlian pengelolaan data DAMA yang paling belum terisi di tim TI atau Walidata daerah Anda?",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Memiliki staf TI jaringan saja tidak otomatis memenuhi kebutuhan SDM statistik maupun cakupan lengkap 8 area manajemen data DAMA.",
      "Petakan sertifikat pelatihan statistik dan 8 area keahlian data DAMA dalam dua daftar terpisah.",
      "Periksa daftar kompetensi tim data daerah Anda: bidang mana yang masih kosong pada SDM statistik dan 8 area DAMA?",
    ),
  },
  {
    drillId: "H60-04",
    wave: "H60",
    moduleRef: "MOD-06",
    epssCodes: ["5.1.3"],
    category: { workflow: "Lintas", focus: "Governance" },
    misconceptionTag: "M-13",
    linkedJobAid: "JA-07",
    title: "Syarat Fasilitas Layanan Data & Survei Kepuasan Pengguna",
    prompt:
      "Sebuah dinas mengklaim Level 3 pada literasi dan pelayanan data karena rutin memasang poster statistik bulanan di Instagram, namun nilainya diturunkan tim penilai ke Level 2. Apa syarat layanan yang paling sering dilupakan?",
    options: [
      {
        key: "A",
        label: "Belum tersedianya fasilitas pelayanan data statistik yang memiliki prosedur atau SOP akses jelas serta pengukuran survei kepuasan pengguna.",
      },
      {
        key: "B",
        label: "Karena poster statistik wajib diunggah di TikTok dan bukan Instagram.",
      },
      {
        key: "C",
        label: "Karena dinas dilarang mempublikasikan infografis statistik di media sosial.",
      },
    ],
    correctOptionKey: "A",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat. Layanan data mewajibkan bukan sekadar kegiatan sosialisasi atau poster infografis, melainkan kanal pelayanan permintaan data dengan prosedur akses yang jelas dan survei kepuasan pengguna disertai evaluasi berkala.",
      "Cantumkan tautan kanal permintaan data beserta formulir umpan balik ringkas di halaman Portal Satu Data.",
      "Jika warga atau mahasiswa ingin meminta klarifikasi tabel data dinas Anda hari ini, lewat kanal resmi mana ia melapor dan bagaimana kepuasannya dicatat?",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Poster media sosial saja tanpa prosedur layanan permintaan data dan instrumen survei kepuasan pengguna membuat nilai pelayanan data tertahan di Level 2.",
      "Lengkapi fasilitas kanal permintaan data, SOP layanan, dan formulir survei kepuasan pengguna di portal.",
      "Cek halaman portal data OPD Anda hari ini: apakah tautan pengajuan permintaan data dan formulir kepuasan pengguna sudah tersedia?",
    ),
  },
];

// Validate every drill feedback payload and Gate 1 advisory on module load
for (const drill of SPACED_DRILLS) {
  assertValidFeedbackPayload(drill.correctFeedback);
  assertValidFeedbackPayload(drill.incorrectFeedback);
  if (drill.drillId === "H21-03") {
    const gateCheck = validateGate1Advisory(drill.correctFeedback.task_correction_ft);
    if (!gateCheck.ok) {
      throw new Error(`H21-03 Gate 1 advisory violation: ${gateCheck.errors.join(" ")}`);
    }
  }
}

export function getSpacedDrillById(
  drillId: string,
): SpacedRetrievalDrill | undefined {
  return SPACED_DRILLS.find((drill) => drill.drillId === drillId);
}

function interleaveWaveDrills(
  drills: readonly SpacedRetrievalDrill[],
  prioritizedSet: ReadonlySet<string>,
): SpacedRetrievalDrill[] {
  const ordered: SpacedRetrievalDrill[] = [];
  const pool = [...drills];

  while (pool.length > 0) {
    const prev = ordered[ordered.length - 1];
    let bestIdx = -1;
    let bestScore = -1;

    for (let i = 0; i < pool.length; i += 1) {
      const candidate = pool[i];
      let score = 0;

      if (prioritizedSet.has(candidate.misconceptionTag)) {
        score += 100;
      }

      if (prev) {
        if (candidate.category.workflow !== prev.category.workflow) {
          score += 20;
        }
        if (candidate.category.focus !== prev.category.focus) {
          score += 15;
        }
        if (candidate.misconceptionTag !== prev.misconceptionTag) {
          score += 5;
        }
      }

      if (score > bestScore) {
        bestScore = score;
        bestIdx = i;
      }
    }

    const picked = pool.splice(bestIdx >= 0 ? bestIdx : 0, 1)[0];
    if (picked) {
      ordered.push(picked);
    }
  }

  return ordered;
}

/**
 * Builds the 24-item non-punitive spaced schedule across Hari 0, +7, +21, and +60.
 * Interleaves Kompromin vs Survei and Production vs Privacy/Governance items while
 * prioritizing misconceptions flagged in MOD-00.
 */
export function buildInitialSpacedSchedule(
  completedAt: Date,
  flaggedMisconceptions: readonly string[] = [],
): SpacedScheduleEntry[] {
  const prioritized = new Set(flaggedMisconceptions);
  const schedule: SpacedScheduleEntry[] = [];

  for (const wave of WAVE_ORDER) {
    const waveDrills = SPACED_DRILLS.filter((d) => d.wave === wave);
    const interleaved = interleaveWaveDrills(waveDrills, prioritized);
    const dueAt = addDays(completedAt, WAVE_OFFSET_DAYS[wave]);

    for (const drill of interleaved) {
      schedule.push({
        itemId: drill.drillId,
        wave: drill.wave,
        dueAt,
        lastResult: null,
        remediatedAt: null,
        requeueCount: 0,
      });
    }
  }

  return schedule;
}

function nextWaveAndOffsetDays(currentWave: SpacedWave): {
  nextWave: SpacedWave;
  offsetDays: number;
} {
  if (currentWave === "H0") return { nextWave: "H7", offsetDays: 7 };
  if (currentWave === "H7") return { nextWave: "H21", offsetDays: 14 };
  if (currentWave === "H21") return { nextWave: "H60", offsetDays: 39 };
  return { nextWave: "H60", offsetDays: 7 };
}

/**
 * Evaluates a learner's response to a spaced drill.
 * Correct answers record `remediatedAt` without altering history; incorrect answers
 * adaptively re-queue the drill into the next wave paired with its JA-0x card.
 */
export function evaluateSpacedDrillAnswer(
  item: SpacedScheduleEntry,
  drillId: string,
  chosenOptionKey: DrillOptionKey,
  now: Date = new Date(),
): SpacedDrillEvaluation {
  const drill = getSpacedDrillById(drillId);
  if (!drill) {
    throw new Error(`Unknown spaced retrieval drillId: ${drillId}`);
  }

  const isCorrect = drill.correctOptionKey === chosenOptionKey;
  if (isCorrect) {
    return {
      drill,
      isCorrect: true,
      chosenOptionKey,
      feedback: drill.correctFeedback,
      linkedJobAid: drill.linkedJobAid,
      updatedItem: {
        ...item,
        itemId: drill.drillId,
        lastResult: "correct",
        remediatedAt: now,
      },
    };
  }

  const { nextWave, offsetDays } = nextWaveAndOffsetDays(item.wave);
  return {
    drill,
    isCorrect: false,
    chosenOptionKey,
    feedback: drill.incorrectFeedback,
    linkedJobAid: drill.linkedJobAid,
    updatedItem: {
      itemId: drill.drillId,
      wave: nextWave,
      dueAt: addDays(now, offsetDays),
      lastResult: "incorrect",
      remediatedAt: null,
      requeueCount: item.requeueCount + 1,
    },
  };
}

/**
 * Selects pending/overdue items into a calm tray without ever resetting prior
 * completions, locking modules, or computing punitive streaks.
 */
export function selectPendingSpacedTray(
  items: readonly SpacedScheduleEntry[],
  now: Date = new Date(),
): PendingSpacedTray {
  const waveRank = new Map<SpacedWave, number>(
    WAVE_ORDER.map((w, idx) => [w, idx]),
  );

  const dueItems: SpacedScheduleEntry[] = [];
  const upcomingItems: SpacedScheduleEntry[] = [];
  let completedCount = 0;
  let overdueCount = 0;

  for (const item of items) {
    if (item.remediatedAt !== null) {
      completedCount += 1;
      continue;
    }

    if (item.dueAt.getTime() <= now.getTime()) {
      dueItems.push(item);
      if (now.getTime() - item.dueAt.getTime() >= MS_PER_DAY) {
        overdueCount += 1;
      }
    } else {
      upcomingItems.push(item);
    }
  }

  const compareEntries = (a: SpacedScheduleEntry, b: SpacedScheduleEntry) => {
    const waveDiff = (waveRank.get(a.wave) ?? 99) - (waveRank.get(b.wave) ?? 99);
    if (waveDiff !== 0) return waveDiff;
    const dueDiff = a.dueAt.getTime() - b.dueAt.getTime();
    if (dueDiff !== 0) return dueDiff;
    return a.itemId.localeCompare(b.itemId);
  };

  dueItems.sort(compareEntries);
  upcomingItems.sort(compareEntries);

  return {
    trayLabel:
      dueItems.length > 0
        ? "Penyegaran Menunggu (2 mnt)"
        : "Jadwal Tenang",
    dueItems,
    upcomingItems,
    completedCount,
    totalCount: items.length,
    overdueCount,
    progressPreserved: true,
    modulesLocked: false,
  };
}
