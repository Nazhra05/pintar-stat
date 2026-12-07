import {
  assertValidFeedbackPayload,
  validateGate1Advisory,
} from "@/domain/assessment/feedback-validator";
import type { FeedbackPayload } from "@/domain/curriculum/types";

export interface RomantikBranchInput {
  usesSampling: boolean;
  isStrategicMetric: boolean;
  checkedIndah: boolean;
}

export interface RomantikDeterminationBlock {
  ruleCode: string;
  statusLabel: string;
  explanation: string;
}

export interface RomantikBranchResult {
  activityMode: "Survei" | "Kompromin";
  legalMandatory: boolean;
  governanceRecommended: boolean;
  legalDetermination: RomantikDeterminationBlock;
  governanceDetermination: RomantikDeterminationBlock;
  actionChecklist: readonly string[];
  jurisdictionGuide: readonly string[];
  feedback: FeedbackPayload;
}

export interface Gate1ToleranceInput {
  missingRatePercent: number;
  invalidCodePercent: number;
  hasSignOffApproval: boolean;
}

export type Gate1Band = "green" | "yellow" | "red";

export interface Gate1ErratumQuarantineNote {
  sourceRef: string;
  defectId: "M-14";
  warningTitle: string;
  quarantinedExplanation: string;
  correctedRule: string;
}

export interface Gate1ToleranceResult {
  band: Gate1Band;
  bandLabel: string;
  missingRatePercent: number;
  invalidCodePercent: number;
  hasSignOffApproval: boolean;
  actionSummary: string;
  erratumQuarantineNote: Gate1ErratumQuarantineNote;
  feedback: FeedbackPayload;
}

const JURISDICTION_GUIDE: readonly string[] = [
  "Cakupan 1 kabupaten atau kota: ajukan ke BPS Kabupaten atau Kota via romantik.web.bps.go.id.",
  "Lintas kabupaten atau kota dalam 1 provinsi: ajukan ke BPS Provinsi.",
  "Lintas provinsi atau instansi vertikal pusat di daerah: ajukan ke BPS Pusat.",
];

const GATE1_ERRATUM_NOTE: Gate1ErratumQuarantineNote = {
  sourceRef: "Pedoman Kualitas Data BPS (Jan 2024) hal. 51",
  defectId: "M-14",
  warningTitle: "Peringatan Salah Cetak Pedoman Kualitas Data",
  quarantinedExplanation:
    "Pada pedoman cetak lama halaman 51, kalimat positif Lampu Hijau sempat tertukar ke baris Lampu Merah. Kalimat salah cetak tersebut tidak boleh dipakai untuk melanjutkan pengumpulan.",
  correctedRule:
    "Aturan terkoreksi Lampu Merah: TAHAN dan hentikan penyebaran templat bila batas kesalahan terlampaui, perbaiki templat bersama tim, lalu lakukan eskalasi persetujuan ulang ke Sign-off Person (Walidata Pendukung).",
};

function sanitizePercent(value: number): number {
  if (!Number.isFinite(value)) return 100;
  if (value < 0) return 0;
  if (value > 100) return 100;
  return Math.round(value * 10) / 10;
}

/**
 * Evaluates IP-04 Sub-Pattern A (DEC-012) returning both the strict legal obligation
 * under PP 51/1999 Ps. 26(2) and the EPSS 5.2.1 / PP 18/2016 governance strategy.
 */
