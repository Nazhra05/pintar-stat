import { assertValidFeedbackPayload } from "@/domain/assessment/feedback-validator";
import type { FeedbackPayload } from "@/domain/curriculum/types";

export type PemdaScoreBand = "lt_2_6" | "gte_2_6";

export type N2CandidateId = "ACT-T-SURVEY" | "ACT-T2-STUNTING" | "ACT-T1-TRADE";

export interface N2CandidateActivity {
  id: N2CandidateId;
  title: string;
  opdName: string;
  workflowType: "Survei" | "Kompromin";
  yearWindow: "t" | "t-1" | "t-2";
  executionStatus: "in_progress" | "completed";
  isRepeatFromLastCycle: boolean;
  isEligibleN2: boolean;
  evidenceSummary: string;
  ineligibilityReason?: string;
}

export const N2_CANDIDATE_ACTIVITIES: readonly N2CandidateActivity[] = [
  {
    id: "ACT-T-SURVEY",
    title: "Survei Kepuasan Masyarakat Triwulan Berjalan",
    opdName: "Bagian Organisasi Setda",
    workflowType: "Survei",
    yearWindow: "t",
    executionStatus: "in_progress",
    isRepeatFromLastCycle: false,
    isEligibleN2: false,
    evidenceSummary:
      "Pencacahan masih berlangsung bulan ini (tahun berjalan), belum ada laporan hasil, rilis Portal Satu Data, maupun berita acara reviu.",
    ineligibilityReason:
      "Gugur berdasarkan PerBPS 3/2022 karena kegiatan tahun berjalan belum tuntas dilaksanakan sampai tahap publikasi.",
  },
  {
    id: "ACT-T2-STUNTING",
    title: "Kompilasi Data Stunting Balita Terintegrasi",
    opdName: "Dinas Kesehatan",
    workflowType: "Kompromin",
    yearWindow: "t-2",
    executionStatus: "completed",
    isRepeatFromLastCycle: true,
    isEligibleN2: true,
    evidenceSummary:
      "Selesai 100% dua tahun lalu lengkap dengan Standar Data, Metadata Kegiatan/Variabel/Indikator, surat ROMANTIK, lembar pemeriksaan mutu, dan Berita Acara Reviu Tahunan.",
  },
  {
    id: "ACT-T1-TRADE",
    title: "Kompilasi Laporan Distribusi Perdagangan Bahan Pokok",
    opdName: "Dinas Perdagangan dan Koperasi",
    workflowType: "Kompromin",
    yearWindow: "t-1",
    executionStatus: "completed",
    isRepeatFromLastCycle: false,
    isEligibleN2: true,
    evidenceSummary:
      "Judul baru yang tuntas 100% tahun lalu beserta tabel CSV rapi di Portal Satu Data, metadata variabel di portal INDAH, kode Kemendagri baku, dan SOP Revisi Data.",
  },
];

export interface N2PortfolioEvaluationResult {
  isCompliant: boolean;
  correctnessState: FeedbackPayload["correctness_state"];
  selectedIds: readonly string[];
  rejectedIds: readonly string[];
  continuityNote: string;
  feedback: FeedbackPayload;
}

export type EvidenDossierId =
  | "CLAIM-2-2-1"
  | "CLAIM-4-2-1"
  | "CLAIM-5-2-1"
  | "CLAIM-5-3-3";

export type EpssMaturityLevel = 1 | 2 | 3 | 4 | 5;

export interface EvidenDocStub {
  fileName: string;
  gateTarget: "Gate A" | "Gate B" | "Gate C";
  summary: string;
  passesGate: boolean;
}

export interface EvidenGateVerdicts {
  gateA: boolean;
  gateB: boolean;
  gateC: boolean;
  hasLevel5Update?: boolean;
}

export interface EvidenClaimDossier {
  dossierId: EvidenDossierId;
  indicatorCode: string;
  indicatorTitle: string;
  pemdaSelfClaimLevel: EpssMaturityLevel;
  scenarioContext: string;
  gateACheckPrompt: string;
  gateBCheckPrompt: string;
  gateCCheckPrompt: string;
  expectedGates: {
    gateA: boolean;
    gateB: boolean;
    gateC: boolean;
  };
  expectedRealisticLevel: EpssMaturityLevel;
  acceptableLevels: readonly EpssMaturityLevel[];
  mockStubs: readonly [EvidenDocStub, EvidenDocStub, EvidenDocStub];
  tpbReasoning: string;
  remediationAction: string;
}

