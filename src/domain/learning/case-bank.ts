import { assertValidFeedbackPayload } from "@/domain/assessment/feedback-validator";
import type { FeedbackPayload } from "@/domain/curriculum/types";

export type CaseId =
  | "CASE-01"
  | "CASE-02"
  | "CASE-03"
  | "CASE-04"
  | "CASE-05"
  | "CASE-06";

export type ScaffoldingLevel =
  | "worked_example"
  | "completion_problem"
  | "independent_audit";

export type OpdSector =
  | "Disdik"
  | "Dinkes"
  | "Distan"
  | "PUPR"
  | "Dinsos_Dukcapil"
  | "Diskominfo_TPI";

export type WorkflowType = "Kompromin" | "Survei" | "Hybrid" | "BigData";

export interface WorkedExamplePin {
  pinNumber: 1 | 2 | 3 | 4;
  title: string;
  sdiStageLabel: string;
  jobAidCode: string;
  epssCodes: readonly string[];
  beforeExcerpt: string;
  afterExcerpt: string;
  causalExplanation: string;
  feedback: FeedbackPayload;
}

export interface CompletionRepairSlot {
  slotId: string;
  aspectLabel: string;
  brokenExcerpt: string;
  jobAidCode: string;
  jobAidRuleSummary: string;
  options: ReadonlyArray<{
    id: string;
    label: string;
    isCorrect: boolean;
  }>;
  correctFeedback: FeedbackPayload;
  incorrectFeedback: FeedbackPayload;
}

export interface AuditEpssOption {
  code: string;
  label: string;
  isActualBreach: boolean;
}

export interface CaseArtifactPreview {
  fileName: string;
  formatLabel: string;
  headers: readonly string[];
  rows: ReadonlyArray<readonly string[]>;
  metadataNotes: readonly string[];
}

export interface CaseScenarioPack {
  caseId: CaseId;
  title: string;
  shortLabel: string;
  scaffoldingLevel: ScaffoldingLevel;
  scaffoldingLabel: string;
  opdSector: OpdSector;
  opdName: string;
  workflowType: WorkflowType;
  epssCoverage: readonly string[];
  misconceptionsAddressed: readonly string[];
  situationSummary: string;
  artifactPreview: CaseArtifactPreview;
  workedPins?: readonly WorkedExamplePin[];
  prePopulatedPercent?: number;
  prePopulatedCleanItems?: readonly string[];
  completionRepairs?: readonly CompletionRepairSlot[];
  auditRoleLabel?: string;
  auditPrompt?: string;
  auditEpssOptions?: readonly AuditEpssOption[];
  auditExpectedReturnSteps?: readonly string[];
  auditFeedbackCorrect?: FeedbackPayload;
  auditFeedbackPartial?: FeedbackPayload;
  auditFeedbackIncorrect?: FeedbackPayload;
  caseSummaryFeedback: FeedbackPayload;
}

