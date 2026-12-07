import {
  assertValidFeedbackPayload,
  validateGate1Advisory,
} from "@/domain/assessment/feedback-validator";
import type { FeedbackPayload } from "@/domain/curriculum/types";
import type { JobAidCode } from "@/domain/assessment/spaced-retrieval";

export interface CapstoneOption {
  key: string;
  label: string;
}

export interface CapstoneDefectSpec {
  defectId: string;
  order: number;
  artifactSection: string;
  rawStatement: string;
  linkedJobAid: JobAidCode;
  epssOptions: readonly CapstoneOption[];
  correctEpssKey: string;
  remediationOptions: readonly CapstoneOption[];
  correctRemediationKey: string;
  correctFeedback: FeedbackPayload;
  incorrectFeedback: FeedbackPayload;
}

export interface CapstoneArtifactTablePreview {
  fileName: string;
  formatLabel: string;
  headers: readonly string[];
  rows: readonly (readonly string[])[];
  metadataNotes: readonly string[];
}

export interface CapstoneDossierSpec {
  dossierId: string;
  opdName: string;
  evaluationYearLabel: string;
  passScore: number;
  maxScore: number;
  durationMinutes: number;
  privacyNotice: string;
  artifactPreview: CapstoneArtifactTablePreview;
  defects: readonly CapstoneDefectSpec[];
}

export interface CapstoneDefectSubmission {
  defectId: string;
  epssKey: string;
  remediationKey: string;
}

export interface CapstoneDefectResult {
  defectId: string;
  order: number;
  artifactSection: string;
  epssMatched: boolean;
  remediationMatched: boolean;
  pointsEarned: number;
  maxPoints: number;
  linkedJobAid: JobAidCode;
  feedback: FeedbackPayload;
}

export interface CapstoneEvaluationResult {
  score: number;
  maxScore: number;
  passScore: number;
  passed: boolean;
  defectResults: CapstoneDefectResult[];
  summaryFeedback: FeedbackPayload;
}

export const CAPSTONE_PASS_SCORE = 75;
export const CAPSTONE_MAX_SCORE = 100;
export const CAPSTONE_POINTS_PER_IDENTIFICATION = 5;
export const CAPSTONE_POINTS_PER_REMEDIATION = 5;

