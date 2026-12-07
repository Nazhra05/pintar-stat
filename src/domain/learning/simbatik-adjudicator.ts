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
      "Pencacahan masih berlangsung bulan ini (tahun t), belum ada laporan hasil, rilis Portal SDI, maupun berita acara reviu.",
    ineligibilityReason:
      "Gugur berdasarkan PerBPS 3/2022 karena kegiatan tahun berjalan t belum tuntas dilaksanakan sampai tahap diseminasi.",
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
      "Selesai 100% pada tahun t-2 lengkap dengan SDS, MS-Keg/Var/Ind, surat ROMANTIK, lembar Quality Gate 1-3, dan Berita Acara Reviu Tahunan.",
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
      "Judul baru yang tuntas 100% pada tahun t-1 beserta tabel CSV rapi di Portal SDI, MS-Var pada INDAH, kode Kemendagri, dan SOP Revisi Data.",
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
    indicatorTitle: "Penjaminan Akurasi Data (Domain 2)",
    pemdaSelfClaimLevel: 4,
    scenarioContext:
      "TPI mengklaim Level 4 untuk 2.2.1 karena sudah memiliki SOP Validasi Data tingkat kabupaten dan log pengecekan error kegiatan N-2, tetapi rapat evaluasi akurasi hanya dibahas sambil lalu pada rapat koordinasi umum tahun lalu.",
    gateACheckPrompt:
      "Gate A (Aturan Level 3): Tersedia SOP Validasi Data dan SOP Revisi Data yang berlaku seragam lintas Produsen Data?",
    gateBCheckPrompt:
      "Gate B (Implementasi): Tersedia bukti penerapan pengecekan error dan kelengkapan pada 2 kegiatan N-2 terpilih?",
    gateCCheckPrompt:
      "Gate C (Reviu Tahunan Domain 2): Tersedia Berita Acara dan Notulen evaluasi akurasi khusus minimal 1 (satu) kali dalam setahun?",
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
        summary: "SOP Validasi dan Revisi Data resmi berlaku untuk seluruh OPD Produsen Data.",
        passesGate: true,
      },
      {
        fileName: "Log_Quality_Gate_Error_Kegiatan_N2.pdf",
        gateTarget: "Gate B",
        summary: "Lembar pengecekan outlier dan validasi kelengkapan terisi pada kegiatan N-2 terpilih.",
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
      "Seluruh 10 indikator Domain 2 mewajibkan reviu dan evaluasi formal minimal 1 (satu) kali dalam setahun untuk mencapai Level 4. Karena Gate A dan Gate B terpenuhi tetapi Gate C gagal, skor realistis berhenti di Level 3.",
    remediationAction:
      "Selenggarakan rapat evaluasi akurasi formal dengan Undangan, Daftar Hadir, dan Berita Acara (JA-07) sebelum batas unggah SIMBATIK, atau klaim jujur di Level 3.",
  },
  {
    dossierId: "CLAIM-4-2-1",
    indicatorCode: "4.2.1",
    indicatorTitle: "Pemenuhan Kompetensi SDM Bidang Statistik (Domain 4)",
    pemdaSelfClaimLevel: 4,
    scenarioContext:
      "TPI melampirkan sertifikat Bimtek SDI untuk 12 staf tahun t-3, namun 8 dari 12 staf telah mutasi ke kecamatan/kelurahan, formasi JF Statistisi 0 orang, dan belum ada pelacakan pasca-mutasi.",
    gateACheckPrompt:
      "Gate A (Aturan & Perencanaan SDM): Tersedia pemetaan kebutuhan SDM statistik (ABK JF Statistisi) dan kebijakan pembinaan kompetensi lintas OPD?",
    gateBCheckPrompt:
      "Gate B (Implementasi Aktif & Log Mutasi): Sertifikat kompetensi mencerminkan staf aktif (termasuk catatan mitigasi mutasi pegawai), bukan staf yang sudah pindah?",
    gateCCheckPrompt:
      "Gate C (Reviu Tahunan): Tersedia evaluasi berkala kecukupan dan dampak mutasi SDM statistik setiap tahun?",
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
          "Hanya sertifikat pelatihan tahun t-3 tanpa pemetaan ABK JF Statistisi maupun kebijakan pemerataan lintas OPD.",
        passesGate: false,
      },
      {
        fileName: "Rekap_Mutasi_8_dari_12_Pegawai.xlsx",
        gateTarget: "Gate B",
        summary:
          "Catatan BKPSDM menunjukkan 8 dari 12 penerima sertifikat telah mutasi keluar tanpa serah terima JA-01 maupun pelatihan pengganti aktif.",
        passesGate: false,
      },
      {
        fileName: "Catatan_Kosong_Evaluasi_SDM.txt",
        gateTarget: "Gate C",
        summary: "Belum ada laporan evaluasi tahunan kompetensi SDM dan mitigasi perputaran pegawai.",
        passesGate: false,
      },
    ],
    tpbReasoning:
      "Indikator 4.2.1 menilai kapasitas SDM aktif lintas instansi serta mitigasi promosi, rotasi, dan mutasi cepat. Sertifikat lama dari pegawai yang sudah mutasi tanpa pemetaan ABK JF Statistisi dan evaluasi tahunan turun ke Level 1 atau Level 2.",
    remediationAction:
      "Terapkan Paspor Serah Terima Mutasi (JA-01), petakan staf aktif saat ini, ajukan usulan ABK JF Statistisi ke BKPSDM (JA-08), dan adakan Coaching Clinic lintas OPD.",
  },
  {
    dossierId: "CLAIM-5-2-1",
    indicatorCode: "5.2.1",
    indicatorTitle: "Rekomendasi Kegiatan Statistik ROMANTIK (Domain 5)",
    pemdaSelfClaimLevel: 3,
    scenarioContext:
      "Dinas Koperasi mengisi draf awal formulir di aplikasi ROMANTIK dua tahun lalu, tetapi belum pernah mengunduh Surat Rekomendasi resmi, tidak mencantumkan kode rekomendasi pada instrumen, dan belum menyerahkan hasil kegiatan ke BPS.",
    gateACheckPrompt:
      "Gate A (Aturan): Tersedia aturan instansi yang mewajibkan pengajuan rekomendasi kegiatan statistik sebelum pengumpulan data?",
    gateBCheckPrompt:
      "Gate B (Implementasi 3-Langkah Berantai 5.2.1): Tersedia bukti lengkap (1) Surat Rekomendasi terbit, (2) kode tercantum di instrumen/MS-Keg, dan (3) penyerahan hasil ke BPS?",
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
      "Level 3 pada indikator 5.2.1 (bobot 3,96% IPS) mensyaratkan bukti berantai 3 langkah lengkap: surat rekomendasi terbit (receipt), pencantuman kode rekomendasi pada instrumen/metadata, dan penyerahan hasil kegiatan ke BPS.",
    remediationAction:
      "Selesaikan alur pengajuan FS3 di romantik.web.bps.go.id sampai surat terbit, pasang nomor rekomendasi pada kuesioner/MS-Keg, dan kirimkan hasil rilis ke BPS.",
  },
  {
    dossierId: "CLAIM-5-3-3",
    indicatorCode: "5.3.3",
    indicatorTitle: "Pemanfaatan Big Data (Domain 5)",
    pemdaSelfClaimLevel: 3,
    scenarioContext:
      "Diskominfo membuat dasbor web scraping harga cabai dari satu situs pasar daring selama 3 bulan oleh 1 tenaga kontrak IT, tanpa SK kebijakan Big Data Pemda, tanpa SOP metodologi, tanpa tim khusus, tanpa laporan QA bias platform, dan hanya dipakai internal.",
    gateACheckPrompt:
      "Gate A (Aturan): Tersedia kebijakan resmi instansi dan SOP/pedoman teknis baku pengolahan Big Data?",
    gateBCheckPrompt:
      "Gate B (5 Syarat Kumulatif 5.3.3): Terpenuhi seluruh 5 syarat (kebijakan, SOP, tim pengelola, laporan QA bias representasi, dan produk publik)?",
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
          "Tidak memenuhi 5 syarat kumulatif 5.3.3 karena belum ada tim khusus, belum ada laporan evaluasi QA bias platform, dan belum dirilis untuk publik.",
        passesGate: false,
      },
      {
        fileName: "Tanpa_Reviu_Berkala_533.txt",
        gateTarget: "Gate C",
        summary: "Belum tersedia berita acara reviu berkala dan pemutakhiran metodologi Big Data.",
        passesGate: false,
      },
    ],
    tpbReasoning:
      "Indikator 5.3.3 menuntut 5 syarat kumulatif sekaligus (kebijakan, SOP, tim, laporan QA bias platform, dan publikasi terbuka plus reviu berkala). Dasbor internal saja paling tinggi dinilai Level 1 atau Level 2 oleh TPB.",
    remediationAction:
      "Fokuskan sumber daya pada penguatan 71% indikator inti Domain 1-3 terlebih dahulu atau lengkapi seluruh 5 syarat kumulatif 5.3.3 sebelum klaim Level 3.",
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
    epssFocus: "4.3.2 Penyelenggaraan Forum SDI",
    panelQuestion:
      "Panel TPB menanyakan mengapa Pemda mengklaim Level 3 ke atas pada Forum SDI (4.3.2), padahal SK Forum SDI diterbitkan tahun 2022. Bukti dan jawaban apa yang paling kuat?",
    weakClaimTrap: "Menunjukkan SK 2022 dan dua foto seremonial rapat koordinasi tanpa notulen.",
    options: [
      {
        id: "opt-strong",
        label:
          "Menunjukkan bundel lengkap: SK penetapan 1 Walidata dan Forum SDI, Undangan, Daftar Hadir, Berita Acara pembahasan 8 agenda SDI (Daftar Data, Data Prioritas, Kode Referensi, Renaksi), serta matriks monitoring tindak lanjut OPD.",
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
        "Tepat: bukti Forum SDI (4.3.2) menuntut rekam proses dan tindak lanjut kesepakatan Daftar Data dan Kode Referensi, bukan sekadar SK pendirian.",
      process_guidance_fp:
        "Siapkan folder eviden 4.3.2 pada JA-07 berisi SK Forum SDI, Daftar Hadir, Berita Acara Daftar Data, dan matriks tindak lanjut OPD sebelum interviu TPB.",
      self_regulation_fr:
        "Apakah hasil kesepakatan Daftar Data pada rapat Forum SDI terakhir di daerah Anda sudah dipantau realisasinya per OPD?",
      validator_flag: "NO_FS_PRAISE",
    },
    incorrectFeedback: {
      correctness_state: "incorrect",
      task_correction_ft:
        "Belum tepat: klaim lisan atau foto seremonial tanpa Daftar Hadir, Berita Acara, dan bukti tindak lanjut OPD pada 8 agenda SDI akan diturunkan TPB ke Level 2.",
      process_guidance_fp:
        "Lengkapi bukti tertulis Forum SDI di JA-07 sebelum wawancara TPB dan pastikan Bappeda bersama Diskominfo mendokumentasikan tindak lanjut OPD.",
      self_regulation_fr:
        "Dokumen notulen atau matriks tindak lanjut Forum SDI mana yang paling cepat dapat disusun dari arsip rapat tahun ini?",
      validator_flag: "NO_FS_PRAISE",
    },
  },
  {
    cardId: "TPB-434-RETURN",
    epssFocus: "4.3.4 Tugas Walidata & Nota Pengembalian Verifikasi",
    panelQuestion:
      "Panel TPB menguji indikator 4.3.4: bagaimana Diskominfo sebagai Walidata menangani berkas OPD Eselon II yang formatnya rusak atau belum dilengkapi metadata, tanpa melampaui kewenangan?",
    weakClaimTrap:
      "Staf Diskominfo mengedit angka Excel milik OPD sendiri atau membiarkan berkas rusak langsung tayang.",
    options: [
      {
        id: "opt-strong",
        label:
          "Diskominfo menggunakan mandat Perkada SDI untuk menerbitkan Nota Pengembalian Verifikasi resmi ke Walidata Pendukung OPD dan memberikan Coaching Clinic pembinaan (4.3.4), tanpa mengubah angka substantif Produsen Data.",
        isStrongDefense: true,
      },
      {
        id: "opt-weak",
        label:
          "Staf Diskominfo langsung menaksir dan memperbaiki angka di tabel OPD agar cepat selesai sebelum tenggat Portal SDI.",
        isStrongDefense: false,
      },
    ],
    correctFeedback: {
      correctness_state: "correct",
      task_correction_ft:
        "Tepat: peran 4.3.4 menempatkan Walidata sebagai pemeriksa kesesuaian prinsip SDI, pengelola Portal SDI, sekaligus pembina Produsen Data dengan mandat Perkada dan Forum SDI.",
      process_guidance_fp:
        "Arsipkan Nota Pengembalian Verifikasi dan daftar hadir Coaching Clinic singkat sebagai bukti sah pelaksanaan tugas Walidata (4.3.4) di JA-07 dan JA-08.",
      self_regulation_fr:
        "Apakah Perkada SDI di daerah Anda sudah secara eksplisit mencantumkan mekanisme penolakan dan pengembalian data oleh Walidata?",
      validator_flag: "NO_FS_PRAISE",
    },
    incorrectFeedback: {
      correctness_state: "incorrect",
      task_correction_ft:
        "Belum tepat: mengubah angka milik OPD secara sepihak melanggar pemisahan peran Produsen Data vs Walidata pada Perpres 39/2019 dan memicu risiko salah tafsir (M-02).",
      process_guidance_fp:
        "Terapkan alur pengembalian resmi berbasis daftar periksa JA-06 dan berikan pendampingan teknis ke Walidata Pendukung OPD.",
      self_regulation_fr:
        "Bagaimana mekanisme eskalasi Forum SDI di instansi Anda jika ada OPD yang berulang kali mengirim berkas tanpa metadata?",
      validator_flag: "NO_FS_PRAISE",
    },
  },
  {
    cardId: "TPB-M13-HONEST",
    epssFocus: "M-13 Kejujuran Skor Mandiri SIMBATIK",
    panelQuestion:
      "Menjelang penutupan SIMBATIK, satu indikator belum memiliki Berita Acara reviu tahunan dan bukti tindak lanjut. Langkah apa yang paling menjaga kredibilitas TPI di hadapan TPB?",
    weakClaimTrap:
      "Mengklaim Level 4 atau Level 5 terlebih dahulu dengan harapan tidak diperiksa detail oleh TPB.",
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
          "Menaikkan seluruh klaim ke Level 4 agar skor sementara tampak tinggi saat pleno TPK dan TPB.",
        isStrongDefense: false,
      },
    ],
    correctFeedback: {
      correctness_state: "correct",
      task_correction_ft:
        "Tepat: mengklaim level secara jujur sesuai bukti Gate A, Gate B, dan Gate C mencegah penurunan skor mendadak saat verifikasi TPB (anti-M-13).",
      process_guidance_fp:
        "Jalankan audit pra-unggah JA-07 empat minggu sebelum penutupan SIMBATIK untuk mengunci bukti Level 3 terlebih dahulu dan menjadwalkan rapat reviu tahunan Level 4.",
      self_regulation_fr:
        "Dari 38 indikator di instansi Anda, indikator mana yang tahun lalu turun level saat TPB karena kekurangan bukti reviu tahunan?",
      validator_flag: "NO_FS_PRAISE",
    },
    incorrectFeedback: {
      correctness_state: "incorrect",
      task_correction_ft:
        "Belum tepat: inflasi skor tanpa Berita Acara reviu minimal 1 (satu) kali dalam setahun akan langsung diturunkan oleh TPB dan melemahkan argumentasi TPI pada indikator lain (M-13).",
      process_guidance_fp:
        "Gunakan uji 3-lapis (Aturan, Implementasi, Reviu Tahunan) di JA-07 sebelum mengunci angka kematangan di SIMBATIK.",
      self_regulation_fr:
        "Sudahkah tim TPI di daerah Anda menyepakati standar bukti minimum sebelum menyetujui klaim Level 4?",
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
      ? "Aturan Kontinuitas (IPS < 2,60): Pemda boleh mengajukan ulang judul kegiatan tahun lalu (seperti kompilasi stunting t-2) dengan tahun/bukti yang telah dibenahi."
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
          "Tidak sah: kegiatan tahun berjalan (t) yang belum selesai diseminasi ditolak oleh PerBPS 3/2022 karena belum memiliki bukti lengkap Tahap 3 dan Tahap 4 dalam jendela N-2.",
        process_guidance_fp:
          "Pilih tepat 2 kegiatan yang telah selesai 100% dalam rentang N-2 (tahun t-2 atau t-1) dengan dokumen SDS, MS-Keg/Var/Ind, Quality Gate, dan reviu paling lengkap (JA-07).",
        self_regulation_fr:
          "Periksa kandidat kegiatan EPSS daerah Anda: apakah seluruhnya sudah tuntas sampai diseminasi pada rentang N-2?",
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
        task_correction_ft: `Belum lengkap: dipilih ${validSelectedIds.length} kegiatan sah N-2, sedangkan penilaian EPSS mewajibkan pemilihan maksimal 2 kegiatan statistik tuntas N-2.`,
        process_guidance_fp:
          "Kunci tepat 2 kegiatan tuntas N-2 (Stunting t-2 dan Perdagangan t-1) serta periksa kelengkapan bukti dukung Domain 1 sampai Domain 3 dan 5.2.1 pada JA-07.",
        self_regulation_fr:
          "OPD mana di daerah Anda yang paling siap kelengkapan berkas desain hingga diseminasinya untuk menjadi dua kegiatan unggulan N-2?",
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
          "Sah secara jendela waktu N-2 (t-2 dan t-1 sudah tuntas 100%, dan kegiatan berjalan t berhasil disingkirkan). Catatan aturan >= 2,60: karena skor tahun lalu sudah Baik (>= 2,60), usahakan mengganti judul ulangan t-2 dengan kegiatan baru pada siklus berikutnya agar pembinaan meluas.",
        process_guidance_fp:
          "Pastikan 2 kegiatan N-2 terpilih melampirkan SDS, MS-Keg/Var/Ind, ROMANTIK (5.2.1), dan Berita Acara Reviu sebelum penguncian SIMBATIK (JA-07).",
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
        "Tepat: kedua kegiatan terpilih tuntas pada jendela N-2 (t-2 dan t-1), kegiatan berjalan tahun t ditolak, dan pengajuan ulang stunting t-2 yang dibenahi sah menurut aturan kontinuitas IPS < 2,60 (PerBPS 3/2022).",
      process_guidance_fp:
        "Verifikasi bukti dukung kedua kegiatan pada 8 indikator aspek tunggal (44,73% IPS) memakai daftar periksa JA-07 sebelum unggah SIMBATIK.",
      self_regulation_fr:
        "Apakah dua kegiatan pilihan tim TPI daerah Anda saat ini sudah bebas dari kegiatan berjalan tahun t?",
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
        task_correction_ft: `Tepat: indikator ${dossier.indicatorCode} realistis berada di Level ${dossier.expectedRealisticLevel} (bukan klaim awal Level ${dossier.pemdaSelfClaimLevel}). ${dossier.tpbReasoning}`,
        process_guidance_fp: `${dossier.remediationAction} Gunakan daftar periksa JA-07 untuk mengaudit Gate A, Gate B, dan Gate C minimal 4 minggu sebelum batas SIMBATIK.`,
        self_regulation_fr: `Pada berkas ${dossier.indicatorCode} di instansi Anda, apakah bukti pelaksanaan dan notulen reviu minimal 1 (satu) kali dalam setahun sudah tersimpan lengkap?`,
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
      task_correction_ft: `Belum tepat (klaim prediksi Anda Level ${guessedLevel}, realistis TPB Level ${dossier.expectedRealisticLevel}): ${dossier.tpbReasoning}${
        gateMismatches.length > 0
          ? ` Celah penentuan gerbang: ${gateMismatches.join("; ")}.`
          : ""
      }`,
      process_guidance_fp: `Periksa ulang ketiga berkas dukung pada tabel bukti, lalu terapkan uji 3-lapis JA-07: ${dossier.remediationAction}`,
      self_regulation_fr:
        "Apakah tim TPI Anda masih meloloskan klaim Level 3-4 hanya berdasarkan SOP umum atau sertifikat staf yang sudah dimutasi (M-13)?",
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