export const CASE_BANK: readonly CaseScenarioPack[] = [
  {
    caseId: "CASE-01",
    title: "Dinas Pendidikan: Kompromin Data Putus Sekolah & Ruang Kelas SD/SMP",
    shortLabel: "Disdik (Contoh Kerja)",
    scaffoldingLevel: "worked_example",
    scaffoldingLabel: "State A: Contoh Kerja Lengkap",
    opdSector: "Disdik",
    opdName: "Dinas Pendidikan dan Kebudayaan",
    workflowType: "Kompromin",
    epssCoverage: [
      "1.1.1",
      "1.2.1",
      "1.3.1",
      "1.4.1",
      "2.2.1",
      "2.3.1",
      "2.4.3",
      "2.5.1",
      "3.1.1",
      "4.1.4",
      "5.2.1",
      "5.3.2",
    ],
    misconceptionsAddressed: ["M-03", "M-04", "M-06", "M-07", "M-08", "M-10", "M-11", "M-14"],
    situationSummary:
      "Rekap 12 Korwil (214 SD) sebelumnya dikirim lewat grup pesan sebagai Excel warna-warni dengan sel digabung, tanpa definisi siswa pindah ke madrasah, dan 2 kecamatan terpencil yang terlambat selalu dibiarkan bernilai 0.",
    artifactPreview: {
      fileName: "Rekap_Putus_Sekolah_Disdik_Before_After.xlsx",
      formatLabel: "Perbandingan Before -> After",
      headers: [
        "kode_kecamatan",
        "npsn",
        "putus_sekolah_sd",
        "status_kelengkapan_unit",
        "level_akses",
      ],
      rows: [
        ["131101", "10303101", "2", "LENGKAP_TERVERIFIKASI", "Open (Agregat Kecamatan)"],
        ["131102", "10303145", "NA", "SUSULAN_TERTUNDA", "Ditahan Gate 2"],
        ["131103", "10303188", "0", "NIHIL_TERVERIFIKASI", "Open (Agregat Kecamatan)"],
      ],
      metadataNotes: [
        "SDS 5 Komponen: Anak Putus Sekolah Jenjang SD tidak termasuk mutasi resmi ke MI Kemenag.",
        "MS-Var Rumus: (Jumlah Siswa SD Putus Sekolah t / Jumlah Siswa Terdaftar Awal t) x 100%.",
        "Disclosure Control 6.4: 4 desa dengan n=1 kasus disabilitas ditekan ke agregat Kecamatan.",
      ],
    },
    workedPins: [
      {
        pinNumber: 1,
        title: "SDS 5 Komponen, MS-Var, & ROMANTIK Sukarela",
        sdiStageLabel: "Tahap 1: Perencanaan & Desain",
        jobAidCode: "JA-02",
        epssCodes: ["1.1.1", "1.2.1", "3.1.1", "5.2.1"],
        beforeExcerpt:
          "Definisi putus sekolah tidak tertulis; draf MS-Var ditunda ke akhir tahun; tidak mengajukan ROMANTIK karena dianggap bukan survei.",
        afterExcerpt:
          "Cek INDAH dan SIPD-RI agar tidak duplikasi BPS; susun 5 komponen SDS (mengecualikan pindah resmi ke MI); isi MS-Keg/Var/Ind sejak awal; ajukan ROMANTIK sukarela demi pembinaan dan poin 5.2.1.",
        causalExplanation:
          "Menurut PP 51/1999 Ps. 26(2), Kompromin memang tidak wajib hukum seperti survei, namun pendaftaran sukarela ROMANTIK melindungi skor indikator 5.2.1 (3,96% IPS) sekaligus membakukan rumus MS-Var sebelum data dikumpulkan.",
        feedback: {
          correctness_state: "correct",
          task_correction_ft:
            "Pin 1 menunjukkan kepatuhan 1.1.1, 1.2.1, dan 5.2.1 sejak Tahap 1 sebelum berkas Korwil masuk.",
          process_guidance_fp:
            "Gunakan JA-02 untuk mengunci 5 komponen SDS dan JA-03 untuk mendraf MS-Var sebelum pengumpulan.",
          self_regulation_fr:
            "Periksa indikator kinerja utama di unit kerja Anda: apakah rumus pembilang dan penyebut sudah tertulis di MS-Var sebelum semester dimulai?",
          validator_flag: "NO_FS_PRAISE",
        },
      },
      {
        pinNumber: 2,
        title: "Quality Gate 1 Clean & Tabel Rapi NPSN-Kemendagri",
        sdiStageLabel: "Tahap 1-2: Gate 1 & Akuisisi",
        jobAidCode: "JA-04",
        epssCodes: ["1.3.1", "1.4.1"],
        beforeExcerpt:
          "File Excel warna-warni memakai merged cells; kode kecamatan diketik bebas; kekhawatiran salah baca Lampu Merah Modul 2.",
        afterExcerpt:
          "Satu baris header tunggal tanpa subtotal tengah; kunci unik NPSN dan Kode Wilayah Kemendagri; Lampu Merah Gate 1 wajib tahan berkas dan eskalasi ke Sign-off Person dalam 2 hari kerja.",
        causalExplanation:
          "Mengacu perbaikan erratum Modul 2 (M-14), Lampu Merah berarti ambang toleransi terlampaui sehingga penerimaan berkas wajib ditahan dan dieskalasi ke Kepala Bidang (Sign-off Person), bukan dilanjutkan.",
        feedback: {
          correctness_state: "correct",
          task_correction_ft:
            "Pin 2 menuntaskan hambatan interoperabilitas 1.3.1, penyeragaman kode 1.4.1, dan proteksi Gate 1.",
          process_guidance_fp:
            "Terapkan aturan Tabel Rapi di JA-04 serta cek ambang Hijau/Kuning/Merah di JA-05 sebelum konsolidasi.",
          self_regulation_fr:
            "Cek templat Excel pengumpulan rutin dari unit pelapor Anda: adakah baris judul bertingkat atau sel digabung yang masih dipakai?",
          validator_flag: "NO_FS_PRAISE",
        },
      },
      {
        pinNumber: 3,
        title: "Audit Kelengkapan Unit 4.4 Anti False-Zero",
        sdiStageLabel: "Tahap 2: Audit Gate 2",
        jobAidCode: "JA-05",
        epssCodes: ["2.2.1", "2.3.1", "3.2.1"],
        beforeExcerpt:
          "Kecamatan Rantau Jaya (9 SD) dan Lembah Selatan (7 SD) terlambat kirim karena gangguan jaringan, lalu dibiarkan 0 pada total kabupaten.",
        afterExcerpt:
          "Kolom status_kelengkapan_unit diisi SUSULAN_TERTUNDA (nilai NA); pengumpulan diperpanjang sesuai SLA 5 hari kerja; agregat hanya dikunci setelah 214 SD lengkap terverifikasi termasuk bukti nihil 0.",
        causalExplanation:
          "Membiarkan unit yang belum melapor bernilai 0 mencampuradukkan nihil resmi dengan non-respons (M-06, GSBPM 4.4), menurunkan angka putus sekolah secara artifisial.",
        feedback: {
          correctness_state: "correct",
          task_correction_ft:
            "Pin 3 menjaga akurasi GSBPM 4.4 dan indikator 2.2.1 dengan memisahkan SUSULAN_TERTUNDA dari angka nol riil.",
          process_guidance_fp:
            "Jalankan JA-05 Langkah Gate 2 dengan menambahkan kolom status_kelengkapan_unit sebelum fungsi SUM dijalankan.",
          self_regulation_fr:
            "Pada rekap terakhir di meja kerja Anda, bagaimana Anda membedakan unit yang memang bernilai nol dengan unit yang belum mengirim laporan?",
          validator_flag: "NO_FS_PRAISE",
        },
      },
      {
        pinNumber: 4,
        title: "Rekonsiliasi Kemenag, Kontrol Privasi 6.4, & Reviu Tahunan",
        sdiStageLabel: "Tahap 3-4: Pengolahan, Rilis, & Reviu",
        jobAidCode: "JA-06",
        epssCodes: ["2.5.1", "2.5.2", "4.1.4", "5.3.2"],
        beforeExcerpt:
          "Berkas kerja berisi identitas siswa dan 4 desa dengan n=1 kasus disabilitas hampir dirilis terbuka; lonjakan ruang kelas rusak 2,4% akibat perubahan ambang Permendikbud dibiarkan tanpa catatan.",
        afterExcerpt:
          "Rekonsiliasi 14 anak pindah MI Kemenag; hapus kolom identitas di berkas Open dan agregasikan desa n=1..2 ke tingkat Kecamatan; tulis catatan jeda seri 3 baris; rilis di Portal SDI sesuai ARC plus Berita Acara Reviu Tahunan.",
        causalExplanation:
          "UU 16/1997 Ps. 21 dan UU 27/2022 melarang identifikasi langsung maupun tidak langsung pada tabel terbuka (n=1 desa rawan dikenali warga), sementara Domain 2 mewajibkan reviu dan evaluasi minimal 1 (satu) kali dalam setahun untuk Level 4.",
        feedback: {
          correctness_state: "correct",
          task_correction_ft:
            "Pin 4 mengamankan kerahasiaan 6.4 (4.1.4), transparansi jeda seri 2.5.1, rilis Portal SDI 5.3.2, dan syarat Level 4 Domain 2.",
          process_guidance_fp:
            "Lakukan uji JA-06 sebelum rilis Portal SDI dan dokumentasikan Berita Acara rapat reviu tahunan di JA-07.",
          self_regulation_fr:
            "Apakah unit Anda sudah memiliki jadwal rapat evaluasi tahunan tertulis dan catatan kaki saat aturan teknis indikator berubah?",
          validator_flag: "NO_FS_PRAISE",
        },
      },
    ],
    caseSummaryFeedback: {
      correctness_state: "correct",
      task_correction_ft:
        "Seluruh 4 pin Contoh Kerja Disdik menunjukkan alur lengkap SDI Tahap 1 sampai Tahap 4 sesuai EPSS.",
      process_guidance_fp:
        "Terapkan urutan JA-02, JA-03, JA-04, JA-05, JA-06, dan JA-07 untuk setiap kompromin tahunan.",
      self_regulation_fr:
        "Identifikasi satu tahap dari 4 pin di atas yang paling sering terlewat pada laporan rutin unit Anda.",
      validator_flag: "NO_FS_PRAISE",
    },
  },
  {
    caseId: "CASE-02",
    title: "Dinas Kesehatan: Kompromin Kunjungan Hipertensi & Stunting Puskesmas",
    shortLabel: "Dinkes (Pelengkapan 30%)",
    scaffoldingLevel: "completion_problem",
    scaffoldingLabel: "State B: Masalah Pelengkapan (30% Terisi)",
    opdSector: "Dinkes",
    opdName: "Dinas Kesehatan",
    workflowType: "Kompromin",
    epssCoverage: ["1.1.1", "1.4.1", "2.2.1", "2.3.1", "2.5.2", "3.2.1", "3.3.2", "4.1.4", "5.3.2"],
    misconceptionsAddressed: ["M-02", "M-05", "M-06", "M-08", "M-10", "M-15"],
    situationSummary:
      "Berkas draf semester I dari 15 Puskesmas (30% template sudah rapi) diunggah langsung ke situs pribadi Dinkes tanpa lewat Portal SDI, memuat kode internal PKM-01..03, angka 0 untuk Puskesmas Anggrek yang belum melapor, kolom SIM-NIK dan balita n=1, serta koreksi rumus diam-diam.",
    artifactPreview: {
      fileName: "Data_Hipertensi_dan_Stunting_KabY_Sem1.xlsx",
      formatLabel: "Sheet Publik_Siap_Unduh (Sintetik)",
      headers: [
        "No",
        "Nama Wilayah Puskesmas",
        "Kode Unit",
        "Jumlah Kunjungan Hipertensi",
        "Balita Stunting Berat (n)",
        "Catatan Rujukan (Sintetik)",
      ],
      rows: [
        ["1", "Puskesmas Melati", "PKM-01", "640", "8", "SIM-NIK-0001 (Anak A, RT 02 Desa A)"],
        ["2", "Puskesmas Anggrek", "PKM-02", "0", "0", "Belum kirim laporan sampai tutup buku"],
        ["3", "Puskesmas Kenanga", "PKM-03", "312", "1 (Kelainan Jantung Bawaan)", "SIM-NIK-0003 (Anak C, Dusun Barat)"],
      ],
      metadataNotes: [
        "Narasi Pengantar: Menyatakan 4.210 kunjungan dari 210.000 penduduk dewasa (2,0%) sebagai prevalensi masyarakat.",
        "Riwayat Koreksi: Kesalahan rumus +120 kunjungan pada PKM-01 ditimpa diam-diam di situs dinas.",
      ],
    },
    prePopulatedPercent: 30,
    prePopulatedCleanItems: [
      "Header sheet sudah memakai satu baris tunggal tanpa sel digabung (1.3.1 terpenuhi sebagian).",
      "Periode cakupan semester I telah dicatat pada nama kegiatan dan berkas induk.",
      "Daftar 15 Puskesmas target sudah tercatat pada log pemantauan awal.",
    ],
    completionRepairs: [
      {
        slotId: "DINKES-1",
        aspectLabel: "1. Definisi & Interpretasi Cakupan (GSBPM 6.3 / EPSS 1.1.1)",
        brokenExcerpt:
          "Menyamakan 4.210 kunjungan berobat Puskesmas dengan prevalensi hipertensi masyarakat (2,0%).",
        jobAidCode: "JA-02",
        jobAidRuleSummary:
          "Register fasilitas kesehatan hanya merekam penduduk yang datang berobat ke fasilitas publik, bukan prevalensi populasi umum (M-05). Cek kesesuaian istilah di SDS & MS-Var.",
        options: [
          {
            id: "opt-a",
            label:
              "Ubah judul SDS/MS-Var menjadi Jumlah Kunjungan Pasien Terdiagnosis Hipertensi di Puskesmas dan tulis catatan keterbatasan cakupan (6.3).",
            isCorrect: true,
          },
          {
            id: "opt-b",
            label:
              "Pertahankan istilah prevalensi masyarakat tetapi tambahkan catatan bahwa angka 2,0% sudah cukup akurat.",
            isCorrect: false,
          },
        ],
        correctFeedback: {
          correctness_state: "correct",
          task_correction_ft:
            "Tepat: mengubah konsep ke kunjungan terdiagnosis Puskesmas mencegah salah tafsir M-05 sesuai EPSS 1.1.1, 2.5.2, dan GSBPM 6.3.",
          process_guidance_fp:
            "Lengkapi 5 komponen SDS di JA-02 dan dokumentasikan keterbatasan fasilitas publik pada MS-Var di JA-03.",
          self_regulation_fr:
            "Tinjau laporan layanan di OPD Anda: apakah data pendaftar layanan masih diberi judul seolah mencakup seluruh populasi kabupaten?",
          validator_flag: "NO_FS_PRAISE",
        },
        incorrectFeedback: {
          correctness_state: "incorrect",
          task_correction_ft:
            "Belum tepat: data kunjungan Puskesmas mengalami undercoverage terhadap warga yang berobat ke swasta atau belum diperiksa (1.1.1, M-05).",
          process_guidance_fp:
            "Buka JA-02 dan perbaiki konsep menjadi kunjungan pasien fasilitas pemerintah, lalu bandingkan dengan survei dasar (2.5.2).",
          self_regulation_fr:
            "Cek kembali definisi indikator di laporan rutin Anda agar klaim populasi tidak melampaui sumber datanya.",
          validator_flag: "NO_FS_PRAISE",
        },
      },
      {
        slotId: "DINKES-2",
        aspectLabel: "2. Kelengkapan Unit GSBPM 4.4 (Gate 2 / EPSS 2.2.1)",
        brokenExcerpt: "Puskesmas Anggrek (PKM-02) yang belum melapor diisi angka 0.",
        jobAidCode: "JA-05",
        jobAidRuleSummary:
          "Angka 0 hanya sah untuk laporan nihil terverifikasi. Unit yang belum setor wajib ditandai BELUM_LAPOR dan nilai NA (M-06).",
        options: [
          {
            id: "opt-a",
            label:
              "Pisahkan kolom status_laporan_unit, isi PKM-02 dengan nilai NA dan status BELUM_LAPOR, lalu kejar sesuai SLA Gate 2.",
            isCorrect: true,
          },
          {
            id: "opt-b",
            label: "Isi rata-rata dari 14 Puskesmas lain agar tabel langsung dapat dijumlahkan.",
            isCorrect: false,
          },
        ],
        correctFeedback: {
          correctness_state: "correct",
          task_correction_ft:
            "Tepat: memisahkan NA / BELUM_LAPOR menjaga keutuhan GSBPM 4.4 dan mencegah distorsi rata-rata (2.2.1, 2.3.1).",
          process_guidance_fp:
            "Ikuti langkah Gate 2 pada JA-05 untuk menagih unit tertunda sebelum penutupan angka kabupaten.",
          self_regulation_fr:
            "Periksa kolom numerik pada rekap terakhir Anda: adakah sel 0 yang sesungguhnya berarti belum ada laporan masuk?",
          validator_flag: "NO_FS_PRAISE",
        },
        incorrectFeedback: {
          correctness_state: "incorrect",
          task_correction_ft:
            "Belum tepat: mengisi 0 atau imputasi rata-rata tanpa prosedur resmi melanggar GSBPM 4.4 dan akurasi 2.2.1 (M-06).",
          process_guidance_fp:
            "Buka JA-05 Gate 2 dan tandai unit belum melapor dengan status BELUM_LAPOR serta catatan cakupan sementara.",
          self_regulation_fr:
            "Pastikan templat Anda memiliki kolom status unit sebelum rumus total dijalankan.",
          validator_flag: "NO_FS_PRAISE",
        },
      },
      {
        slotId: "DINKES-3",
        aspectLabel: "3. Kode Referensi 1.4.1 & Kanal Rilis 5.3.2",
        brokenExcerpt:
          "Memakai kode internal PKM-01..03 dan mengunggah langsung ke situs pribadi Dinkes.",
        jobAidCode: "JA-04",
        jobAidRuleSummary:
          "EPSS 1.4.1 mewajibkan kode referensi baku nasional (Kode Registrasi Fasyankes Kemenkes dan Kode Wilayah Kemendagri), dan 5.3.2 mewajibkan diseminasi terpusat lewat Portal SDI.",
        options: [
          {
            id: "opt-a",
            label:
              "Ganti PKM-01..03 dengan Kode Fasyankes Kemenkes serta Kode Kemendagri, lalu salurkan lewat verifikasi Walidata ke Portal SDI.",
            isCorrect: true,
          },
          {
            id: "opt-b",
            label: "Cukup tambahkan legenda PKM-01 di situs pribadi dinas tanpa Portal SDI.",
            isCorrect: false,
          },
        ],
        correctFeedback: {
          correctness_state: "correct",
          task_correction_ft:
            "Tepat: kode Fasyankes dan Kemendagri memenuhi 1.4.1 serta pelepasan via Walidata ke Portal SDI memenuhi 5.3.2.",
          process_guidance_fp:
            "Gunakan daftar cek JA-04 sebelum menyerahkan berkas ke Walidata Pendukung dan Walidata Diskominfo.",
          self_regulation_fr:
            "Apakah tabel fasyankes atau sekolah di unit Anda masih menggunakan kode buatan internal saat dikirim ke Diskominfo?",
          validator_flag: "NO_FS_PRAISE",
        },
        incorrectFeedback: {
          correctness_state: "incorrect",
          task_correction_ft:
            "Belum tepat: kode lokal PKM-01 menghambat integrasi lintas sistem (1.4.1) dan rilis di luar Portal SDI melanggar gerbang tunggal (5.3.2).",
          process_guidance_fp:
            "Rujuk JA-04 untuk mengganti kode internal dengan kode baku Kemenkes/Kemendagri sebelum mengirim ke Walidata.",
          self_regulation_fr:
            "Cocokkan kode unit pada berkas kerja Anda dengan tabel referensi resmi pada Portal SDI daerah.",
          validator_flag: "NO_FS_PRAISE",
        },
      },
      {
        slotId: "DINKES-4",
        aspectLabel: "4. Kontrol Kerahasiaan 6.4 & Klasifikasi Akses 4.1.4",
        brokenExcerpt:
          "Sheet publik berisi identitas rujukan (SIM-NIK) serta sel n=1 kelainan jantung bawaan per dusun.",
        jobAidCode: "JA-06",
        jobAidRuleSummary:
          "UU 16/1997 Ps. 21 dan UU 27/2022 melarang pembukaan identitas langsung (NIK/nama) maupun tidak langsung (sel kecil n=1..2 pada tab Open).",
        options: [
          {
            id: "opt-a",
            label:
              "Hapus kolom identitas ke berkas Closed medis internal, serta agregasikan/tekan sel n=1..2 ke tingkat Kecamatan pada berkas Open.",
            isCorrect: true,
          },
          {
            id: "opt-b",
            label: "Hapus nama anak tetapi biarkan kolom kode rujukan dan baris n=1 dusun tetap terbuka.",
            isCorrect: false,
          },
        ],
        correctFeedback: {
          correctness_state: "correct",
          task_correction_ft:
            "Tepat: menghapus mikrodata individu ke level Closed dan menekan sel n=1 menjaga perlindungan privasi 4.1.4 serta GSBPM 6.4.",
          process_guidance_fp:
            "Jalankan daftar periksa JA-06 untuk memastikan nol identitas individu dan nol sel kecil berisiko pada tab Open.",
          self_regulation_fr:
            "Periksa lampiran Excel yang biasa dibagikan ke publik di OPD Anda: apakah masih ada rincian kondisi medis atau sosial per dusun dengan n=1?",
          validator_flag: "NO_FS_PRAISE",
        },
        incorrectFeedback: {
          correctness_state: "incorrect",
          task_correction_ft:
            "Belum tepat: membiarkan baris n=1 kelainan jantung bawaan per dusun memungkinkan identifikasi tidak langsung oleh warga sekitar (4.1.4, M-10).",
          process_guidance_fp:
            "Buka JA-06 dan terapkan agregasi Kecamatan atau secondary suppression pada sel n=1..2 sebelum rilis.",
          self_regulation_fr:
            "Evaluasi kembali apakah rincian by-name/by-address sudah terpisah penuh dari paket data terbuka.",
          validator_flag: "NO_FS_PRAISE",
        },
      },
      {
        slotId: "DINKES-5",
        aspectLabel: "5. Perbaikan Data Terbit & SOP Revisi (EPSS 2.2.1 / 2.3.2)",
        brokenExcerpt:
          "Kesalahan rumus +120 kunjungan pada PKM-01 ditimpa diam-diam di situs web tanpa catatan ralat.",
        jobAidCode: "JA-05",
        jobAidRuleSummary:
          "EPSS 2.2.1 dan M-15 mewajibkan SOP Revisi Data resmi yang mencatat tanggal, versi tabel, baris berubah, dan alasan teknis.",
        options: [
          {
            id: "opt-a",
            label:
              "Terapkan SOP Revisi Data resmi: catat tanggal ralat, versi tabel, baris berubah, dan alasan koreksi rumus ke Walidata dan publik.",
            isCorrect: true,
          },
          {
            id: "opt-b",
            label: "Ganti file secepatnya tanpa pemberitahuan agar pengguna tidak bingung.",
            isCorrect: false,
          },
        ],
        correctFeedback: {
          correctness_state: "correct",
          task_correction_ft:
            "Tepat: transparansi log ralat memenuhi kewajiban SOP Revisi Data pada indikator 2.2.1 dan 2.3.2.",
          process_guidance_fp:
            "Isi templat SOP Revisi Data di JA-05 dan kirimkan pemberitahuan revisi bersama berkas pembaruan ke Walidata.",
          self_regulation_fr:
            "Apakah riwayat perbaikan angka di portal OPD Anda sudah mencantumkan tanggal revisi dan alasan teknisnya?",
          validator_flag: "NO_FS_PRAISE",
        },
        incorrectFeedback: {
          correctness_state: "incorrect",
          task_correction_ft:
            "Belum tepat: menimpa angka terbit secara diam-diam merusak kepercayaan pengguna dan melanggar SOP Revisi pada 2.2.1 (M-15).",
          process_guidance_fp:
            "Gunakan catatan ralat resmi pada JA-05 setiap kali angka yang telah terbit perlu dikoreksi.",
          self_regulation_fr:
            "Pastikan tim Anda memiliki log versi tabel sebelum mengunggah pembaruan ke Portal SDI.",
          validator_flag: "NO_FS_PRAISE",
        },
      },
    ],
    caseSummaryFeedback: {
      correctness_state: "correct",
      task_correction_ft:
        "Seluruh 5 cacat berkas Dinkes (cakupan 6.3, 4.4 false-zero, kode 1.4.1, privasi 6.4, dan SOP Revisi 2.2.1) berhasil diperbaiki.",
      process_guidance_fp:
        "Pertahankan urutan kerja JA-02 -> JA-04 -> JA-05 (Gate 2) -> JA-06 sebelum mengirim file ke Walidata.",
      self_regulation_fr:
        "Buka satu rekap layanan di meja kerja Anda minggu ini dan uji dengan 5 poin pemeriksaan di atas.",
      validator_flag: "NO_FS_PRAISE",
    },
  },
  {
    caseId: "CASE-03",
    title: "Dinas Pertanian: Kompromin Kios Pupuk vs Survei Produktivitas Padi",
    shortLabel: "Distan (Jalur Hibrida 30%)",
    scaffoldingLevel: "completion_problem",
    scaffoldingLabel: "State B: Masalah Pelengkapan Jalur Hibrida",
    opdSector: "Distan",
    opdName: "Dinas Pertanian dan Ketahanan Pangan",
    workflowType: "Hybrid",
    epssCoverage: ["1.3.1", "2.2.1", "3.1.2", "3.1.3", "3.2.1", "3.3.1", "5.2.1"],
    misconceptionsAddressed: ["M-03", "M-04", "M-07", "M-12"],
    situationSummary:
      "Distan menjalankan dua kegiatan sekaligus: Kegiatan A (Kompromin 42 kios pupuk dengan header 2 baris digabung serta baris subtotal kuning) dan Kegiatan B (Survei 160 petani pinggir jalan tanpa ROMANTIK, tanpa penimbang, tanpa KSA, dan tanpa SE/RSE).",
    artifactPreview: {
      fileName: "Penyaluran_Pupuk_dan_Survei_GKP_Distan.xlsx",
      formatLabel: "Lampiran Kegiatan A + Desain Kegiatan B",
      headers: ["Jenis Pupuk (Merge Row 1)", "Urea (ton)", "NPK (ton)", "Catatan Kios"],
      rows: [
        ["Kecamatan A - Kios 01", "14 ton", "8 ton", "Laporan lengkap"],
        ["Subtotal Kecamatan A (Kuning)", "62 ton", "31 ton", "Baris agregat sisipan"],
        ["Survei GKP (160 Petani)", "Convenience", "Tanpa ROMANTIK", "Tanpa bobot & SE/RSE"],
      ],
      metadataNotes: [
        "Kegiatan A: Kompromin penyaluran pupuk dari 42 kios resmi.",
        "Kegiatan B: Survei 160 petani sawah tadah hujan dekat jalan raya (N = 3.800 rumah tangga tani).",
      ],
    },
    prePopulatedPercent: 30,
    prePopulatedCleanItems: [
      "Populasi sasaran N = 3.800 rumah tangga tani tadah hujan sudah teridentifikasi.",
      "Daftar 42 kios pupuk bersubsidi resmi sudah memiliki catatan bulanan.",
    ],
    completionRepairs: [
      {
        slotId: "DISTAN-1",
        aspectLabel: "1. Kewajiban Hukum ROMANTIK Kegiatan B Survei (5.2.1)",
        brokenExcerpt:
          "Survei 160 petani dianggap survei kecil APBD daerah sehingga tidak didaftarkan ke ROMANTIK.",
        jobAidCode: "JA-01",
        jobAidRuleSummary:
          "Berdasarkan PP 51/1999 Ps. 26(2) dan UU 16/1997 Ps. 17, setiap kegiatan survei oleh instansi pemerintah termasuk APBD wajib mengajukan rekomendasi ROMANTIK ke BPS.",
        options: [
          {
            id: "opt-a",
            label:
              "Wajib mutlak ajukan ROMANTIK minimal 30 hari sebelum turun lapangan serta cek KSA/Ubinan BPS di INDAH (3.1.1).",
            isCorrect: true,
          },
          {
            id: "opt-b",
            label: "Tidak wajib karena anggaran survei bersumber dari APBD kabupaten, bukan APBN.",
            isCorrect: false,
          },
        ],
        correctFeedback: {
          correctness_state: "correct",
          task_correction_ft:
            "Tepat: survei 160 petani tetap berstatus Statistik Sektoral yang wajib rekomendasi ROMANTIK sesuai PP 51/1999 Ps. 26(2).",
          process_guidance_fp:
            "Cek ketersediaan data Ubinan/KSA di INDAH (JA-01) lalu ajukan ROMANTIK sebelum pelatihan petugas.",
          self_regulation_fr:
            "Cek rencana kerja OPD Anda tahun ini: adakah kegiatan survei beranggaran APBD yang belum terjadwal pengajuan ROMANTIK?",
          validator_flag: "NO_FS_PRAISE",
        },
        incorrectFeedback: {
          correctness_state: "incorrect",
          task_correction_ft:
            "Belum tepat: sumber anggaran APBD tidak membebaskan kewajiban hukum PP 51/1999 Ps. 26(2) untuk kegiatan survei (M-04, 5.2.1).",
          process_guidance_fp:
            "Gunakan panduan keputusan ROMANTIK pada JA-01 sebelum menandatangani surat tugas survei lapangan.",
          self_regulation_fr:
            "Pastikan tim perencana memeriksa klasifikasi Kompromin vs Survei sejak tahap penyusunan DPA.",
          validator_flag: "NO_FS_PRAISE",
        },
      },
      {
        slotId: "DISTAN-2",
        aspectLabel: "2. Status ROMANTIK Kegiatan A Kompromin (5.2.1)",
        brokenExcerpt: "Kegiatan A Kompromin 42 kios dibiarkan tanpa pencatatan rekomendasi.",
        jobAidCode: "JA-01",
        jobAidRuleSummary:
          "Kompromin tidak wajib hukum seperti survei (PP 51/1999), namun sangat dianjurkan didaftarkan sukarela ke ROMANTIK untuk pembinaan metode dan poin EPSS 5.2.1.",
        options: [
          {
            id: "opt-a",
            label:
              "Tidak wajib hukum seperti survei, tetapi sangat dianjurkan diajukan ke ROMANTIK guna pembinaan metode dan skor 5.2.1.",
            isCorrect: true,
          },
          {
            id: "opt-b",
            label: "Kompromin dilarang didaftarkan ke ROMANTIK karena khusus survei BPS.",
            isCorrect: false,
          },
        ],
        correctFeedback: {
          correctness_state: "correct",
          task_correction_ft:
            "Tepat: memisahkan kewajiban hukum survei dan anjuran strategis kompromin menuntaskan miskonsepsi M-04.",
          process_guidance_fp:
            "Catat rencana pendaftaran ROMANTIK kompromin strategis di JA-01 pada awal tahun anggaran.",
          self_regulation_fr:
            "Kompromin prioritas mana di dinas Anda yang layak diajukan ke ROMANTIK tahun ini untuk penguatan 5.2.1?",
          validator_flag: "NO_FS_PRAISE",
        },
        incorrectFeedback: {
          correctness_state: "incorrect",
          task_correction_ft:
            "Belum tepat: kompromin diperbolehkan dan dianjurkan mendaftar ROMANTIK untuk meraih validitas metode dan poin 5.2.1 (M-04).",
          process_guidance_fp:
            "Rujuk cabang keputusan ROMANTIK di JA-01 untuk membedakan kewajiban hukum dan strategi EPSS.",
          self_regulation_fr:
            "Verifikasi ulang apakah ada kegiatan kompromin strategis dinas Anda yang sudah memiliki surat rekomendasi BPS.",
          validator_flag: "NO_FS_PRAISE",
        },
      },
      {
        slotId: "DISTAN-3",
        aspectLabel: "3. Perbaikan Tabel Rapi Kegiatan A (EPSS 1.3.1 / M-07)",
        brokenExcerpt:
          "Header 2 baris digabung (Jenis Pupuk -> Urea | NPK), sel memuat teks '14 ton', dan ada baris subtotal kuning.",
        jobAidCode: "JA-04",
        jobAidRuleSummary:
          "Portal SDI menolak sel digabung, teks satuan dalam kolom angka, dan baris subtotal sisipan. Gunakan format long/tidy satu baris header.",
        options: [
          {
            id: "opt-a",
            label:
              "Hapus merge cells dan subtotal kuning; ubah menjadi kolom tidy (bulan, kode_kecamatan_kemendagri, id_kios, jenis_pupuk, realisasi_ton, status_laporan_kios) dengan angka murni.",
            isCorrect: true,
          },
          {
            id: "opt-b",
            label: "Pertahankan header 2 baris agar mudah dibaca pimpinan saat dicetak ke PDF.",
            isCorrect: false,
          },
        ],
        correctFeedback: {
          correctness_state: "correct",
          task_correction_ft:
            "Tepat: struktur long/tidy dengan angka murni tanpa subtotal sisipan memenuhi 1.3.1 dan Permenkominfo 1/2023.",
          process_guidance_fp:
            "Terapkan daftar periksa Tabel Rapi JA-04 sebelum mengekspor ke CSV.",
          self_regulation_fr:
            "Periksa tabel bulanan di komputer kerja Anda: apakah satuan seperti 'ton' atau 'unit' masih diketik di dalam sel angka?",
          validator_flag: "NO_FS_PRAISE",
        },
        incorrectFeedback: {
          correctness_state: "incorrect",
          task_correction_ft:
            "Belum tepat: sel digabung dan baris subtotal membuat berkas gagal dibaca mesin oleh Portal SDI (1.3.1, M-07).",
          process_guidance_fp:
            "Pisahkan tabel tampilan cetak (PDF) dari tabel data mentah CSV rapi mengikuti JA-04.",
          self_regulation_fr:
            "Uji satu sheet Excel kerja Anda dengan memastikan hanya ada tepat 1 baris judul kolom di baris pertama.",
          validator_flag: "NO_FS_PRAISE",
        },
      },
      {
        slotId: "DISTAN-4",
        aspectLabel: "4. Kerangka Sampel & Desain Probabilistik Kegiatan B (3.1.2)",
        brokenExcerpt:
          "Menarik 160 petani paling dekat jalan raya (convenience sampling) tanpa list frame.",
        jobAidCode: "JA-05",
        jobAidRuleSummary:
          "Convenience sampling menghasilkan bias seleksi karena sawah dekat jalan berbeda kondisi irigasinya. Bangun list frame (RDKK/Simluhtan) dan pakai sampling probabilistik.",
        options: [
          {
            id: "opt-a",
            label:
              "Bangun kerangka sampel dari daftar kelompok tani (RDKK/Simluhtan), lalu terapkan Stratified Systematic Sampling.",
            isCorrect: true,
          },
          {
            id: "opt-b",
            label: "Tambah jumlah petani pinggir jalan menjadi 300 orang tanpa mengubah cara pilih.",
            isCorrect: false,
          },
        ],
        correctFeedback: {
          correctness_state: "correct",
          task_correction_ft:
            "Tepat: kerangka sampel daftar dan Stratified Systematic Sampling menghilangkan bias seleksi (3.1.2).",
          process_guidance_fp:
            "Dokumentasikan metode penarikan sampel pada rancangan MS-Keg dan ajukan dalam berkas ROMANTIK.",
          self_regulation_fr:
            "Bila dinas Anda melakukan survei lapangan, daftar populasi resmi apa yang dipakai sebagai kerangka sampelnya?",
          validator_flag: "NO_FS_PRAISE",
        },
        incorrectFeedback: {
          correctness_state: "incorrect",
          task_correction_ft:
            "Belum tepat: memperbesar sampel convenience tidak menghilangkan bias seleksi sistematis (3.1.2).",
          process_guidance_fp:
            "Ganti metode pemilihan dengan rancangan probabilistik berbasis kerangka daftar sebelum turun lapangan.",
          self_regulation_fr:
            "Periksa apakah setiap unit populasi dalam target survei Anda memiliki peluang terpilih yang terukur.",
          validator_flag: "NO_FS_PRAISE",
        },
      },
      {
        slotId: "DISTAN-5",
        aspectLabel: "5. Pelatihan Konversi GKP/GKG, Penimbang, & Pelaporan SE/RSE (2.2.1)",
        brokenExcerpt:
          "Langsung merata-ratakan 160 angka panen tanpa bobot penimbang dan tanpa menghitung SE atau RSE.",
        jobAidCode: "JA-03",
        jobAidRuleSummary:
          "Survei sampel wajib menyamakan definisi konversi GKP/GKG di pelatihan petugas (3.1.3), menghitung bobot w_i = 1 / pi_i, serta melaporkan SE, CI, dan RSE di MS-Keg (2.2.1).",
        options: [
          {
            id: "opt-a",
            label:
              "Latih penyuluh untuk konversi GKP/GKG, hitung rata-rata tertimbang (w_i = 1 / pi_i), dan laporkan SE/MoE/CI/RSE di MS-Keg.",
            isCorrect: true,
          },
          {
            id: "opt-b",
            label: "Laporkan rata-rata sederhana saja agar angka lebih mudah dipahami.",
            isCorrect: false,
          },
        ],
        correctFeedback: {
          correctness_state: "correct",
          task_correction_ft:
            "Tepat: penggunaan penimbang serta keterbukaan SE dan RSE di MS-Keg memenuhi standar akurasi survei 2.2.1 dan 3.3.1.",
          process_guidance_fp:
            "Catat hasil perhitungan presisi (SE dan RSE) pada metadata kegiatan JA-03 sebelum diseminasi.",
          self_regulation_fr:
            "Apakah dokumen survei dinas Anda sebelumnya mencantumkan ukuran kesalahan sampel (RSE) secara terbuka?",
          validator_flag: "NO_FS_PRAISE",
        },
        incorrectFeedback: {
          correctness_state: "incorrect",
          task_correction_ft:
            "Belum tepat: rata-rata tanpa penimbang pada rancangan berstrata menghasilkan bias estimator, dan ketiadaan SE/RSE melanggar akurasi 2.2.1.",
          process_guidance_fp:
            "Hitung bobot desain sampel dan laporkan RSE (aman <= 25%) di MS-Keg menggunakan panduan JA-03.",
          self_regulation_fr:
            "Periksa apakah seluruh petugas lapangan menerima buku pedoman konversi satuan yang seragam.",
          validator_flag: "NO_FS_PRAISE",
        },
      },
    ],
    caseSummaryFeedback: {
      correctness_state: "correct",
      task_correction_ft:
        "Semua 5 perbaikan Jalur Hibrida Distan (pemilahan ROMANTIK, tabel rapi 1.3.1, kerangka sampel 3.1.2, serta bobot dan SE/RSE) telah tervalidasi.",
      process_guidance_fp:
        "Pisahkan jalur kerja Kompromin (JA-04/05) dengan jalur survei (ROMANTIK + desain sampel + RSE) agar tidak tumpang tindih.",
      self_regulation_fr:
        "Tinjau daftar kegiatan dinas Anda dan tandai mana yang murni kompromin dan mana yang memuat unsur survei sampel.",
      validator_flag: "NO_FS_PRAISE",
    },
  },
  {
    caseId: "CASE-04",
    title: "Dinas PUPR: Nota Pengembalian Verifikasi Walidata (RTLH & Air Minum)",
    shortLabel: "PUPR (Audit Mandiri)",
    scaffoldingLevel: "independent_audit",
    scaffoldingLabel: "State C: Audit Mandiri Penuh",
    opdSector: "PUPR",
    opdName: "Dinas PUPR dan Perkim",
    workflowType: "Kompromin",
    epssCoverage: ["1.1.1", "1.2.1", "1.3.1", "1.4.1", "2.2.1", "2.3.2", "2.4.1", "2.5.1", "3.4.1", "4.3.4"],
    misconceptionsAddressed: ["M-01", "M-02", "M-07", "M-08", "M-09", "M-11"],
    situationSummary:
      "Dinas PUPR mengirim berkas Rekap_RTLH_AirMinum_2025.pdf (hanya PDF scan tanda tangan Kepala Dinas), memakai kode buatan KEC-PEM-09, menunda MS-Var sampai November, tidak masuk ARC, dan menyembunyikan perubahan definisi RTLH (lonjakan 8,1% -> 14,6%).",
    artifactPreview: {
      fileName: "Rekap_RTLH_AirMinum_2025.pdf (Scan)",
      formatLabel: "PDF Scan Non-Machine-Readable",
      headers: ["Wilayah", "Kode Lokal", "Persentase RTLH 2024", "Persentase RTLH 2025", "Status Metadata"],
      rows: [
        ["Kecamatan Baru Pemekaran", "KEC-PEM-09", "8,1%", "14,6%", "MS-Var ditunda November"],
        ["Jadwal Rilis (ARC)", "Tidak ada", "Mendadak diminta Sekda", "Tanpa catatan kaki seri", "Hanya file PDF scan"],
      ],
      metadataNotes: [
        "Keterangan lisan staf: definisi 2025 ditambah syarat sanitasi aman sesuai surat edaran baru, sengaja tidak dicatat agar tidak membingungkan.",
      ],
    },
    auditRoleLabel: "Walidata Diskominfo (Modul 1 Gambar 5)",
    auditPrompt:
      "Tanpa petunjuk awal, pilih seluruh pelanggaran EPSS pada berkas ajuan PUPR, lalu susun komponen wajib Nota Pengembalian Verifikasi resmi.",
    auditEpssOptions: [
      { code: "1.3.1", label: "1.3.1 Interoperabilitas: berkas hanya PDF scan tanpa CSV/XLSX rapi", isActualBreach: true },
      { code: "1.2.1", label: "1.2.1 & 6.1.1 Metadata: MS-Var ditunda November tanpa sinkronisasi rilis", isActualBreach: true },
      { code: "1.4.1", label: "1.4.1 Kode Referensi: memakai kode buatan KEC-PEM-09 bukan Kemendagri-Wilkerstat", isActualBreach: true },
      { code: "2.5.1", label: "2.5.1 Konsistensi: menyembunyikan perubahan definisi (break in series 8,1% -> 14,6%)", isActualBreach: true },
      { code: "2.3.2", label: "2.3.2 & 1.1.1: tidak terdaftar di ARC dan belum merujuk definisi SDSN", isActualBreach: true },
      { code: "4.3.4", label: "4.3.4 Pembinaan Walidata: kembalikan ke Produsen Data plus Coaching Clinic, bukan diperbaiki sepihak", isActualBreach: true },
      { code: "5.3.3", label: "5.3.3 Pemanfaatan Big Data web scraping (tidak terkait berkas ini)", isActualBreach: false },
    ],
    auditExpectedReturnSteps: [
      "Tolak rilis PDF scan dan minta lampiran CSV/XLSX tabel rapi sesuai Permenkominfo 1/2023 (1.3.1).",
      "Minta pemenuhan MS-Keg/Var/Ind lengkap beserta rumus penyebut sebelum rilis (1.2.1, 6.1.1).",
      "Wajibkan konversi KEC-PEM-09 ke Kode Wilayah Kemendagri resmi dan jembatan Wilkerstat (1.4.1).",
      "Wajibkan catatan jeda seri (break in series) 3 baris untuk menjelaskan lonjakan 8,1% ke 14,6% (2.5.1).",
      "Tetapkan jadwal pada ARC tahunan, rujuk SDSN di INDAH, dan jadwalkan Coaching Clinic 30 menit (4.3.4).",
    ],
    auditFeedbackCorrect: {
      correctness_state: "correct",
      task_correction_ft:
        "Tepat: seluruh 6 pelanggaran PUPR (1.3.1, 1.2.1, 1.4.1, 2.5.1, 2.3.2, serta peran pembinaan 4.3.4) teridentifikasi utuh dalam Nota Pengembalian.",
      process_guidance_fp:
        "Terapkan gerbang masuk Walidata (Modul 1 Gambar 5): tolak rilis seketika bila CSV rapi, metadata, atau kode referensi belum sah.",
      self_regulation_fr:
        "Periksa arsip rilis di Portal SDI daerah Anda: masih adakah dataset yang terbit hanya sebagai PDF scan atau mengalami lonjakan angka tanpa catatan kaki?",
      validator_flag: "NO_FS_PRAISE",
    },
    auditFeedbackPartial: {
      correctness_state: "partial",
      task_correction_ft:
        "Perlu dilengkapi: sebagian pelanggaran PUPR sudah tertangkap, namun belum mencakup seluruh 6 aspek (format 1.3.1, metadata 1.2.1, kode 1.4.1, break in series 2.5.1, ARC 2.3.2, dan pembinaan 4.3.4).",
      process_guidance_fp:
        "Uji berkas memakai daftar periksa 3 syarat inti di JA-04 dan JA-06 sebelum menerbitkan surat pengembalian.",
      self_regulation_fr:
        "Pastikan catatan pengembalian tidak hanya menyebut format PDF, tetapi juga mengunci transparansi jeda seri dan batas peran Walidata.",
      validator_flag: "NO_FS_PRAISE",
    },
    auditFeedbackIncorrect: {
      correctness_state: "incorrect",
      task_correction_ft:
        "Belum tepat: pilihan indikator atau rincian nota belum membedakan cacat substansi berkas PUPR dari indikator Big Data 5.3.3.",
      process_guidance_fp:
        "Kembalikan evaluasi ke empat prinsip SDI dan alur pemeriksaan Walidata pada Modul 1 Gambar 5 serta JA-03/JA-04.",
      self_regulation_fr:
        "Latih kembali cara memeriksa syarat rilis sebelum menandatangani persetujuan tayang di Portal SDI.",
      validator_flag: "NO_FS_PRAISE",
    },
    caseSummaryFeedback: {
      correctness_state: "correct",
      task_correction_ft:
        "Audit mandiri kasus PUPR menegaskan bahwa Walidata mengembalikan berkas disertai daftar perbaikan teknis dan sesi pembinaan 4.3.4.",
      process_guidance_fp:
        "Gunakan standar penolakan seragam berbasis EPSS pada setiap pengajuan rilis dari Produsen Data.",
      self_regulation_fr:
        "Tinjau nota pengembalian terakhir yang pernah dibuat unit Anda apakah sudah mencantumkan langkah perbaikan terukur.",
      validator_flag: "NO_FS_PRAISE",
    },
  },
  {
    caseId: "CASE-05",
    title: "Dinsos & Dukcapil: Integrasi Kemiskinan Ekstrem & Pelanggaran Privasi",
    shortLabel: "Dinsos-Dukcapil (Audit)",
    scaffoldingLevel: "independent_audit",
    scaffoldingLabel: "State C: Audit Mandiri Lintas OPD",
    opdSector: "Dinsos_Dukcapil",
    opdName: "Dinas Sosial dan Dukcapil",
    workflowType: "Kompromin",
    epssCoverage: ["1.4.1", "2.4.2", "3.3.1", "3.3.2", "4.1.4", "4.3.2", "5.1.2", "5.3.2"],
    misconceptionsAddressed: ["M-02", "M-08", "M-10", "M-12"],
    situationSummary:
      "Penggabungan data bansos Dinsos (ID lokal KSM-2025-001), JKN Dinkes, dan SIAK Dukcapil macet 38% karena beda kunci; ego sektoral terjadi karena belum lewat Forum SDI; serta seorang staf mengunggah daftar penerima ber-SIM-NIK dan nama ibu kandung ke situs web terbuka.",
    artifactPreview: {
      fileName: "Data_Terbuka_Kemiskinan_KabZ_Sintetik.xlsx",
      formatLabel: "Berkas Terunggah Publik (Berisiko Tinggi)",
      headers: ["ID Lokal", "Kode Identitas (Sintetik)", "Nama Ibu Kandung", "Alamat", "Status BPJS"],
      rows: [
        ["KSM-2025-001", "SIM-NIK-0101 (Exposed)", "Ibu X (Disamarkan)", "Dusun I RT 01", "PBI Aktif"],
        ["KSM-2025-002", "SIM-NIK-0102 (Exposed)", "Ibu Y (Disamarkan)", "Dusun II RT 04", "Non-PBI"],
      ],
      metadataNotes: [
        "Rekonsiliasi nama manual gagal 38% karena variasi ejaan ('Muhamad' vs 'Muhammad').",
        "Belum ada PKS atau Berita Acara Forum SDI terkait akses terbatas Dukcapil.",
      ],
    },
    auditRoleLabel: "Walidata & Forum SDI (Bappeda + Diskominfo)",
    auditPrompt:
      "Identifikasi pelanggaran privasi darurat, cacat kode referensi integrasi, serta mekanisme penyelesaian ego sektoral Forum SDI.",
    auditEpssOptions: [
      { code: "4.1.4", label: "4.1.4 & 6.4 Privasi: mengunggah kode identitas warga dan alamat ke web publik", isActualBreach: true },
      { code: "5.3.2", label: "5.3.2 Klasifikasi Akses: mencampur data Closed/Restricted ke kanal Open", isActualBreach: true },
      { code: "1.4.1", label: "1.4.1 Kode Referensi: Dinsos memakai KSM-2025 dan Dinkes memakai JKN sehingga gagal padan 38%", isActualBreach: true },
      { code: "4.3.2", label: "4.3.2 Forum SDI: kebuntuan ego sektoral belum diselesaikan lewat Berita Acara/PKS Forum SDI", isActualBreach: true },
      { code: "1.3.1", label: "1.3.1 Format Tabel Rapi saja tanpa masalah kerahasiaan (tidak tepat)", isActualBreach: false },
    ],
    auditExpectedReturnSteps: [
      "Tindakan darurat: turunkan (take down) berkas terbuka berisi identitas warga dari situs web seketika (4.1.4, UU 27/2022).",
      "Pisahkan kanal: rilis agregat desil per kecamatan secara Open (lolos JA-06 tanpa sel n=1..2 sensitif), dan atur verifikasi by-name secara Restricted dengan log audit.",
      "Seragamkan kunci gabung internal memakai kode identitas resmi dan Kode Wilayah Kemendagri (1.4.1).",
      "Adakan rapat Forum SDI (Bappeda + Diskominfo) untuk menerbitkan Berita Acara/PKS berbagi pakai data terbatas dengan data minimization (4.3.2).",
    ],
    auditFeedbackCorrect: {
      correctness_state: "correct",
      task_correction_ft:
        "Tepat: perintah take down darurat (4.1.4/5.3.2), penyeragaman kunci integrasi (1.4.1), dan resolusi lewat PKS Forum SDI (4.3.2) seluruhnya tepat.",
      process_guidance_fp:
        "Terapkan JA-06 untuk memisahkan paket Open (agregat teranonim) dari paket Restricted (ber-PKS dan log akses).",
      self_regulation_fr:
        "Periksa portal bantuan sosial di lingkungan kerja Anda saat ini: adakah daftar penerima beridentitas penuh yang masih dapat diunduh bebas?",
      validator_flag: "NO_FS_PRAISE",
    },
    auditFeedbackPartial: {
      correctness_state: "partial",
      task_correction_ft:
        "Perlu dilengkapi: pastikan seluruh 4 pilar solusi tercakup (take down 4.1.4, pemisahan akses 5.3.2, kode induk 1.4.1, dan Forum SDI 4.3.2).",
      process_guidance_fp:
        "Lengkapi langkah klasifikasi akses dan PKS Forum SDI pada rancangan nota audit.",
      self_regulation_fr:
        "Ingat kembali perbedaan antara transparansi agregat statistik dengan perlindungan data pribadi pada level individu.",
      validator_flag: "NO_FS_PRAISE",
    },
    auditFeedbackIncorrect: {
      correctness_state: "incorrect",
      task_correction_ft:
        "Belum tepat: mempublikasikan daftar penerima beridentitas pribadi merupakan pelanggaran berat 4.1.4 dan UU PDP, bukan sekadar isu tata letak 1.3.1.",
      process_guidance_fp:
        "Prioritaskan penyaringan privasi JA-06 dan tata kelola berbagi pakai Forum SDI (4.3.2).",
      self_regulation_fr:
        "Tinjau ulang prinsip keterbukaan informasi publik versus pengecualian data pribadi warga.",
      validator_flag: "NO_FS_PRAISE",
    },
    caseSummaryFeedback: {
      correctness_state: "correct",
      task_correction_ft:
        "Audit Dinsos-Dukcapil menegaskan pemisahan tegas data statistik Open dan data operasional Restricted ber-PKS Forum SDI.",
      process_guidance_fp:
        "Gunakan Forum SDI sebagai jalur resmi penyelarasan kunci referensi dan berbagi pakai data antar-OPD.",
      self_regulation_fr:
        "Pastikan setiap integrasi lintas dinas di tempat kerja Anda didahului kesepakatan variabel minimum dan klasifikasi akses.",
      validator_flag: "NO_FS_PRAISE",
    },
  },
  {
    caseId: "CASE-06",
    title: "Diskominfo & TPI: Simulasi Penilaian SIMBATIK, Kurasi N-2, & Big Data",
    shortLabel: "Diskominfo/TPI (Audit)",
    scaffoldingLevel: "independent_audit",
    scaffoldingLabel: "State C: Audit Mandiri TPI (SIMBATIK)",
    opdSector: "Diskominfo_TPI",
    opdName: "Diskominfo dan Tim Penilai Internal (TPI)",
    workflowType: "BigData",
    epssCoverage: ["2.2.1", "3.1.2", "4.2.1", "4.3.1", "4.3.2", "4.3.3", "4.3.4", "5.2.1", "5.3.1", "5.3.3"],
    misconceptionsAddressed: ["M-03", "M-12", "M-13"],
    situationSummary:
      "Pemkab meraih IPS 2,18 tahun lalu dan ingin mengklaim Level 3-4 di SIMBATIK tahun ini, namun mengajukan kegiatan tahun berjalan t yang belum selesai, mengklaim 2.2.1 Level 4 tanpa rapat tahunan, mengklaim 4.2.1 Level 4 dengan 8 dari 12 staf telah mutasi, draf ROMANTIK tanpa surat terbit (5.2.1), dan dashboard scraping cabai internal tanpa kebijakan/QA (5.3.3).",
    artifactPreview: {
      fileName: "Draf_Eviden_Mandiri_SIMBATIK_TPI.json",
      formatLabel: "Paket Klaim Pra-Penilaian TPB BPS",
      headers: ["Klaim TPI", "Eviden Terlampir", "Kesenjangan Aturan", "Prediksi TPB"],
      rows: [
        ["Kegiatan 1: Survei Tahun t", "Masih berjalan bulan ini", "Melanggar batas selesai N-2 (PerBPS 3/2022)", "Ditolak"],
        ["2.2.1 Akurasi = Level 4", "SOP + rapat umum tahun lalu", "Tidak ada BA reviu tahunan khusus", "Maks Level 3"],
        ["4.2.1 SDM = Level 4", "Sertifikat t-3; 8/12 staf mutasi", "Tidak ada mitigasi mutasi & 0 JF Statistisi", "Level 1-2"],
        ["5.2.1 ROMANTIK = Level 3", "Baru isi draf awal 2 tahun lalu", "Tanpa surat terbit, kode, & serah hasil", "Level 1-2"],
        ["5.3.3 Big Data = Level 3", "Dashboard internal 1 staf IT", "Kurang SK, SOP, tim, QA, & diseminasi", "Level 1-2"],
      ],
      metadataNotes: [
        "Aturan Domain 2: seluruh 10 indikator Domain 2 mewajibkan reviu dan evaluasi minimal 1 (satu) kali dalam setahun untuk Level 4.",
      ],
    },
    auditRoleLabel: "Tim Penilai Internal (TPI) & Walidata Diskominfo",
    auditPrompt:
      "Audit 5 klaim TPI di atas sebelum wawancara TPB BPS: tandai indikator yang turun skornya beserta langkah perbaikan cepat sebelum penutupan SIMBATIK.",
    auditEpssOptions: [
      { code: "PerBPS 3/2022 (N-2)", label: "Kurasi N-2: kegiatan tahun berjalan t ditolak karena belum tuntas diseminasi", isActualBreach: true },
      { code: "2.2.1", label: "2.2.1 Akurasi: klaim Level 4 gugur tanpa Berita Acara reviu minimal 1 (satu) kali dalam setahun", isActualBreach: true },
      { code: "4.2.1", label: "4.2.1 SDM Statistik: sertifikat staf yang sudah mutasi (8/12) tidak sah sebagai kapasitas aktif", isActualBreach: true },
      { code: "5.2.1", label: "5.2.1 ROMANTIK: Level 3 menuntut 3 bukti berantai (surat terbit, kode terpasang, dan serah hasil)", isActualBreach: true },
      { code: "5.3.3", label: "5.3.3 Big Data: gagal memenuhi 5 syarat kumulatif (kebijakan, SOP, tim, QA, dan diseminasi)", isActualBreach: true },
      { code: "6.4", label: "6.4 Kebocoran data mikro warga (tidak menjadi fokus klaim SIMBATIK ini)", isActualBreach: false },
    ],
    auditExpectedReturnSteps: [
      "Ganti Kegiatan 1 dengan kegiatan tahun t-2 atau t-1 yang sudah tuntas 100% sampai diseminasi (PerBPS 3/2022).",
      "Laksanakan rapat reviu akurasi formal dengan Berita Acara/Notulen/Daftar Hadir sebelum batas SIMBATIK atau turunkan klaim ke Level 3 (2.2.1).",
      "Terapkan JA-01 Serah Terima Mutasi, ajukan ABK JF Statistisi, dan latih staf aktif (4.2.1).",
      "Selesaikan alur ROMANTIK sampai surat terbit, cantumkan kode pada instrumen, dan unggah bukti serah hasil ke BPS (5.2.1).",
      "Prioritaskan kekuatan 71% D1-D3 Kompromin terlebih dahulu atau lengkapi 5 syarat kumulatif Big Data sebelum klaim Level 3 (5.3.3).",
    ],
    auditFeedbackCorrect: {
      correctness_state: "correct",
      task_correction_ft:
        "Tepat: seluruh 5 celah penurunan skor oleh TPB (N-2, 2.2.1 tanpa reviu tahunan, 4.2.1 mutasi, 5.2.1 belum terbit, dan 5.3.3) berhasil diidentifikasi secara jujur.",
      process_guidance_fp:
        "Jalankan uji 3-lapis pada JA-07 empat minggu sebelum penutupan SIMBATIK untuk menjaga kredibilitas klaim TPI saat wawancara TPB.",
      self_regulation_fr:
        "Dari 5 klaim di atas, poin mana yang paling sering memicu selisih nilai TPI dan TPB pada evaluasi instansi Anda tahun lalu?",
      validator_flag: "NO_FS_PRAISE",
    },
    auditFeedbackPartial: {
      correctness_state: "partial",
      task_correction_ft:
        "Perlu dilengkapi: beberapa klaim bermasalah sudah tertangkap, namun pastikan seluruh 5 butir (N-2, 2.2.1, 4.2.1, 5.2.1, dan 5.3.3) masuk dalam nota perbaikan TPI.",
      process_guidance_fp:
        "Gunakan matriks JA-07 untuk memeriksa aturan berlaku luas, bukti pelaksanaan 2 kegiatan N-2, dan reviu minimal 1 (satu) kali dalam setahun.",
      self_regulation_fr:
        "Periksa ulang apakah ada sertifikat pegawai mutasi atau draf belum terbit yang masih dihitung sebagai eviden aktif.",
      validator_flag: "NO_FS_PRAISE",
    },
    auditFeedbackIncorrect: {
      correctness_state: "incorrect",
      task_correction_ft:
        "Belum tepat: mengklaim Level 3-4 tanpa bukti berantai dan reviu tahunan akan diturunkan langsung oleh TPB (M-13).",
      process_guidance_fp:
        "Rujuk aturan kelayakan N-2 PerBPS 3/2022 dan matriks verifikasi 3-lapis pada JA-07.",
      self_regulation_fr:
        "Bandingkan berkas dukung yang Anda miliki hari ini dengan syarat minimal Level 3 dan Level 4 pada Domain 2 dan Domain 4.",
      validator_flag: "NO_FS_PRAISE",
    },
    caseSummaryFeedback: {
      correctness_state: "correct",
      task_correction_ft:
        "Audit TPI menegaskan pentingnya kejujuran skor berbasis bukti nyata sebelum wawancara TPB BPS.",
      process_guidance_fp:
        "Jadwalkan pra-audit JA-07 dan pastikan agenda reviu tahunan Domain 2 tercatat di kalender tahunan Pemda.",
      self_regulation_fr:
        "Sudahkah daftar kegiatan N-2 yang paling lengkap dokumennya disiapkan oleh tim Anda sejak awal tahun?",
      validator_flag: "NO_FS_PRAISE",
    },
  },
];

// Validate all embedded IP-05 feedback payloads at module load so invalid payloads fail immediately.
for (const scenario of CASE_BANK) {
  assertValidFeedbackPayload(scenario.caseSummaryFeedback);
  for (const pin of scenario.workedPins ?? []) {
    assertValidFeedbackPayload(pin.feedback);
  }
  for (const slot of scenario.completionRepairs ?? []) {
    assertValidFeedbackPayload(slot.correctFeedback);
    assertValidFeedbackPayload(slot.incorrectFeedback);
  }
  if (scenario.auditFeedbackCorrect) {
    assertValidFeedbackPayload(scenario.auditFeedbackCorrect);
  }
  if (scenario.auditFeedbackPartial) {
    assertValidFeedbackPayload(scenario.auditFeedbackPartial);
  }
  if (scenario.auditFeedbackIncorrect) {
    assertValidFeedbackPayload(scenario.auditFeedbackIncorrect);
  }
}

export function getCaseById(caseId: CaseId): CaseScenarioPack {
  return CASE_BANK.find((item) => item.caseId === caseId) ?? CASE_BANK[0];
}