function makeFeedback(
  state: "correct" | "partial" | "incorrect",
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

export const CAPSTONE_3A_DOSSIER: CapstoneDossierSpec = {
  dossierId: "CAPSTONE-TIER-3A",
  opdName: "Dinas Koperasi, UMKM, dan Perdagangan Kabupaten",
  evaluationYearLabel: "Tahun Evaluasi Berjalan",
  passScore: CAPSTONE_PASS_SCORE,
  maxScore: CAPSTONE_MAX_SCORE,
  durationMinutes: 60,
  privacyNotice:
    "Seluruh identitas pemilik usaha memakai kode simulasi (SIM-NIK-001 sampai SIM-NIK-003). Dilarang mengunggah NIK 16 digit atau data warga asli.",
  artifactPreview: {
    fileName: "Omzet_UMKM.pdf + Lampiran_Hibah_Terbuka.xlsx",
    formatLabel: "PDF Cetak + Excel Campuran (Status: Terbuka untuk Umum)",
    headers: [
      "Kode Wil (Bid. Kop / Bid. Dag)",
      "SIM-NIK Pemilik",
      "Nama Lengkap & Usaha",
      "Jumlah Koperasi Aktif / Kasus",
      "Keterangan Unit",
    ],
    rows: [
      [
        "01-Pasar / KEC.A",
        "SIM-NIK-001",
        "Siti Aminah (Penjahit - Disabilitas)",
        "n = 1 (Penerima Hibah Kec. Puncak)",
        "Tabel judul 3 baris digabung",
      ],
      [
        "02-Bukit / KEC.B",
        "SIM-NIK-002",
        "Budi Santoso (Kuliner)",
        "14 unit",
        "Baris subtotal abu-abu sisipan",
      ],
      [
        "03-Lembah / KEC.C",
        "SIM-NIK-003",
        "Koperasi Maju Jaya",
        "0",
        "Kecamatan belum menyetor laporan (diisi 0 agar SUM jalan)",
      ],
    ],
    metadataNotes: [
      "Usulan kegiatan penilaian memakai Survei Omzet 1.500 UMKM Kuliner yang baru selesai wawancara bulan lalu dan belum terbit.",
      "Formulir Metadata Kegiatan, Variabel, dan Indikator belum diisi (direncanakan menyusul bulan depan setelah laporan dicetak).",
      "Lampu Merah pemeriksaan awal (Gate 1) dibiarkan berjalan tanpa eskalasi; jadwal rilis tahunan dan SOP Revisi Data belum dibuat.",
    ],
  },
  defects: [
    {
      defectId: "CAP-01",
      order: 1,
      artifactSection: "1. Pilihan Kegiatan Tuntas Dua Tahun Terakhir",
      rawStatement:
        "Memasukkan Survei Omzet 1.500 UMKM Kuliner yang baru selesai pengumpulan kuesionernya bulan lalu (tahun berjalan), masih dalam tahap entri dan belum dipublikasikan.",
      linkedJobAid: "JA-07",
      epssOptions: [
        { key: "N2_RULE", label: "Kegiatan belum tuntas sampai publikasi pada batas waktu 1 sampai 2 tahun lalu" },
        { key: "1.1.1", label: "Standar data indikator belum disepakati" },
        { key: "5.3.3", label: "Pemanfaatan Big Data belum lengkap syaratnya" },
      ],
      correctEpssKey: "N2_RULE",
      remediationOptions: [
        {
          key: "SWAP_T2_T1",
          label: "Mengganti kandidat dengan kegiatan 1 atau 2 tahun lalu yang sudah tuntas publikasi dan lengkap bukti dukungnya.",
        },
        {
          key: "WAIT_ENTRY",
          label: "Tetap memaksa kegiatan tahun berjalan masuk penilaian sambil menunggu tahap entri selesai.",
        },
        {
          key: "SPLIT_SAMPLE",
          label: "Mengurangi jumlah sampel menjadi 100 UMKM agar dianggap selesai lebih cepat.",
        },
      ],
      correctRemediationKey: "SWAP_T2_T1",
      correctFeedback: makeFeedback(
        "correct",
        "Tepat. Hanya kegiatan dalam kurun 1 sampai 2 tahun sebelum evaluasi yang telah tuntas publikasi dan lengkap bukti dukungnya yang sah diajukan sesuai PerBPS 3/2022.",
        "Periksa daftar kegiatan tuntas bersama Pembina Data BPS sebelum mengunci dua kegiatan unggulan di aplikasi penilaian.",
        "Cek tanggal publikasi dua kegiatan utama pilihan OPD Anda: apakah keduanya benar-benar selesai terbit 1 atau 2 tahun lalu?",
      ),
      incorrectFeedback: makeFeedback(
        "incorrect",
        "Belum tepat. Kegiatan tahun berjalan yang masih proses entri melanggar aturan batas waktu PerBPS 3/2022 dan akan ditolak saat verifikasi.",
        "Pilih kegiatan 1 atau 2 tahun lalu yang sudah tuntas sampai publikasi menggunakan daftar periksa kesiapan kegiatan.",
        "Periksa daftar kegiatan tahun lalu di bidang Anda: kegiatan mana yang paling lengkap dokumen perencanaan hingga publikasinya?",
      ),
    },
    {
      defectId: "CAP-02",
      order: 2,
      artifactSection: "2. Izin & Rekomendasi Survei (ROMANTIK)",
      rawStatement:
        "Karena survei omzet dibiayai dana APBD dinas, staf tidak mengajukan pendaftaran ROMANTIK ke BPS karena menganggap itu bukan survei nasional.",
      linkedJobAid: "JA-01",
      epssOptions: [
        { key: "5.2.1", label: "Survei APBD berjalan tanpa surat rekomendasi ROMANTIK dari BPS" },
        { key: "1.4.1", label: "Kode wilayah antar-bidang belum seragam" },
        { key: "2.3.2", label: "Jadwal rilis tahunan (ARC) belum diterbitkan" },
      ],
      correctEpssKey: "5.2.1",
      remediationOptions: [
        {
          key: "REGISTER_ROMANTIK",
          label: "Mengecek portal INDAH lalu mendaftarkan kegiatan survei APBD ke ROMANTIK sebelum turun lapangan dan menyerahkan hasilnya ke BPS.",
        },
        {
          key: "EXEMPT_APBD",
          label: "Membuat surat keterangan internal kepala dinas bahwa dana APBD bebas dari rekomendasi BPS.",
        },
        {
          key: "RENAME_SURVEY",
          label: "Mengganti istilah survei menjadi jajak pendapat agar tidak dikenai PP 51/1999.",
        },
      ],
      correctRemediationKey: "REGISTER_ROMANTIK",
      correctFeedback: makeFeedback(
        "correct",
        "Tepat. PP 51/1999 Pasal 26 mewajibkan survei instansi daerah berdana APBD tetap mendaftar ke ROMANTIK sebelum turun lapangan.",
        "Cek ketersediaan data di portal INDAH lalu ajukan pendaftaran ROMANTIK dan simpan tanda terima beserta nomor rekomendasinya.",
        "Cek seluruh rencana survei tahun berjalan di OPD Anda: kegiatan mana yang belum terdaftar di romantik.bps.go.id?",
      ),
      incorrectFeedback: makeFeedback(
        "incorrect",
        "Belum tepat. Sumber dana APBD maupun cakupan kabupaten tetap terikat kewajiban rekomendasi BPS (ROMANTIK) sesuai PP 51/1999 Pasal 26.",
        "Jalankan langkah cek INDAH dan pendaftaran ROMANTIK sebelum mencetak kuesioner atau memulai wawancara.",
        "Periksa daftar rencana kegiatan pengumpulan data tahun ini: mana yang perlu diajukan ke ROMANTIK bulan ini?",
      ),
    },
    {
      defectId: "CAP-03",
      order: 3,
      artifactSection: "3. Kelengkapan Standar Data Statistik",
      rawStatement:
        "Indikator diberi judul Persentase UMKM Naik Kelas namun hanya berisi kalimat definisi umum tanpa merinci Klasifikasi skala usaha (Mikro/Kecil/Menengah), Ukuran, dan Satuan.",
      linkedJobAid: "JA-02",
      epssOptions: [
        { key: "1.1.1", label: "Standar data belum disepakati lengkap (kurang klasifikasi, ukuran, dan satuan)" },
        { key: "4.2.2", label: "Pemetaan kompetensi manajemen data DAMA belum lengkap" },
        { key: "3.3.2", label: "Uji kerahasiaan sel kecil belum dijalankan" },
      ],
      correctEpssKey: "1.1.1",
      remediationOptions: [
        {
          key: "COMPLETE_5_SDS",
          label: "Melengkapi seluruh 5 komponen Standar Data (Konsep, Definisi, Klasifikasi UMKM resmi, Ukuran Persentase, Satuan Persen) mengacu INDAH.",
        },
        {
          key: "KEEP_DEFINITION_ONLY",
          label: "Cukup mempertahankan kalimat definisi umum karena skala UMKM sudah diketahui staf.",
        },
        {
          key: "MERGE_UNIT_SIZE",
          label: "Menggabungkan ukuran dan satuan dalam satu kolom tanpa klasifikasi.",
        },
      ],
      correctRemediationKey: "COMPLETE_5_SDS",
      correctFeedback: makeFeedback(
        "correct",
        "Tepat. Pembakuan Standar Data (PerBPS 4/2020 dan Standar Data Nasional PerBPS 10/2023) menuntut kelengkapan 5 komponen termasuk klasifikasi resmi serta pemisahan Ukuran dan Satuan.",
        "Lengkapi kelima komponen Standar Data dan padankan definisinya dengan kamus referensi di portal INDAH.",
        "Periksa satu dokumen Standar Data indikator unggulan OPD Anda: apakah kelima komponennya sudah terisi tanpa mencampur Ukuran dan Satuan?",
      ),
      incorrectFeedback: makeFeedback(
        "incorrect",
        "Belum tepat. Kalimat definisi umum tanpa Klasifikasi, Ukuran, dan Satuan melanggar PerBPS 4/2020 dan membuat angka tidak seragam.",
        "Susun ulang Konsep, Definisi, Klasifikasi UMKM resmi, Ukuran, dan Satuan secara terpisah.",
        "Buka tabel daftar indikator OPD Anda: indikator mana yang belum merinci klasifikasi dan satuannya?",
      ),
    },
    {
      defectId: "CAP-04",
      order: 4,
      artifactSection: "4. Ketersediaan & Keselarasan Metadata",
      rawStatement:
        "Metadata Kegiatan, Variabel, dan Indikator belum diisi; staf menulis catatan: Metadata akan disusun bulan depan setelah laporan dicetak pimpinan.",
      linkedJobAid: "JA-03",
      epssOptions: [
        { key: "1.2.1_6.1.1", label: "Metadata belum dilampirkan sejak awal dan belum diselaraskan sebelum rilis" },
        { key: "4.3.1", label: "SK Tim pengelola kerja sama lintas unit belum terlampir" },
        { key: "5.1.3", label: "Layanan permintaan data dan survei kepuasan belum tersedia" },
      ],
      correctEpssKey: "1.2.1_6.1.1",
      remediationOptions: [
        {
          key: "DRAFT_DESIGN_SYNC",
          label: "Menyusun draf Metadata Kegiatan, Variabel, dan Indikator sejak tahap rancangan dan menyelaraskannya dengan kolom data final sebelum rilis.",
        },
        {
          key: "WRITE_AFTER_PRINT",
          label: "Menunda penyusunan metadata hingga akhir tahun setelah seluruh laporan dicetak.",
        },
        {
          key: "ONLY_MS_KEG",
          label: "Cukup mengisi Metadata Kegiatan saja dan mengosongkan rincian variabel serta indikator.",
        },
      ],
      correctRemediationKey: "DRAFT_DESIGN_SYNC",
      correctFeedback: makeFeedback(
        "correct",
        "Tepat. Metadata mengawal kegiatan sejak tahap perencanaan dan desain serta wajib diselaraskan dengan berkas data final tepat sebelum dirilis ke publik.",
        "Isi draf Metadata Kegiatan, Variabel, dan Indikator sebelum pengumpulan data dimulai, lalu cocokkan ulang sebelum tayang.",
        "Apakah dataset yang akan Anda terbitkan bulan ini sudah memiliki metadata variabel yang cocok dengan nama kolom tabelnya?",
      ),
      incorrectFeedback: makeFeedback(
        "incorrect",
        "Belum tepat. Menunda metadata hingga laporan dicetak memicu ketidakselarasan rumus dengan angka terbit serta hilangnya ingatan kerja bila staf mutasi.",
        "Isi draf Metadata Kegiatan, Variabel, dan Indikator sejak awal sebelum turun lapangan atau menghimpun data UPTD.",
        "Cek berkas kerja di unit Anda: dokumen mana yang datanya sudah terbit tetapi metadata variabel dan indikatornya masih kosong?",
      ),
    },
    {
      defectId: "CAP-05",
      order: 5,
      artifactSection: "5. Format Berkas Terbuka & Tabel Rapi",
      rawStatement:
        "File lampiran omzet sementara dikirim dalam satu berkas Omzet_UMKM.pdf hasil cetak tabel Excel yang memiliki 3 baris sel digabung di bagian judul dan baris subtotal per kecamatan berwarna abu-abu.",
      linkedJobAid: "JA-04",
      epssOptions: [
        { key: "1.3.1_2.4.3", label: "Berkas masih PDF cetak dengan sel digabung dan subtotal sisipan (tidak terbaca sistem)" },
        { key: "5.2.1", label: "Rekomendasi kegiatan ROMANTIK belum diajukan" },
        { key: "4.2.1", label: "Daftar kompetensi SDM statistik belum diperbarui" },
      ],
      correctEpssKey: "1.3.1_2.4.3",
      remediationOptions: [
        {
          key: "TIDY_CSV_XLSX",
          label: "Menyediakan berkas terbuka terbaca mesin (CSV/XLSX) bertabel rapi: 1 baris judul kolom unik, tanpa sel digabung, dan tanpa baris subtotal sisipan.",
        },
        {
          key: "HIGH_RES_PDF",
          label: "Mencetak ulang PDF dengan resolusi lebih tinggi dan mempertahankan baris subtotal abu-abu.",
        },
        {
          key: "LOCK_PASSWORD_XLSX",
          label: "Mengunci berkas Excel dengan kata sandi agar tidak dapat dibaca mesin Portal Satu Data.",
        },
      ],
      correctRemediationKey: "TIDY_CSV_XLSX",
      correctFeedback: makeFeedback(
        "correct",
        "Tepat. Mengirim PDF hasil cetak dengan sel digabung dan subtotal sisipan melanggar aturan pertukaran data terbaca mesin (Permenkominfo 1/2023).",
        "Terapkan 5 aturan tabel rapi untuk menghilangkan sel digabung dan baris subtotal tengah lalu simpan ke format CSV dan XLSX.",
        "Periksa lampiran tabel yang dikirim bidang Anda ke Diskominfo: apakah masih berupa PDF atau Excel dengan sel digabung?",
      ),
      incorrectFeedback: makeFeedback(
        "incorrect",
        "Belum tepat. Portal Satu Data mensyaratkan format terbuka terbaca mesin (CSV/XLSX) dengan struktur tabel rapi tanpa sel digabung maupun baris subtotal di badan tabel.",
        "Gunakan daftar periksa 5 aturan tabel rapi sebelum mengunggah berkas ke Portal Satu Data.",
        "Uji satu file XLSX dinas Anda dengan mengekspornya ke CSV: apakah seluruh kolom sejajar tanpa sel kosong akibat penggabungan?",
      ),
    },
    {
      defectId: "CAP-06",
      order: 6,
      artifactSection: "6. Keseragaman Kode Wilayah Antar-Bidang",
      rawStatement:
        "Bidang Koperasi menulis kecamatan memakai 01-Pasar, 02-Bukit, sedangkan Bidang Perdagangan memakai KEC.A, KEC.B tanpa kode Kemendagri-Wilkerstat.",
      linkedJobAid: "JA-04",
      epssOptions: [
        { key: "1.4.1", label: "Kode wilayah tidak seragam dan memakai singkatan buatan sendiri antar-bidang" },
        { key: "2.3.2", label: "Jadwal rilis tahunan (ARC) belum dipublikasikan" },
        { key: "5.1.3", label: "Survei kepuasan pengguna layanan belum dilaksanakan" },
      ],
      correctEpssKey: "1.4.1",
      remediationOptions: [
        {
          key: "UNIFY_KEMENDAGRI_WILKERSTAT",
          label: "Menyeragamkan kode referensi seluruh bidang dalam satu dinas memakai Kode Wilayah Kemendagri yang dicocokkan dengan jembatan Wilkerstat sig.bps.go.id.",
        },
        {
          key: "KEEP_INTERNAL_CODES",
          label: "Membiarkan masing-masing bidang memakai kode singkat internal agar lebih cepat diketik.",
        },
        {
          key: "USE_ROMAN_NUMERALS",
          label: "Mengubah seluruh nama kecamatan menjadi angka Romawi I, II, III.",
        },
      ],
      correctRemediationKey: "UNIFY_KEMENDAGRI_WILKERSTAT",
      correctFeedback: makeFeedback(
        "correct",
        "Tepat. Seluruh unit dalam satu dinas wajib memakai satu kode referensi seragam mengacu Kode Wilayah Kemendagri dan jembatan Wilkerstat di sig.bps.go.id.",
        "Unduh tabel master kode wilayah baku dan terapkan pada seluruh bidang di OPD.",
        "Bandingkan kode kecamatan pada dua bidang berbeda di dinas Anda: apakah sudah memakai kode Kemendagri resmi yang identik?",
      ),
      incorrectFeedback: makeFeedback(
        "incorrect",
        "Belum tepat. Kode buatan internal yang berbeda antar-bidang menghalangi penggabungan data antar-bidang dan lintas dinas.",
        "Terapkan daftar master Kode Wilayah Kemendagri-Wilkerstat di seluruh bidang kerja.",
        "Cek dataset lintas bidang di folder dinas Anda: kolom wilayah mana yang masih memakai singkatan lokal?",
      ),
    },
    {
      defectId: "CAP-07",
      order: 7,
      artifactSection: "7. Kelengkapan Unit Pelapor & Nol Palsu",
      rawStatement:
        "Dari 8 kecamatan, 1 kecamatan belum menyetor laporan koperasi aktif; staf menuliskan nilai 0 pada kolom jumlah koperasi aktif kecamatan tersebut agar rumus SUM berjalan.",
      linkedJobAid: "JA-05",
      epssOptions: [
        { key: "4.4_2.2.1", label: "Unit belum melapor diisi angka 0 sehingga memunculkan nol palsu" },
        { key: "1.2.1", label: "Kelengkapan metadata kegiatan belum terisi" },
        { key: "5.3.3", label: "Kesiapan pengolahan Big Data belum terpenuhi" },
      ],
      correctEpssKey: "4.4_2.2.1",
      remediationOptions: [
        {
          key: "GATE2_STATUS_NA",
          label: "Menerapkan pemeriksaan kelengkapan (Gate 2): memisahkan kolom status_unit = BELUM_LAPOR/SUSULAN dan mengisi sel nilai dengan NA/kosong (bukan 0 palsu) sambil menagih laporan.",
        },
        {
          key: "KEEP_ZERO_FOR_SUM",
          label: "Mempertahankan angka 0 agar rumus SUM tidak menampilkan peringatan dan langsung menerbitkan total kabupaten.",
        },
        {
          key: "DELETE_UNREPORTED_ROW",
          label: "Menghapus baris kecamatan yang belum melapor dari file Excel.",
        },
      ],
      correctRemediationKey: "GATE2_STATUS_NA",
      correctFeedback: makeFeedback(
        "correct",
        "Tepat. Menulis angka 0 untuk kecamatan yang belum melapor menciptakan nol palsu yang merusak keakuratan angka dan keterbandingan antar-periode.",
        "Terapkan catatan pelacakan unit dengan kolom status_unit terpisah dan isi sel nilai dengan NA sampai laporan resmi diterima.",
        "Periksa rekap bulanan di bidang Anda: adakah angka 0 yang sebenarnya berasal dari unit yang belum mengirim laporan?",
      ),
      incorrectFeedback: makeFeedback(
        "incorrect",
        "Belum tepat. Memasukkan angka 0 atau menghapus baris kecamatan yang belum melapor mengacaukan rata-rata dan tren tahunan.",
        "Gunakan aturan pemeriksaan kelengkapan (Gate 2) untuk membedakan status belum melapor (NA) dari angka nol yang memang benar terjadi.",
        "Tinjau kolom angka pada rekap kecamatan terakhir di dinas Anda: sudahkah NA dipisahkan dari angka nol riil?",
      ),
    },
    {
      defectId: "CAP-08",
      order: 8,
      artifactSection: "8. Perlindungan Privasi & Tingkat Akses Data",
      rawStatement:
        "Tabel lampiran Daftar UMKM Penerima Hibah Alat Produksi yang akan diunggah terbuka di situs web memuat kolom NIK Pemilik (SIM-NIK-001), Nama Lengkap, dan baris Kecamatan Puncak: n = 1 usaha penjahit disabilitas.",
      linkedJobAid: "JA-06",
      epssOptions: [
        { key: "6.4_4.1.4", label: "Data individu NIK masih terbuka dan sel kecil n = 1 berisiko membocorkan identitas" },
        { key: "1.1.1", label: "Standar data ukuran dan satuan belum terpisah" },
        { key: "2.3.2", label: "Ketepatan waktu jadwal rilis belum dievaluasi" },
      ],
      correctEpssKey: "6.4_4.1.4",
      remediationOptions: [
        {
          key: "RESTRICT_AND_SUPPRESS_N1",
          label: "Memisahkan data mikro ber-NIK ke akses Tertutup/Terbatas, menghapus kolom identitas pada berkas Terbuka, dan menyamarkan atau menggabung sel kecil n <= 2 (Kec. Puncak n = 1).",
        },
        {
          key: "KEEP_OPEN_FOR_TRANSPARENCY",
          label: "Tetap mempublikasikan NIK dan nama lengkap secara terbuka dengan alasan transparansi anggaran.",
        },
        {
          key: "REMOVE_NAME_ONLY",
          label: "Cukup menghapus Nama Lengkap saja namun tetap menayangkan sel n = 1 penjahit disabilitas di Kecamatan Puncak secara terbuka.",
        },
      ],
      correctRemediationKey: "RESTRICT_AND_SUPPRESS_N1",
      correctFeedback: makeFeedback(
        "correct",
        "Tepat. Berkas terbuka dilarang memuat data individu ber-NIK atau nama maupun sel kecil n = 1 yang memungkinkan warga mengenali kelompok rentan secara tidak langsung (UU 16/1997 Pasal 21 dan UU 27/2022).",
        "Pisahkan tingkat akses data (Terbuka, Terbatas, Tertutup), hapus seluruh identitas langsung, dan samarkan sel n <= 2 beserta pasangannya.",
        "Cek lampiran penerima bantuan atau data rentan di portal dinas Anda: apakah NIK dan sel n <= 2 sudah sepenuhnya dihapus atau digabung?",
      ),
      incorrectFeedback: makeFeedback(
        "incorrect",
        "Belum tepat. Kebocoran kolom NIK maupun penayangan sel n = 1 penjahit disabilitas pada berkas terbuka melanggar kerahasiaan data pribadi warga (UU 16/1997 Pasal 21 dan UU 27/2022).",
        "Jalankan pemeriksaan privasi sebelum rilis: keluarkan seluruh kolom identitas langsung dan samarkan atau gabungkan sel n <= 2.",
        "Periksa tabel rincian penerima manfaat yang disiapkan untuk situs web OPD Anda: adakah sel berisiko n = 1 atau n = 2 yang masih tampak?",
      ),
    },
    {
      defectId: "CAP-09",
      order: 9,
      artifactSection: "9. Lampu Merah Gate 1, Jadwal Rilis, & SOP Revisi",
      rawStatement:
        "Staf menganggap Lampu Merah pemeriksaan awal (Gate 1) berarti aman (mengikuti salah cetak modul lama), dan belum memiliki jadwal rilis tahunan (ARC) maupun SOP Revisi Data terbuka.",
      linkedJobAid: "JA-05",
      epssOptions: [
        { key: "GATE1_ARC_SOP", label: "Lampu Merah Gate 1 tetap dijalankan, serta jadwal rilis dan SOP Revisi belum dibuat" },
        { key: "4.2.2", label: "Pemetaan 8 area manajemen data DAMA belum lengkap" },
        { key: "1.4.1", label: "Kode referensi wilayah antar-bidang belum disamakan" },
      ],
      correctEpssKey: "GATE1_ARC_SOP",
      remediationOptions: [
        {
          key: "HALT_ESCALATE_AND_PUBLISH_ARC_SOP",
          label: "Meluruskan salah cetak modul lama: tahan atau hentikan proses saat Lampu Merah dan eskalasi ke Sign-off Person, serta terbitkan jadwal rilis tahunan (ARC) dan SOP Revisi Data terbuka.",
        },
        {
          key: "CONTINUE_ON_RED_LIGHT",
          label: "Melanjutkan pengumpulan data saat Lampu Merah karena mengikuti salah cetak di modul lama tanpa membuat jadwal rilis maupun SOP Revisi.",
        },
        {
          key: "REPLACE_SILENTLY",
          label: "Mengganti file di portal secara diam-diam jika nanti ditemukan kesalahan tanpa dokumen SOP Revisi.",
        },
      ],
      correctRemediationKey: "HALT_ESCALATE_AND_PUBLISH_ARC_SOP",
      correctFeedback: makeFeedback(
        "correct",
        "Tepat. Status Lampu Merah Gate 1 mewajibkan tahan atau hentikan pengumpulan sementara dan eskalasi ke Sign-off Person (meluruskan salah cetak modul lama), sekaligus mewajibkan jadwal rilis tahunan (ARC) dan SOP Revisi Data terbuka.",
        "Gunakan panduan Gate 1 bersih, terbitkan jadwal rilis di portal OPD, dan siapkan templat SOP Revisi Data satu halaman.",
        "Sudahkah unit Anda menunjuk Sign-off Person untuk Gate 1 serta menerbitkan jadwal rilis ARC dan SOP Revisi Data?",
      ),
      incorrectFeedback: makeFeedback(
        "incorrect",
        "Belum tepat. Salah cetak modul lama harus diluruskan: Lampu Merah Gate 1 wajib menahan atau menghentikan proses sementara serta eskalasi ke Sign-off Person, disertai penyusunan jadwal rilis dan SOP Revisi Data.",
        "Buka panduan Gate 1 bersih dan draf SOP Revisi Data sebelum siklus rilis berikutnya berjalan.",
        "Cek dokumen kendali mutu dinas Anda hari ini: apakah prosedur henti-eskalasi Lampu Merah, jadwal rilis, dan SOP Revisi sudah tersedia?",
      ),
    },
    {
      defectId: "CAP-10",
      order: 10,
      artifactSection: "10. Klaim Level 4 Kualitas Data & Syarat Big Data",
      rawStatement:
        "Dinas langsung mengklaim Level 4 di semua indikator kualitas data karena rapat rutin staf setiap Senin pagi dianggap sebagai reviu evaluasi tahunan, serta mengklaim Level 3 pada Big Data karena seorang pegawai mengumpulkan tangkapan layar komentar Instagram secara manual.",
      linkedJobAid: "JA-07",
      epssOptions: [
        { key: "M13_5.3.3", label: "Klaim Level 4 tanpa reviu tahunan resmi dan klaim Big Data tanpa 5 syarat lengkap" },
        { key: "1.3.1", label: "Format tabel Excel masih memakai sel digabung" },
        { key: "3.1.1", label: "Pengecekan duplikasi data di portal INDAH belum dilakukan" },
      ],
      correctEpssKey: "M13_5.3.3",
      remediationOptions: [
        {
          key: "AUDIT_EVIDEN_ANNUAL_AND_5PILLARS",
          label: "Menyesuaikan klaim dengan bukti nyata: kualitas data Level 4 wajib evaluasi formal minimal 1 (satu) kali dalam setahun berberita acara; Big Data wajib memenuhi seluruh 5 syarat sekaligus.",
        },
        {
          key: "USE_MONDAY_PHOTO",
          label: "Tetap mengajukan foto rapat Senin pagi sebagai bukti Level 4 dan tangkapan layar Instagram untuk Level 3 Big Data.",
        },
        {
          key: "CLAIM_LEVEL_5",
          label: "Menaikkan klaim ke Level 5 agar mendapat nilai tertinggi meski tanpa notulen evaluasi.",
        },
      ],
      correctRemediationKey: "AUDIT_EVIDEN_ANNUAL_AND_5PILLARS",
      correctFeedback: makeFeedback(
        "correct",
        "Tepat. Level 4 kualitas data mewajibkan dokumentasi evaluasi formal minimal 1 (satu) kali dalam setahun (undangan, daftar hadir, notulen, berita acara), sedangkan Big Data menuntut 5 syarat sekaligus (kebijakan, SOP, tim khusus, laporan uji kualitas, rilis publik).",
        "Uji setiap klaim nilai mandiri memakai daftar periksa 3 lapis agar selaras dengan pemeriksaan tim penilai BPS.",
        "Tinjau klaim nilai mandiri di unit Anda: bagian mana yang belum memiliki berita acara reviu tahunan atau masih kurang bukti dukungnya?",
      ),
      incorrectFeedback: makeFeedback(
        "incorrect",
        "Belum tepat. Rapat rutin Senin tanpa notulen evaluasi indikator tidak memenuhi syarat Level 4 kualitas data (minimal 1 kali dalam setahun), dan tangkapan layar manual tidak memenuhi 5 syarat wajib Big Data.",
        "Lakukan pemeriksaan bukti berjenjang sebelum mengunggah klaim di aplikasi penilaian.",
        "Periksa kembali kelengkapan bukti kualitas data dan inovasi data OPD Anda menggunakan standar bukti formal.",
      ),
    },
  ],
};

// Validate all Capstone feedback payloads and Gate 1 advisory on module load
for (const defect of CAPSTONE_3A_DOSSIER.defects) {
  assertValidFeedbackPayload(defect.correctFeedback);
  assertValidFeedbackPayload(defect.incorrectFeedback);
  if (defect.defectId === "CAP-09") {
    const gateCheck = validateGate1Advisory(
      defect.correctFeedback.task_correction_ft,
    );
    if (!gateCheck.ok) {
      throw new Error(
        `CAP-09 Gate 1 advisory violation: ${gateCheck.errors.join(" ")}`,
      );
    }
  }
}

/**
 * Evaluates a learner's Tier 3A Independent Audit submission across the 10 planted
 * defects (5 points per EPSS rule match + 5 points per concrete remediation = 100 max).
 * Pass threshold is >= 75/100.
 */
export function evaluateCapstone3A(
  submissions: readonly CapstoneDefectSubmission[],
): CapstoneEvaluationResult {
  const byId = new Map<string, CapstoneDefectSubmission>();
  for (const sub of submissions) {
    byId.set(sub.defectId, sub);
  }

  let totalScore = 0;
  const defectResults: CapstoneDefectResult[] = CAPSTONE_3A_DOSSIER.defects.map(
    (defect) => {
      const sub = byId.get(defect.defectId);
      const epssMatched = sub?.epssKey === defect.correctEpssKey;
      const remediationMatched =
        sub?.remediationKey === defect.correctRemediationKey;
      const pointsEarned =
        (epssMatched ? CAPSTONE_POINTS_PER_IDENTIFICATION : 0) +
        (remediationMatched ? CAPSTONE_POINTS_PER_REMEDIATION : 0);

      totalScore += pointsEarned;

      const isFullMatch = epssMatched && remediationMatched;
      const isPartialMatch = !isFullMatch && (epssMatched || remediationMatched);

      let feedback: FeedbackPayload;
      if (isFullMatch) {
        feedback = defect.correctFeedback;
      } else if (isPartialMatch) {
        feedback = makeFeedback(
          "partial",
          `Sebagian tepat (${pointsEarned}/10 poin pada ${defect.artifactSection}). ${
            epssMatched
              ? "Pilihan masalah utamanya sudah tepat, namun langkah perbaikan teknisnya belum sesuai."
              : "Langkah perbaikan sudah mengarah tepat, namun pilihan jenis masalah utamanya belum sesuai."
          }`,
          defect.incorrectFeedback.process_guidance_fp,
          defect.incorrectFeedback.self_regulation_fr,
        );
      } else {
        feedback = defect.incorrectFeedback;
      }

      return {
        defectId: defect.defectId,
        order: defect.order,
        artifactSection: defect.artifactSection,
        epssMatched,
        remediationMatched,
        pointsEarned,
        maxPoints:
          CAPSTONE_POINTS_PER_IDENTIFICATION + CAPSTONE_POINTS_PER_REMEDIATION,
        linkedJobAid: defect.linkedJobAid,
        feedback,
      };
    },
  );

  const passed = totalScore >= CAPSTONE_PASS_SCORE;
  const summaryFeedback = passed
    ? makeFeedback(
        "correct",
        `Lulus Ujian Audit Berkas dengan skor ${totalScore} dari ${CAPSTONE_MAX_SCORE} poin (ambang batas >= ${CAPSTONE_PASS_SCORE}). Anda siap menyusun Bundel Karya Nyata OPD pada tahap penyusunan portofolio 20 JP.`,
        "Lanjutkan ke menu Alat Bantu (/alat-bantu) untuk mengemas berkas kerja aktif OPD Anda dengan standar data, tabel rapi, metadata, dan bebas bocor privasi.",
        "Pilih satu dataset aktif di unit Anda minggu ini untuk diterapkan langsung sebagai Bundel Karya Nyata OPD.",
      )
    : makeFeedback(
        "incorrect",
        `Skor Ujian Audit Berkas saat ini ${totalScore} dari ${CAPSTONE_MAX_SCORE} poin dan belum memenuhi ambang batas lulus >= ${CAPSTONE_PASS_SCORE}.`,
        "Tinjau kembali butir temuan yang belum tepat menggunakan alat bantu terbuka lalu perbaiki pilihan masalah dan langkah perbaikannya.",
        "Butir mana di antara privasi data warga, kelengkapan unit pelapor, atau bukti evaluasi tahunan yang masih tertukar pada hasil audit Anda?",
      );

  return {
    score: totalScore,
    maxScore: CAPSTONE_MAX_SCORE,
    passScore: CAPSTONE_PASS_SCORE,
    passed,
    defectResults,
    summaryFeedback,
  };
}
