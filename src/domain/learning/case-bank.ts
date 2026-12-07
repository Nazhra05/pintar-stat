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
    scaffoldingLabel: "Contoh Kerja Lengkap",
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
      "Rekap 12 Korwil (214 SD) sebelumnya dikirim lewat grup pesan sebagai Excel warna-warni dengan sel digabung, tanpa definisi siswa pindah ke madrasah, dan dua kecamatan terpencil yang terlambat selalu dibiarkan bernilai 0.",
    artifactPreview: {
      fileName: "Rekap_Putus_Sekolah_Disdik_Before_After.xlsx",
      formatLabel: "Perbandingan Sebelum & Sesudah",
      headers: [
        "kode_kecamatan",
        "npsn",
        "putus_sekolah_sd",
        "status_kelengkapan_unit",
        "level_akses",
      ],
      rows: [
        ["131101", "10303101", "2", "LENGKAP_TERVERIFIKASI", "Open (Agregat Kecamatan)"],
        ["131102", "10303145", "NA", "SUSULAN_TERTUNDA", "Ditahan Pemeriksaan Kelengkapan"],
        ["131103", "10303188", "0", "NIHIL_TERVERIFIKASI", "Open (Agregat Kecamatan)"],
      ],
      metadataNotes: [
        "Standar Data: Anak Putus Sekolah Jenjang SD tidak termasuk siswa yang pindah resmi ke MI Kemenag.",
        "Rumus Variabel: (Jumlah Siswa SD Putus Sekolah / Jumlah Siswa Terdaftar Awal Tahun) x 100%.",
        "Kontrol Privasi: 4 desa dengan 1 kasus disabilitas digabungkan ke agregat Kecamatan.",
      ],
    },
    workedPins: [
      {
        pinNumber: 1,
        title: "Standar Data, Metadata Variabel, & ROMANTIK Sukarela",
        sdiStageLabel: "Tahap Perencanaan & Desain",
        jobAidCode: "JA-02",
        epssCodes: ["1.1.1", "1.2.1", "3.1.1", "5.2.1"],
        beforeExcerpt:
          "Definisi putus sekolah tidak tertulis; draf metadata variabel ditunda ke akhir tahun; tidak mengajukan ROMANTIK karena dianggap bukan survei.",
        afterExcerpt:
          "Cek INDAH dan SIPD-RI agar tidak tumpang tindih dengan data BPS; susun 5 komponen Standar Data (mengecualikan pindah resmi ke MI); isi draf metadata sejak awal; daftar ROMANTIK sukarela demi pendampingan.",
        causalExplanation:
          "Menurut PP 51/1999 Ps. 26(2), kompilasi administrasi memang tidak wajib hukum seperti survei, namun pendaftaran sukarela ROMANTIK membantu pembinaan metadata sekaligus membakukan rumus indikator sebelum data dikumpulkan.",
        feedback: {
          correctness_state: "correct",
          task_correction_ft:
            "Pin 1 menunjukkan pentingnya menyepakati Standar Data, metadata variabel, dan jalur ROMANTIK sejak awal sebelum berkas Korwil masuk.",
          process_guidance_fp:
            "Gunakan panduan Standar Data dan templat metadata untuk mengunci definisi serta rumus pembilang-penyebut sebelum pengumpulan dimulai.",
          self_regulation_fr:
            "Periksa indikator kinerja utama di unit kerja Anda: apakah rumus pembilang dan penyebut sudah tertulis di catatan metadata sebelum semester dimulai?",
          validator_flag: "NO_FS_PRAISE",
        },
      },
      {
        pinNumber: 2,
        title: "Pemeriksaan Awal Templat & Tabel Rapi NPSN-Kemendagri",
        sdiStageLabel: "Tahap Persiapan & Pengumpulan",
        jobAidCode: "JA-04",
        epssCodes: ["1.3.1", "1.4.1"],
        beforeExcerpt:
          "File Excel warna-warni memakai sel digabung; kode kecamatan diketik bebas; kekhawatiran salah baca aturan Lampu Merah di buku pedoman lama.",
        afterExcerpt:
          "Satu baris judul kolom tunggal tanpa subtotal tengah; kunci unik NPSN dan Kode Wilayah Kemendagri; jika Lampu Merah menyala, tahan berkas dan eskalasi ke Walidata Pendukung dalam 2 hari kerja.",
        causalExplanation:
          "Sesuai aturan pemeriksaan awal yang sudah dikoreksi, Lampu Merah berarti ambang kesalahan terlampaui sehingga penyebaran berkas wajib ditahan dan dilaporkan ke Kepala Bidang (Sign-off Person), bukan dilanjutkan.",
        feedback: {
          correctness_state: "correct",
          task_correction_ft:
            "Pin 2 menuntaskan hambatan penggabungan tabel, menyeragamkan kode wilayah dan sekolah, serta menegakkan aturan tahan saat pemeriksaan awal bermasalah.",
          process_guidance_fp:
            "Terapkan aturan Tabel Rapi dan periksa status Lampu Hijau, Kuning, atau Merah sebelum menyatukan file sekolah.",
          self_regulation_fr:
            "Cek templat Excel pengumpulan rutin dari unit pelapor Anda: adakah baris judul bertingkat atau sel digabung yang masih dipakai?",
          validator_flag: "NO_FS_PRAISE",
        },
      },
      {
        pinNumber: 3,
        title: "Pemeriksaan Kelengkapan Unit Anti Nol Palsu",
        sdiStageLabel: "Tahap Pengumpulan & Verifikasi",
        jobAidCode: "JA-05",
        epssCodes: ["2.2.1", "2.3.1", "3.2.1"],
        beforeExcerpt:
          "Kecamatan Rantau Jaya (9 SD) dan Lembah Selatan (7 SD) terlambat kirim karena gangguan jaringan, lalu dibiarkan bernilai 0 pada total kabupaten.",
        afterExcerpt:
          "Kolom status kelengkapan unit diisi SUSULAN_TERTUNDA (nilai NA); pengumpulan diperpanjang sesuai kesepakatan 5 hari kerja; agregat hanya dikunci setelah 214 SD lengkap terverifikasi termasuk bukti nihil 0.",
        causalExplanation:
          "Membiarkan unit yang belum melapor bernilai 0 mencampuradukkan nihil resmi dengan data yang belum masuk, sehingga angka putus sekolah turun secara palsu.",
        feedback: {
          correctness_state: "correct",
          task_correction_ft:
            "Pin 3 menjaga akurasi rekap dengan memisahkan status laporan tertunda dari angka nol kejadian yang sudah terverifikasi.",
          process_guidance_fp:
            "Tambahkan kolom status kelengkapan unit pada templat pengumpulan sebelum menjalankan rumus penjumlahan Excel.",
          self_regulation_fr:
            "Pada rekap terakhir di meja kerja Anda, bagaimana Anda membedakan unit yang memang bernilai nol dengan unit yang belum mengirim laporan?",
          validator_flag: "NO_FS_PRAISE",
        },
      },
      {
        pinNumber: 4,
        title: "Rekonsiliasi Kemenag, Kontrol Privasi, & Reviu Tahunan",
        sdiStageLabel: "Tahap Pengolahan, Rilis, & Reviu",
        jobAidCode: "JA-06",
        epssCodes: ["2.5.1", "2.5.2", "4.1.4", "5.3.2"],
        beforeExcerpt:
          "Berkas kerja berisi identitas siswa dan 4 desa dengan 1 kasus disabilitas hampir dirilis terbuka; lonjakan ruang kelas rusak akibat perubahan aturan pusat dibiarkan tanpa catatan.",
        afterExcerpt:
          "Rekonsiliasi 14 anak pindah ke MI bersama Kemenag; hapus kolom identitas di berkas terbuka dan gabungkan desa dengan 1 sampai 2 kasus ke tingkat Kecamatan; tulis catatan perubahan definisi; rilis di Portal Satu Data plus Berita Acara Reviu Tahunan.",
        causalExplanation:
          "UU 16/1997 Ps. 21 dan UU 27/2022 melarang pengungkapan identitas langsung maupun tidak langsung pada tabel terbuka (1 kasus di satu desa mudah dikenali warga), sementara evaluasi rutin minimal setahun sekali menjaga kualitas berkelanjutan.",
        feedback: {
          correctness_state: "correct",
          task_correction_ft:
            "Pin 4 mengamankan perlindungan privasi warga, kejelasan catatan perubahan seri data, rilis terpusat di Portal Satu Data, dan agenda reviu tahunan.",
          process_guidance_fp:
            "Lakukan uji privasi sebelum mengunggah berkas ke Portal Satu Data dan catat hasil rapat reviu tahunan dalam berita acara resmi.",
          self_regulation_fr:
            "Apakah unit Anda sudah memiliki jadwal rapat evaluasi tahunan tertulis dan catatan kaki saat aturan teknis indikator berubah?",
          validator_flag: "NO_FS_PRAISE",
        },
      },
    ],
    caseSummaryFeedback: {
      correctness_state: "correct",
      task_correction_ft:
        "Seluruh 4 pin Contoh Kerja Disdik menunjukkan alur lengkap pengelolaan data sektoral dari perencanaan, pengumpulan rapi, hingga rilis yang aman.",
      process_guidance_fp:
        "Terapkan urutan standar data, metadata, tabel rapi, pemeriksaan kelengkapan, kontrol privasi, dan reviu tahunan untuk setiap laporan rutin.",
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
    scaffoldingLabel: "Latihan Pelengkapan (30% Terisi)",
    opdSector: "Dinkes",
    opdName: "Dinas Kesehatan",
    workflowType: "Kompromin",
    epssCoverage: ["1.1.1", "1.4.1", "2.2.1", "2.3.1", "2.5.2", "3.2.1", "3.3.2", "4.1.4", "5.3.2"],
    misconceptionsAddressed: ["M-02", "M-05", "M-06", "M-08", "M-10", "M-15"],
    situationSummary:
      "Berkas draf semester I dari 15 Puskesmas (30% format dasar sudah rapi) diunggah langsung ke situs pribadi dinas tanpa lewat Portal Satu Data, memakai kode internal PKM-01..03, angka 0 untuk Puskesmas Anggrek yang belum melapor, kolom SIM-NIK dan balita dengan 1 kasus, serta koreksi rumus diam-diam.",
    artifactPreview: {
      fileName: "Data_Hipertensi_dan_Stunting_KabY_Sem1.xlsx",
      formatLabel: "Sheet Publik Siap Unduh (Simulasi)",
      headers: [
        "No",
        "Nama Wilayah Puskesmas",
        "Kode Unit",
        "Jumlah Kunjungan Hipertensi",
        "Balita Stunting Berat (n)",
        "Catatan Rujukan (Simulasi)",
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
      "Judul tabel sudah memakai satu baris tunggal tanpa sel digabung.",
      "Periode cakupan semester I telah dicatat pada nama kegiatan dan berkas induk.",
      "Daftar 15 Puskesmas target sudah tercatat pada log pemantauan awal.",
    ],
    completionRepairs: [
      {
        slotId: "DINKES-1",
        aspectLabel: "1. Definisi & Batas Cakupan Data Layanan",
        brokenExcerpt:
          "Menyamakan 4.210 kunjungan berobat Puskesmas dengan prevalensi hipertensi seluruh masyarakat (2,0%).",
        jobAidCode: "JA-02",
        jobAidRuleSummary:
          "Catatan fasilitas kesehatan hanya merekam warga yang datang berobat ke fasilitas pemerintah, bukan seluruh penduduk kabupaten. Sesuaikan istilah di Standar Data dan metadata.",
        options: [
          {
            id: "opt-a",
            label:
              "Ubah judul menjadi Jumlah Kunjungan Pasien Terdiagnosis Hipertensi di Puskesmas beserta catatan batas cakupan.",
            isCorrect: true,
          },
          {
            id: "opt-b",
            label:
              "Pertahankan istilah prevalensi masyarakat dengan tambahan keterangan bahwa angka tersebut sudah cukup mendekati.",
            isCorrect: false,
          },
        ],
        correctFeedback: {
          correctness_state: "correct",
          task_correction_ft:
            "Tepat: mengubah istilah menjadi kunjungan terdiagnosis Puskesmas mencegah salah tafsir seolah angka layanan mewakili seluruh penduduk kabupaten.",
          process_guidance_fp:
            "Lengkapi lima komponen Standar Data dan tuliskan batasan cakupan fasilitas pemerintah pada catatan metadata variabel.",
          self_regulation_fr:
            "Tinjau laporan layanan di OPD Anda: apakah data pendaftar layanan masih diberi judul seolah mencakup seluruh populasi kabupaten?",
          validator_flag: "NO_FS_PRAISE",
        },
        incorrectFeedback: {
          correctness_state: "incorrect",
          task_correction_ft:
            "Belum tepat: data kunjungan Puskesmas tidak mencakup warga yang berobat ke klinik swasta atau yang belum pernah memeriksakan diri.",
          process_guidance_fp:
            "Perbaiki nama dan definisi indikator menjadi kunjungan pasien fasilitas pemerintah lalu bandingkan keterbatasannya terhadap data survei dasar.",
          self_regulation_fr:
            "Cek kembali definisi indikator di laporan rutin Anda agar klaim populasi tidak melampaui sumber datanya.",
          validator_flag: "NO_FS_PRAISE",
        },
      },
      {
        slotId: "DINKES-2",
        aspectLabel: "2. Kelengkapan Unit Pelapor & Pencegahan Nol Palsu",
        brokenExcerpt: "Puskesmas Anggrek (PKM-02) yang belum melapor diisi angka 0.",
        jobAidCode: "JA-05",
        jobAidRuleSummary:
          "Angka 0 hanya sah untuk laporan nihil terverifikasi. Unit yang belum setor wajib ditandai BELUM_LAPOR dan diberi nilai NA.",
        options: [
          {
            id: "opt-a",
            label:
              "Tambahkan kolom status laporan, isi PKM-02 dengan nilai NA dan status BELUM_LAPOR, lalu tagih sesuai kesepakatan.",
            isCorrect: true,
          },
          {
            id: "opt-b",
            label:
              "Isi dengan angka rata-rata dari 14 Puskesmas lain agar tabel kabupaten dapat langsung dijumlahkan.",
            isCorrect: false,
          },
        ],
        correctFeedback: {
          correctness_state: "correct",
          task_correction_ft:
            "Tepat: memisahkan nilai NA dan status BELUM_LAPOR menjaga keakuratan rekap dan mencegah rata-rata kabupaten turun secara palsu.",
          process_guidance_fp:
            "Jalankan pemeriksaan kelengkapan unit untuk menagih Puskesmas yang tertunda sebelum angka kabupaten dikunci.",
          self_regulation_fr:
            "Periksa kolom numerik pada rekap terakhir Anda: adakah sel 0 yang sesungguhnya berarti belum ada laporan masuk?",
          validator_flag: "NO_FS_PRAISE",
        },
        incorrectFeedback: {
          correctness_state: "incorrect",
          task_correction_ft:
            "Belum tepat: mengisi 0 atau rata-rata tanpa dasar resmi mengaburkan status laporan yang belum masuk dan merusak akurasi rekap.",
          process_guidance_fp:
            "Tambahkan kolom status kelengkapan unit dan tandai unit belum melapor dengan BELUM_LAPOR serta catatan cakupan sementara.",
          self_regulation_fr:
            "Pastikan templat Anda memiliki kolom status unit sebelum rumus total dijalankan.",
          validator_flag: "NO_FS_PRAISE",
        },
      },
      {
        slotId: "DINKES-3",
        aspectLabel: "3. Kode Referensi Baku & Saluran Rilis Resmi",
        brokenExcerpt:
          "Memakai kode internal PKM-01..03 dan mengunggah langsung ke situs pribadi Dinas Kesehatan.",
        jobAidCode: "JA-04",
        jobAidRuleSummary:
          "Gunakan kode referensi baku nasional (Kode Fasyankes Kemenkes dan Kode Wilayah Kemendagri), dan lakukan rilis terpusat melalui Portal Satu Data.",
        options: [
          {
            id: "opt-a",
            label:
              "Ganti PKM-01..03 dengan Kode Fasyankes Kemenkes dan Kode Kemendagri, lalu rilis via Walidata ke Portal Satu Data.",
            isCorrect: true,
          },
          {
            id: "opt-b",
            label:
              "Cukup tambahkan daftar arti kode PKM-01 di halaman situs pribadi dinas tanpa mengirimnya ke Portal Satu Data.",
            isCorrect: false,
          },
        ],
        correctFeedback: {
          correctness_state: "correct",
          task_correction_ft:
            "Tepat: kode resmi Fasyankes dan Kemendagri memudahkan penggabungan lintas dinas, dan rilis lewat Walidata menjaga gerbang tunggal Portal Satu Data.",
          process_guidance_fp:
            "Periksa keseragaman kode referensi sebelum menyerahkan berkas ke Walidata Pendukung dan Walidata Diskominfo.",
          self_regulation_fr:
            "Apakah tabel puskesmas atau sekolah di unit Anda masih menggunakan kode singkatan buatan internal saat dikirim ke Diskominfo?",
          validator_flag: "NO_FS_PRAISE",
        },
        incorrectFeedback: {
          correctness_state: "incorrect",
          task_correction_ft:
            "Belum tepat: kode lokal PKM-01 menghambat penggabungan data antar instansi, dan unggahan di luar Portal Satu Data memecah rujukan resmi.",
          process_guidance_fp:
            "Ganti seluruh kode internal dengan kode baku Kemenkes dan Kemendagri sebelum mengirimkan berkas ke Walidata.",
          self_regulation_fr:
            "Cocokkan kode unit pada berkas kerja Anda dengan daftar kode referensi resmi pada Portal Satu Data daerah.",
          validator_flag: "NO_FS_PRAISE",
        },
      },
      {
        slotId: "DINKES-4",
        aspectLabel: "4. Perlindungan Privasi & Agregasi Sel Kecil",
        brokenExcerpt:
          "Sheet publik berisi nomor rujukan pasien (SIM-NIK) serta baris 1 kasus kelainan jantung bawaan per dusun.",
        jobAidCode: "JA-06",
        jobAidRuleSummary:
          "UU 16/1997 Ps. 21 dan UU 27/2022 melarang pembukaan identitas langsung (NIK atau nama) maupun tidak langsung (sel kecil 1 sampai 2 kasus di tabel terbuka).",
        options: [
          {
            id: "opt-a",
            label:
              "Pindahkan kolom identitas ke arsip tertutup medis, lalu gabungkan sel kecil 1 sampai 2 kasus ke tingkat Kecamatan pada berkas terbuka.",
            isCorrect: true,
          },
          {
            id: "opt-b",
            label:
              "Hapus nama anak saja tetapi biarkan nomor rujukan pasien dan rincian dusun dengan 1 kasus tetap terbuka.",
            isCorrect: false,
          },
        ],
        correctFeedback: {
          correctness_state: "correct",
          task_correction_ft:
            "Tepat: menghapus rincian individu ke berkas tertutup dan menggabungkan sel 1 kasus ke tingkat Kecamatan menjaga kerahasiaan warga.",
          process_guidance_fp:
            "Jalankan pemeriksaan privasi untuk memastikan nol identitas individu dan nol sel kecil berisiko pada lampiran terbuka.",
          self_regulation_fr:
            "Periksa lampiran Excel yang biasa dibagikan ke publik di OPD Anda: apakah masih ada rincian kondisi medis atau sosial per dusun dengan 1 kasus?",
          validator_flag: "NO_FS_PRAISE",
        },
        incorrectFeedback: {
          correctness_state: "incorrect",
          task_correction_ft:
            "Belum tepat: membiarkan 1 kasus kelainan langka per dusun tetap terbuka memudahkan warga sekitar mengenali identitas anak tersebut.",
          process_guidance_fp:
            "Terapkan penggabungan wilayah ke tingkat Kecamatan atau penekanan sel kecil 1 sampai 2 kasus sebelum berkas dirilis terbuka.",
          self_regulation_fr:
            "Evaluasi kembali apakah rincian nama dan alamat sudah terpisah penuh dari paket data terbuka.",
          validator_flag: "NO_FS_PRAISE",
        },
      },
      {
        slotId: "DINKES-5",
        aspectLabel: "5. Perbaikan Data Terbit & Catatan Revisi Resmi",
        brokenExcerpt:
          "Kesalahan rumus +120 kunjungan pada PKM-01 ditimpa diam-diam di situs web tanpa catatan ralat.",
        jobAidCode: "JA-05",
        jobAidRuleSummary:
          "Setiap koreksi atas data yang sudah terbit wajib mengikuti prosedur revisi resmi dengan mencatat tanggal, versi tabel, baris berubah, dan alasan teknis.",
        options: [
          {
            id: "opt-a",
            label:
              "Terapkan catatan revisi resmi: tulis tanggal ralat, versi tabel, baris yang berubah, dan alasan koreksi ke Walidata serta publik.",
            isCorrect: true,
          },
          {
            id: "opt-b",
            label:
              "Timpa file di portal secepatnya tanpa pemberitahuan tertulis agar pembaca tidak bingung melihat catatan perubahan.",
            isCorrect: false,
          },
        ],
        correctFeedback: {
          correctness_state: "correct",
          task_correction_ft:
            "Tepat: pencatatan ralat yang terbuka menjaga kepercayaan pengguna data dan memenuhi prosedur revisi data terbit.",
          process_guidance_fp:
            "Isi catatan ralat resmi dan kirimkan pemberitahuan revisi bersama berkas pembaruan ke Walidata.",
          self_regulation_fr:
            "Apakah riwayat perbaikan angka di portal OPD Anda sudah mencantumkan tanggal revisi dan alasan teknisnya?",
          validator_flag: "NO_FS_PRAISE",
        },
        incorrectFeedback: {
          correctness_state: "incorrect",
          task_correction_ft:
            "Belum tepat: menimpa angka terbit secara diam-diam merusak kepercayaan pengguna data dan menghilangkan jejak perubahan.",
          process_guidance_fp:
            "Gunakan catatan ralat resmi setiap kali angka yang telah terbit perlu dikoreksi.",
          self_regulation_fr:
            "Pastikan tim Anda memiliki log versi tabel sebelum mengunggah pembaruan ke Portal Satu Data.",
          validator_flag: "NO_FS_PRAISE",
        },
      },
    ],
    caseSummaryFeedback: {
      correctness_state: "correct",
      task_correction_ft:
        "Seluruh 5 cacat berkas Dinkes (batas cakupan layanan, status belum melapor, kode resmi, privasi sel kecil, dan catatan revisi) berhasil diperbaiki.",
      process_guidance_fp:
        "Pertahankan urutan kerja standar data, tabel rapi, pemeriksaan kelengkapan, dan uji privasi sebelum mengirim file ke Walidata.",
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
    scaffoldingLabel: "Latihan Pelengkapan Jalur Hibrida (30% Terisi)",
    opdSector: "Distan",
    opdName: "Dinas Pertanian dan Ketahanan Pangan",
    workflowType: "Hybrid",
    epssCoverage: ["1.3.1", "2.2.1", "3.1.2", "3.1.3", "3.2.1", "3.3.1", "5.2.1"],
    misconceptionsAddressed: ["M-03", "M-04", "M-07", "M-12"],
    situationSummary:
      "Distan menjalankan dua kegiatan sekaligus: Kegiatan A (Kompromin 42 kios pupuk dengan header 2 baris digabung serta baris subtotal kuning) dan Kegiatan B (Survei 160 petani pinggir jalan tanpa rekomendasi ROMANTIK, tanpa bobot penimbang, tanpa cek KSA BPS, dan tanpa ukuran kesalahan sampel SE/RSE).",
    artifactPreview: {
      fileName: "Penyaluran_Pupuk_dan_Survei_GKP_Distan.xlsx",
      formatLabel: "Lampiran Kegiatan A + Desain Kegiatan B",
      headers: ["Jenis Pupuk (Merge Row 1)", "Urea (ton)", "NPK (ton)", "Catatan Kios"],
      rows: [
        ["Kecamatan A - Kios 01", "14 ton", "8 ton", "Laporan lengkap"],
        ["Subtotal Kecamatan A (Kuning)", "62 ton", "31 ton", "Baris agregat sisipan"],
        ["Survei GKP (160 Petani)", "Pilih terdekat", "Tanpa ROMANTIK", "Tanpa bobot & SE/RSE"],
      ],
      metadataNotes: [
        "Kegiatan A: Kompromin penyaluran pupuk dari 42 kios resmi.",
        "Kegiatan B: Survei 160 petani sawah tadah hujan dekat jalan raya (populasi N = 3.800 rumah tangga tani).",
      ],
    },
    prePopulatedPercent: 30,
    prePopulatedCleanItems: [
      "Populasi sasaran 3.800 rumah tangga tani tadah hujan sudah teridentifikasi.",
      "Daftar 42 kios pupuk bersubsidi resmi sudah memiliki catatan bulanan.",
    ],
    completionRepairs: [
      {
        slotId: "DISTAN-1",
        aspectLabel: "1. Kewajiban Hukum ROMANTIK Kegiatan Survei",
        brokenExcerpt:
          "Survei 160 petani dianggap survei kecil APBD daerah sehingga tidak didaftarkan ke ROMANTIK.",
        jobAidCode: "JA-01",
        jobAidRuleSummary:
          "Berdasarkan PP 51/1999 Ps. 26(2) dan UU 16/1997 Ps. 17, setiap kegiatan survei oleh instansi pemerintah termasuk APBD wajib mengajukan rekomendasi ROMANTIK ke BPS.",
        options: [
          {
            id: "opt-a",
            label:
              "Wajib mengajukan rekomendasi ROMANTIK minimal 30 hari sebelum turun lapangan serta cek data KSA/Ubinan BPS di portal INDAH lebih dulu.",
            isCorrect: true,
          },
          {
            id: "opt-b",
            label:
              "Tidak wajib mengajukan rekomendasi ROMANTIK karena seluruh biaya survei bersumber dari APBD kabupaten, bukan dari anggaran APBN pusat.",
            isCorrect: false,
          },
        ],
        correctFeedback: {
          correctness_state: "correct",
          task_correction_ft:
            "Tepat: survei 160 petani tetap berstatus Statistik Sektoral yang wajib mengantongi rekomendasi ROMANTIK sesuai PP 51/1999 Ps. 26(2).",
          process_guidance_fp:
            "Cek ketersediaan data Ubinan atau KSA di portal INDAH lalu ajukan ROMANTIK sebelum pelatihan petugas lapangan.",
          self_regulation_fr:
            "Cek rencana kerja OPD Anda tahun ini: adakah kegiatan survei beranggaran APBD yang belum terjadwal pengajuan ROMANTIK?",
          validator_flag: "NO_FS_PRAISE",
        },
        incorrectFeedback: {
          correctness_state: "incorrect",
          task_correction_ft:
            "Belum tepat: sumber anggaran APBD tidak membebaskan kewajiban hukum PP 51/1999 Ps. 26(2) untuk kegiatan survei.",
          process_guidance_fp:
            "Gunakan panduan keputusan ROMANTIK sebelum menandatangani surat tugas survei lapangan.",
          self_regulation_fr:
            "Pastikan tim perencana memeriksa klasifikasi Kompromin vs Survei sejak tahap penyusunan DPA.",
          validator_flag: "NO_FS_PRAISE",
        },
      },
      {
        slotId: "DISTAN-2",
        aspectLabel: "2. Perlakuan ROMANTIK untuk Kompilasi Administrasi Kios",
        brokenExcerpt: "Kegiatan Kompromin 42 kios dibiarkan tanpa pencatatan rekomendasi.",
        jobAidCode: "JA-01",
        jobAidRuleSummary:
          "Kompromin tidak wajib hukum seperti survei (PP 51/1999), namun sangat dianjurkan didaftarkan sukarela ke ROMANTIK untuk pembinaan metode dan bukti tata kelola data.",
        options: [
          {
            id: "opt-a",
            label:
              "Tidak wajib hukum seperti survei, tetapi sangat dianjurkan didaftarkan ke ROMANTIK agar mendapat pembinaan metode dan bukti tata kelola.",
            isCorrect: true,
          },
          {
            id: "opt-b",
            label:
              "Kompilasi administrasi dinas dilarang keras didaftarkan ke ROMANTIK karena layanan rekomendasi BPS hanya dibuka untuk survei lapangan.",
            isCorrect: false,
          },
        ],
        correctFeedback: {
          correctness_state: "correct",
          task_correction_ft:
            "Tepat: memisahkan kewajiban hukum survei dan anjuran sukarela kompromin mencegah salah paham saat menyusun rencana tahunan.",
          process_guidance_fp:
            "Catat rencana pendaftaran ROMANTIK untuk kompromin strategis dinas pada awal tahun anggaran.",
          self_regulation_fr:
            "Kompromin prioritas mana di dinas Anda yang layak diajukan ke ROMANTIK tahun ini untuk mendapat pendampingan metode?",
          validator_flag: "NO_FS_PRAISE",
        },
        incorrectFeedback: {
          correctness_state: "incorrect",
          task_correction_ft:
            "Belum tepat: kompromin diperbolehkan dan dianjurkan mendaftar ROMANTIK untuk meraih pembinaan metode serta bukti tata kelola yang sah.",
          process_guidance_fp:
            "Rujuk alur keputusan ROMANTIK untuk membedakan kewajiban hukum survei dan pendaftaran sukarela kompromin.",
          self_regulation_fr:
            "Verifikasi ulang apakah ada kegiatan kompromin strategis dinas Anda yang sudah memiliki surat rekomendasi BPS.",
          validator_flag: "NO_FS_PRAISE",
        },
      },
      {
        slotId: "DISTAN-3",
        aspectLabel: "3. Perbaikan Struktur Tabel Rapi Kegiatan Penyaluran Pupuk",
        brokenExcerpt:
          "Header 2 baris digabung (Jenis Pupuk -> Urea | NPK), sel memuat teks '14 ton', dan ada baris subtotal kuning.",
        jobAidCode: "JA-04",
        jobAidRuleSummary:
          "Portal Satu Data menolak sel digabung, teks satuan dalam kolom angka, dan baris subtotal sisipan. Gunakan format memanjang satu baris judul kolom.",
        options: [
          {
            id: "opt-a",
            label:
              "Hapus sel digabung dan subtotal kuning; ubah ke kolom rapi (bulan, kode_kecamatan, id_kios, jenis_pupuk, realisasi_ton, status_kios) dengan angka murni.",
            isCorrect: true,
          },
          {
            id: "opt-b",
            label:
              "Pertahankan header dua baris digabung dan baris subtotal kuning agar laporan bulanan dinas lebih nyaman dibaca pimpinan saat dicetak menjadi berkas PDF.",
            isCorrect: false,
          },
        ],
        correctFeedback: {
          correctness_state: "correct",
          task_correction_ft:
            "Tepat: struktur tabel memanjang dengan angka murni tanpa subtotal sisipan memenuhi standar interoperabilitas Portal Satu Data dan Permenkominfo 1/2023.",
          process_guidance_fp:
            "Terapkan daftar periksa Tabel Rapi sebelum mengekspor lembar kerja Excel ke format terbuka CSV.",
          self_regulation_fr:
            "Periksa tabel bulanan di komputer kerja Anda: apakah satuan seperti 'ton' atau 'unit' masih diketik di dalam sel angka?",
          validator_flag: "NO_FS_PRAISE",
        },
        incorrectFeedback: {
          correctness_state: "incorrect",
          task_correction_ft:
            "Belum tepat: sel digabung dan baris subtotal membuat berkas gagal dibaca mesin oleh Portal Satu Data.",
          process_guidance_fp:
            "Pisahkan berkas tampilan cetak (PDF) dari tabel data mentah CSV yang hanya memakai satu baris judul kolom.",
          self_regulation_fr:
            "Uji satu sheet Excel kerja Anda dengan memastikan hanya ada tepat 1 baris judul kolom di baris pertama.",
          validator_flag: "NO_FS_PRAISE",
        },
      },
      {
        slotId: "DISTAN-4",
        aspectLabel: "4. Kerangka Sampel & Desain Pemilihan Acak Kegiatan Survei",
        brokenExcerpt:
          "Menarik 160 petani paling dekat jalan raya (pilih yang mudah ditemui) tanpa daftar populasi.",
        jobAidCode: "JA-05",
        jobAidRuleSummary:
          "Memilih petani dekat jalan raya menghasilkan bias karena akses irigasi dan panennya berbeda. Bangun kerangka daftar (RDKK atau Simluhtan) dan pakai sampling acak terukur.",
        options: [
          {
            id: "opt-a",
            label:
              "Bangun kerangka sampel dari daftar kelompok tani resmi (RDKK atau Simluhtan), lalu terapkan penarikan sampel acak berstrata yang terukur.",
            isCorrect: true,
          },
          {
            id: "opt-b",
            label:
              "Tambah jumlah petani di pinggir jalan dari 160 menjadi 300 orang agar sampel lebih besar tanpa perlu mengubah cara pemilihan respondennya.",
            isCorrect: false,
          },
        ],
        correctFeedback: {
          correctness_state: "correct",
          task_correction_ft:
            "Tepat: kerangka sampel daftar resmi dan penarikan sampel acak berstrata menghilangkan bias pemilihan responden di pinggir jalan.",
          process_guidance_fp:
            "Dokumentasikan metode penarikan sampel pada rancangan metadata kegiatan dan ajukan dalam berkas ROMANTIK.",
          self_regulation_fr:
            "Bila dinas Anda melakukan survei lapangan, daftar populasi resmi apa yang dipakai sebagai kerangka sampelnya?",
          validator_flag: "NO_FS_PRAISE",
        },
        incorrectFeedback: {
          correctness_state: "incorrect",
          task_correction_ft:
            "Belum tepat: memperbesar jumlah sampel yang dipilih seadanya tidak menghilangkan bias karena sawah jauh dari jalan tetap tidak terwakili.",
          process_guidance_fp:
            "Ganti metode pemilihan dengan rancangan acak berbasis kerangka daftar populasi sebelum turun lapangan.",
          self_regulation_fr:
            "Periksa apakah setiap unit populasi dalam target survei Anda memiliki peluang terpilih yang jelas dan terukur.",
          validator_flag: "NO_FS_PRAISE",
        },
      },
      {
        slotId: "DISTAN-5",
        aspectLabel: "5. Pelatihan Konversi Satuan, Bobot Penimbang, & Ukuran Presisi",
        brokenExcerpt:
          "Langsung merata-ratakan 160 angka panen tanpa bobot penimbang dan tanpa menghitung ukuran kesalahan sampel (SE atau RSE).",
        jobAidCode: "JA-03",
        jobAidRuleSummary:
          "Survei sampel wajib menyamakan definisi konversi GKP/GKG saat pelatihan petugas, menghitung bobot penimbang tiap responden, serta melaporkan SE, rentang kepercayaan, dan RSE di metadata kegiatan.",
        options: [
          {
            id: "opt-a",
            label:
              "Latih penyuluh untuk konversi GKP/GKG, hitung rata-rata tertimbang sesuai peluang terpilih, dan laporkan ukuran kesalahan sampel (SE dan RSE) di metadata.",
            isCorrect: true,
          },
          {
            id: "opt-b",
            label:
              "Gunakan rata-rata hitung sederhana dari 160 petani saja tanpa bobot penimbang maupun perhitungan SE/RSE agar angka panen lebih cepat dipahami pimpinan.",
            isCorrect: false,
          },
        ],
        correctFeedback: {
          correctness_state: "correct",
          task_correction_ft:
            "Tepat: penggunaan bobot penimbang serta keterbukaan nilai SE dan RSE di metadata kegiatan memenuhi standar akurasi survei.",
          process_guidance_fp:
            "Catat hasil perhitungan presisi (SE dan RSE) pada metadata kegiatan sebelum hasil survei disebarluaskan.",
          self_regulation_fr:
            "Apakah dokumen survei dinas Anda sebelumnya mencantumkan ukuran kesalahan sampel (RSE) secara terbuka?",
          validator_flag: "NO_FS_PRAISE",
        },
        incorrectFeedback: {
          correctness_state: "incorrect",
          task_correction_ft:
            "Belum tepat: rata-rata tanpa penimbang pada rancangan berstrata menghasilkan angka perkiraan yang meleset, dan ketiadaan SE/RSE menutup batas ketelitian survei.",
          process_guidance_fp:
            "Hitung bobot desain sampel dan laporkan nilai RSE (aman <= 25%) pada metadata kegiatan sebelum rilis.",
          self_regulation_fr:
            "Periksa apakah seluruh petugas lapangan menerima buku pedoman konversi satuan yang seragam.",
          validator_flag: "NO_FS_PRAISE",
        },
      },
    ],
    caseSummaryFeedback: {
      correctness_state: "correct",
      task_correction_ft:
        "Semua 5 perbaikan Jalur Hibrida Distan (pemilahan ROMANTIK, tabel rapi, kerangka sampel resmi, serta bobot dan SE/RSE) telah tervalidasi.",
      process_guidance_fp:
        "Pisahkan jalur kerja Kompromin dengan jalur survei (ROMANTIK, desain sampel acak, dan pelaporan RSE) agar tidak tumpang tindih.",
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
    scaffoldingLabel: "Audit Mandiri Penuh",
    opdSector: "PUPR",
    opdName: "Dinas PUPR dan Perkim",
    workflowType: "Kompromin",
    epssCoverage: ["1.1.1", "1.2.1", "1.3.1", "1.4.1", "2.2.1", "2.3.2", "2.4.1", "2.5.1", "3.4.1", "4.3.4"],
    misconceptionsAddressed: ["M-01", "M-02", "M-07", "M-08", "M-09", "M-11"],
    situationSummary:
      "Dinas PUPR mengirim berkas Rekap_RTLH_AirMinum_2025.pdf (hanya PDF scan tanda tangan Kepala Dinas), memakai kode buatan KEC-PEM-09, menunda pengisian metadata variabel sampai November, tidak masuk kalender rilis (ARC), dan menyembunyikan perubahan definisi RTLH (lonjakan 8,1% ke 14,6%).",
    artifactPreview: {
      fileName: "Rekap_RTLH_AirMinum_2025.pdf (Scan)",
      formatLabel: "PDF Scan Non-Machine-Readable",
      headers: ["Wilayah", "Kode Lokal", "Persentase RTLH 2024", "Persentase RTLH 2025", "Status Metadata"],
      rows: [
        ["Kecamatan Baru Pemekaran", "KEC-PEM-09", "8,1%", "14,6%", "Metadata variabel ditunda November"],
        ["Jadwal Rilis (ARC)", "Tidak ada", "Mendadak diminta Sekda", "Tanpa catatan kaki seri", "Hanya file PDF scan"],
      ],
      metadataNotes: [
        "Keterangan lisan staf: definisi 2025 ditambah syarat sanitasi aman sesuai surat edaran baru, sengaja tidak dicatat agar tidak membingungkan.",
      ],
    },
    auditRoleLabel: "Walidata Diskominfo",
    auditPrompt:
      "Tanpa petunjuk awal, pilih seluruh masalah tata kelola pada berkas ajuan PUPR, lalu susun komponen wajib Nota Pengembalian Verifikasi resmi.",
    auditEpssOptions: [
      {
        code: "1.3.1",
        label: "Format File: berkas hanya berupa PDF hasil pindai tanda tangan tanpa tabel CSV atau XLSX rapi",
        isActualBreach: true,
      },
      {
        code: "1.2.1",
        label: "Metadata Tertunda: rincian definisi variabel ditunda sampai November sehingga tidak sinkron saat rilis",
        isActualBreach: true,
      },
      {
        code: "1.4.1",
        label: "Kode Wilayah Tidak Baku: memakai kode buatan KEC-PEM-09, bukan Kode Wilayah Kemendagri-Wilkerstat",
        isActualBreach: true,
      },
      {
        code: "2.5.1",
        label: "Jeda Seri Disembunyikan: perubahan definisi yang menaikkan angka 8,1% ke 14,6% tidak dijelaskan",
        isActualBreach: true,
      },
      {
        code: "2.3.2",
        label: "Jadwal & Standar Awal: belum masuk kalender rilis tahunan (ARC) dan belum merujuk standar nasional",
        isActualBreach: true,
      },
      {
        code: "4.3.4",
        label: "Batas Peran Walidata: kembalikan berkas ke Produsen Data dengan sesi pembinaan, bukan diubah sepihak",
        isActualBreach: true,
      },
      {
        code: "5.3.3",
        label: "Pengolahan Big Data dari scraping web (tidak terkait dengan berkas laporan rutin PUPR ini)",
        isActualBreach: false,
      },
    ],
    auditExpectedReturnSteps: [
      "Tolak rilis PDF scan dan minta lampiran CSV atau XLSX tabel rapi sesuai Permenkominfo 1/2023.",
      "Minta pemenuhan metadata Kegiatan, Variabel, dan Indikator lengkap beserta rumus penyebut sebelum rilis.",
      "Wajibkan konversi KEC-PEM-09 ke Kode Wilayah Kemendagri resmi dan jembatan Wilkerstat BPS.",
      "Wajibkan catatan jeda seri (break in series) 3 baris untuk menjelaskan lonjakan 8,1% ke 14,6%.",
      "Tetapkan jadwal pada kalender rilis tahunan (ARC), rujuk Standar Data di INDAH, dan jadwalkan sesi pendampingan 30 menit.",
    ],
    auditFeedbackCorrect: {
      correctness_state: "correct",
      task_correction_ft:
        "Tepat: seluruh 6 masalah berkas PUPR (format PDF scan, metadata tertunda, kode buatan, jeda seri disembunyikan, absen ARC/standar, serta batas peran pembinaan Walidata) teridentifikasi utuh dalam Nota Pengembalian.",
      process_guidance_fp:
        "Terapkan gerbang masuk Walidata secara konsisten: tolak rilis seketika bila CSV rapi, metadata, atau kode referensi belum sah.",
      self_regulation_fr:
        "Periksa arsip rilis di Portal Satu Data daerah Anda: masih adakah dataset yang terbit hanya sebagai PDF scan atau mengalami lonjakan angka tanpa catatan kaki?",
      validator_flag: "NO_FS_PRAISE",
    },
    auditFeedbackPartial: {
      correctness_state: "partial",
      task_correction_ft:
        "Perlu dilengkapi: sebagian pelanggaran PUPR sudah tertangkap, namun belum mencakup seluruh 6 aspek (format CSV, metadata, kode wilayah, jeda seri, jadwal ARC, dan batas peran pembinaan Walidata).",
      process_guidance_fp:
        "Uji berkas memakai daftar periksa 3 syarat inti (CSV rapi, metadata sinkron, dan kode wilayah sah) sebelum menerbitkan surat pengembalian.",
      self_regulation_fr:
        "Pastikan catatan pengembalian tidak hanya menyebut format PDF, tetapi juga mengunci transparansi jeda seri dan batas peran Walidata.",
      validator_flag: "NO_FS_PRAISE",
    },
    auditFeedbackIncorrect: {
      correctness_state: "incorrect",
      task_correction_ft:
        "Belum tepat: pilihan aspek atau rincian nota belum membedakan cacat berkas laporan PUPR dari topik pengolahan Big Data yang tidak relevan.",
      process_guidance_fp:
        "Kembalikan evaluasi ke empat prinsip Satu Data Indonesia dan alur pemeriksaan gerbang masuk Walidata.",
      self_regulation_fr:
        "Latih kembali cara memeriksa syarat rilis sebelum menandatangani persetujuan tayang di Portal Satu Data.",
      validator_flag: "NO_FS_PRAISE",
    },
    caseSummaryFeedback: {
      correctness_state: "correct",
      task_correction_ft:
        "Audit mandiri kasus PUPR menegaskan bahwa Walidata mengembalikan berkas disertai daftar perbaikan teknis dan sesi pembinaan, bukan mengubah angka secara sepihak.",
      process_guidance_fp:
        "Gunakan standar penolakan seragam pada setiap pengajuan rilis dari Produsen Data.",
      self_regulation_fr:
        "Tinjau nota pengembalian terakhir yang pernah dibuat unit Anda apakah sudah mencantumkan langkah perbaikan terukur.",
      validator_flag: "NO_FS_PRAISE",
    },
  },
  {
    caseId: "CASE-05",
    title: "Dinsos & Dukcapil: Penggabungan Data Kemiskinan Ekstrem & Kebocoran Privasi",
    shortLabel: "Dinsos-Dukcapil (Audit)",
    scaffoldingLevel: "independent_audit",
    scaffoldingLabel: "Audit Mandiri Lintas OPD",
    opdSector: "Dinsos_Dukcapil",
    opdName: "Dinas Sosial dan Dukcapil",
    workflowType: "Kompromin",
    epssCoverage: ["1.4.1", "2.4.2", "3.3.1", "3.3.2", "4.1.4", "4.3.2", "5.1.2", "5.3.2"],
    misconceptionsAddressed: ["M-02", "M-08", "M-10", "M-12"],
    situationSummary:
      "Penggabungan data bansos Dinsos (ID lokal KSM-2025-001), kepesertaan JKN Dinkes, dan SIAK Dukcapil macet 38% karena kunci gabung berbeda; kebuntuan koordinasi terjadi karena belum dibawa ke Forum Satu Data; serta seorang staf mengunggah daftar penerima ber-SIM-NIK dan nama ibu kandung ke situs web terbuka.",
    artifactPreview: {
      fileName: "Data_Terbuka_Kemiskinan_KabZ_Sintetik.xlsx",
      formatLabel: "Berkas Terunggah Publik (Berisiko Tinggi)",
      headers: ["ID Lokal", "Kode Identitas (Sintetik)", "Nama Ibu Kandung", "Alamat", "Status BPJS"],
      rows: [
        ["KSM-2025-001", "SIM-NIK-0101 (Terbuka)", "Ibu X (Disamarkan)", "Dusun I RT 01", "PBI Aktif"],
        ["KSM-2025-002", "SIM-NIK-0102 (Terbuka)", "Ibu Y (Disamarkan)", "Dusun II RT 04", "Non-PBI"],
      ],
      metadataNotes: [
        "Pencocokan nama manual gagal 38% karena variasi ejaan ('Muhamad' vs 'Muhammad').",
        "Belum ada Perjanjian Kerja Sama (PKS) atau Berita Acara Forum Satu Data terkait akses terbatas Dukcapil.",
      ],
    },
    auditRoleLabel: "Walidata & Forum Satu Data (Bappeda + Diskominfo)",
    auditPrompt:
      "Tandai pelanggaran privasi darurat, masalah kunci penggabungan data antar-OPD, serta jalur penyelesaian ego sektoral di Forum Satu Data.",
    auditEpssOptions: [
      { code: "4.1.4", label: "Pelanggaran Privasi Darurat: mengunggah kode identitas warga, nama ibu kandung, dan alamat ke web publik", isActualBreach: true },
      { code: "5.3.2", label: "Salah Klasifikasi Akses: mencampur data tertutup atau terbatas ke kanal terbuka untuk umum", isActualBreach: true },
      { code: "1.4.1", label: "Kunci Gabung Tidak Seragam: Dinsos memakai KSM-2025 dan Dinkes memakai nomor JKN sehingga gagal padan 38%", isActualBreach: true },
      { code: "4.3.2", label: "Koordinasi Forum Satu Data: kebuntuan antar-dinas belum diselesaikan lewat Berita Acara atau PKS resmi", isActualBreach: true },
      { code: "1.3.1", label: "Sekadar soal kerapian format tabel tanpa masalah kerahasiaan data pribadi (tidak tepat)", isActualBreach: false },
    ],
    auditExpectedReturnSteps: [
      "Tindakan darurat: turunkan (take down) berkas terbuka berisi identitas warga dari situs web seketika sesuai UU Perlindungan Data Pribadi.",
      "Pisahkan kanal rilis: tayangkan rekap desil per kecamatan secara terbuka tanpa sel kecil sensitif, dan atur verifikasi daftar nama secara terbatas dengan catatan akses.",
      "Seragamkan kunci penggabungan internal memakai identitas resmi kependudukan dan Kode Wilayah Kemendagri baku.",
      "Adakan rapat Forum Satu Data bersama Bappeda dan Diskominfo untuk menerbitkan Berita Acara atau PKS berbagi pakai data terbatas.",
    ],
    auditFeedbackCorrect: {
      correctness_state: "correct",
      task_correction_ft:
        "Tepat: perintah penurunan berkas darurat, pemisahan akses terbuka vs terbatas, penyeragaman kunci integrasi, dan penyelesaian lewat PKS Forum Satu Data seluruhnya tepat.",
      process_guidance_fp:
        "Gunakan daftar periksa privasi sebelum rilis untuk memisahkan paket terbuka (rekap wilayah aman) dari paket terbatas (ber-PKS dan tercatat log akses).",
      self_regulation_fr:
        "Periksa portal bantuan sosial di lingkungan kerja Anda saat ini: adakah daftar penerima beridentitas penuh yang masih dapat diunduh bebas?",
      validator_flag: "NO_FS_PRAISE",
    },
    auditFeedbackPartial: {
      correctness_state: "partial",
      task_correction_ft:
        "Perlu dilengkapi: pastikan seluruh 4 pilar solusi tercakup (penurunan berkas darurat, pemisahan akses terbuka-terbatas, kunci gabung seragam, dan kesepakatan Forum Satu Data).",
      process_guidance_fp:
        "Lengkapi langkah klasifikasi akses serta PKS Forum Satu Data pada rancangan nota audit.",
      self_regulation_fr:
        "Ingat kembali perbedaan antara keterbukaan rekap statistik wilayah dengan perlindungan data pribadi warga.",
      validator_flag: "NO_FS_PRAISE",
    },
    auditFeedbackIncorrect: {
      correctness_state: "incorrect",
      task_correction_ft:
        "Belum tepat: mempublikasikan daftar penerima beridentitas pribadi merupakan pelanggaran berat kerahasiaan dan UU PDP, bukan sekadar soal tata letak tabel.",
      process_guidance_fp:
        "Prioritaskan penyaringan privasi dan jalur resmi berbagi pakai data di Forum Satu Data.",
      self_regulation_fr:
        "Tinjau ulang prinsip keterbukaan informasi publik versus pengecualian data pribadi warga.",
      validator_flag: "NO_FS_PRAISE",
    },
    caseSummaryFeedback: {
      correctness_state: "correct",
      task_correction_ft:
        "Audit Dinsos-Dukcapil menegaskan pemisahan tegas data statistik terbuka untuk publik dan data operasional terbatas ber-PKS Forum Satu Data.",
      process_guidance_fp:
        "Gunakan Forum Satu Data sebagai jalur resmi penyelarasan kunci penggabungan dan berbagi pakai data antar-OPD.",
      self_regulation_fr:
        "Pastikan setiap penggabungan data lintas dinas di tempat kerja Anda didahului kesepakatan variabel minimal dan tingkat aksesnya.",
      validator_flag: "NO_FS_PRAISE",
    },
  },
  {
    caseId: "CASE-06",
    title: "Diskominfo & TPI: Audit Paket Penilaian Mandiri, Kegiatan Tuntas, & Big Data",
    shortLabel: "Diskominfo/TPI (Audit)",
    scaffoldingLevel: "independent_audit",
    scaffoldingLabel: "Audit Mandiri Tim Penilai Daerah",
    opdSector: "Diskominfo_TPI",
    opdName: "Diskominfo dan Tim Penilai Internal (TPI)",
    workflowType: "BigData",
    epssCoverage: ["2.2.1", "3.1.2", "4.2.1", "4.3.1", "4.3.2", "4.3.3", "4.3.4", "5.2.1", "5.3.1", "5.3.3"],
    misconceptionsAddressed: ["M-03", "M-12", "M-13"],
    situationSummary:
      "Pemkab meraih IPS 2,18 tahun lalu dan ingin mengklaim Level 3 sampai Level 4 tahun ini, namun mengajukan survei tahun berjalan yang belum selesai, mengklaim keakuratan Level 4 tanpa berita acara rapat evaluasi tahunan, melampirkan sertifikat milik 8 dari 12 staf yang sudah pindah tugas, mengunggah draf ROMANTIK tanpa surat terbit, dan mengklaim Big Data dari dasbor pemantauan cabai internal tanpa kebijakan atau laporan uji kualitas.",
    artifactPreview: {
      fileName: "Draf_Eviden_Mandiri_SIMBATIK_TPI.json",
      formatLabel: "Paket Klaim Pra-Penilaian Tim Penilai BPS",
      headers: ["Klaim Tim Daerah", "Bukti Terlampir", "Celah Aturan", "Prediksi Nilai"],
      rows: [
        ["Kegiatan 1: Survei Tahun Berjalan", "Masih pencacahan bulan ini", "Melanggar batas kegiatan tuntas 1-2 tahun lalu (PerBPS 3/2022)", "Ditolak"],
        ["Keakuratan Data = Level 4", "SOP + foto rapat umum tahun lalu", "Tidak ada Berita Acara reviu tahunan khusus", "Maks Level 3"],
        ["Kapasitas SDM = Level 4", "Sertifikat lama; 8 dari 12 staf mutasi", "Tanpa pelacakan mutasi & belum ada JF Statistisi", "Level 1 sampai 2"],
        ["Izin ROMANTIK = Level 3", "Baru isi draf awal 2 tahun lalu", "Tanpa surat terbit, kode terpasang, & serah hasil", "Level 1 sampai 2"],
        ["Big Data = Level 3", "Dasbor internal 1 tenaga IT", "Kurang SK, SOP, tim khusus, laporan uji bias, & rilis publik", "Level 1 sampai 2"],
      ],
      metadataNotes: [
        "Aturan Kualitas Data: seluruh indikator kualitas data mewajibkan reviu dan evaluasi formal minimal 1 (satu) kali dalam setahun untuk mencapai Level 4.",
      ],
    },
    auditRoleLabel: "Tim Penilai Internal (TPI) & Walidata Diskominfo",
    auditPrompt:
      "Periksa 5 klaim tim daerah di atas sebelum wawancara penilai BPS: tandai poin yang rawan turun nilainya beserta langkah perbaikan cepat sebelum penutupan unggah.",
    auditEpssOptions: [
      { code: "PerBPS 3/2022 (N-2)", label: "Batas Waktu Kegiatan: survei tahun berjalan ditolak karena belum tuntas sampai publikasi", isActualBreach: true },
      { code: "2.2.1", label: "Evaluasi Keakuratan: klaim Level 4 gugur tanpa Berita Acara reviu minimal 1 (satu) kali dalam setahun", isActualBreach: true },
      { code: "4.2.1", label: "Kapasitas SDM Aktif: sertifikat milik 8 dari 12 staf yang sudah mutasi tidak sah sebagai kapasitas aktif", isActualBreach: true },
      { code: "5.2.1", label: "Rantai Bukti ROMANTIK: Level 3 menuntut 3 bukti berurutan (surat terbit, kode terpasang, dan serah hasil ke BPS)", isActualBreach: true },
      { code: "5.3.3", label: "Syarat Big Data: gagal memenuhi 5 syarat sekaligus (kebijakan, SOP, tim khusus, laporan QA, dan rilis publik)", isActualBreach: true },
      { code: "6.4", label: "Kebocoran data mikro warga di tabel terbuka (bukan fokus temuan paket klaim ini)", isActualBreach: false },
    ],
    auditExpectedReturnSteps: [
      "Ganti Kegiatan 1 dengan kegiatan 1 sampai 2 tahun sebelumnya yang sudah tuntas 100% sampai publikasi sesuai PerBPS 3/2022.",
      "Gelar rapat evaluasi keakuratan formal lengkap dengan Berita Acara, Notulen, dan Daftar Hadir sebelum batas unggah atau klaim jujur di Level 3.",
      "Terapkan Kartu Serah Terima Mutasi staf, ajukan formasi JF Statistisi ke BKPSDM, dan latih pegawai aktif saat ini.",
      "Selesaikan alur ROMANTIK sampai surat terbit, pasang nomor rekomendasi di instrumen, dan unggah bukti serah hasil ke BPS.",
      "Prioritaskan pembenahan indikator inti data rutin OPD terlebih dahulu atau lengkapi seluruh 5 syarat Big Data sebelum mengklaim Level 3.",
    ],
    auditFeedbackCorrect: {
      correctness_state: "correct",
      task_correction_ft:
        "Tepat: seluruh 5 celah penurunan nilai oleh penilai BPS (kegiatan belum tuntas, tanpa reviu tahunan, staf mutasi, surat ROMANTIK belum terbit, dan syarat Big Data belum lengkap) berhasil dikenali secara jujur.",
      process_guidance_fp:
        "Jalankan pemeriksaan 3 lapis bukti empat minggu sebelum penutupan unggah untuk menjaga kredibilitas tim daerah saat wawancara penilai.",
      self_regulation_fr:
        "Dari 5 klaim di atas, poin mana yang paling sering memicu selisih nilai mandiri dengan hasil evaluasi resmi di daerah Anda tahun lalu?",
      validator_flag: "NO_FS_PRAISE",
    },
    auditFeedbackPartial: {
      correctness_state: "partial",
      task_correction_ft:
        "Perlu dilengkapi: beberapa klaim bermasalah sudah tertangkap, namun pastikan seluruh 5 butir (kegiatan tuntas, evaluasi tahunan, SDM aktif, rantai ROMANTIK, dan 5 syarat Big Data) masuk dalam nota perbaikan.",
      process_guidance_fp:
        "Gunakan daftar periksa 3 lapis untuk mengecek aturan lintas OPD, bukti pelaksanaan pada 2 kegiatan tuntas, serta reviu minimal 1 (satu) kali dalam setahun.",
      self_regulation_fr:
        "Periksa ulang apakah ada sertifikat pegawai mutasi atau draf belum terbit yang masih dihitung sebagai bukti aktif.",
      validator_flag: "NO_FS_PRAISE",
    },
    auditFeedbackIncorrect: {
      correctness_state: "incorrect",
      task_correction_ft:
        "Belum tepat: mengklaim Level 3 sampai Level 4 tanpa bukti berantai dan berita acara reviu tahunan akan langsung diturunkan oleh tim penilai BPS.",
      process_guidance_fp:
        "Rujuk aturan kegiatan tuntas PerBPS 3/2022 dan matriks pemeriksaan 3 lapis bukti sebelum mengunci pengisian mandiri.",
      self_regulation_fr:
        "Bandingkan berkas dukung yang Anda miliki hari ini dengan syarat minimal Level 3 dan Level 4 pada kualitas data serta kelembagaan.",
      validator_flag: "NO_FS_PRAISE",
    },
    caseSummaryFeedback: {
      correctness_state: "correct",
      task_correction_ft:
        "Audit tim penilai menegaskan pentingnya kejujuran nilai mandiri berbasis bukti nyata sebelum wawancara evaluasi BPS.",
      process_guidance_fp:
        "Jadwalkan pra-audit empat minggu sebelum batas unggah dan pastikan rapat reviu tahunan tercatat di kalender tahunan Pemda.",
      self_regulation_fr:
        "Sudahkah daftar 2 kegiatan tuntas yang paling lengkap dokumennya disiapkan oleh tim Anda sejak awal tahun?",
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