export const EVIDEN_CLAIM_DOSSIERS: readonly EvidenClaimDossier[] = [
  {
    dossierId: "CLAIM-2-2-1",
    indicatorCode: "2.2.1",
    indicatorTitle: "Penjaminan Akurasi Data",
    pemdaSelfClaimLevel: 4,
    scenarioContext:
      "Tim daerah mengklaim Level 4 pada penjaminan akurasi data karena sudah memiliki SOP Pemeriksaan Data tingkat kabupaten dan log pengecekan salah ketik pada kegiatan tuntas, tetapi evaluasi akurasi hanya dibahas sambil lalu dalam rapat koordinasi umum tahun lalu.",
    gateACheckPrompt:
      "Gate A (Aturan Level 3): Tersedia SOP Pemeriksaan dan SOP Revisi Data yang berlaku seragam lintas seluruh OPD?",
    gateBCheckPrompt:
      "Gate B (Pelaksanaan): Tersedia bukti penerapan pengecekan salah ketik dan kelengkapan pada 2 kegiatan tuntas terpilih?",
    gateCCheckPrompt:
      "Gate C (Reviu Tahunan Kualitas Data): Tersedia Berita Acara dan Notulen evaluasi akurasi khusus minimal 1 (satu) kali dalam setahun?",
    expectedGates: {
      gateA: true,
      gateB: true,
      gateC: false,
    },
    expectedRealisticLevel: 3,
    acceptableLevels: [3],
    mockStubs: [
      {
        fileName: "SOP_Validasi_Akurasi_Kabupaten.pdf",
        gateTarget: "Gate A",
        summary: "SOP Pemeriksaan dan Revisi Data resmi berlaku untuk seluruh OPD Produsen Data.",
        passesGate: true,
      },
      {
        fileName: "Log_Quality_Gate_Error_Kegiatan_N2.pdf",
        gateTarget: "Gate B",
        summary: "Lembar pengecekan angka janggal dan kelengkapan unit terisi pada kegiatan tuntas terpilih.",
        passesGate: true,
      },
      {
        fileName: "Foto_Rakor_Umum_Tahun_Lalu.pdf",
        gateTarget: "Gate C",
        summary:
          "Hanya foto rapat umum tanpa Berita Acara, daftar hadir, maupun notulen evaluasi akurasi minimal 1 (satu) kali dalam setahun.",
        passesGate: false,
      },
    ],
    tpbReasoning:
      "Seluruh aspek kualitas data mewajibkan reviu dan evaluasi formal minimal 1 (satu) kali dalam setahun untuk mencapai Level 4. Karena Gate A dan Gate B terpenuhi tetapi Gate C gagal, nilai realistis berhenti di Level 3.",
    remediationAction:
      "Selenggarakan rapat evaluasi akurasi formal dengan Undangan, Daftar Hadir, dan Berita Acara sebelum batas unggah SIMBATIK, atau ajukan nilai jujur di Level 3.",
  },
  {
    dossierId: "CLAIM-4-2-1",
    indicatorCode: "4.2.1",
    indicatorTitle: "Pemenuhan Kompetensi SDM Bidang Statistik",
    pemdaSelfClaimLevel: 4,
    scenarioContext:
      "Tim daerah melampirkan sertifikat bimbingan teknis untuk 12 staf tiga tahun lalu, namun 8 dari 12 staf sudah mutasi ke kecamatan atau nagari, belum ada formasi JF Statistisi, dan belum ada catatan serah terima pasca-mutasi.",
    gateACheckPrompt:
      "Gate A (Aturan & Perencanaan SDM): Tersedia pemetaan kebutuhan SDM statistik (usulan formasi JF Statistisi) dan kebijakan pembinaan kompetensi lintas OPD?",
    gateBCheckPrompt:
      "Gate B (Pelaksanaan Aktif & Log Mutasi): Sertifikat kompetensi mencerminkan staf aktif (disertai catatan serah terima mutasi pegawai), bukan staf yang sudah pindah?",
    gateCCheckPrompt:
      "Gate C (Reviu Tahunan): Tersedia evaluasi berkala kecukupan dan dampak mutasi SDM pengelola data setiap tahun?",
    expectedGates: {
      gateA: false,
      gateB: false,
      gateC: false,
    },
    expectedRealisticLevel: 2,
    acceptableLevels: [1, 2],
    mockStubs: [
      {
        fileName: "Kumpulan_Sertifikat_Bimtek_t3.pdf",
        gateTarget: "Gate A",
        summary:
          "Hanya sertifikat pelatihan tiga tahun lalu tanpa pemetaan kebutuhan JF Statistisi maupun kebijakan pemerataan lintas OPD.",
        passesGate: false,
      },
      {
        fileName: "Rekap_Mutasi_8_dari_12_Pegawai.xlsx",
        gateTarget: "Gate B",
        summary:
          "Catatan BKPSDM menunjukkan 8 dari 12 penerima sertifikat telah mutasi keluar tanpa kartu serah terima tugas maupun pelatihan pengganti aktif.",
        passesGate: false,
      },
      {
        fileName: "Catatan_Kosong_Evaluasi_SDM.txt",
        gateTarget: "Gate C",
        summary: "Belum ada laporan evaluasi tahunan kompetensi SDM dan mitigasi pergantian pegawai.",
        passesGate: false,
      },
    ],
    tpbReasoning:
      "Penilaian kompetensi SDM melihat kapasitas staf aktif lintas OPD serta penanganan rotasi dan mutasi cepat. Sertifikat lama dari pegawai yang sudah pindah tanpa pemetaan kebutuhan JF Statistisi dan evaluasi tahunan turun ke Level 1 atau Level 2.",
    remediationAction:
      "Terapkan serah terima mutasi pengelola data, petakan staf aktif saat ini, ajukan usulan formasi JF Statistisi ke BKPSDM, dan adakan klinik pendampingan lintas OPD.",
  },
  {
    dossierId: "CLAIM-5-2-1",
    indicatorCode: "5.2.1",
    indicatorTitle: "Rekomendasi Kegiatan Statistik ROMANTIK",
    pemdaSelfClaimLevel: 3,
    scenarioContext:
      "Dinas Koperasi mengisi draf awal formulir di aplikasi ROMANTIK dua tahun lalu, tetapi belum pernah mengunduh Surat Rekomendasi resmi, tidak mencantumkan kode rekomendasi pada kuesioner, dan belum menyerahkan hasil kegiatan ke BPS.",
    gateACheckPrompt:
      "Gate A (Aturan): Tersedia aturan instansi yang mewajibkan pengajuan rekomendasi kegiatan statistik sebelum pengumpulan data?",
    gateBCheckPrompt:
      "Gate B (Pelaksanaan 3 Langkah Berantai): Tersedia bukti lengkap berupa Surat Rekomendasi terbit, kode tercantum di kuesioner atau metadata, dan penyerahan hasil ke BPS?",
    gateCCheckPrompt:
      "Gate C (Reviu Tahunan): Tersedia evaluasi kepatuhan pengajuan ROMANTIK seluruh kegiatan statistik OPD?",
    expectedGates: {
      gateA: false,
      gateB: false,
      gateC: false,
    },
    expectedRealisticLevel: 1,
    acceptableLevels: [1, 2],
    mockStubs: [
      {
        fileName: "Tangkapan_Layar_Draf_ROMANTIK.png",
        gateTarget: "Gate A",
        summary:
          "Hanya tangkapan layar draf isian awal tanpa kebijakan internal maupun surat rekomendasi terbit dari BPS.",
        passesGate: false,
      },
      {
        fileName: "Kuesioner_Tanpa_Nomor_Rekomendasi.pdf",
        gateTarget: "Gate B",
        summary:
          "Instrumen lapangan tidak memuat nomor rekomendasi dan tidak ada bukti penyerahan hasil kegiatan kembali ke BPS.",
        passesGate: false,
      },
      {
        fileName: "Tanpa_Log_Monitoring_ROMANTIK.txt",
        gateTarget: "Gate C",
        summary: "Belum ada daftar pemantauan dan evaluasi kepatuhan rekomendasi kegiatan statistik.",
        passesGate: false,
      },
    ],
    tpbReasoning:
      "Klaim Level 3 pada kepatuhan ROMANTIK mensyaratkan bukti berantai 3 langkah lengkap: surat rekomendasi terbit, pencantuman nomor rekomendasi pada instrumen atau metadata, dan penyerahan hasil kegiatan ke BPS.",
    remediationAction:
      "Selesaikan pengajuan di romantik.web.bps.go.id sampai surat terbit, pasang nomor rekomendasi pada kuesioner dan metadata, lalu kirimkan hasil rilis ke BPS.",
  },
  {
    dossierId: "CLAIM-5-3-3",
    indicatorCode: "5.3.3",
    indicatorTitle: "Pemanfaatan Big Data",
    pemdaSelfClaimLevel: 3,
    scenarioContext:
      "Diskominfo membuat dasbor pemantauan harga cabai dari satu situs pasar daring selama 3 bulan oleh 1 tenaga kontrak IT, tanpa SK kebijakan Big Data Pemda, tanpa SOP metodologi, tanpa tim khusus, tanpa laporan uji bias platform, dan hanya dipakai internal.",
    gateACheckPrompt:
      "Gate A (Aturan): Tersedia kebijakan resmi instansi dan SOP atau pedoman teknis baku pengolahan Big Data?",
    gateBCheckPrompt:
      "Gate B (5 Syarat Wajib Sekaligus): Terpenuhi seluruh 5 syarat yakni kebijakan, SOP, tim pengelola, laporan uji bias representasi, dan produk publik?",
    gateCCheckPrompt:
      "Gate C (Reviu Berkala): Tersedia bukti reviu dan evaluasi berkala pemanfaatan Big Data serta tindak lanjut perbaikannya?",
    expectedGates: {
      gateA: false,
      gateB: false,
      gateC: false,
    },
    expectedRealisticLevel: 1,
    acceptableLevels: [1, 2],
    mockStubs: [
      {
        fileName: "Dashboard_Internal_Scraping_Cabai.png",
        gateTarget: "Gate A",
        summary:
          "Dasbor internal buatan 1 tenaga kontrak IT selama 3 bulan tanpa SK kebijakan Big Data Pemda maupun SOP baku.",
        passesGate: false,
      },
      {
        fileName: "Catatan_Scraping_Tanpa_Tim_dan_QA.txt",
        gateTarget: "Gate B",
        summary:
          "Tidak memenuhi 5 syarat wajib Big Data karena belum ada tim khusus, belum ada laporan evaluasi uji bias platform, dan belum dirilis untuk publik.",
        passesGate: false,
      },
      {
        fileName: "Tanpa_Reviu_Berkala_BigData.txt",
        gateTarget: "Gate C",
        summary: "Belum tersedia berita acara reviu berkala dan pemutakhiran metodologi Big Data.",
        passesGate: false,
      },
    ],
    tpbReasoning:
      "Pemanfaatan Big Data menuntut 5 syarat wajib terpenuhi sekaligus (kebijakan, SOP, tim khusus, laporan uji bias platform, dan publikasi terbuka plus reviu berkala). Dasbor internal saja paling tinggi dinilai Level 1 atau Level 2 oleh tim penilai.",
    remediationAction:
      "Fokuskan tenaga pada penguatan indikator inti data rutin OPD terlebih dahulu atau lengkapi seluruh 5 syarat wajib Big Data sebelum mengajukan Level 3.",
  },
];

