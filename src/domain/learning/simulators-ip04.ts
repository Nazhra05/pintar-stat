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
  sourceRef: "Modul 2 Kualitas Data (Jan 2024) hal. 51 (L505-507)",
  defectId: "M-14",
  warningTitle: "Karantina Erratum Cetakan Modul 2 (M-14)",
  quarantinedExplanation:
    "Naskah cetak Modul 2 hal. 51 baris L507 sempat salah menyalin kalimat deskripsi positif Lampu Hijau ke baris Lampu Merah. Kalimat salinan keliru tersebut dikarantina dan tidak boleh dipakai sebagai dasar melanjutkan pengumpulan.",
  correctedRule:
    "Aturan terkoreksi Gate 1 Lampu Merah: TAHAN dan hentikan distribusi instrumen bila ambang batas kesalahan terlampaui, perbaiki templat bersama tim, lalu lakukan eskalasi persetujuan ulang ke Sign-off Person (Walidata Pendukung).",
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
          "Berdasarkan PP 51/1999 Ps. 26(2) dan Modul 3 L586, kompilasi produk administrasi tidak terkena kewajiban hukum survei primer.",
      };

  const governanceDetermination: RomantikDeterminationBlock = usesSampling
    ? {
        ruleCode: "PP 18/2016 & EPSS 5.2.1 (3,96% IPS)",
        statusLabel: "Wajib Registrasi & Cantumkan ID Rekomendasi",
        explanation:
          "Pengajuan via romantik.web.bps.go.id menguji 6 kriteria anti-duplikasi (wilayah, periode, variabel, tujuan, responden, metode) dan menjaga bukti kepatuhan indikator 5.2.1.",
      }
    : isStrategicMetric
      ? {
          ruleCode: "PP 18/2016 & EPSS 5.2.1 (3,96% IPS)",
          statusLabel: "Sangat Dianjurkan Daftar Sukarela Terencana",
          explanation:
            "Kompromin strategis (RKPD, LPPD, PP 18/2016, atau calon kegiatan unggulan EPSS) sangat dianjurkan didaftarkan ke ROMANTIK agar memperoleh nomor rekomendasi, asistensi SDS/metadata BPS, dan bukti dukung aman untuk 5.2.1.",
        }
      : {
          ruleCode: "PP 18/2016 & EPSS 5.2.1 (Operasional Rutin)",
          statusLabel: "Opsional; Wajib Kunci SDS & MS-Var Internal",
          explanation:
            "Untuk kompromin operasional internal non-publikasi, fokus utama adalah mengunci 5 komponen SDS (1.1.1) dan draf MS-Var (1.2.1); daftarkan ke ROMANTIK bila kelak dipublikasikan atau dipilih menjadi eviden EPSS 5.2.1.",
        };

  const actionChecklist: string[] = [];
  if (!checkedIndah) {
    actionChecklist.push(
      "Langkah 1 (Wajib GSBPM 3.1.5): Periksa ketersediaan data eksisting di indah.bps.go.id dan Portal SDI Daerah sebelum merancang pengumpulan baru.",
    );
  } else {
    actionChecklist.push(
      "Langkah 1 (Terpenuhi): Hasil cek INDAH dan Portal SDI mencatat belum ada data identik sehingga kegiatan sah dilanjutkan.",
    );
  }

  actionChecklist.push(
    "Siapkan 5 komponen Standar Data Statistik (JA-02) dan draf awal MS-Keg, MS-Var, serta MS-Ind (JA-03).",
  );

  if (usesSampling) {
    actionChecklist.push(
      "Ajukan formulir ROMANTIK sebelum turun lapangan dan cantumkan ID rekomendasi BPS pada instrumen kuesioner.",
    );
  } else if (isStrategicMetric) {
    actionChecklist.push(
      "Daftarkan kompromin strategis secara sukarela di portal ROMANTIK bersama Walidata Diskominfo untuk mengamankan bukti dukung EPSS 5.2.1.",
    );
  } else {
    actionChecklist.push(
      "Simpan arsip SDS dan metadata di folder OPD bersama Walidata Pendukung; evaluasi ulang pendaftaran ROMANTIK jika cakupan diperluas untuk publikasi daerah.",
    );
  }

  const correctnessState: FeedbackPayload["correctness_state"] = checkedIndah
    ? "correct"
    : "partial";

  const feedback: FeedbackPayload = {
    correctness_state: correctnessState,
    task_correction_ft: !checkedIndah
      ? `Klasifikasi terbaca sebagai ${activityMode}, namun langkah anti-duplikasi GSBPM 3.1.5 (EPSS 3.1.1 & 4.3.2) belum lengkap karena katalog INDAH belum diperiksa.`
      : usesSampling
        ? "Penentuan tepat: kegiatan Survei Statistik Sektoral wajib hukum mengajukan ROMANTIK sesuai PP 51/1999 Ps. 26(2) sekaligus memenuhi tata kelola EPSS 5.2.1 (3,96% IPS)."
        : isStrategicMetric
          ? "Penentuan tepat: Kompromin strategis tidak wajib hukum menurut PP 51/1999 Ps. 26(2), tetapi sangat dianjurkan mendaftar ROMANTIK secara terencana demi asistensi metadata dan poin EPSS 5.2.1 (PP 18/2016)."
          : "Penentuan tepat: Kompromin rutin non-strategis tidak wajib ROMANTIK menurut PP 51/1999 Ps. 26(2), sepanjang 5 komponen SDS (1.1.1) dan draf metadata (1.2.1) tetap disusun sejak awal.",
    process_guidance_fp: !checkedIndah
      ? "Buka JA-01 dan kunjungi indah.bps.go.id terlebih dahulu untuk memastikan indikator tidak tumpang tindih dengan statistik dasar BPS sebelum mengajukan rancangan."
      : "Ikuti alur keputusan JA-01 bersama Walidata Pendukung dan lampirkan draf SDS (JA-02) serta MS-Keg/Var/Ind (JA-03) saat konsultasi ke BPS Pembina Data.",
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
      ? "Lampu Hijau Gate 1: Templat dummy table bebas galat struktur, kode referensi valid 100%, dan persetujuan Sign-off Person sudah terbit. Lanjut ke tahap distribusi pengumpulan (MOD-02)."
      : band === "yellow"
        ? "Lampu Kuning Gate 1: Terdapat catatan minor <= 5% atau persetujuan Sign-off Person belum dicatat. Perbaiki panduan pengisian dan minta persetujuan Walidata Pendukung sebelum hari pengumpulan dibuka."
        : "Lampu Merah Gate 1: TAHAN dan hentikan pengumpulan data karena ambang toleransi kesalahan > 5% terlampaui. Perbaiki struktur dummy table atau kode referensi bersama tim lalu lakukan eskalasi untuk persetujuan ulang ke Sign-off Person (Walidata Pendukung).";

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
            "Gate 1 Lampu Hijau terpenuhi: tingkat kekurangan field 0%, galat kode referensi 0%, dan Sign-off Person telah menyetujui templat sebelum pengumpulan (2.2.1 & 1.4.1).",
          process_guidance_fp:
            "Arsipkan versi templat yang disetujui pada JA-05 bersama surat jadwal pengiriman penyedia data (2.3.1) sebelum diteruskan ke MOD-02.",
          self_regulation_fr:
            "Periksa templat pengumpulan rutin di unit kerja Anda: apakah persetujuan tertulis Walidata Pendukung sudah terdokumentasi sebelum berkas dikirim ke UPTD atau kecamatan?",
          validator_flag: "NO_FS_PRAISE",
        }
      : band === "yellow"
        ? {
            correctness_state: "partial",
            task_correction_ft: `Gate 1 menyalakan Lampu Kuning (field kosong ${missingRatePercent}%, kode referensi tidak baku ${invalidCodePercent}%, sign-off: ${hasSignOffApproval ? "ya" : "belum"}). Pengumpulan belum aman dibuka sebelum perbaikan minor dan persetujuan Sign-off Person selesai.`,
            process_guidance_fp:
              "Gunakan daftar periksa pra-pengumpulan di JA-05 untuk menambal definisi atau kode yang kurang jelas dan lengkapi paraf persetujuan Walidata Pendukung.",
            self_regulation_fr:
              "Pada pengumpulan terakhir di unit kerja Anda, catatan kecil apa yang sering membuat operator lapangan menafsirkan kolom secara berbeda?",
            validator_flag: "NO_FS_PRAISE",
          }
        : {
            correctness_state: "incorrect",
            task_correction_ft: `Gate 1 menyalakan Lampu Merah (field kosong ${missingRatePercent}%, kode referensi tidak baku ${invalidCodePercent}%). Pengumpulan wajib ditahan dan dieskalasi ke Sign-off Person; jangan mengikuti kesalahan cetak Modul 2 hal. 51 (M-14).`,
            process_guidance_fp:
              "Jalankan protokol Lampu Merah JA-05: tahan distribusi templat, ratakan header menjadi 1 baris tanpa merge cells (JA-04), wajibkan kode baku Kemendagri/unit, dan ajukan persetujuan ulang Sign-off Person.",
            self_regulation_fr:
              "Cek ulang dummy table unit Anda saat ini: apakah masih ada baris judul bertingkat atau kolom kode unit bebas ketik yang berpotensi memicu Lampu Merah?",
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