export function evaluateRomantikBranch(
  input: RomantikBranchInput,
): RomantikBranchResult {
  const usesSampling = Boolean(input.usesSampling);
  const isStrategicMetric = Boolean(input.isStrategicMetric);
  const checkedIndah = Boolean(input.checkedIndah);

  const activityMode: "Survei" | "Kompromin" = usesSampling ? "Survei" : "Kompromin";
  const legalMandatory = usesSampling;
  const governanceRecommended = usesSampling || isStrategicMetric;

  const legalDetermination: RomantikDeterminationBlock = usesSampling
    ? {
        ruleCode: "PP 51/1999 Ps. 26(2) (Wajib Hukum)",
        statusLabel: "WAJIB Hukum Mengajukan ROMANTIK",
        explanation:
          "Kegiatan menggunakan sampel atau kuesioner responden (Survei Statistik Sektoral) sehingga wajib memberitahukan rancangan dan memperoleh rekomendasi BPS sebelum pengumpulan lapangan.",
      }
    : {
        ruleCode: "PP 51/1999 Ps. 26(2) (Non-Survei / Kompromin)",
        statusLabel: "Tidak Wajib Hukum Ketat (Kompromin)",
        explanation:
          "Berdasarkan PP 51/1999 Ps. 26(2), pengumpulan ulang dari catatan administrasi kantor tidak terkena kewajiban hukum survei lapangan.",
      };

  const governanceDetermination: RomantikDeterminationBlock = usesSampling
    ? {
        ruleCode: "PP 18/2016 & Tata Kelola Satu Data",
        statusLabel: "Wajib Registrasi & Cantumkan ID Rekomendasi",
        explanation:
          "Pengajuan via romantik.web.bps.go.id menguji enam kriteria anti-duplikasi (wilayah, periode, variabel, tujuan, responden, metode) agar tidak tumpang tindih dengan data resmi lain.",
      }
    : isStrategicMetric
      ? {
          ruleCode: "PP 18/2016 & Pembinaan Data Sektoral",
          statusLabel: "Sangat Dianjurkan Daftar Sukarela Terencana",
          explanation:
            "Kompromin strategis (indikator RPJMD, LPPD, atau unggulan daerah) sangat dianjurkan didaftarkan ke ROMANTIK agar memperoleh nomor rekomendasi serta asistensi Standar Data dan metadata dari BPS.",
        }
      : {
          ruleCode: "PP 18/2016 (Operasional Rutin)",
          statusLabel: "Opsional; Wajib Kunci Standar Data & Metadata Internal",
          explanation:
            "Untuk kompromin operasional internal non-publikasi, fokus utama adalah mengunci lima komponen Standar Data dan draf metadata awal; daftarkan ke ROMANTIK bila kelak dipublikasikan di portal daerah.",
        };

  const actionChecklist: string[] = [];
  if (!checkedIndah) {
    actionChecklist.push(
      "Langkah 1 (Wajib Anti-Duplikasi): Periksa ketersediaan data yang sudah ada di indah.bps.go.id dan Portal Satu Data sebelum merancang pengumpulan baru.",
    );
  } else {
    actionChecklist.push(
      "Langkah 1 (Terpenuhi): Hasil cek INDAH dan Portal Satu Data mencatat belum ada data identik sehingga kegiatan sah dilanjutkan.",
    );
  }

  actionChecklist.push(
    "Siapkan lima komponen Standar Data Statistik dan draf awal metadata kegiatan, variabel, serta indikator.",
  );

  if (usesSampling) {
    actionChecklist.push(
      "Ajukan formulir ROMANTIK sebelum turun lapangan dan cantumkan ID rekomendasi BPS pada instrumen kuesioner.",
    );
  } else if (isStrategicMetric) {
    actionChecklist.push(
      "Daftarkan kompromin strategis secara sukarela di portal ROMANTIK bersama Walidata Diskominfo untuk mendapat pembinaan resmi.",
    );
  } else {
    actionChecklist.push(
      "Simpan arsip Standar Data dan metadata di folder OPD bersama Walidata Pendukung; evaluasi ulang pendaftaran ROMANTIK jika cakupan diperluas untuk publikasi daerah.",
    );
  }

  const correctnessState: FeedbackPayload["correctness_state"] = checkedIndah
    ? "correct"
    : "partial";

  const feedback: FeedbackPayload = {
    correctness_state: correctnessState,
    task_correction_ft: !checkedIndah
      ? `Klasifikasi terbaca sebagai ${activityMode}, namun langkah anti-duplikasi belum lengkap karena katalog INDAH belum diperiksa terlebih dahulu.`
      : usesSampling
        ? "Penentuan tepat: kegiatan Survei Statistik Sektoral wajib hukum mengajukan ROMANTIK sesuai PP 51/1999 Ps. 26(2) sebelum pengumpulan lapangan."
        : isStrategicMetric
          ? "Penentuan tepat: Kompromin strategis tidak wajib hukum menurut PP 51/1999 Ps. 26(2), tetapi sangat dianjurkan mendaftar ROMANTIK secara sukarela untuk mendapat asistensi metadata."
          : "Penentuan tepat: Kompromin rutin non-strategis tidak wajib ROMANTIK menurut PP 51/1999 Ps. 26(2), sepanjang Standar Data dan draf metadata tetap disusun sejak awal.",
    process_guidance_fp: !checkedIndah
      ? "Kunjungi indah.bps.go.id terlebih dahulu untuk memastikan indikator tidak tumpang tindih dengan statistik dasar BPS sebelum mengajukan rancangan."
      : "Ikuti alur keputusan rekomendasi kegiatan bersama Walidata Pendukung dan lampirkan draf Standar Data serta metadata saat konsultasi ke BPS Pembina Data.",
    self_regulation_fr:
      "Periksa daftar kegiatan statistik tahun berjalan di unit kerja Anda: kegiatan mana yang sebenarnya survei kuesioner dan mana yang kompromin unggulan yang perlu didaftarkan ke ROMANTIK?",
    validator_flag: "NO_FS_PRAISE",
  };

  assertValidFeedbackPayload(feedback);

  return {
    activityMode,
    legalMandatory,
    governanceRecommended,
    legalDetermination,
    governanceDetermination,
    actionChecklist,
    jurisdictionGuide: JURISDICTION_GUIDE,
    feedback,
  };
}

/**
 * Evaluates IP-04 Sub-Pattern B (Quality Gate 1 Pre-Collection Tolerance Inspector)
 * with corrected Lampu Merah stop-and-escalate action and quarantined M-14 erratum advisory.
 */