export interface EvidenClaimEvaluationResult {
  isAccurateAssessment: boolean;
  correctnessState: FeedbackPayload["correctness_state"];
  guessedLevel: EpssMaturityLevel;
  realisticLevel: EpssMaturityLevel;
  gateMismatches: readonly string[];
  feedback: FeedbackPayload;
}

export interface TpbDefenseOption {
  id: string;
  label: string;
  isStrongDefense: boolean;
}

export interface TpbDefenseCard {
  cardId: string;
  epssFocus: string;
  panelQuestion: string;
  weakClaimTrap: string;
  options: readonly TpbDefenseOption[];
  correctFeedback: FeedbackPayload;
  incorrectFeedback: FeedbackPayload;
}

export const TPB_DEFENSE_CARDS: readonly TpbDefenseCard[] = [
  {
    cardId: "TPB-432-FORUM",
    epssFocus: "Penyelenggaraan Forum Satu Data",
    panelQuestion:
      "Panel penilai menanyakan mengapa Pemda mengklaim Level 3 ke atas pada penyelenggaraan Forum Satu Data, padahal SK Forum hanya diterbitkan tahun 2022. Bukti dan jawaban apa yang paling kuat?",
    weakClaimTrap: "Menunjukkan SK 2022 dan dua foto seremonial rapat koordinasi tanpa notulen.",
    options: [
      {
        id: "opt-strong",
        label:
          "Menunjukkan bundel lengkap: SK penetapan 1 Walidata dan Forum Satu Data, Undangan, Daftar Hadir, Berita Acara pembahasan 8 agenda (Daftar Data, Data Prioritas, Kode Referensi, Renaksi), serta matriks pantauan tindak lanjut OPD.",
        isStrongDefense: true,
      },
      {
        id: "opt-weak",
        label:
          "Menjelaskan secara lisan bahwa rapat sudah sering dilakukan lewat grup pesan walaupun tidak dibuat berita acara.",
        isStrongDefense: false,
      },
    ],
    correctFeedback: {
      correctness_state: "correct",
      task_correction_ft:
        "Tepat: bukti Forum Satu Data menuntut rekam proses dan tindak lanjut kesepakatan Daftar Data serta Kode Referensi, bukan sekadar SK pendirian.",
      process_guidance_fp:
        "Siapkan folder bukti Forum Satu Data berisi SK, Daftar Hadir, Berita Acara Daftar Data, dan matriks tindak lanjut OPD sebelum wawancara penilai.",
      self_regulation_fr:
        "Apakah hasil kesepakatan Daftar Data pada rapat Forum Satu Data terakhir di daerah Anda sudah dipantau realisasinya per OPD?",
      validator_flag: "NO_FS_PRAISE",
    },
    incorrectFeedback: {
      correctness_state: "incorrect",
      task_correction_ft:
        "Belum tepat: klaim lisan atau foto seremonial tanpa Daftar Hadir, Berita Acara, dan bukti tindak lanjut OPD pada agenda rapat akan diturunkan tim penilai ke Level 2.",
      process_guidance_fp:
        "Lengkapi bukti tertulis Forum Satu Data sebelum wawancara dan pastikan Bappeda bersama Diskominfo mencatat tindak lanjut OPD.",
      self_regulation_fr:
        "Dokumen notulen atau matriks tindak lanjut Forum Satu Data mana yang paling cepat dapat disusun dari arsip rapat tahun ini?",
      validator_flag: "NO_FS_PRAISE",
    },
  },
  {
    cardId: "TPB-434-RETURN",
    epssFocus: "Tugas Walidata & Nota Pengembalian Verifikasi",
    panelQuestion:
      "Panel penilai menguji peran Walidata: bagaimana Diskominfo menangani berkas OPD Eselon II yang formatnya rusak atau belum dilengkapi metadata, tanpa melampaui kewenangan?",
    weakClaimTrap:
      "Staf Diskominfo mengedit angka Excel milik OPD sendiri atau membiarkan berkas rusak langsung tayang.",
    options: [
      {
        id: "opt-strong",
        label:
          "Diskominfo menggunakan mandat Perkada Satu Data untuk menerbitkan Nota Pengembalian Verifikasi resmi ke Walidata Pendukung OPD dan memberikan pendampingan pembinaan, tanpa mengubah angka substansi Produsen Data.",
        isStrongDefense: true,
      },
      {
        id: "opt-weak",
        label:
          "Staf Diskominfo langsung menaksir dan memperbaiki angka di tabel OPD agar cepat selesai sebelum tenggat Portal Satu Data.",
        isStrongDefense: false,
      },
    ],
    correctFeedback: {
      correctness_state: "correct",
      task_correction_ft:
        "Tepat: peran Walidata menempatkan Diskominfo sebagai pemeriksa kesesuaian prinsip Satu Data, pengelola portal, sekaligus pembina Produsen Data dengan mandat Perkada dan Forum Satu Data.",
      process_guidance_fp:
        "Arsipkan Nota Pengembalian Verifikasi dan daftar hadir klinik pendampingan singkat sebagai bukti sah pelaksanaan tugas Walidata.",
      self_regulation_fr:
        "Apakah Perkada Satu Data di daerah Anda sudah secara tegas mencantumkan mekanisme penolakan dan pengembalian data oleh Walidata?",
      validator_flag: "NO_FS_PRAISE",
    },
    incorrectFeedback: {
      correctness_state: "incorrect",
      task_correction_ft:
        "Belum tepat: mengubah angka milik OPD secara sepihak melanggar pemisahan peran Produsen Data vs Walidata pada Perpres 39/2019 dan memicu salah tafsir data.",
      process_guidance_fp:
        "Terapkan alur pengembalian resmi berbasis daftar periksa verifikasi dan berikan pendampingan teknis ke Walidata Pendukung OPD.",
      self_regulation_fr:
        "Bagaimana mekanisme eskalasi Forum Satu Data di instansi Anda jika ada OPD yang berulang kali mengirim berkas tanpa metadata?",
      validator_flag: "NO_FS_PRAISE",
    },
  },
  {
    cardId: "TPB-M13-HONEST",
    epssFocus: "Kejujuran Nilai Mandiri SIMBATIK",
    panelQuestion:
      "Menjelang penutupan SIMBATIK, satu indikator belum memiliki Berita Acara reviu tahunan dan bukti tindak lanjut. Langkah apa yang paling menjaga kredibilitas tim daerah di hadapan penilai?",
    weakClaimTrap:
      "Mengklaim Level 4 atau Level 5 terlebih dahulu dengan harapan tidak diperiksa detail oleh penilai.",
    options: [
      {
        id: "opt-strong",
        label:
          "Melakukan pengisian jujur sesuai bukti yang terverifikasi (misal Level 3 bila hanya Gate A dan Gate B terpenuhi), sambil mencatat rencana tindak lanjut formal pada kalender reviu siklus berikutnya.",
        isStrongDefense: true,
      },
      {
        id: "opt-weak",
        label:
          "Menaikkan seluruh klaim ke Level 4 agar nilai sementara tampak tinggi saat pleno tim daerah dan wawancara.",
        isStrongDefense: false,
      },
    ],
    correctFeedback: {
      correctness_state: "correct",
      task_correction_ft:
        "Tepat: mengklaim level secara jujur sesuai bukti Gate A, Gate B, dan Gate C mencegah penurunan nilai mendadak saat verifikasi tim penilai.",
      process_guidance_fp:
        "Jalankan audit pra-unggah empat minggu sebelum penutupan SIMBATIK untuk mengunci bukti Level 3 terlebih dahulu dan menjadwalkan rapat reviu tahunan Level 4.",
      self_regulation_fr:
        "Dari seluruh indikator di instansi Anda, bagian mana yang tahun lalu turun level saat evaluasi karena kekurangan bukti reviu tahunan?",
      validator_flag: "NO_FS_PRAISE",
    },
    incorrectFeedback: {
      correctness_state: "incorrect",
      task_correction_ft:
        "Belum tepat: pengisian nilai tinggi tanpa Berita Acara reviu minimal 1 (satu) kali dalam setahun akan langsung diturunkan oleh tim penilai dan melemahkan pembelaan tim pada indikator lain.",
      process_guidance_fp:
        "Gunakan uji 3 lapis (Aturan, Pelaksanaan, Reviu Tahunan) sebelum mengunci angka kematangan di SIMBATIK.",
      self_regulation_fr:
        "Sudahkah tim penilai internal di daerah Anda menyepakati standar bukti minimum sebelum menyetujui klaim Level 4?",
      validator_flag: "NO_FS_PRAISE",
    },
  },
];

