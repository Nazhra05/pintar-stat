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
  opdName: "Dinas Koperasi, UMKM, dan Perdagangan Kabupaten M",
  evaluationYearLabel: "Tahun Evaluasi t",
  passScore: CAPSTONE_PASS_SCORE,
  maxScore: CAPSTONE_MAX_SCORE,
  durationMinutes: 60,
  privacyNotice:
    "Seluruh identitas responden menggunakan penanda sintetik (SIM-NIK-001 s.d. SIM-NIK-003). Dilarang mengunggah NIK 16 digit atau data warga asli.",
  artifactPreview: {
    fileName: "Omzet_UMKM.pdf + Lampiran_Hibah_Terbuka.xlsx",
    formatLabel: "PDF Cetak + XLSX Campuran (Status: Publik/Terbuka)",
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
        "Tabel judul 3 baris merged cells",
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
      "Klaim kegiatan N-2 memakai Survei Omzet 1.500 UMKM Kuliner yang baru selesai wawancara bulan lalu (tahun t) dan belum terbit.",
      "MS-Keg/Var/Ind belum diisi (direncanakan menyusul bulan depan setelah laporan dicetak).",
      "Gate 1 Lampu Merah dibiarkan berjalan tanpa eskalasi; dokumen ARC dan SOP Revisi Data belum dibuat.",
    ],
  },
  defects: [
    {
      defectId: "CAP-01",
      order: 1,
      artifactSection: "1. Klaim Kegiatan N-2",
      rawStatement:
        "Memasukkan Survei Omzet 1.500 UMKM Kuliner yang baru selesai pengumpulan kuesionernya bulan lalu (tahun t), masih dalam tahap entri dan belum dipublikasikan.",
      linkedJobAid: "JA-07",
      epssOptions: [
        { key: "N2_RULE", label: "PerBPS 3/2022 Kegiatan N-2 (t-2 / t-1 tuntas diseminasi)" },
        { key: "1.1.1", label: "1.1.1 Standar Data Statistik" },
        { key: "5.3.3", label: "5.3.3 Pemanfaatan Big Data" },
      ],
      correctEpssKey: "N2_RULE",
      remediationOptions: [
        {
          key: "SWAP_T2_T1",
          label: "Mengganti kandidat dengan kegiatan t-2 atau t-1 yang sudah tuntas diseminasi dan lengkap evidennya.",
        },
        {
          key: "WAIT_ENTRY",
          label: "Tetap memaksa kegiatan tahun t masuk SIMBATIK sambil menunggu tahap entri selesai.",
        },
        {
          key: "SPLIT_SAMPLE",
          label: "Mengurangi jumlah sampel menjadi 100 UMKM agar dianggap selesai lebih cepat.",
        },
      ],
      correctRemediationKey: "SWAP_T2_T1",
      correctFeedback: makeFeedback(
        "correct",
        "Tepat. Hanya kegiatan dalam kurun N-2 (t-2 atau t-1) yang telah tuntas diseminasi dan lengkap evidennya yang layak diajukan pada penilaian EPSS (PerBPS 3/2022).",
        "Gunakan daftar periksa seleksi kegiatan N-2 di JA-07 bersama BPS Pembina Data sebelum mengunci kandidat di SIMBATIK.",
        "Cek tanggal publikasi dua kegiatan utama pilihan OPD Anda: apakah keduanya benar-benar selesai diseminasi pada t-2 atau t-1?",
      ),
      incorrectFeedback: makeFeedback(
        "incorrect",
        "Belum tepat. Kegiatan tahun berjalan (tahun t) yang masih proses entri melanggar ketentuan kegiatan N-2 dalam PerBPS 3/2022 dan akan ditolak saat verifikasi.",
        "Pilih kegiatan t-2 atau t-1 yang tuntas diseminasi menggunakan kriteria seleksi N-2 di JA-07.",
        "Periksa daftar kegiatan tahun lalu di bidang Anda: kegiatan mana yang paling lengkap dokumen perencanaan hingga publikasinya?",
      ),
    },
    {
      defectId: "CAP-02",
      order: 2,
      artifactSection: "2. Pengajuan ROMANTIK",
      rawStatement:
        "Karena survei omzet dibiayai dana APBD dinas, staf tidak mengajukan ROMANTIK ke BPS karena menganggap itu bukan survei nasional.",
      linkedJobAid: "JA-01",
      epssOptions: [
        { key: "5.2.1", label: "5.2.1 Rekomendasi Kegiatan Statistik (PP 51/1999 Ps. 26(2), M-04)" },
        { key: "1.4.1", label: "1.4.1 Kode Referensi Wilayah" },
        { key: "2.3.2", label: "2.3.2 Advanced Release Calendar (ARC)" },
      ],
      correctEpssKey: "5.2.1",
      remediationOptions: [
        {
          key: "REGISTER_ROMANTIK",
          label: "Mengecek INDAH lalu mendaftarkan kegiatan survei APBD ke ROMANTIK sebelum pengumpulan lapangan dan melaporkan hasilnya ke BPS.",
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
        "Tepat. PP 51/1999 Ps. 26(2) dan indikator 5.2.1 mewajibkan survei sektor daerah berdana APBD tetap mendaftar ke ROMANTIK sebelum turun lapangan.",
        "Ikuti alur cek INDAH dan pendaftaran ROMANTIK di Paspor JA-01 serta simpan bukti tanda terima pengajuan dan kode rekomendasinya.",
        "Cek seluruh rencana survei tahun berjalan di OPD Anda: kegiatan mana yang belum terdaftar di romantik.bps.go.id?",
      ),
      incorrectFeedback: makeFeedback(
        "incorrect",
        "Belum tepat. Sumber dana APBD maupun cakupan kabupaten tetap terikat kewajiban rekomendasi BPS (ROMANTIK) sesuai PP 51/1999 Ps. 26(2) dan rubrik EPSS 5.2.1.",
        "Jalankan langkah pendaftaran ROMANTIK pada JA-01 sebelum mencetak kuesioner atau memulai wawancara.",
        "Periksa daftar rencana kegiatan pengumpulan data tahun ini: mana yang perlu diajukan ke ROMANTIK bulan ini?",
      ),
    },
    {
      defectId: "CAP-03",
      order: 3,
      artifactSection: "3. Standar Data Statistik 1.1.1",
      rawStatement:
        "Indikator diberi judul Persentase UMKM Naik Kelas namun hanya berisi kalimat definisi umum tanpa merinci Klasifikasi skala usaha (Mikro/Kecil/Menengah), Ukuran, dan Satuan.",
      linkedJobAid: "JA-02",
      epssOptions: [
        { key: "1.1.1", label: "1.1.1 Standar Data Statistik (PerBPS 4/2020 & SDSN PerBPS 10/2023)" },
        { key: "4.2.2", label: "4.2.2 Manajemen Data DAMA" },
        { key: "3.3.2", label: "3.3.2 Uji Kerahasiaan" },
      ],
      correctEpssKey: "1.1.1",
      remediationOptions: [
        {
          key: "COMPLETE_5_SDS",
          label: "Melengkapi seluruh 5 komponen SDS (Konsep, Definisi, Klasifikasi UMKM resmi, Ukuran Persentase, Satuan Persen) mengacu SDSN/INDAH.",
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
        "Tepat. Indikator 1.1.1 (PerBPS 4/2020 dan SDSN PerBPS 10/2023) menuntut kelengkapan 5 komponen SDS termasuk klasifikasi skala usaha resmi serta pemisahan Ukuran dan Satuan.",
        "Lengkapi 5 baris SDS menggunakan pembangun draf di JA-02 dan padankan definisinya dengan referensi INDAH.",
        "Periksa satu dokumen SDS indikator unggulan OPD Anda: apakah kelima komponennya sudah terisi tanpa mencampur Ukuran dan Satuan?",
      ),
      incorrectFeedback: makeFeedback(
        "incorrect",
        "Belum tepat. Kalimat definisi umum tanpa Klasifikasi, Ukuran, dan Satuan melanggar PerBPS 4/2020 dan menggagalkan pemenuhan indikator berbobot tinggi 1.1.1.",
        "Buka JA-02 untuk menyusun ulang Konsep, Definisi, Klasifikasi UMKM resmi, Ukuran, dan Satuan.",
        "Buka tabel daftar indikator OPD Anda: indikator mana yang belum merinci klasifikasi dan satuannya?",
      ),
    },
    {
      defectId: "CAP-04",
      order: 4,
      artifactSection: "4. Metadata 1.2.1 & 6.1.1",
      rawStatement:
        "MS-Keg/Var/Ind belum diisi; staf menulis catatan: Metadata akan disusun bulan depan setelah laporan dicetak pimpinan.",
      linkedJobAid: "JA-03",
      epssOptions: [
        { key: "1.2.1_6.1.1", label: "1.2.1 Metadata Statistik & 6.1.1 Sinkronisasi Pra-Rilis (M-09)" },
        { key: "4.3.1", label: "4.3.1 Kolaborasi Penyelenggaraan" },
        { key: "5.1.3", label: "5.1.3 Layanan & Literasi Data" },
      ],
      correctEpssKey: "1.2.1_6.1.1",
      remediationOptions: [
        {
          key: "DRAFT_DESIGN_SYNC",
          label: "Menyusun draf MS-Keg/Var/Ind sejak tahap desain (3.2.3) dan menyinkronkannya dengan kolom data final sebelum rilis (6.1.1).",
        },
        {
          key: "WRITE_AFTER_PRINT",
          label: "Menunda penyusunan metadata hingga akhir tahun setelah seluruh laporan dicetak.",
        },
        {
          key: "ONLY_MS_KEG",
          label: "Cukup mengisi MS-Keg saja dan mengosongkan MS-Var serta MS-Ind.",
        },
      ],
      correctRemediationKey: "DRAFT_DESIGN_SYNC",
      correctFeedback: makeFeedback(
        "correct",
        "Tepat. Metadata bersifat memayungi sejak tahap perencanaan/desain (1.2.1, GSBPM 3.2.3) dan wajib disinkronkan dengan berkas data final tepat sebelum diseminasi (6.1.1).",
        "Gunakan templat MS-Keg, MS-Var, dan MS-Ind di JA-03 sebelum pengumpulan data dimulai, lalu verifikasi ulang saat pra-rilis.",
        "Apakah dataset yang akan Anda terbitkan bulan ini sudah memiliki draf MS-Var yang sesuai dengan nama kolom tabelnya?",
      ),
      incorrectFeedback: makeFeedback(
        "incorrect",
        "Belum tepat. Menunda metadata hingga laporan dicetak melanggar 1.2.1 dan memicu kegagalan sinkronisasi data-metadata 6.1.1 serta hilangnya memori kerja bila staf mutasi.",
        "Isi draf MS-Keg/Var/Ind sejak awal menggunakan JA-03 sebelum turun lapangan atau menghimpun data UPTD.",
        "Cek berkas kerja di unit Anda: dokumen mana yang datanya sudah terbit tetapi MS-Var dan MS-Ind-nya masih kosong?",
      ),
    },
    {
      defectId: "CAP-05",
      order: 5,
      artifactSection: "5. Format Berkas & Interoperabilitas",
      rawStatement:
        "File lampiran omzet sementara dikirim dalam satu berkas Omzet_UMKM.pdf hasil cetak tabel Excel yang memiliki 3 baris merged cells di bagian judul dan baris subtotal per kecamatan berwarna abu-abu.",
      linkedJobAid: "JA-04",
      epssOptions: [
        { key: "1.3.1_2.4.3", label: "1.3.1 Interoperabilitas & 2.4.3 Format Terbuka (Permenkominfo 1/2023, M-07)" },
        { key: "5.2.1", label: "5.2.1 Rekomendasi ROMANTIK" },
        { key: "4.2.1", label: "4.2.1 SDM Bidang Statistik" },
      ],
      correctEpssKey: "1.3.1_2.4.3",
      remediationOptions: [
        {
          key: "TIDY_CSV_XLSX",
          label: "Menyediakan berkas terbuka terbaca mesin (CSV/XLSX) bertabel rapi: 1 baris header unik, nol merged cells, dan nol baris subtotal sisipan.",
        },
        {
          key: "HIGH_RES_PDF",
          label: "Mencetak ulang PDF dengan resolusi lebih tinggi dan mempertahankan baris subtotal abu-abu.",
        },
        {
          key: "LOCK_PASSWORD_XLSX",
          label: "Mengunci berkas Excel dengan kata sandi agar tidak dapat dibaca mesin Portal SDI.",
        },
      ],
      correctRemediationKey: "TIDY_CSV_XLSX",
      correctFeedback: makeFeedback(
        "correct",
        "Tepat. Mengirim PDF hasil cetak dengan merged cells dan subtotal sisipan melanggar interoperabilitas sintaktik/struktural (1.3.1, 2.4.3, Permenkominfo 1/2023).",
        "Terapkan 5 Hukum Tabel Rapi di JA-04 untuk menghilangkan merged cells dan baris subtotal tengah lalu simpan ke format CSV dan XLSX.",
        "Periksa lampiran tabel yang dikirim bidang Anda ke Diskominfo: apakah masih berupa PDF atau Excel dengan sel digabung?",
      ),
      incorrectFeedback: makeFeedback(
        "incorrect",
        "Belum tepat. Portal SDI mensyaratkan format terbuka terbaca mesin (CSV/XLSX) dengan struktur tabel rapi tanpa sel digabung maupun baris subtotal di badan tabel (1.3.1, 2.4.3).",
        "Gunakan daftar periksa 5 Hukum Tabel Rapi pada JA-04 sebelum mengunggah berkas ke Portal SDI.",
        "Uji satu file XLSX dinas Anda dengan mengekspornya ke CSV: apakah seluruh kolom sejajar tanpa sel kosong akibat merge?",
      ),
    },
    {
      defectId: "CAP-06",
      order: 6,
      artifactSection: "6. Keseragaman Kode Wilayah",
      rawStatement:
        "Bidang Koperasi menulis kecamatan memakai 01-Pasar, 02-Bukit, sedangkan Bidang Perdagangan memakai KEC.A, KEC.B tanpa kode Kemendagri-Wilkerstat.",
      linkedJobAid: "JA-04",
      epssOptions: [
        { key: "1.4.1", label: "1.4.1 Kode Referensi Wilayah & Data Induk (M-08)" },
        { key: "2.3.2", label: "2.3.2 Jadwal Rilis ARC" },
        { key: "5.1.3", label: "5.1.3 Survei Kepuasan Layanan" },
      ],
      correctEpssKey: "1.4.1",
      remediationOptions: [
        {
          key: "UNIFY_KEMENDAGRI_WILKERSTAT",
          label: "Menyeragamkan kode referensi seluruh bidang dalam satu dinas memakai Kode Wilayah Kemendagri yang divalidasi jembatan Wilkerstat sig.bps.go.id.",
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
        "Tepat. Indikator 1.4.1 mewajibkan seluruh Produsen Data dalam satu instansi menggunakan satu kode referensi seragam mengacu Kode Wilayah Kemendagri dan jembatan Wilkerstat sig.bps.go.id.",
        "Unduh tabel master kode wilayah baku pada JA-04 dan terapkan pada seluruh bidang di OPD.",
        "Bandingkan kode kecamatan pada dua bidang berbeda di dinas Anda: apakah sudah memakai kode Kemendagri resmi yang identik?",
      ),
      incorrectFeedback: makeFeedback(
        "incorrect",
        "Belum tepat. Kode buatan internal yang berbeda antar-bidang menghalangi integrasi data dan menggagalkan pencapaian Level 3 pada indikator 1.4.1.",
        "Terapkan kamus master Kode Wilayah Kemendagri-Wilkerstat dari JA-04 di seluruh bidang kerja.",
        "Cek dataset lintas bidang di folder dinas Anda: kolom wilayah mana yang masih memakai singkatan lokal?",
      ),
    },
    {
      defectId: "CAP-07",
      order: 7,
      artifactSection: "7. Kelengkapan Unit GSBPM 4.4",
      rawStatement:
        "Dari 8 kecamatan, 1 kecamatan belum menyetor laporan koperasi aktif; staf menuliskan nilai 0 pada kolom jumlah koperasi aktif kecamatan tersebut agar rumus SUM berjalan.",
      linkedJobAid: "JA-05",
      epssOptions: [
        { key: "4.4_2.2.1", label: "GSBPM 4.4 Kelengkapan Unit, 2.2.1 Akurasi, & 2.5.1 Keterbandingan (M-06)" },
        { key: "1.2.1", label: "1.2.1 Kelengkapan MS-Keg" },
        { key: "5.3.3", label: "5.3.3 Kematangan Big Data" },
      ],
      correctEpssKey: "4.4_2.2.1",
      remediationOptions: [
        {
          key: "GATE2_STATUS_NA",
          label: "Menerapkan Gate 2: memisahkan kolom status_unit = BELUM_LAPOR/SUSULAN dan mengisi sel nilai dengan NA/kosong (bukan 0 palsu) sambil mengonfirmasi kecamatan tertinggal.",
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
        "Tepat. Menulis angka 0 untuk unit yang belum melapor menciptakan nol palsu yang merusak akurasi 2.2.1 dan keterbandingan 2.5.1 (GSBPM 4.4).",
        "Terapkan log Gate 2 pada JA-05 dengan kolom status_unit terpisah (BELUM_LAPOR/SUSULAN) dan nilai NA sampai laporan sah diterima.",
        "Periksa rekap bulanan di bidang Anda: adakah angka 0 yang sebenarnya berasal dari unit yang belum mengirim laporan?",
      ),
      incorrectFeedback: makeFeedback(
        "incorrect",
        "Belum tepat. Memasukkan 0 atau menghapus baris unit belum melapor mengacaukan rata-rata dan tren historis (melanggar GSBPM 4.4, 2.2.1, dan 2.5.1).",
        "Gunakan aturan Gate 2 pada JA-05 untuk membedakan status BELUM_LAPOR (NA) dari nilai nol riil terverifikasi.",
        "Tinjau kolom angka pada rekap kecamatan terakhir di dinas Anda: sudahkah NA dipisahkan dari angka nol riil?",
      ),
    },
    {
      defectId: "CAP-08",
      order: 8,
      artifactSection: "8. Privasi 6.4 & Kelayakan Akses 4.1.4",
      rawStatement:
        "Tabel lampiran Daftar UMKM Penerima Hibah Alat Produksi yang akan diunggah terbuka di situs web memuat kolom NIK Pemilik (SIM-NIK-001), Nama Lengkap, dan baris Kecamatan Puncak: n = 1 usaha penjahit disabilitas.",
      linkedJobAid: "JA-06",
      epssOptions: [
        { key: "6.4_4.1.4", label: "GSBPM 6.4 Privasi, 3.3.2, 4.1.4, & 5.3.2 (UU 16/1997 Ps. 21 & UU 27/2022, M-10)" },
        { key: "1.1.1", label: "1.1.1 Standar Data Statistik" },
        { key: "2.3.2", label: "2.3.2 Ketepatan Rilis ARC" },
      ],
      correctEpssKey: "6.4_4.1.4",
      remediationOptions: [
        {
          key: "RESTRICT_AND_SUPPRESS_N1",
          label: "Memisahkan data mikro ber-NIK ke status Closed/Restricted, menghapus kolom identitas pada berkas Terbuka, dan menekan/menggabung sel kecil n <= 2 (Kec. Puncak n = 1).",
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
        "Tepat. Berkas terbuka dilarang memuat data mikro ber-NIK/Nama (Closed/Restricted) maupun sel kecil n = 1 yang memungkinkan identifikasi tidak langsung atas kelompok rentan (UU 16/1997 Ps. 21, UU 27/2022, 3.3.2, 4.1.4).",
        "Audit berkas memakai daftar periksa JA-06 untuk mengklasifikasikan tier akses (Open/Restricted/Closed) dan menekan sel n <= 2 beserta sel pasangannya.",
        "Cek lampiran penerima bantuan atau data rentan di portal dinas Anda: apakah NIK dan sel n <= 2 sudah sepenuhnya dihapus atau diagregasi?",
      ),
      incorrectFeedback: makeFeedback(
        "incorrect",
        "Belum tepat. Kebocoran kolom NIK maupun penayangan sel n = 1 penjahit disabilitas pada berkas terbuka melanggar kerahasiaan data individu (UU 16/1997 Ps. 21, UU 27/2022, 4.1.4).",
        "Jalankan pemeriksaan privasi JA-06: keluarkan seluruh kolom identitas langsung dan lakukan suppression/agregasi untuk sel n <= 2.",
        "Periksa tabel rincian penerima manfaat yang disiapkan untuk situs web OPD Anda: adakah sel berisiko n = 1 atau n = 2 yang masih tampak?",
      ),
    },
    {
      defectId: "CAP-09",
      order: 9,
      artifactSection: "9. Rilis, Quality Gate 1, ARC, & SOP Revisi",
      rawStatement:
        "Staf menganggap Lampu Merah Gate 1 berarti aman (merujuk salah cetak Modul 2), dan belum memiliki ARC (2.3.2) maupun SOP Revisi Data (2.2.1).",
      linkedJobAid: "JA-05",
      epssOptions: [
        { key: "GATE1_ARC_SOP", label: "Gate 1 Lampu Merah (M-14), 2.3.2 ARC, & 2.2.1 SOP Revisi Data (M-15)" },
        { key: "4.2.2", label: "4.2.2 Manajemen Data DAMA" },
        { key: "1.4.1", label: "1.4.1 Kode Referensi Wilayah" },
      ],
      correctEpssKey: "GATE1_ARC_SOP",
      remediationOptions: [
        {
          key: "HALT_ESCALATE_AND_PUBLISH_ARC_SOP",
          label: "Mengkarantina salah cetak Modul 2: tahan/hentikan proses saat Lampu Merah dan eskalasi ke Sign-off Person, serta terbitkan ARC (2.3.2) dan SOP Revisi Data terbuka (2.2.1).",
        },
        {
          key: "CONTINUE_ON_RED_LIGHT",
          label: "Melanjutkan pengumpulan data saat Lampu Merah karena mengikuti salah cetak di Modul 2 tanpa membuat ARC maupun SOP Revisi.",
        },
        {
          key: "REPLACE_SILENTLY",
          label: "Mengganti file di portal secara diam-diam jika nanti ditemukan kesalahan tanpa dokumen SOP Revisi.",
        },
      ],
      correctRemediationKey: "HALT_ESCALATE_AND_PUBLISH_ARC_SOP",
      correctFeedback: makeFeedback(
        "correct",
        "Tepat. Status Lampu Merah Gate 1 mewajibkan tahan/hentikan pengumpulan sementara dan eskalasi ke Sign-off Person (mengkarantina typo Modul 2 L507), sekaligus mewajibkan ketersediaan ARC (2.3.2) dan SOP Revisi Data terbuka (2.2.1).",
        "Gunakan tabel Gate 1 bersih dan templat 1-halaman SOP Revisi Data pada JA-05 serta publikasikan kalender ARC di halaman portal OPD.",
        "Sudahkah unit Anda menunjuk Sign-off Person Gate 1 serta menerbitkan jadwal rilis ARC dan SOP Revisi Data?",
      ),
      incorrectFeedback: makeFeedback(
        "incorrect",
        "Belum tepat. Salah cetak Modul 2 L507 harus dikarantina: Lampu Merah Gate 1 wajib menahan atau menghentikan proses sementara serta eskalasi ke Sign-off Person, disertai penyusunan ARC (2.3.2) dan SOP Revisi Data (2.2.1).",
        "Buka panduan Gate 1 bersih dan draf SOP Revisi pada JA-05 sebelum siklus rilis berikutnya berjalan.",
        "Cek dokumen kendali mutu dinas Anda hari ini: apakah prosedur henti-eskalasi Lampu Merah, ARC, dan SOP Revisi sudah tersedia?",
      ),
    },
    {
      defectId: "CAP-10",
      order: 10,
      artifactSection: "10. Klaim SIMBATIK Domain 2 Level 4 & Big Data 5.3.3",
      rawStatement:
        "Dinas langsung mengklaim Level 4 di semua indikator Domain 2 karena rapat rutin staf setiap Senin pagi dianggap sebagai reviu evaluasi tahunan, serta mengklaim Level 3 pada 5.3.3 Big Data karena seorang pegawai mengumpulkan tangkapan layar komentar Instagram secara manual.",
      linkedJobAid: "JA-07",
      epssOptions: [
        { key: "M13_5.3.3", label: "M-13 Inflasi Klaim Level 4 Domain 2 & 5 Syarat Kumulatif Big Data 5.3.3" },
        { key: "1.3.1", label: "1.3.1 Interoperabilitas Tabel Rapi" },
        { key: "3.1.1", label: "3.1.1 Identifikasi Kebutuhan INDAH" },
      ],
      correctEpssKey: "M13_5.3.3",
      remediationOptions: [
        {
          key: "AUDIT_EVIDEN_ANNUAL_AND_5PILLARS",
          label: "Menurunkan klaim sesuai eviden nyata: Domain 2 Level 4 wajib reviu formal minimal 1 (satu) kali dalam setahun berberita acara; 5.3.3 wajib memenuhi 5 syarat kumulatif.",
        },
        {
          key: "USE_MONDAY_PHOTO",
          label: "Tetap mengajukan foto rapat Senin pagi sebagai bukti Level 4 Domain 2 dan tangkapan layar IG untuk Level 3 Big Data.",
        },
        {
          key: "CLAIM_LEVEL_5",
          label: "Menaikkan klaim ke Level 5 agar mendapat nilai IPS tertinggi meski tanpa notulen evaluasi.",
        },
      ],
      correctRemediationKey: "AUDIT_EVIDEN_ANNUAL_AND_5PILLARS",
      correctFeedback: makeFeedback(
        "correct",
        "Tepat. Level 4 Domain 2 mewajibkan dokumentasi reviu dan evaluasi formal minimal 1 (satu) kali dalam setahun (undangan, daftar hadir, notulen, berita acara), sedangkan 5.3.3 Big Data menuntut 5 syarat kumulatif (kebijakan, SOP, tim khusus, QA, rilis publik).",
        "Uji setiap klaim SIMBATIK memakai ceklis eviden JA-07 agar selaras dengan standar verifikasi TPB.",
        "Tinjau klaim nilai mandiri di SIMBATIK unit Anda: indikator mana yang belum memiliki berita acara reviu tahunan atau masih kurang eviden?",
      ),
      incorrectFeedback: makeFeedback(
        "incorrect",
        "Belum tepat. Rapat rutin Senin tanpa notulen evaluasi indikator tidak memenuhi syarat Level 4 Domain 2 (minimal 1 kali dalam setahun), dan tangkapan layar manual tidak memenuhi 5 syarat kumulatif 5.3.3.",
        "Lakukan verifikasi berjenjang menggunakan ceklis eviden JA-07 sebelum mengunggah klaim di SIMBATIK.",
        "Periksa kembali kelengkapan eviden Domain 2 dan inovasi data OPD Anda menggunakan standar bukti JA-07.",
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
              ? "Identifikasi kode aturan sudah tepat, namun langkah perbaikan teknisnya belum sesuai."
              : "Langkah perbaikan sudah mengarah tepat, namun identifikasi kode EPSS atau regulasinya belum sesuai."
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
        `Lulus Audit Kapston Tier 3A dengan skor ${totalScore} dari ${CAPSTONE_MAX_SCORE} poin (ambang batas >= ${CAPSTONE_PASS_SCORE}). Anda siap menyusun Bundel Karya Nyata OPD pada Tier 3B (20 JP).`,
        "Lanjutkan ke menu Alat Bantu (/alat-bantu) untuk mengemas berkas kerja aktif OPD Anda memakai JA-02 sampai JA-07 bebas cacat privasi.",
        "Pilih satu dataset aktif di unit Anda minggu ini untuk diterapkan langsung sebagai Bundel Karya Nyata Tier 3B.",
      )
    : makeFeedback(
        "incorrect",
        `Skor Audit Kapston Tier 3A saat ini ${totalScore} dari ${CAPSTONE_MAX_SCORE} poin dan belum memenuhi ambang batas lulus >= ${CAPSTONE_PASS_SCORE}.`,
        "Tinjau kembali butir cacat yang belum tepat menggunakan referensi terbuka JA-01 sampai JA-07 lalu perbaiki identifikasi kode dan langkah perbaikannya.",
        "Butir mana di antara cacat privasi 6.4, kelengkapan 4.4, atau kelengkapan eviden SIMBATIK yang masih tertukar pada hasil audit Anda?",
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