export function evaluateGate1Tolerance(
  input: Gate1ToleranceInput,
): Gate1ToleranceResult {
  const missingRatePercent = sanitizePercent(input.missingRatePercent);
  const invalidCodePercent = sanitizePercent(input.invalidCodePercent);
  const hasSignOffApproval = Boolean(input.hasSignOffApproval);

  let band: Gate1Band;
  if (missingRatePercent > 5 || invalidCodePercent > 5) {
    band = "red";
  } else if (
    missingRatePercent === 0 &&
    invalidCodePercent === 0 &&
    hasSignOffApproval
  ) {
    band = "green";
  } else {
    band = "yellow";
  }

  const bandLabel =
    band === "green"
      ? "Lampu Hijau"
      : band === "yellow"
        ? "Lampu Kuning"
        : "Lampu Merah";

  const actionSummary =
    band === "green"
      ? "Lampu Hijau Pemeriksaan Awal: Templat tabel datar bebas kesalahan struktur, kode referensi valid 100%, dan persetujuan Sign-off Person sudah terbit. Lanjut ke tahap pengumpulan data."
      : band === "yellow"
        ? "Lampu Kuning Pemeriksaan Awal: Terdapat catatan ringan hingga 5% atau persetujuan Sign-off Person belum dicatat. Perbaiki panduan pengisian dan minta persetujuan Walidata Pendukung sebelum pengumpulan dibuka."
        : "Lampu Merah Pemeriksaan Awal: TAHAN dan hentikan pengumpulan data karena batas kesalahan di atas 5% terlampaui. Perbaiki struktur tabel atau kode referensi bersama tim lalu lakukan eskalasi untuk persetujuan ulang ke Sign-off Person (Walidata Pendukung).";

  if (band === "red") {
    const check = validateGate1Advisory(actionSummary);
    if (!check.ok) {
      throw new Error(`Invalid Gate 1 Red actionSummary: ${check.errors.join(" ")}`);
    }
  }

  const quarantineCheck = validateGate1Advisory(GATE1_ERRATUM_NOTE.correctedRule);
  if (!quarantineCheck.ok) {
    throw new Error(
      `Invalid Gate 1 quarantined correctedRule: ${quarantineCheck.errors.join(" ")}`,
    );
  }

  const feedback: FeedbackPayload =
    band === "green"
      ? {
          correctness_state: "correct",
          task_correction_ft:
            "Lampu Hijau terpenuhi: kolom wajib lengkap (0% kosong), kode referensi seragam 100%, dan Sign-off Person telah menyetujui templat sebelum disebar.",
          process_guidance_fp:
            "Arsipkan versi templat yang disetujui bersama jadwal pengiriman unit pelapor sebelum pengumpulan dibuka.",
          self_regulation_fr:
            "Periksa templat pengumpulan rutin di unit kerja Anda: apakah persetujuan tertulis Walidata Pendukung sudah terdokumentasi sebelum berkas dikirim ke UPTD atau kecamatan?",
          validator_flag: "NO_FS_PRAISE",
        }
      : band === "yellow"
        ? {
            correctness_state: "partial",
            task_correction_ft: `Pemeriksaan awal menyalakan Lampu Kuning (kolom kosong ${missingRatePercent}%, kode referensi tidak baku ${invalidCodePercent}%, persetujuan sign-off: ${hasSignOffApproval ? "ya" : "belum"}). Pengumpulan belum aman dibuka sebelum perbaikan ringan dan persetujuan Sign-off Person selesai.`,
            process_guidance_fp:
              "Gunakan daftar periksa pra-pengumpulan untuk menambal definisi atau kode yang kurang jelas dan lengkapi paraf persetujuan Walidata Pendukung.",
            self_regulation_fr:
              "Pada pengumpulan terakhir di unit kerja Anda, catatan kecil apa yang sering membuat petugas lapangan menafsirkan kolom secara berbeda?",
            validator_flag: "NO_FS_PRAISE",
          }
        : {
            correctness_state: "incorrect",
            task_correction_ft: `Pemeriksaan awal menyalakan Lampu Merah (kolom kosong ${missingRatePercent}%, kode referensi tidak baku ${invalidCodePercent}%). Pengumpulan wajib ditahan dan dieskalasi ke Sign-off Person, bukan dilanjutkan seperti salah cetak pedoman lama.`,
            process_guidance_fp:
              "Jalankan aturan Lampu Merah: tahan penyebaran templat, ratakan judul tabel menjadi satu baris tanpa sel digabung, wajibkan kode wilayah atau unit baku, dan ajukan persetujuan ulang Sign-off Person.",
            self_regulation_fr:
              "Cek ulang templat pengumpulan unit Anda saat ini: apakah masih ada baris judul bertingkat atau kolom kode unit bebas ketik yang berpotensi memicu Lampu Merah?",
            validator_flag: "NO_FS_PRAISE",
          };

  assertValidFeedbackPayload(feedback);

  return {
    band,
    bandLabel,
    missingRatePercent,
    invalidCodePercent,
    hasSignOffApproval,
    actionSummary,
    erratumQuarantineNote: GATE1_ERRATUM_NOTE,
    feedback,
  };
}