function buildFeedback(payload: FeedbackPayload): FeedbackPayload {
  assertValidFeedbackPayload(payload);
  return payload;
}

/**
 * Evaluates Part 1 N-2 portfolio curation per PerBPS 3/2022 and <2.6 vs >=2.6 rules.
 */
export function evaluateN2PortfolioSelection(
  selectedIds: readonly string[],
  pemdaScoreBand: PemdaScoreBand,
): N2PortfolioEvaluationResult {
  const uniqueSelected = Array.from(new Set(selectedIds));
  const candidateMap = new Map(
    N2_CANDIDATE_ACTIVITIES.map((item) => [item.id, item]),
  );

  const rejectedIds = uniqueSelected.filter((id) => {
    const candidate = candidateMap.get(id as N2CandidateId);
    return !candidate || !candidate.isEligibleN2;
  });

  const validSelectedIds = uniqueSelected.filter((id) => {
    const candidate = candidateMap.get(id as N2CandidateId);
    return Boolean(candidate?.isEligibleN2);
  });

  const continuityNote =
    pemdaScoreBand === "lt_2_6"
      ? "Aturan Kontinuitas (IPS < 2,60): Pemda boleh mengajukan ulang judul kegiatan tahun lalu (seperti kompilasi stunting dua tahun lalu) dengan tahun dan bukti yang telah dibenahi."
      : "Aturan Kontinuitas (IPS >= 2,60): Pemda diarahkan mengajukan kegiatan statistik baru untuk memperluas pembinaan ke OPD lain daripada mengulang judul yang sama.";

  if (rejectedIds.length > 0) {
    return {
      isCompliant: false,
      correctnessState: "incorrect",
      selectedIds: uniqueSelected,
      rejectedIds,
      continuityNote,
      feedback: buildFeedback({
        correctness_state: "incorrect",
        task_correction_ft:
          "Tidak sah: kegiatan tahun berjalan yang belum selesai publikasi ditolak oleh PerBPS 3/2022 karena belum memiliki bukti lengkap pengolahan dan diseminasi dalam rentang 1 sampai 2 tahun terakhir.",
        process_guidance_fp:
          "Pilih tepat 2 kegiatan yang telah selesai 100% dalam rentang 1 sampai 2 tahun lalu dengan dokumen Standar Data, Metadata, Quality Gate, dan reviu paling lengkap.",
        self_regulation_fr:
          "Periksa kandidat kegiatan daerah Anda: apakah seluruhnya sudah tuntas sampai publikasi pada rentang 1 sampai 2 tahun sebelum evaluasi?",
        validator_flag: "NO_FS_PRAISE",
      }),
    };
  }

  if (validSelectedIds.length !== 2) {
    return {
      isCompliant: false,
      correctnessState: validSelectedIds.length === 1 ? "partial" : "incorrect",
      selectedIds: uniqueSelected,
      rejectedIds: [],
      continuityNote,
      feedback: buildFeedback({
        correctness_state: validSelectedIds.length === 1 ? "partial" : "incorrect",
        task_correction_ft: `Belum lengkap: dipilih ${validSelectedIds.length} kegiatan tuntas yang sah, sedangkan penilaian mewajibkan pemilihan maksimal 2 kegiatan statistik tuntas.`,
        process_guidance_fp:
          "Kunci tepat 2 kegiatan tuntas (Stunting dua tahun lalu dan Perdagangan tahun lalu) serta periksa kelengkapan bukti dari perencanaan, kualitas, hingga surat ROMANTIK.",
        self_regulation_fr:
          "OPD mana di daerah Anda yang paling siap kelengkapan berkas desain hingga publikasinya untuk menjadi dua kegiatan unggulan?",
        validator_flag: "NO_FS_PRAISE",
      }),
    };
  }

  const repeatSelected = validSelectedIds.includes("ACT-T2-STUNTING");
  if (pemdaScoreBand === "gte_2_6" && repeatSelected) {
    return {
      isCompliant: true,
      correctnessState: "correct",
      selectedIds: uniqueSelected,
      rejectedIds: [],
      continuityNote,
      feedback: buildFeedback({
        correctness_state: "correct",
        task_correction_ft:
          "Sah secara jendela waktu N-2 (kegiatan dua tahun lalu dan tahun lalu sudah tuntas 100%, dan survei tahun berjalan berhasil disingkirkan). Catatan aturan >= 2,60: karena skor tahun lalu sudah Baik (>= 2,60), usahakan mengganti judul ulangan dengan kegiatan baru pada siklus berikutnya agar pembinaan meluas.",
        process_guidance_fp:
          "Pastikan 2 kegiatan terpilih melampirkan Standar Data, Metadata Kegiatan/Variabel/Indikator, surat ROMANTIK, dan Berita Acara Reviu sebelum penguncian SIMBATIK.",
        self_regulation_fr:
          "Jika daerah Anda sudah meraih IPS >= 2,60, OPD baru mana yang perlu didampingi tahun ini agar portofolio kegiatan semakin merata?",
        validator_flag: "NO_FS_PRAISE",
      }),
    };
  }

  return {
    isCompliant: true,
    correctnessState: "correct",
    selectedIds: uniqueSelected,
    rejectedIds: [],
    continuityNote,
    feedback: buildFeedback({
      correctness_state: "correct",
      task_correction_ft:
        "Tepat: kedua kegiatan terpilih tuntas dalam jendela 1 sampai 2 tahun terakhir, kegiatan berjalan tahun ini ditolak, dan pengajuan ulang stunting yang dibenahi sah menurut aturan IPS < 2,60 (PerBPS 3/2022).",
      process_guidance_fp:
        "Verifikasi bukti dukung kedua kegiatan pada seluruh tahapan mulai dari standar data, metadata, kualitas, hingga publikasi sebelum unggah ke SIMBATIK.",
      self_regulation_fr:
        "Apakah dua kegiatan pilihan tim daerah Anda saat ini sudah bebas dari kegiatan yang masih berjalan pada tahun evaluasi?",
      validator_flag: "NO_FS_PRAISE",
    }),
  };
}

