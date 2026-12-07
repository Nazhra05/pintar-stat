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
    title: "Standar Data Statistik (SDS) Peternakan",
    prompt:
      "Staf Dinas Peternakan menyusun tabel Produksi Daging Sapi di Kabupaten A tetapi lupa menuliskan apakah angka mencakup berat karkas bersih atau berat hidup ternak, serta mencampur satuan kg dan ton antar-kecamatan. Komponen PerBPS 4/2020 mana yang dilanggar?",
    options: [
      {
        key: "A",
        label: "Hanya komponen Klasifikasi dan Satuan karena definisi berat ternak sudah umum dipahami.",
      },
      {
        key: "B",
        label: "Komponen Definisi (karkas vs hidup), Ukuran (jumlah berat), dan Satuan (kg vs ton).",
      },
      {
        key: "C",
        label: "Hanya komponen Konsep karena tabel kompromin tidak memerlukan satuan seragam.",
      },
    ],
    correctOptionKey: "B",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat (B). Pelanggaran mencakup Definisi (karkas vs hidup), Ukuran (jumlah berat), dan Satuan (kg vs ton). Tanpa pembakuan 5 komponen SDS mengacu SDSN PerBPS 10/2023, angka tidak sah dijumlahkan lintas kecamatan (1.1.1).",
      "Isi 5 kolom SDS di JA-02 dan periksa kesamaan definisi di INDAH sebelum meminta setoran data kecamatan.",
      "Cek satu tabel unggulan di bidang Anda hari ini: apakah seluruh barisnya memakai definisi dan satuan yang persis sama?",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Tanpa pembakuan 5 komponen SDS (konsep, definisi, klasifikasi, ukuran, satuan) sesuai PerBPS 4/2020, perbedaan berat karkas vs hidup dan campuran kg vs ton membuat total kabupaten tidak sah (1.1.1).",
      "Buka JA-02 dan lengkapi 5 kolom SDS dengan menyandingkan definisi serta satuan resmi dari INDAH.",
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
    title: "Cek INDAH dan Rekomendasi ROMANTIK",
    prompt:
      "Sebuah OPD akan menjalankan survei sampel mandiri tingkat kabupaten memakai dana APBD murni tentang minat tenaga kerja lokal. Staf X ingin langsung mencetak kuesioner karena anggarannya kecil; Staf Y ingin mengecek INDAH dahulu lalu mendaftar ROMANTIK. Siapa yang benar secara regulasi?",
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
        label: "Staf Y, karena survei wajib cek duplikasi di INDAH (3.1.1) dan mengajukan rekomendasi ROMANTIK (PP 51/1999 Ps. 26(2), 5.2.1).",
      },
    ],
    correctOptionKey: "C",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat (C, Staf Y). PP 51/1999 Ps. 26(2) mewajibkan setiap penyelenggara survei statistik sektoral meminta rekomendasi BPS (ROMANTIK) terlepas besar atau kecil anggaran APBD, dan GSBPM 1.5 (3.1.1) mewajibkan cek INDAH agar tidak duplikasi.",
      "Jalankan langkah Paspor JA-01: periksa ketersediaan data SAKERNAS di INDAH sebelum mengajukan pendaftaran ROMANTIK.",
      "Adakah rencana survei dinas Anda tahun ini yang datanya sebenarnya sudah dipublikasikan BPS setiap semester?",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Besar kecilnya anggaran APBD tidak membebaskan kewajiban PP 51/1999 Ps. 26(2) untuk mendaftar ROMANTIK (5.2.1) dan mengecek duplikasi data di INDAH (3.1.1).",
      "Ikuti alur JA-01: cek INDAH terlebih dahulu lalu ajukan ROMANTIK sebelum pengumpulan lapangan dimulai.",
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
    title: "Interoperabilitas Tabel Rapi XLSX",
    prompt:
      "Anda menerima rekap UPTD berformat XLSX berisi 3 baris judul yang digabung (merged cells), 1 kolom gabungan Desa / Kecamatan, serta baris Jumlah Sementara di baris 12 dan baris 27. Mengapa berkas ini ditolak mesin ingest Portal SDI (Permenkominfo 1/2023)?",
    options: [
      {
        key: "A",
        label: "Melanggar interoperabilitas sintaktik dan struktural (1.3.1) karena sel digabung, kolom non-atomik, dan baris subtotal sisipan merusak pembacaan otomatis.",
      },
      {
        key: "B",
        label: "Hanya karena ekstensi XLSX harus diubah namanya menjadi PDF sebelum diunggah ke Portal SDI.",
      },
      {
        key: "C",
        label: "Karena mesin ingest Portal SDI melarang penggunaan baris header di baris pertama.",
      },
    ],
    correctOptionKey: "A",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat (A). Berkas melanggar Interoperabilitas Sintaktik dan Struktural (1.3.1): mesin membutuhkan 1 baris header unik, 1 nilai per sel (desa dan kecamatan dipisah), tanpa sel digabung, dan tanpa baris subtotal sisipan.",
      "Terapkan 5 Hukum Tabel Rapi pada JA-04 sebelum menggabungkan laporan UPTD menjadi berkas CSV atau XLSX bersih.",
      "Buka templat pengumpulan Excel terbaru di meja kerja Anda: berapa banyak sel digabung yang masih ada di baris kepala tabel?",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Mengubah ke PDF justru memperburuk keterbacaan mesin; penolakan Portal SDI (1.3.1) disebabkan oleh sel digabung, kolom gabungan, dan baris subtotal sisipan yang merusak struktur tabel rapi.",
      "Jalankan daftar periksa 5 Hukum Tabel Rapi di JA-04 untuk memisahkan kolom desa/kecamatan dan menghapus subtotal tengah.",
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
    title: "Kelengkapan Unit GSBPM 4.4 dan Nol Palsu",
    prompt:
      "Total puskesmas target berjumlah 10 unit. Baru 8 unit menyetor data cakupan imunisasi dasar lengkap (total sementara 2.400 bayi); 2 unit masih gangguan listrik. Staf langsung menghitung persentase kabupaten dengan membagi 2.400 terhadap total sasaran 10 puskesmas. Apa kecacatan metodologisnya?",
    options: [
      {
        key: "A",
        label: "Tidak ada cacat karena 2 puskesmas yang belum melapor otomatis dianggap berjumlah nol bayi.",
      },
      {
        key: "B",
        label: "Terjadi Bias Penyebut dan Nol Palsu (GSBPM 4.4, 2.2.1): pembilang hanya 8 unit sedangkan penyebut 10 unit sehingga capaian anjlok semu.",
      },
      {
        key: "C",
        label: "Kesalahannya hanya pada kurangnya grafik tren bulanan di laporan kepala dinas.",
      },
    ],
    correctOptionKey: "B",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat (B). Pembilang berasal dari 8 puskesmas sedangkan penyebut mencakup 10 puskesmas, memicu Bias Penyebut dan Nol Palsu seolah 2 puskesmas terpencil memiliki 0 imunisasi (GSBPM 4.4, 2.2.1, 3.2.1).",
      "Aktifkan Gate 2 pada JA-05: tahan rilis final hingga 10 unit berstatus lengkap atau catat status susulan serta sesuaikan penyebut dengan label angka sementara.",
      "Bagaimana berkas rekap harian di dinas Anda membedakan unit yang memang bernilai nol dengan unit yang belum melapor?",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Menganggap 2 puskesmas yang gangguan listrik bernilai nol menghasilkan Bias Penyebut dan Nol Palsu yang menjatuhkan persentase kabupaten secara semu (GSBPM 4.4, 2.2.1).",
      "Gunakan log pelacakan unit Gate 2 pada JA-05 agar nilai kosong (NA) tidak pernah diperlakukan sebagai angka nol.",
      "Periksa tabel rekap bulanan dinas Anda: apakah unit yang terlambat menyetor sudah ditandai NA alih-alih angka 0?",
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
    title: "Keseragaman Kode Referensi Wilayah 1.4.1",
    prompt:
      "Bidang A di Dinas Pertanian memakai kode KEC-01, sedangkan Bidang B di dinas yang sama memakai nama teks Kec. Koto Baru pada dataset lahan sawah. Apakah instansi ini bisa mengklaim Level 3 pada indikator 1.4.1?",
    options: [
      {
        key: "A",
        label: "Tidak bisa, karena Level 3 indikator 1.4.1 mensyaratkan seluruh Produsen Data dalam satu instansi memakai satu kode referensi seragam.",
      },
      {
        key: "B",
        label: "Bisa, asalkan kedua bidang masih berada di bawah satu Kepala Dinas yang sama.",
      },
      {
        key: "C",
        label: "Bisa, karena penulisan kode wilayah bebas sepanjang mudah dibaca manusia.",
      },
    ],
    correctOptionKey: "A",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat (A). Indikator 1.4.1 Level 3 mensyaratkan seluruh Produsen Data dalam satu instansi menggunakan satu kode referensi seragam yang mengacu kesepakatan Forum SDI (Kode Wilayah Kemendagri atau jembatan Wilkerstat sig.bps.go.id).",
      "Unduh tabel master kode wilayah baku pada JA-04 dan wajibkan seluruh bidang menggunakan kode numerik resmi yang sama.",
      "Bandingkan dua dataset berbeda bidang di dinas Anda: apakah penulisan nama dan kode kecamatannya sudah identik?",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Perbedaan format kode internal antar-bidang menggagalkan klaim Level 3 pada indikator 1.4.1 karena tidak memenuhi keseragaman kode referensi satu instansi.",
      "Gunakan tabel referensi wilayah pada JA-04 dan samakan kode Kemendagri-Wilkerstat lintas seluruh bidang.",
      "Cek dua berkas berbeda bidang di folder kerja dinas Anda: apakah masih ada kode lokal seperti KEC-01?",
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
    title: "Uji Kerahasiaan Sel n = 1 Tanpa Kolom Nama",
    prompt:
      "Dalam tabel terbuka Jumlah Kasus Kekerasan Terhadap Anak per Kelurahan, terdapat Kelurahan Makmur dengan nilai sel n = 1, kolom jenis kelamin Perempuan, dan rentang usia 13-15 tahun. Tanpa kolom nama pun, mengapa tabel ini ditolak pada uji kerahasiaan?",
    options: [
      {
        key: "A",
        label: "Aman diterbitkan karena kolom Nama dan NIK sudah dihapus seluruhnya.",
      },
      {
        key: "B",
        label: "Terjadi risiko identifikasi tidak langsung (UU 16/1997 Ps. 21, 3.3.2, 4.1.4): sel n = 1 plus jenis kelamin dan usia memungkinkan warga mengenali korban.",
      },
      {
        key: "C",
        label: "Ditolak hanya karena rentang usia 13-15 tahun tidak menggunakan kode angka Romawi.",
      },
    ],
    correctOptionKey: "B",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat (B). Di tingkat kelurahan kecil, kombinasi sel n = 1 dengan jenis kelamin dan rentang usia memungkinkan warga menebak identitas korban secara tidak langsung (UU 16/1997 Ps. 21, 3.3.2, 4.1.4).",
      "Terapkan JA-06: gabungkan wilayah ke tingkat kecamatan atau lakukan penekanan sel (suppression) untuk n <= 2 beserta sel pasangannya.",
      "Adakah tabel kasus sensitif per desa di portal OPD Anda yang masih memuat angka sel bernilai 1 atau 2?",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Menghapus Nama dan NIK tidak cukup jika tabulasi silang desa/kelurahan menyisakan sel n = 1 yang membuka peluang identifikasi tidak langsung (UU 16/1997 Ps. 21, 4.1.4).",
      "Jalankan audit privasi JA-06 untuk menekan sel n <= 2 atau menggabungkan rincian ke tingkat kecamatan sebelum rilis terbuka.",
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
    title: "Sinkronisasi Data dan Metadata Pra-Rilis 6.1.1",
    prompt:
      "Data anggaran bantuan pangan yang sudah bersih CSV diunggah ke Portal SDI pada bulan Juni, namun MS-Ind yang tertaut masih menggunakan definisi proyeksi lama tahun lalu sehingga cakupan rumah tangga sasaran berbeda. Apa pelanggaran utamanya?",
    options: [
      {
        key: "A",
        label: "Gagal sinkronisasi data-metadata 6.1.1 (2.4.1, 3.4.1) sehingga definisi di metadata menyesatkan pengguna atas angka terbaru.",
      },
      {
        key: "B",
        label: "Tidak ada pelanggaran selama angka CSV berasal dari bendahara resmi.",
      },
      {
        key: "C",
        label: "Kesalahannya hanya karena metadata wajib diunggah dalam format video presentasi.",
      },
    ],
    correctOptionKey: "A",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat (A). Publikasi data tanpa menyinkronkan perubahan aktual pada metadata sebelum rilis (GSBPM 6.1.1) menyesatkan pengguna data dan melanggar 2.4.1 serta 3.4.1.",
      "Jalankan Daftar Periksa Pra-Rilis pada JA-03 untuk memadankan rumus MS-Var dan MS-Ind final dengan kolom CSV tepat sebelum rilis.",
      "Kapan terakhir kali staf Anda membuka dan mencocokkan isi MS-Var terhadap kolom aktual berkas Excel yang diunggah?",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Angka CSV yang bersih tetap cacat guna jika metadata MS-Ind yang tertaut memakai definisi tahun lalu (gagal sinkronisasi 6.1.1, melanggar 2.4.1).",
      "Gunakan langkah sinkronisasi JA-03 untuk memverifikasi kecocokan definisi, rumus, dan cakupan pada MS-Var/Ind sebelum rilis.",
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
    title: "Batas Level 3 vs Level 4 Indikator ARC 2.3.2",
    prompt:
      "Dinas telah menerbitkan seluruh dataset tepat waktu sepanjang tahun berdasarkan Advanced Release Calendar (ARC) yang diumumkan di situs Pemda, tetapi tidak pernah membuat laporan reviu evaluasi ketepatan waktu maupun perbaikan jadwal tahun depan. Level berapakah batas maksimal indikator 2.3.2?",
    options: [
      {
        key: "A",
        label: "Level 5, karena seluruh dataset sudah terbit tepat waktu sesuai ARC.",
      },
      {
        key: "B",
        label: "Maksimal Level 3, karena naik ke Level 4 Domain 2 mewajibkan evaluasi berkala minimal 1 kali setahun disertai berita acara.",
      },
      {
        key: "C",
        label: "Level 1, karena ARC harus dicetak di koran lokal setiap bulan.",
      },
    ],
    correctOptionKey: "B",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat (B). Penerbitan ARC dan pemantauan ketepatan waktu memenuhi Level 3; untuk mencapai Level 4 Domain 2 wajib ada evaluasi berkala minimal 1 (satu) kali dalam setahun disertai berita acara/notulen kinerja rilis (2.3.2).",
      "Jadwalkan rapat reviu akhir tahun di JA-07 pada pekan ke-2 Desember dan arsipkan berita acara serta tindak lanjut kalender berikutnya.",
      "Sudahkah dinas Anda mempublikasikan jadwal ARC tahun berjalan sekaligus menjadwalkan tanggal reviu ketepatan rilisnya?",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Rilis tepat waktu tanpa bukti evaluasi berkala minimal 1 (satu) kali dalam setahun tertahan di Level 3 pada indikator 2.3.2 dan belum sah diklaim sebagai Level 4 atau 5.",
      "Lengkapi bundel eviden JA-07 dengan undangan, daftar hadir, notulen evaluasi ketepatan rilis, dan pembaruan ARC tahun berikutnya.",
      "Periksa folder eviden 2.3.2 dinas Anda: apakah sudah memuat berita acara reviu ketepatan rilis tahun lalu?",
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
    title: "Sampel Non-Probabilitas dan Klaim Margin of Error",
    prompt:
      "Survei persepsi pedagang pasar dilakukan dengan mewawancarai 120 pedagang yang bersedia diwawancara di pintu masuk 2 pasar terbesar. Laporan menuliskan: Margin of error Kabupaten = +-3% pada tingkat kepercayaan 95%. Mengapa klaim MoE +-3% tersebut cacat ilmiah?",
    options: [
      {
        key: "A",
        label: "Rumus Standard Error dan Margin of Error hanya sah untuk sampel probabilistik dari kerangka sampel utuh; sampel pintu masuk hanya studi indikatif.",
      },
      {
        key: "B",
        label: "Karena jumlah responden kurang dari 150 orang sehingga MoE otomatis menjadi 10%.",
      },
      {
        key: "C",
        label: "Tidak cacat ilmiah selama tingkat kepercayaannya ditulis 95%.",
      },
    ],
    correctOptionKey: "A",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat (A). Rumus Standard Error (SE) dan MoE secara matematis hanya sah bila responden ditarik melalui sampel probabilistik dengan peluang pemilihan diketahui > 0 dari kerangka sampel utuh; sampel sukarela pintu masuk bersifat indikatif (3.1.2, 2.2.1).",
      "Gunakan alur rancangan sampel di MOD-05 dan Paspor JA-01: susun daftar kios sebagai List Frame serta terapkan penarikan acak jika mengestimasi parameter kabupaten.",
      "Periksa laporan survei dinas Anda tahun lalu: apakah responden benar-benar ditarik secara acak dari kerangka sampel?",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Sampel sukarela di pintu masuk pasar (convenience sampling) bukan sampel probabilistik, sehingga penghitungan MoE +-3% tidak sah secara statistik dan wajib dijelaskan keterbatasannya di metadata (2.2.1).",
      "Tinjau rancangan penarikan sampel di MOD-05 serta konsultasikan melalui alur ROMANTIK pada JA-01 sebelum turun lapangan.",
      "Cek rancangan survei aktif di bidang Anda: apakah kerangka sampel dan metode penarikan acaknya sudah tertulis jelas?",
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
    title: "Lima Syarat Kumulatif Big Data 5.3.3",
    prompt:
      "Seorang analis IT OPD membuat program scraping lowongan kerja daring dan melampirkan kode skrip Python beserta tangkapan layar grafik internal sebagai bukti Level 4 indikator 5.3.3 (Big Data). Mengapa klaim ditolak TPB?",
    options: [
      {
        key: "A",
        label: "Karena scraping lowongan kerja wajib memakai bahasa R, bukan Python.",
      },
      {
        key: "B",
        label: "Karena 5.3.3 menuntut 5 syarat kumulatif (kebijakan resmi, SOP metodologi, unit khusus, laporan evaluasi QA, dan rilis publik), bukan sekadar skrip internal.",
      },
      {
        key: "C",
        label: "Karena indikator 5.3.3 hanya boleh dikerjakan oleh Diskominfo provinsi.",
      },
    ],
    correctOptionKey: "B",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat (B). Indikator 5.3.3 menuntut 5 syarat kumulatif: kebijakan resmi, SOP/pedoman metodologi, tim/unit khusus, laporan evaluasi atau QA pengendalian bias, dan produk statistik yang didiseminasikan ke publik.",
      "Periksa Daftar Periksa 5 Syarat Big Data pada JA-07 dan lengkapi dokumen QA serta rilis publik sebelum mengajukan klaim di SIMBATIK.",
      "Apakah inisiatif pemanfaatan data non-tradisional di Pemda Anda sudah memiliki dokumen SOP metodologi dan QA tertulis?",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Skrip dan grafik internal saja tidak memenuhi 5 syarat kumulatif kematangan Big Data pada indikator 5.3.3 sehingga diturunkan nilainya oleh TPB.",
      "Gunakan ceklis eviden JA-07 untuk memastikan kelima pilar 5.3.3 tersedia lengkap sebelum mengklaim Level 3 ke atas.",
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
    title: "Eviden Kolaborasi Nyata Indikator 4.3.1",
    prompt:
      "Saat audit internal SIMBATIK, seorang TPI mengunggah SK Tim Pengelola SDI Kabupaten yang diteken Bupati tahun lalu untuk membuktikan indikator 4.3.1 pada dua kegiatan N-2 yang dievaluasi. Mengapa TPB masih berpeluang menurunkan nilai ke Level 2?",
    options: [
      {
        key: "A",
        label: "Karena SK saja tanpa bukti penerapan kolaborasi nyata pada kegiatan (jadwal bersama, notulen rancangan instrumen, laporan pelaksanaan) tidak membuktikan tim bekerja.",
      },
      {
        key: "B",
        label: "Karena SK Bupati wajib diperbarui setiap triwulan meskipun susunan tim tidak berubah.",
      },
      {
        key: "C",
        label: "Karena indikator 4.3.1 tidak memerlukan SK, cukup foto rapat daring.",
      },
    ],
    correctOptionKey: "A",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat (A). SK kolektif tanpa bukti penerapan kolaborasi konkret pada kegiatan statistik N-2 tidak cukup membuktikan Level 3 atau 4 pada indikator 4.3.1.",
      "Lengkapi tiap SK pada JA-07 dengan bundel 3 eviden: SK atau aturan, undangan/notulen/daftar hadir rapat kerja, serta hasil pekerjaan kegiatan.",
      "Periksa folder eviden 4.3.1 di OPD Anda: apakah baru berisi dokumen SK tanpa notulen pelaksanaan kolaborasi?",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Ketiadaan bukti penerapan konkret di kegiatan statistik N-2 membuat TPB menurunkan klaim 4.3.1 ke Level 2 meskipun SK Bupati sudah diunggah.",
      "Susun bundel 3 lapis eviden per indikator memakai daftar periksa JA-07 sebelum pengisian SIMBATIK.",
      "Cek dokumen kolaborasi kegiatan tahun lalu di unit Anda: sudahkah notulen rapat lintas bidang terarsip bersama SK?",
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
    title: "Aturan Seleksi 2 Kegiatan N-2 dan Ambang IPS 2,60",
    prompt:
      "Kabupaten S memperoleh IPS 2,42 (Cukup) tahun lalu. Dalam pemilihan 2 kegiatan statistik sektoral N-2 untuk penilaian tahun ini, apakah keduanya boleh langsung dipilih dari satu dinas yang paling rapi saja tanpa mengecek aturan PerBPS 3/2022?",
    options: [
      {
        key: "A",
        label: "Boleh sepenuhnya tanpa verifikasi karena batas IPS 2,42 bebas memilih kegiatan apa saja termasuk yang belum selesai.",
      },
      {
        key: "B",
        label: "TPI wajib memverifikasi aturan PerBPS 3/2022 dan pedoman tahun berjalan: kegiatan harus tuntas dalam kurun N-2 (t-2/t-1), lengkap bukti domain 1-3 dan 5.2.1, serta mematuhi ketentuan variasi ambang IPS < 2,60 vs >= 2,60.",
      },
      {
        key: "C",
        label: "Tidak boleh ada kegiatan kompromin, wajib semuanya survei lapangan tahun berjalan.",
      },
    ],
    correctOptionKey: "B",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat (B). TPI wajib memverifikasi aturan PerBPS 3/2022 dan pedoman tahun berjalan: kegiatan harus tuntas diseminasi dalam kurun N-2 (t-2/t-1), mewakili produsen utama, lengkap bukti domain 1-3 serta 5.2.1, dan selaras ketentuan ambang IPS < 2,60 vs >= 2,60.",
      "Gunakan kartu kriteria seleksi N-2 di MOD-06 dan ceklis eviden JA-07 bersama BPS Pembina Data sebelum mengunci daftar di SIMBATIK.",
      "Sudahkah TPI di daerah Anda menyiapkan 2 kegiatan cadangan tuntas N-2 seandainya 1 kegiatan utama gagal memenuhi kelengkapan eviden?",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Pemilihan kegiatan N-2 terikat aturan PerBPS 3/2022 (tuntas diseminasi t-2/t-1, kelengkapan eviden lintas domain, serta komposisi cakupan sesuai kategori IPS < 2,60 vs >= 2,60).",
      "Verifikasi setiap kandidat kegiatan N-2 memakai JA-07 dan konsultasikan dengan BPS Pembina Data sebelum penguncian.",
      "Cek daftar kandidat kegiatan N-2 daerah Anda: apakah seluruhnya sudah tuntas diseminasi pada t-2 atau t-1?",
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
    title: "5 Komponen Wajib SDS Tanpa Mencampur Ukuran dan Satuan",
    prompt:
      "Anda diminta membuat draf indikator baru Persentase Koperasi Aktif yang Melaksanakan RAT. Pasangan komponen Ukuran dan Satuan mana yang tepat sesuai PerBPS 4/2020 (1.1.1)?",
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
      "Tepat (B). Memisahkan Ukuran (Persentase atau Jumlah) dari Satuan (Persen atau Unit) melengkapi 5 komponen wajib SDS PerBPS 4/2020 dan mencegah penurunan skor 1.1.1.",
      "Buka JA-02 dan salin pola 5 baris SDS ini pada satu indikator aktif OPD Anda hari ini.",
      "Cek satu formulir SDS dinas Anda hari ini: apakah kolom Ukuran dan Satuan masih tertukar?",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Ukuran menyatakan besaran seperti Persentase atau Jumlah, sedangkan Satuan menyatakan unit ukur seperti Persen (%) atau Unit; mencampur keduanya melanggar PerBPS 4/2020 (1.1.1).",
      "Gunakan templat 5 komponen SDS di JA-02 untuk memisahkan Konsep, Definisi, Klasifikasi, Ukuran, dan Satuan secara eksplisit.",
      "Tinjau kembali satu draf SDS bidang Anda minggu ini: apakah Ukuran dan Satuan sudah menempati kolom terpisah?",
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
    title: "Alasan Strategis ROMANTIK untuk Kegiatan Kompromin",
    prompt:
      "Mengapa dinas yang 100% kegiatannya hanya Kompromin tetap disarankan mendaftar ke ROMANTIK, padahal secara huruf PP 51/1999 Ps. 26(2) mewajibkan rekomendasi untuk survei?",
    options: [
      {
        key: "A",
        label: "Karena PP 18/2016 dan rubrik EPSS 5.2.1 menilai pemanfaatan rekomendasi BPS sebagai standar akuntabilitas dan pendampingan metode statistik sektoral.",
      },
      {
        key: "B",
        label: "Karena seluruh berkas Kompromin akan otomatis berubah menjadi survei sampel nasional.",
      },
      {
        key: "C",
        label: "Agar dinas tidak perlu lagi menyusun metadata maupun Standar Data Statistik.",
      },
    ],
    correctOptionKey: "A",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat (A). Meski kewajiban hukum ketat PP 51/1999 Ps. 26(2) menyasar survei, PP 18/2016 dan rubrik EPSS 5.2.1 menilai pemanfaatan rekomendasi BPS sebagai standar akuntabilitas serta pendampingan metode kegiatan statistik sektoral (3,96% IPS).",
      "Cek kolom status ROMANTIK pada Paspor JA-01 untuk seluruh daftar kegiatan kompromin strategis tahun berjalan.",
      "Adakah kegiatan kompromin utama OPD Anda di Daftar Data tahun ini yang belum didaftarkan di romantik.bps.go.id?",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Pendaftaran ROMANTIK untuk kompromin tidak menghapus kewajiban SDS atau mengubah jenis kegiatan, melainkan memberi pendampingan metode sekaligus mengamankan skor EPSS 5.2.1 (selaras PP 18/2016).",
      "Catat status ROMANTIK di JA-01 untuk kegiatan kompromin unggulan OPD Anda agar eviden 5.2.1 lengkap.",
      "Periksa Daftar Data tahun ini di unit Anda: kegiatan kompromin prioritas mana yang belum diajukan ke ROMANTIK?",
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
    title: "Tiga Kesalahan Bentuk Excel Penolak Uji Interoperabilitas CSV",
    prompt:
      "Manakah kombinasi 3 kesalahan bentuk Excel paling umum yang menyebabkan berkas XLSX tidak lulus uji Interoperabilitas (1.3.1) walau angkanya benar?",
    options: [
      {
        key: "A",
        label: "Memakai huruf Arial, ukuran font 11 pt, dan menyimpan berkas di folder lokal.",
      },
      {
        key: "B",
        label: "Sel digabung (merged cells), baris subtotal/total sisipan di tengah tabel, dan pencampuran dua informasi dalam satu sel (misal 14 ton).",
      },
      {
        key: "C",
        label: "Memakai nama file huruf kecil dan memisahkan kolom angka dari kolom satuan.",
      },
    ],
    correctOptionKey: "B",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat (B). Sel digabung, baris subtotal sisipan di badan tabel, dan dua informasi dalam satu sel membuat parser Portal SDI / API membaca kolom sebagai teks rusak (1.3.1).",
      "Terapkan pemeriksaan cepat tabel rapi pada JA-04 sebelum mengekspor lembar kerja ke format CSV standar.",
      "Coba simpan satu sheet laporan dinas Anda menjadi format CSV hari ini: apakah seluruh baris dan kolomnya tetap sejajar rapi?",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Penolakan mesin ingest 1.3.1 bukan soal jenis huruf, melainkan struktur non-atomik: sel digabung, baris subtotal sisipan, serta teks satuan atau wilayah yang dicampur dalam satu sel.",
      "Bersihkan lembar kerja memakai 5 Hukum Tabel Rapi di JA-04 sebelum mengonversi berkas ke CSV.",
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
    title: "Aturan Kolom status_unit dan Larangan Angka 0 untuk Belum Lapor",
    prompt:
      "Jika sebuah desa atau sekolah hingga batas waktu H+3 belum mengirimkan laporan, apa yang wajib diisi pada kolom status_unit dan kolom angkanya sesuai Gate 2 (4.4)?",
    options: [
      {
        key: "A",
        label: "Isi status_unit dengan BELUM_LAPOR / SUSULAN dan biarkan sel angkanya kosong (NA/NULL), bukan angka 0.",
      },
      {
        key: "B",
        label: "Isi angka 0 pada kolom nilai agar rumus penjumlahan Excel berjalan tanpa pesan error.",
      },
      {
        key: "C",
        label: "Hapus baris desa tersebut dari tabel target agar persentase kelengkapan terlihat 100%.",
      },
    ],
    correctOptionKey: "A",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat (A). Angka 0 bermakna peristiwa benar-benar terjadi nol kali setelah verifikasi (nol riil). Mencampur nol riil dengan unit belum melapor memalsukan rata-rata serta tren penurunan (2.2.1, 2.5.1, GSBPM 4.4).",
      "Aktifkan log daftar seluruh unit target di JA-05 (Gate 2) sebelum menjumlahkan kolom capaian.",
      "Cek rekap bulan lalu di bidang Anda: berapa angka 0 yang sebenarnya belum pernah dikonfirmasi apakah memang nihil?",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Mengisi angka 0 atau menghapus baris unit belum melapor menciptakan nol palsu serta bias penyebut yang merusak akurasi 2.2.1 dan keterbandingan 2.5.1.",
      "Gunakan pemisahan kolom status_unit = BELUM_LAPOR/SUSULAN dan sel nilai NA pada templat Gate 2 di JA-05.",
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
    title: "Pemekaran Desa dan Jembatan Wilkerstat-Kemendagri",
    prompt:
      "Dinas Anda memiliki data tingkat desa, namun tahun lalu 2 desa induk baru saja dimekarkan sehingga kode desa lama tidak cocok dengan peta BPS Wilkerstat maupun Kemendagri. Apa tindakan resmi yang dituntut indikator 1.4.1 Level 4-5?",
    options: [
      {
        key: "A",
        label: "Membuat kode lokal sementara seperti DESA-BARU-01 di internal bidang hingga tahun depan.",
      },
      {
        key: "B",
        label: "Menggunakan kode Kemendagri terbaru tervalidasi jembatan Wilkerstat-Kemendagri di sig.bps.go.id, mencatat kesepadanan historis (2.5.1), dan melaporkan konflik kode ke Forum SDI (4.3.2).",
      },
      {
        key: "C",
        label: "Menghapus 2 desa pemekaran dari tabel agar kode lama tetap utuh.",
      },
    ],
    correctOptionKey: "B",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat (B). Dilarang mengarang kode pemekaran sendiri. Gunakan kode Kemendagri terbaru lewat jembatan Wilkerstat-Kemendagri di sig.bps.go.id, dokumentasikan kesepadanan historis (2.5.1), dan laporkan konflik kode ke Forum SDI (4.3.2).",
      "Pakai prosedur verifikasi master kode wilayah dan catatan kesepadanan historis pada JA-04.",
      "Adakah desa atau kelurahan pemekaran di kabupaten Anda yang masih memakai kode lama atau kode lokal pada portal OPD?",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Mengarang kode lokal atau menghapus desa pemekaran merusak integrasi wilayah 1.4.1 dan memutus keterbandingan seri waktu 2.5.1.",
      "Validasi kode wilayah lewat sig.bps.go.id dan dokumentasikan pemekaran melalui mekanisme Forum SDI pada JA-04.",
      "Cek daftar kode desa di portal kerja OPD Anda: apakah seluruh desa hasil pemekaran sudah memakai kode Kemendagri resmi?",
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
    title: "Risiko Identifikasi Tidak Langsung pada Tabel Silang n = 1",
    prompt:
      "Anda menemukan berkas rekap penerima beasiswa prestasi mahasiswa miskin yang hanya mencantumkan kolom: Kecamatan | Asal SMA | Jenis Disabilitas | Jumlah = 1. Apakah berkas ini aman diterbitkan dengan status Terbuka (Open) karena kolom Nama dan NIK sudah dihapus?",
    options: [
      {
        key: "A",
        label: "Aman, karena tidak memuat Nama dan NIK sehingga bukan data pribadi.",
      },
      {
        key: "B",
        label: "Tidak aman, karena kombinasi Kecamatan, Asal SMA, dan Jenis Disabilitas pada sel n = 1 memungkinkan identifikasi tidak langsung (UU 16/1997 Ps. 21, 3.3.2, 4.1.4).",
      },
      {
        key: "C",
        label: "Aman, asalkan berkas disimpan dalam format PDF terkunci.",
      },
    ],
    correctOptionKey: "B",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat (B). Menghapus Nama dan NIK tidak cukup apabila kombinasi variabel pembeda (Kecamatan + Asal SMA + Jenis Disabilitas) menghasilkan sel n = 1 yang memungkinkan masyarakat mengenali individu secara tidak langsung (UU 16/1997 Ps. 21, 3.3.2, 4.1.4).",
      "Jalankan JA-06: gabungkan kategori atau wilayah yang terlalu rinci atau lakukan penekanan sel (suppression) untuk n <= 2.",
      "Cek semua tabel silang (crosstab) publik di instansi Anda yang masih memuat sel bernilai 1 atau 2.",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Sel kecil n = 1 hasil persilangan Kecamatan, Asal SMA, dan Jenis Disabilitas tetap berisiko membocorkan identitas individu secara tidak langsung dan melanggar 3.3.2 serta 4.1.4.",
      "Terapkan uji kerahasiaan JA-06 dengan menyederhanakan kategori atau menekan sel n <= 2 sebelum publikasi terbuka.",
      "Tinjau kembali tabel rincian penerima bantuan di dinas Anda: apakah sel kecil n = 1 sudah diagregasi atau ditekan?",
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
    title: "Karantina Salah Cetak Modul 2 Gate 1 Lampu Merah",
    prompt:
      "Seorang peserta membaca Modul 2 PDF hal. 51 dan beranggapan bahwa status Lampu Merah pada Quality Gate 1 berarti kegiatan sesuai jadwal dan siap lanjut tanpa eskalasi. Bagaimana Anda meluruskan kekeliruan ini?",
    options: [
      {
        key: "A",
        label: "Membenarkan isi PDF hal. 51 karena seluruh cetakan modul tidak pernah mengandung salah salin-tempel.",
      },
      {
        key: "B",
        label: "Meluruskan bahwa teks pada Modul 2 L507 adalah salah cetak (typo): Lampu Merah wajib menghentikan atau menahan proses pengumpulan sementara dan eskalasi ke Sign-off Person.",
      },
      {
        key: "C",
        label: "Mengganti Lampu Merah menjadi kuning agar pengumpulan tetap berjalan tanpa persetujuan pimpinan.",
      },
    ],
    correctOptionKey: "B",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat (B). Teks pada Modul 2 hal. 51 (L507) merupakan ralat salah salin-tempel cetakan. Kaidah kendali mutu mewajibkan Lampu Merah: hentikan atau tahan proses pengumpulan sementara dan eskalasi kepada Sign-off Person untuk perbaikan (2.2.1, 3.2.1).",
      "Selalu gunakan tabel Quality Gate 1 versi bersih pada JA-05 agar tim tidak terjebak ralat cetak Modul 2 L507.",
      "Tentukan hari ini siapa Sign-off Person di unit Anda yang berwenang menahan pengumpulan jika templat ditemukan rusak.",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Anggapan bahwa Lampu Merah aman berasal dari salah cetak Modul 2 hal. 51 (L507); aturan kendali mutu yang sah mewajibkan menahan atau hentikan pengumpulan sementara dan eskalasi ke Sign-off Person.",
      "Buka tabel Quality Gate 1 bersih di JA-05 yang sudah mengkarantina ralat cetak Modul 2 L507.",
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
    title: "SOP Revisi Data Terbuka vs Ganti Diam-Diam",
    prompt:
      "Setelah data luas tanam triwulan I terbit di Portal SDI, Kecamatan Barat menemukan kesalahan ketik satuan (hektare tertulis are, selisih 100 kali lipat). Apa dua langkah wajib sesuai 2.2.1 (SOP Revisi Data)?",
    options: [
      {
        key: "A",
        label: "Menimpa berkas lama diam-diam di Portal SDI tanpa catatan agar publik tidak mengetahui kekeliruan satuan.",
      },
      {
        key: "B",
        label: "Menerapkan SOP Revisi Data terbuka (unggah versi revisi dengan tanggal, indikator berubah, alasan teknis) serta mengumumkan ralat via saluran ARC/Portal SDI.",
      },
      {
        key: "C",
        label: "Membiarkan angka salah hingga tahun depan supaya seri waktu tidak berubah.",
      },
    ],
    correctOptionKey: "B",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat (B). Menimpa file diam-diam merusak kepercayaan pengguna dan melanggar 2.2.1; revisi wajib mencatat tanggal, indikator berubah, alasan teknis, dan diumumkan lewat saluran ARC/Portal SDI (2.3.2, 4.1.1).",
      "Isi dan lampirkan templat 1-halaman SOP Revisi Data dari JA-05 setiap kali ada koreksi pasca-rilis.",
      "Di mana riwayat koreksi atau ralat angka disimpan pada folder kerja dinas Anda selama ini?",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Mengganti berkas diam-diam atau membiarkan selisih 100 kali lipat melanggar akurasi 2.2.1 dan keterbandingan 2.5.1 serta meruntuhkan kepercayaan pengguna data.",
      "Terapkan templat SOP Revisi Data pada JA-05 dengan catatan perubahan terbuka dan pengumuman pada kanal ARC/Portal SDI.",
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
    title: "Metadata Overarching dan Risiko Gagal Sinkronisasi 6.1.1",
    prompt:
      "Mengapa pengisian MS-Var dan MS-Ind yang dilakukan sekaligus tergesa-gesa pada akhir bulan Desember (setelah data terbit) sering gagal memperbaiki skor meskipun file metadata ikut diunggah?",
    options: [
      {
        key: "A",
        label: "Karena metadata GSBPM memayungi sejak tahap desain (3.2.3) hingga pra-rilis (6.1.1); pengisian belakangan memicu ketidakcocokan rumus dengan angka terbit dan rawan hilang saat staf mutasi.",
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
      "Tepat (A). Metadata dalam GSBPM v5.2 bersifat memayungi sejak desain (3.2.3) hingga pra-rilis (6.1.1). Pengisian di akhir sering gagal sinkron dengan kolom angka terbit dan tidak melindungi memori kerja jika staf mengalami mutasi.",
      "Kunci prosedur MS-Var draf di Tahap 1 lalu sinkronisasi final sebelum rilis pada Tahap 4 memakai JA-03.",
      "Jika Anda pindah tugas besok pagi, dapatkah pengganti Anda menghitung ulang 100% angka indikator unggulan dinas hanya dengan membaca MS-Var dan MS-Ind yang ada?",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Menyusun metadata di ujung Desember membuat definisi dan rumus MS-Var/Ind sering bertabrakan dengan berkas yang sudah terlanjur terbit (gagal sinkronisasi 6.1.1) dan rentan terhadap mutasi staf.",
      "Terapkan pengisian draf metadata sejak tahap perencanaan dan cek sinkronisasi pra-rilis di JA-03.",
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
    title: "Syarat Mutlak Level 4 dan Level 5 Domain 2 (Reviu Tahunan)",
    prompt:
      "Untuk mencapai Level 4 lalu Level 5 pada indikator Domain 2 (Kualitas Data, 24% IPS), pasangan jadwal dan dokumen bukti apa yang mutlak wajib tersedia?",
    options: [
      {
        key: "A",
        label: "Foto rapat koordinasi mingguan staf tanpa notulen atau agenda evaluasi indikator.",
      },
      {
        key: "B",
        label: "Dokumentasi reviu dan evaluasi formal minimal 1 (satu) kali dalam setahun (undangan, daftar hadir, notulen, berita acara = Level 4) diikuti bukti tindak lanjut pemutakhiran (Level 5).",
      },
      {
        key: "C",
        label: "Surat pernyataan komitmen kepala bidang tanpa jadwal dan laporan evaluasi.",
      },
    ],
    correctOptionKey: "B",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat (B). Rubrik Domain 2 mensyaratkan dokumentasi reviu dan evaluasi minimal 1 (satu) kali dalam setahun (undangan, daftar hadir, notulen, berita acara, laporan evaluasi = Level 4), diikuti bukti nyata pemutakhiran atau tindak lanjut perbaikan (Level 5).",
      "Gunakan kalender siklus tahunan dan templat berita acara reviu pada JA-07.",
      "Sudahkah tanggal rapat reviu tahunan kualitas data dicantumkan di kalender kerja tahunan sekretariat OPD Anda?",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Foto rapat rutin atau surat pernyataan tanpa dokumentasi reviu dan evaluasi minimal 1 (satu) kali dalam setahun serta tindak lanjut pemutakhiran akan diturunkan TPB dari Level 4/5 ke Level 3.",
      "Siapkan bundel eviden reviu tahunan sesuai templat JA-07 agar Level 4 dan bukti pemutakhiran Level 5 sah terverifikasi.",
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
    title: "Pemisahan SDM Statistik 4.2.1 vs Manajemen Data DAMA 4.2.2",
    prompt:
      "Diskominfo menugaskan 2 staf TI (Prakom) ahli jaringan dan keamanan server, namun dinas teknis belum memiliki JF Statistisi maupun pemetaan pelatihan 8 komponen DAMA. Bagaimana keterpisahan evaluasi antara 4.2.1 dan 4.2.2?",
    options: [
      {
        key: "A",
        label: "4.2.1 dan 4.2.2 identik sehingga keberadaan 2 staf TI jaringan otomatis memenuhi nilai maksimal keduanya.",
      },
      {
        key: "B",
        label: "4.2.1 menilai SDM terlatih/JF bidang statistik (termasuk pelacakan mutasi), sedangkan 4.2.2 menilai SDM pengelola manajemen data pada 8 komponen DAMA secara terpisah.",
      },
      {
        key: "C",
        label: "4.2.2 hanya menilai penguasaan Microsoft Excel dasar bagi staf administrasi.",
      },
    ],
    correctOptionKey: "B",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat (B). Indikator 4.2.1 menilai SDM bidang statistik (JF Statistisi sesuai PermenPANRB 12/2022/ABK, sertifikat diklat statistik, pelacakan mutasi), sedangkan 4.2.2 menilai SDM manajemen data pada 8 komponen DAMA secara terpisah.",
      "Isi kedua matriks pemetaan kompetensi SDM pada JA-07 dan rencanakan usulan formasi JF Statistisi atau diklat terstruktur.",
      "Komponen mana di antara 8 area DAMA yang paling belum terisi di tim TI atau Walidata daerah Anda?",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Memiliki staf TI jaringan saja tidak otomatis memenuhi SDM statistik (4.2.1) maupun cakupan lengkap 8 area manajemen data DAMA (4.2.2).",
      "Gunakan matriks pemetaan 4.2.1 vs 4.2.2 di JA-07 untuk memetakan sertifikat pelatihan statistik dan 8 area DAMA.",
      "Periksa daftar kompetensi tim data daerah Anda: bidang mana yang masih kosong pada SDM statistik (4.2.1) dan 8 area DAMA (4.2.2)?",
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
    title: "Syarat Fasilitas Layanan Data & Survei Kepuasan pada 5.1.3",
    prompt:
      "Sebuah dinas mengklaim Level 3 pada indikator 5.1.3 (Literasi dan Pelayanan Data) karena rutin memasang poster statistik bulanan di Instagram, namun nilainya diturunkan TPB ke Level 2. Apa syarat layanan yang paling sering dilupakan?",
    options: [
      {
        key: "A",
        label: "Belum tersedianya fasilitas pelayanan data statistik yang memiliki prosedur/SOP akses jelas serta pengukuran survei kepuasan pengguna (SKM/umpan balik layanan).",
      },
      {
        key: "B",
        label: "Karena poster statistik wajib diunggah di TikTok dan bukan Instagram.",
      },
      {
        key: "C",
        label: "Karena indikator 5.1.3 melarang dinas mempublikasikan infografis statistik.",
      },
    ],
    correctOptionKey: "A",
    correctFeedback: makeFeedback(
      "correct",
      "Tepat (A). Indikator 5.1.3 mewajibkan bukan sekadar kegiatan sosialisasi atau infografis, melainkan fasilitas pelayanan data statistik dengan prosedur akses yang jelas dan pengukuran survei kepuasan pengguna disertai evaluasi berkala.",
      "Terapkan daftar periksa 5.1.3 pada JA-07 dan cantumkan tautan kanal permintaan data plus formulir umpan balik ringkas di halaman portal data.",
      "Jika warga atau mahasiswa ingin meminta klarifikasi tabel data dinas Anda hari ini, lewat kanal resmi mana ia melapor dan bagaimana kepuasannya dicatat?",
    ),
    incorrectFeedback: makeFeedback(
      "incorrect",
      "Belum tepat. Poster media sosial saja tanpa prosedur layanan permintaan data dan instrumen survei kepuasan pengguna membuat klaim 5.1.3 tertahan di Level 2 saat diverifikasi TPB.",
      "Lengkapi fasilitas kanal permintaan data, SOP layanan, dan form SKM/umpan balik sesuai daftar periksa JA-07.",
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