/**
 * Evaluates Part 2 Audit the Claim across Gate A (Rule / Level 3 floor),
 * Gate B (Implementation), and Gate C (annual review >= 1x/year + update).
 */
export function evaluateEvidenClaim(
  dossierId: EvidenDossierId,
  guessedLevel: EpssMaturityLevel,
  gateVerdicts: EvidenGateVerdicts,
): EvidenClaimEvaluationResult {
  const dossier =
    EVIDEN_CLAIM_DOSSIERS.find((item) => item.dossierId === dossierId) ??
    EVIDEN_CLAIM_DOSSIERS[0];

  const gateMismatches: string[] = [];
  if (gateVerdicts.gateA !== dossier.expectedGates.gateA) {
    gateMismatches.push(
      `Gate A seharusnya ${dossier.expectedGates.gateA ? "Lulus" : "Gagal"}`,
    );
  }
  if (gateVerdicts.gateB !== dossier.expectedGates.gateB) {
    gateMismatches.push(
      `Gate B seharusnya ${dossier.expectedGates.gateB ? "Lulus" : "Gagal"}`,
    );
  }
  if (gateVerdicts.gateC !== dossier.expectedGates.gateC) {
    gateMismatches.push(
      `Gate C seharusnya ${dossier.expectedGates.gateC ? "Lulus" : "Gagal"}`,
    );
  }

  const levelMatches = dossier.acceptableLevels.includes(guessedLevel);
  const gatesMatch = gateMismatches.length === 0;
  const isAccurateAssessment = levelMatches && gatesMatch;

  if (isAccurateAssessment) {
    return {
      isAccurateAssessment: true,
      correctnessState: "correct",
      guessedLevel,
      realisticLevel: dossier.expectedRealisticLevel,
      gateMismatches: [],
      feedback: buildFeedback({
        correctness_state: "correct",
        task_correction_ft: `Tepat: berkas ${dossier.indicatorTitle} realistis berada di Level ${dossier.expectedRealisticLevel} (bukan klaim awal Level ${dossier.pemdaSelfClaimLevel}). ${dossier.tpbReasoning}`,
        process_guidance_fp: `${dossier.remediationAction} Periksa kembali Gate A, Gate B, dan Gate C minimal 4 minggu sebelum batas penutupan SIMBATIK.`,
        self_regulation_fr: `Pada berkas ${dossier.indicatorTitle} di instansi Anda, apakah bukti pelaksanaan dan notulen reviu minimal 1 (satu) kali dalam setahun sudah tersimpan lengkap?`,
        validator_flag: "NO_FS_PRAISE",
      }),
    };
  }

  const isPartial = levelMatches || gateMismatches.length <= 1;
  const state: FeedbackPayload["correctness_state"] = isPartial
    ? "partial"
    : "incorrect";

  return {
    isAccurateAssessment: false,
    correctnessState: state,
    guessedLevel,
    realisticLevel: dossier.expectedRealisticLevel,
    gateMismatches,
    feedback: buildFeedback({
      correctness_state: state,
      task_correction_ft: `Belum tepat (prediksi Anda Level ${guessedLevel}, realistis penilai Level ${dossier.expectedRealisticLevel}): ${dossier.tpbReasoning}${
        gateMismatches.length > 0
          ? ` Celah penentuan gerbang: ${gateMismatches.join("; ")}.`
          : ""
      }`,
      process_guidance_fp: `Periksa ulang ketiga berkas dukung pada tabel bukti, lalu terapkan uji 3 lapis gerbang: ${dossier.remediationAction}`,
      self_regulation_fr:
        "Apakah tim daerah Anda masih meloloskan klaim Level 3 sampai Level 4 hanya berdasarkan SOP umum atau sertifikat staf yang sudah pindah tugas?",
      validator_flag: "NO_FS_PRAISE",
    }),
  };
}

export function evaluateTpbDefenseAnswer(
  cardId: string,
  selectedOptionId: string,
): { isStrongDefense: boolean; feedback: FeedbackPayload } {
  const card =
    TPB_DEFENSE_CARDS.find((item) => item.cardId === cardId) ??
    TPB_DEFENSE_CARDS[0];
  const option = card.options.find((opt) => opt.id === selectedOptionId);
  const isStrongDefense = Boolean(option?.isStrongDefense);

  const feedback = isStrongDefense ? card.correctFeedback : card.incorrectFeedback;
  assertValidFeedbackPayload(feedback);

  return {
    isStrongDefense,
    feedback,
  };
}

// Validate embedded TPB defense card feedback payloads at module load.
for (const card of TPB_DEFENSE_CARDS) {
  assertValidFeedbackPayload(card.correctFeedback);
  assertValidFeedbackPayload(card.incorrectFeedback);
}
