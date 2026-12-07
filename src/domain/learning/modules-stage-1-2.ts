import { assertValidFeedbackPayload } from "@/domain/assessment/feedback-validator";
import type {
  FeedbackPayload,
  GsbpmRailMode,
  ModuleId,
  SDIStageTag,
} from "@/domain/curriculum/types";
import type { CaseId } from "@/domain/learning/case-bank";
import type {
  MiniRoleSortSpec,
  UnitCoachReference,
  UnitVisualCue,
} from "@/domain/learning/visual-primitives";

export type MicroSessionEmbed =
  | {
      kind: "romantik-simulator";
      initialUsesSampling?: boolean;
      initialIsStrategicMetric?: boolean;
      initialCheckedIndah?: boolean;
    }
  | {
      kind: "gate1-simulator";
      initialMissingRatePercent?: number;
      initialInvalidCodePercent?: number;
      initialHasSignOffApproval?: boolean;
    }
  | {
      kind: "case-workbench";
      caseId: CaseId;
    }
  | {
      kind: "defect-spotter";
    }
  | {
      kind: "mini-role-sort";
      sortSpec: MiniRoleSortSpec;
    }
  | {
      kind: "quick-check";
      question: string;
      options: ReadonlyArray<{
        id: string;
        label: string;
        isCorrect: boolean;
      }>;
      correctFeedback: FeedbackPayload;
      incorrectFeedback: FeedbackPayload;
    };

export interface GlossaryReference {
  termId?: string;
  term: string;
}

export interface MicroSessionUnit {
  unitId: string;
  unitNumber: number;
  title: string;
  estMinutes: number;
  sdiSubtask: string;
  activeRail: GsbpmRailMode;
  epssCodes: readonly string[];
  glossaryTerms: readonly GlossaryReference[];
  visualCue?: UnitVisualCue;
  coachReference?: UnitCoachReference;
  masalahNyata: {
    headline: string;
    narrative: string;
  };
  contohTerpandu: {
    title: string;
    stateAHint: string;
    stateBHint: string;
    stateCHint: string;
    keyPoints: readonly string[];
  };
  terapanLab: {
    title: string;
    instruction: string;
    embed: MicroSessionEmbed;
  };
  aksiJa: {
    jobAidCode: string;
    title: string;
    checklistSteps: readonly string[];
    archiveNameTemplate: string;
  };
}

export interface InteractiveModuleDefinition {
  moduleId: ModuleId;
  title: string;
  subtitle: string;
  sdiStageTag: SDIStageTag;
  activeRail: GsbpmRailMode;
  estJp: number;
  learningObjectiveIds: readonly string[];
  epssCodes: readonly string[];
  misconceptionIds: readonly string[];
  nextModuleId?: ModuleId;
  units: readonly MicroSessionUnit[];
}

export const MOD_01_DEFINITION: InteractiveModuleDefinition = {
  moduleId: "MOD-01",
  title: "Tahap 1 SDI: Perencanaan Data & Desain Kepatuhan",
  subtitle:
    "Daftar Data, Cek INDAH, 5 Komponen Standar Data (SDS), Draf Metadata Awal, Aturan ROMANTIK, Dummy Table, dan Quality Gate 1.",
  sdiStageTag: "Stage 1",
  activeRail: "both",
  estJp: 1.0,
  learningObjectiveIds: ["LO-03", "LO-04", "LO-05"],
  epssCodes: ["1.1.1", "1.2.1", "2.2.1", "3.1.1", "3.1.2", "3.1.3", "4.3.2", "5.2.1"],
  misconceptionIds: ["M-01", "M-02", "M-04", "M-09", "M-14"],
  nextModuleId: "MOD-02",
  units: [
    {
      unitId: "MOD-01-U1",
      unitNumber: 1,
      title: "Daftar Data, Cek INDAH, 5 Komponen SDS, dan Draf Metadata Awal",
      estMinutes: 10,
      sdiSubtask: "Tahap 1.1: Daftar Data, SDS (1.1.1), dan Metadata Awal (1.2.1)",
      activeRail: "metadata",
      epssCodes: ["1.1.1", "1.2.1", "3.1.1", "3.1.2", "4.3.2"],
      glossaryTerms: [
        { termId: "GLOSS-15", term: "INDAH" },
        { termId: "GLOSS-02", term: "Standar Data Statistik (SDS)" },
        { termId: "GLOSS-03", term: "Metadata Statistik" },
      ],
      masalahNyata: {
        headline: "Kekacauan Mendadak Pak Dani di Dinas Sosial",
        narrative:
          "Setiap Desember, Pak Dani (Subbag Perencanaan Dinas Sosial) diminta mengirim indikator Persentase Penyandang Disabilitas Terlantar Penerima Bantuan Sosial. Karena tidak dirancang sejak Oktober T-1: dua bidang memakai definisi berbeda (panti vs keluarga di desa), data dasar ternyata sudah ada di INDAH, dan draf MS-Keg/Var/Ind baru dikejar akhir tahun sehingga nilai 1.1.1 (7% IPS) dan 1.2.1 (7% IPS) tertahan di Level 1 atau 2.",
      },
      contohTerpandu: {
        title: "Langkah Desain Tahap 1: Anti-Duplikasi -> 5 Komponen SDS -> 3 Jenis Metadata",
        stateAHint:
          "State A (Panduan Lengkap): Ikuti urutan 3 langkah di bawah ini secara berurutan pada kasus Disdik dan Dinsos sebelum membuat tabel pengumpulan.",
        stateBHint:
          "State B (Pelengkapan): Fokus pada pemisahan Klasifikasi vs Satuan pada SDS dan pastikan draf MS-Var terisi sebelum pengumpulan dimulai.",
        stateCHint:
          "State C (Referensi Cepat): Verifikasi kepatuhan 5 komponen PerBPS 4/2020 (PerBPS 10/2023) dan 9/12/14 atribut PerBPS 5/2020.",
        keyPoints: [
          "Daftar Data (3.1.1 & 4.3.2): Dimulai Oktober T-1 s.d. minggu ke-1 Januari T lewat Forum SDI dengan 5 atribut wajib (Nama Data, Produsen Data, Jadwal Pemutakhiran, Jadwal Rilis, Tagging SPBE). Cek dulu INDAH (indah.bps.go.id) sebelum mengumpul ulang (GSBPM 3.1.5).",
          "5 Komponen Standar Data Statistik (1.1.1 = 7,00% IPS): (1) Konsep, (2) Definisi, (3) Klasifikasi, (4) Ukuran, dan (5) Satuan. Cek katalog SDSN di INDAH; bila belum ada lintas instansi, ajukan lewat KUC-USDS.",
          "3 Jenis Metadata sejak Tahap Desain (1.2.1 = 7,00% IPS, cegah M-09): MS-Kegiatan (9 atribut), MS-Variabel (12 atribut), dan MS-Indikator (14 atribut baku PerBPS 5/2020) agar asal-usul angka tetap utuh meski staf terkena mutasi.",
        ],
      },
      terapanLab: {
        title: "Deteksi Cacat Standar Data (Latihan 1 Modul 1)",
        instruction:
          "Seorang staf mengisi kolom Standar Data untuk indikator Panjang Jalan Kondisi Baik sebagai berikut: Konsep = Jalan | Definisi = Jalan yang bagus | Ukuran = Panjang | Satuan = Baik/Sedang/Rusak. Pilih diagnosis paling tepat:",
        embed: {
          kind: "quick-check",
          question: "Apa tiga kesalahan fatal pada rancangan 5 komponen SDS di atas?",
          options: [
            {
              id: "opt-a",
              label:
                "Definisi 'Jalan yang bagus' subjektif tanpa batas teknis, komponen Klasifikasi hilang, dan kolom Satuan terisi kategori kondisi (Baik/Sedang/Rusak) padahal seharusnya Kilometer (km) atau Meter (m).",
              isCorrect: true,
            },
            {
              id: "opt-b",
              label:
                "Hanya kurang kolom nama kepala dinas; kategori Baik/Sedang/Rusak sudah tepat sebagai Satuan panjang.",
              isCorrect: false,
            },
            {
              id: "opt-c",
              label:
                "Tidak ada kesalahan karena semua variabel infrastruktur bersifat fleksibel tanpa aturan SDSN.",
              isCorrect: false,
            },
          ],
          correctFeedback: {
            correctness_state: "correct",
            task_correction_ft:
              "Tepat: (1) Definisi wajib memakai kriteria teknis objektif (misal standar Bina Marga/PU), (2) Klasifikasi kondisi jalan harus menjadi komponen terpisah ke-3, dan (3) Satuan ukuran panjang adalah Kilometer (km) atau Meter (m) sesuai PerBPS 4/2020 (EPSS 1.1.1).",
            process_guidance_fp:
              "Gunakan templat JA-02 untuk memisahkan Ukuran (besaran seperti Panjang), Satuan (km), dan Klasifikasi (Baik/Sedang/Rusak) lalu cocokkan dengan SDSN di INDAH.",
            self_regulation_fr:
              "Periksa satu tabel indikator di unit kerja Anda: apakah kolom Satuan masih terisi kategori pengelompokan alih-alih unit ukur baku?",
            validator_flag: "NO_FS_PRAISE",
          },
          incorrectFeedback: {
            correctness_state: "incorrect",
            task_correction_ft:
              "Belum tepat: menurut 5 komponen SDS (PerBPS 4/2020, EPSS 1.1.1), Satuan menyatakan unit besaran (km/meter), sedangkan Baik/Sedang/Rusak adalah Klasifikasi, dan Definisi harus objektif.",
            process_guidance_fp:
              "Buka JA-02 dan petakan ulang 5 kolom wajib (Konsep, Definisi, Klasifikasi, Ukuran, Satuan) sebelum menyusun MS-Var di JA-03.",
            self_regulation_fr:
              "Cek definisi indikator rutin unit Anda: apakah dua bidang berbeda bisa menafsirkan definisi tersebut dengan cara yang sama?",
            validator_flag: "NO_FS_PRAISE",
          },
        },
      },
      aksiJa: {
        jobAidCode: "JA-02",
        title: "Kunci 5 Komponen SDS & Draf Metadata Awal",
        checklistSteps: [
          "Periksa ketersediaan indikator serupa di INDAH dan Portal SDI sebelum membuat kegiatan baru.",
          "Isi 5 komponen SDS pada templat JA-02 untuk 1 indikator utama unit Anda.",
          "Susun draf ringkas MS-Keg (9), MS-Var (12), dan MS-Ind (14) di JA-03 sejak tahap perencanaan.",
        ],
        archiveNameTemplate: "[NamaOPD]_01_Perencanaan_SDS_Metadata",
      },
    },
    {
      unitId: "MOD-01-U2",
      unitNumber: 2,
      title: "Keputusan ROMANTIK: Wajib Hukum Survei vs Tata Kelola Kompromin (DEC-012)",
      estMinutes: 8,
      sdiSubtask: "Tahap 1.2: Penentuan Jalur Rekomendasi Statistik (5.2.1)",
      activeRail: "metadata",
      epssCodes: ["3.1.1", "4.3.2", "5.2.1"],
      glossaryTerms: [
        { termId: "GLOSS-14", term: "ROMANTIK" },
        { termId: "GLOSS-10", term: "Kompilasi Produk Administrasi (Kompromin)" },
      ],
      masalahNyata: {
        headline: "Kerancuan Kewajiban ROMANTIK di OPD",
        narrative:
          "Sebagian OPD mengira seluruh kegiatan statistik wajib mengajukan ROMANTIK tanpa pembedaan hukum, sedangkan OPD lain justru mengadakan kuesioner kepuasan warga tanpa rekomendasi BPS karena menganggapnya urusan internal. Kedua kekeliruan ini (M-04) sering memicu hilangnya poin EPSS 5.2.1 (3,96% IPS).",
      },
      contohTerpandu: {
        title: "Kaidah Penentuan Ganda DEC-012: Aturan Hukum vs Strategi Tata Kelola",
        stateAHint:
          "State A (Panduan Lengkap): Uji kedua dimensi secara terpisah: pertama cek PP 51/1999 Ps. 26(2) (Survei vs Kompromin), lalu cek PP 18/2016 dan kebutuhan eviden 5.2.1.",
        stateBHint:
          "State B (Pelengkapan): Gunakan simulator 3 sakelar di bawah untuk menguji kasus survei internal, kompromin strategis, dan kompromin rutin.",
        stateCHint:
          "State C (Referensi Cepat): Pastikan 6 kriteria anti-duplikasi ROMANTIK dan batas kewenangan BPS Kab/Kota vs Provinsi vs Pusat terdokumentasi.",
        keyPoints: [
          "Kewajiban Hukum Ketat (PP 51/1999 Ps. 26(2) & Modul 3 L586): Survei Statistik Sektoral WAJIB hukum mengajukan ROMANTIK ke BPS sebelum turun lapangan; Kompromin tidak terkena wajib hukum ketat.",
          "Strategi Tata Kelola (PP 18/2016 & EPSS 5.2.1 = 3,96% IPS): Kompromin utama yang menjadi indikator strategis daerah (RKPD/LPPD) atau unggulan EPSS sangat dianjurkan mendaftar ROMANTIK secara terencana demi asistensi metadata dan bukti 5.2.1.",
          "Kewenangan Pengajuan: Cakupan 1 kab/kota -> BPS Kab/Kota; lintas kab/kota dalam 1 provinsi -> BPS Provinsi; lintas provinsi -> BPS Pusat.",
        ],
      },
      terapanLab: {
        title: "Simulator Keputusan ROMANTIK (IP-04 Sub-Pola A)",
        instruction:
          "Ubah 3 sakelar kondisi kegiatan OPD di bawah ini untuk melihat penentuan hukum PP 51/1999 Ps. 26(2) dan strategi tata kelola PP 18/2016 serta EPSS 5.2.1 secara langsung.",
        embed: {
          kind: "romantik-simulator",
          initialUsesSampling: false,
          initialIsStrategicMetric: true,
          initialCheckedIndah: true,
        },
      },
      aksiJa: {
        jobAidCode: "JA-01",
        title: "Tentukan Jalur ROMANTIK di Kartu Alur JA-01",
        checklistSteps: [
          "Tentukan apakah kegiatan unit Anda termasuk Survei (wajib hukum) atau Kompromin (dianjurkan untuk data strategis/unggulan EPSS).",
          "Catat tautan cek INDAH dan bukti pendaftaran romantik.web.bps.go.id untuk eviden 5.2.1.",
        ],
        archiveNameTemplate: "[NamaOPD]_01_Keputusan_ROMANTIK",
      },
    },
    {
      unitId: "MOD-01-U3",
      unitNumber: 3,
      title: "Dummy Table Kompromin dan Quality Gate 1 Terkoreksi (Karantina M-14)",
      estMinutes: 10,
      sdiSubtask: "Tahap 1.3: Kesiapan Dummy Table & Quality Gate 1 (2.2.1)",
      activeRail: "quality",
      epssCodes: ["1.3.1", "1.4.1", "2.2.1", "3.1.3"],
      glossaryTerms: [
        { termId: "GLOSS-12", term: "Quality Gates (QG)" },
        { termId: "GLOSS-05", term: "Kode Referensi" },
      ],
      masalahNyata: {
        headline: "Templat Cacat Sebelum Dikirim ke 20 Sekolah",
        narrative:
          "Sebelum dikirim ke 20 sekolah, staf menemukan dummy table Excel belum memiliki kolom npsn_sekolah sebagai kunci unik dan masih memakai judul merge 2 baris. Saat membuka salinan cetakan lama Modul 2 hal. 51 (L507), staf bingung karena teks Lampu Merah sempat salah cetak menyalin deskripsi positif Lampu Hijau (M-14).",
      },
      contohTerpandu: {
        title: "Aturan Dummy Table Bersih & Gate 1 Lampu Merah Terkoreksi",
        stateAHint:
          "State A (Panduan Lengkap): Periksa contoh header 1 baris tanpa merge cells, lalu uji ambang batas Gate 1 pada simulator dengan menaikkan tingkat kesalahan di atas 5%.",
        stateBHint:
          "State B (Pelengkapan): Verifikasi keterkaitan persetujuan Sign-off Person (Walidata Pendukung) dengan status Lampu Hijau vs Kuning vs Merah.",
        stateCHint:
          "State C (Referensi Cepat): Audit apakah mekanisme tahan-dan-eskalasi Gate 1 sudah tertuang pada SOP pengumpulan OPD.",
        keyPoints: [
          "Instrumen Kompromin adalah Dummy Table datar: 1 baris header tunggal, kolom kunci referensi baku (NPSN/Kemendagri/Fasyankes), kolom nilai numerik murni, kolom satuan, dan kolom status_laporan_unit.",
          "Karantina Erratum M-14 (Modul 2 hal. 51 / L507): Abaikan teks salinan cetak yang keliru; pada Gate 1 Lampu Merah, pengumpulan WAJIB DITAHAN dan dieskalasi ke Sign-off Person (Walidata Pendukung) untuk perbaikan dan persetujuan ulang.",
          "Toleransi Gate 1: Hijau = 0% field kosong, 0% kode tak baku, dan sudah ada persetujuan Sign-off Person; Kuning = catatan minor <= 5% atau menunggu paraf Sign-off Person; Merah = > 5% galat struktur/kode.",
        ],
      },
      terapanLab: {
        title: "Inspektor Toleransi Quality Gate 1 (IP-04 Sub-Pola B)",
        instruction:
          "Geser tingkat kekosongan kolom wajib, kode referensi tidak baku, dan status persetujuan Sign-off Person untuk menguji Lampu Hijau, Kuning, serta Lampu Merah terkoreksi (M-14).",
        embed: {
          kind: "gate1-simulator",
          initialMissingRatePercent: 8,
          initialInvalidCodePercent: 2,
          initialHasSignOffApproval: false,
        },
      },
      aksiJa: {
        jobAidCode: "JA-05",
        title: "Jalankan Daftar Periksa Gate 1 Sebelum Distribusi",
        checklistSteps: [
          "Pastikan dummy table hanya punya 1 baris header dan sudah memuat kolom kode referensi baku.",
          "Catat persetujuan Sign-off Person (Walidata Pendukung) pada lembar kontrol JA-05 sebelum berkas diedarkan.",
        ],
        archiveNameTemplate: "[NamaOPD]_01_Gate1_SignOff",
      },
    },
    {
      unitId: "MOD-01-U4",
      unitNumber: 4,
      title: "Contoh Kerja Lengkap (State A): Kompromin Disdik Putus Sekolah",
      estMinutes: 10,
      sdiSubtask: "Tahap 1.4: Sintesis Kasus Disdik (Worked Example)",
      activeRail: "both",
      epssCodes: ["1.1.1", "1.2.1", "1.3.1", "1.4.1", "2.2.1", "5.2.1"],
      glossaryTerms: [
        { termId: "GLOSS-08", term: "Walidata Pendukung" },
        { termId: "GLOSS-04", term: "Interoperabilitas Data" },
      ],
      masalahNyata: {
        headline: "Rekap 12 Korwil (214 SD) Sebelum Penataan SDI",
        narrative:
          "Sebelumnya rekap putus sekolah di Dinas Pendidikan dikirim lewat grup pesan sebagai Excel warna-warni dengan sel digabung, tanpa definisi siswa mutasi resmi ke madrasah (MI Kemenag), dan 2 kecamatan terpencil yang terlambat selalu dibiarkan bernilai 0.",
      },
      contohTerpandu: {
        title: "Bedah 4 Pin Before -> After pada Kasus Nyata Disdik",
        stateAHint:
          "State A (Panduan Lengkap): Klik seluruh 4 pin secara berurutan untuk melihat hubungan sebab-akibat dari Tahap 1 sampai Tahap 4.",
        stateBHint:
          "State B (Pelengkapan): Fokus pada Pin 1 (SDS/MS-Var/ROMANTIK) dan Pin 2 (Gate 1 & Tabel Rapi) sebagai bekal masuk MOD-02.",
        stateCHint:
          "State C (Referensi Cepat): Gunakan contoh Disdik sebagai standar acuan saat meninjau berkas OPD di Forum SDI.",
        keyPoints: [
          "Pin 1 mengunci 5 komponen SDS (mengecualikan mutasi resmi MI), draf MS-Var, dan pendaftaran sukarela ROMANTIK (5.2.1).",
          "Pin 2 mengganti merged cells menjadi tabel datar berkunci NPSN + Kode Kemendagri dan menerapkan Gate 1 Lampu Merah terkoreksi.",
        ],
      },
      terapanLab: {
        title: "Meja Kerja Kasus Disdik (IP-02 State A Worked Example)",
        instruction:
          "Klik Pin 1 hingga Pin 4 pada panel sebelah kanan untuk memeriksa perubahan Before -> After dan umpan balik diagnostik FT+FP+FR.",
        embed: {
          kind: "case-workbench",
          caseId: "CASE-01",
        },
      },
      aksiJa: {
        jobAidCode: "JA-03",
        title: "Bandingkan Berkas Unit Anda dengan Contoh Disdik",
        checklistSteps: [
          "Cocokkan draf SDS (JA-02) dan MS-Var (JA-03) unit Anda terhadap pola Pin 1 kasus Disdik.",
          "Simpan paket arsip Tahap 1 untuk dibawa ke sesi Coaching Clinic.",
        ],
        archiveNameTemplate: "[NamaOPD]_01_Arsip_Tahap1_Lengkap",
      },
    },
  ],
};

export const MOD_02_DEFINITION: InteractiveModuleDefinition = {
  moduleId: "MOD-02",
  title: "Tahap 2 SDI: Pengumpulan, Format Masuk Rapi, dan Audit Kelengkapan 4.4",
  subtitle:
    "Kesepakatan Penyedia Data (2.3.1), 5 Hukum Tabel Rapi (JA-04), Audit Kelengkapan Unit GSBPM 4.4 (BELUM_LAPOR vs 0), dan Quality Gate 2.",
  sdiStageTag: "Stage 2",
  activeRail: "quality",
  estJp: 0.75,
  learningObjectiveIds: ["LO-06", "LO-07"],
  epssCodes: ["1.3.1", "1.4.1", "2.2.1", "2.3.1", "2.4.3", "3.2.1"],
  misconceptionIds: ["M-05", "M-06", "M-07", "M-08"],
  units: [
    {
      unitId: "MOD-02-U1",
      unitNumber: 1,
      title: "Kesepakatan Penyedia Data (2.3.1) dan 5 Hukum Tabel Rapi (1.3.1)",
      estMinutes: 9,
      sdiSubtask: "Tahap 2.1: Jadwal Penyedia Data (2.3.1) & Tabel Rapi (1.3.1)",
      activeRail: "quality",
      epssCodes: ["1.3.1", "2.3.1", "2.4.3", "3.2.1"],
      glossaryTerms: [
        { termId: "GLOSS-04", term: "Interoperabilitas Data" },
        { termId: "GLOSS-06", term: "Produsen Data" },
      ],
      masalahNyata: {
        headline: "Rekap WhatsApp 14 UPTD di Dinas Kesehatan",
        narrative:
          "Ibu Rina mengumpulkan data Cakupan Imunisasi Dasar Lengkap dari 14 Puskesmas lewat pesan singkat. Tiga hari kemudian masuk foto PDF miring, sel teks campur angka ('142 anak', '98%'), dan merge cells 3 baris. Mengetik ulang dari foto memicu kesalahan entri dan menghabiskan jam kerja staf.",
      },
      contohTerpandu: {
        title: "SLA Penyedia Data + 5 Hukum Tabel Rapi (JA-04)",
        stateAHint:
          "State A (Panduan Lengkap): Terapkan 3 unsur SLA penyedia data (cut-off date, format baku XLSX/CSV, jalur kirim resmi) ditambah 5 hukum tabel rapi sebelum menerima berkas UPTD.",
        stateBHint:
          "State B (Pelengkapan): Audit klaim judul cakupan register layanan agar tidak tertukar dengan populasi kabupaten (M-05).",
        stateCHint:
          "State C (Referensi Cepat): Gunakan kriteria Gate 2 kepatuhan format (> 20% berkas PDF/merge wajib dikembalikan ke unit sumber).",
        keyPoints: [
          "Kesepakatan Penyedia Data (2.3.1): Tetapkan tanggal batas kirim (cut-off date), templat XLSX/CSV baku, jalur kirim resmi, serta panduan 1 halaman (4.2) agar operator UPTD memahami cakupan riil vs register layanan (M-05).",
          "5 Hukum Tabel Rapi (JA-04, 1.3.1 = 7,00% IPS): (1) 1 baris header tunggal, (2) tanpa merge cells, (3) 1 sel 1 nilai numerik terpisah dari kolom satuan, (4) tanpa baris subtotal/total sisipan tengah tabel, (5) kode referensi baku dan tanggal ISO YYYY-MM-DD.",
        ],
      },
      terapanLab: {
        title: "Audit Bias Sumber Administrasi (Latihan 2 Modul 2, M-05)",
        instruction:
          "Dinas Koperasi melaporkan 1.250 unit dari daftar pemohon Surat Keterangan Usaha / NIB lalu memberi judul: 'Jumlah Seluruh UMKM Riil di Kabupaten Y Tahun 2026'. Pilih perbaikan paling tepat:",
        embed: {
          kind: "quick-check",
          question: "Apa kekeliruan konseptual judul tersebut dan bagaimana memperbaikinya?",
          options: [
            {
              id: "opt-a",
              label:
                "Register izin hanya menangkap pemohon izin administratif (M-05); ubah konsep menjadi 'Jumlah UMKM Terdaftar / Penerima Izin Usaha' pada panduan pengisi (4.2) dan metadata.",
              isCorrect: true,
            },
            {
              id: "opt-b",
              label:
                "Judul sudah benar selama seluruh pemohon NIB dicatat tanpa sel yang di-merge.",
              isCorrect: false,
            },
            {
              id: "opt-c",
              label:
                "Kalikan angka pendaftar NIB dengan angka perkiraan bebas agar mewakili seluruh UMKM informal.",
              isCorrect: false,
            },
          ],
          correctFeedback: {
            correctness_state: "correct",
            task_correction_ft:
              "Tepat: register perizinan hanya merekam unit yang mengurus izin (undercoverage usaha mikro informal, M-05). Mengunci definisi pada panduan pengisi (4.2) dan MS-Kegiatan menjaga validitas 2.2.1 dan 2.4.1.",
            process_guidance_fp:
              "Buka JA-04 dan JA-02 untuk menyelaraskan judul tabel, cakupan populasi administratif, dan catatan keterbatasan pada panduan operator unit.",
            self_regulation_fr:
              "Periksa judul tabel layanan di OPD Anda: apakah masih mengklaim seluruh populasi kabupaten padahal sumbernya daftar pendaftar layanan?",
            validator_flag: "NO_FS_PRAISE",
          },
          incorrectFeedback: {
            correctness_state: "incorrect",
            task_correction_ft:
              "Belum tepat: data administrasi layanan hanya mencerminkan unit yang tercatat mendaftar (M-05), bukan populasi riil keseluruhan tanpa survei atau kerangka lengkap.",
            process_guidance_fp:
              "Sesuaikan nama dan definisi pada MS-Kegiatan (JA-03) serta jelaskan batasan cakupan di lembar panduan penyedia data (4.2).",
            self_regulation_fr:
              "Tinjau kembali sumber data rutin Anda: unit mana saja di masyarakat yang tidak tercakup oleh register layanan tersebut?",
            validator_flag: "NO_FS_PRAISE",
          },
        },
      },
      aksiJa: {
        jobAidCode: "JA-04",
        title: "Terapkan 5 Hukum Tabel Rapi pada Templat Masuk",
        checklistSteps: [
          "Kunci header 1 baris tanpa merge cells dan pisahkan angka dari teks satuan.",
          "Siapkan surat edaran atau panduan 1 halaman berisi jadwal cut-off dan saluran kirim resmi (2.3.1).",
        ],
        archiveNameTemplate: "[NamaOPD]_02_Templat_Rapi_SLA",
      },
    },
    {
      unitId: "MOD-02-U2",
      unitNumber: 2,
      title: "Audit Kelengkapan Unit GSBPM 4.4 (BELUM_LAPOR vs 0) dan Gate 2",
      estMinutes: 9,
      sdiSubtask: "Tahap 2.2: Audit Kelengkapan Unit 4.4 & Gate 2 (3.2.1)",
      activeRail: "quality",
      epssCodes: ["2.2.1", "2.3.1", "3.2.1"],
      glossaryTerms: [
        { termId: "GLOSS-11", term: "GSBPM" },
        { termId: "GLOSS-12", term: "Quality Gates (QG)" },
      ],
      masalahNyata: {
        headline: "Anjlok Palsu 18% Akibat Dua Puskesmas Belum Melapor",
        narrative:
          "Saat Puskesmas D dan E sibuk audit internal sehingga belum mengirim laporan hingga tenggat, sel kosong mereka dibiarkan terbaca Excel sebagai angka 0. Grafik kabupaten langsung terlihat turun tajam 18%, memicu teguran mendadak padahal penyebabnya adalah data hilang (M-06).",
      },
      contohTerpandu: {
        title: "3 Kode Status GSBPM 4.4 dan Ambang Gate 2",
        stateAHint:
          "State A (Panduan Lengkap): Tambahkan kolom kendali status_laporan_unit berisi tepat satu kode dari tiga pilihan baku sebelum menjalankan rumus SUM.",
        stateBHint:
          "State B (Pelengkapan): Uji aturan Gate 2 untuk kasus 9 dari 10 unit melapor (90% Lampu Kuning) vs 4 dari 6 unit (66,7% Lampu Merah).",
        stateCHint:
          "State C (Referensi Cepat): Pastikan log kelengkapan 4.4 diarsipkan sebagai bukti proses pengumpulan 3.2.1 (4,94% IPS).",
        keyPoints: [
          "3 Kode Wajib status_laporan_unit: LENGKAP (jika nilainya 0, berarti nol kejadian terverifikasi), BELUM_LAPOR (nilai wajib NA/NULL, dilarang diisi 0), dan TIDAK_BERLAKU (variabel tidak relevan di unit tersebut).",
          "Quality Gate 2 Kelengkapan Unit: Hijau = 100% unit melapor; Kuning = 90% s.d. <100% dengan rencana kejar susulan; Merah = < 90% atau unit besar absen -> Sign-off Person tahan publikasi total resmi dan kejar unit.",
        ],
      },
      terapanLab: {
        title: "Cegah Jebakan Nol Palsu (Latihan 1 Modul 2, M-06)",
        instruction:
          "Dari 10 kecamatan pada rekap bulanan kasus DBD, Kecamatan IX belum mengirim laporan karena gangguan internet. Staf mengisi angka Kecamatan IX dengan 0 agar total 270 kasus langsung bisa diekspor. Evaluasi tindakan ini:",
        embed: {
          kind: "quick-check",
          question: "Apa dampak teknis dan solusi benar menurut GSBPM 4.4 serta Gate 2?",
          options: [
            {
              id: "opt-a",
              label:
                "Mengisi 0 mencampuradukkan nol riil dan unit hilang (non-response error 2.2.1); beri status BELUM_LAPOR dan nilai NA, aktifkan Lampu Kuning Gate 2 (90%), lalu kejar Kecamatan IX sebelum rilis final.",
              isCorrect: true,
            },
            {
              id: "opt-b",
              label:
                "Biarkan bernilai 0 sementara karena rata-rata 9 kecamatan sudah cukup mendekati kondisi kabupaten.",
              isCorrect: false,
            },
            {
              id: "opt-c",
              label:
                "Salin angka bulan lalu untuk Kecamatan IX tanpa memberi penanda status laporan.",
              isCorrect: false,
            },
          ],
          correctFeedback: {
            correctness_state: "correct",
            task_correction_ft:
              "Tepat: memisahkan BELUM_LAPOR (NA) dari nol terverifikasi mencegah bias turun palsu (2.2.1) dan menjaga keterbandingan antarwaktu (2.5.1). Kondisi 9/10 unit (90%) masuk Lampu Kuning Gate 2 untuk dikejar sebelum rilis.",
            process_guidance_fp:
              "Jalankan JA-05 Langkah Gate 2: lengkapi kolom status_laporan_unit, lakukan penagihan luring/telepon ke Kecamatan IX, dan catat cakupan sementara bila rilis mendesak.",
            self_regulation_fr:
              "Pada rekap bulanan di meja kerja Anda, adakah sel kosong dari unit bawahan yang otomatis dianggap 0 oleh rumus penjumlahan Excel?",
            validator_flag: "NO_FS_PRAISE",
          },
          incorrectFeedback: {
            correctness_state: "incorrect",
            task_correction_ft:
              "Belum tepat: mengisi 0 atau menyalin angka bulan lalu tanpa status resmi melanggar audit kelengkapan GSBPM 4.4 (3.2.1) dan memicu error cakupan 2.2.1 (M-06).",
            process_guidance_fp:
              "Buka JA-05 Gate 2 dan gunakan 3 kode wajib status_laporan_unit (LENGKAP, BELUM_LAPOR, TIDAK_BERLAKU) sebelum mengagregasi angka.",
            self_regulation_fr:
              "Cek rumus total pada spreadsheet kerja Anda: bagaimana Anda membedakan unit nihil kasus dengan unit yang belum mengirim data?",
            validator_flag: "NO_FS_PRAISE",
          },
        },
      },
      aksiJa: {
        jobAidCode: "JA-05",
        title: "Siapkan Log Audit Kelengkapan 4.4 & Gate 2",
        checklistSteps: [
          "Tambahkan kolom status_laporan_unit pada tabel akuisisi sebelum data masuk ke tahap pengolahan.",
          "Dokumentasikan log kejaran unit BELUM_LAPOR dan bukti pengarahan operator (4.2) ke map eviden 3.2.1 dan 2.3.1.",
        ],
        archiveNameTemplate: "[NamaOPD]_02_Audit_44_Gate2",
      },
    },
    {
      unitId: "MOD-02-U3",
      unitNumber: 3,
      title: "Masalah Pelengkapan (State B): Kompromin Dinkes Hipertensi & Stunting",
      estMinutes: 10,
      sdiSubtask: "Tahap 2.3: Pelengkapan Kasus Dinkes (State B 30% Terisi)",
      activeRail: "both",
      epssCodes: ["1.1.1", "1.4.1", "2.2.1", "2.3.1", "3.2.1"],
      glossaryTerms: [
        { termId: "GLOSS-05", term: "Kode Referensi" },
        { termId: "GLOSS-13", term: "Statistical Disclosure Control" },
      ],
      masalahNyata: {
        headline: "Draf Semester I dari 15 Puskesmas (30% Rapi, 5 Cacat Tersisa)",
        narrative:
          "Header sheet Dinkes sudah memakai satu baris tunggal dan daftar 15 Puskesmas sudah tercatat, namun masih tersisa kesalahan: klaim prevalensi populasi, PKM-02 belum melapor ditulis 0, kode internal PKM-01..03, kolom identitas rujukan + n=1 dusun, serta koreksi rumus tanpa catatan revisi.",
      },
      contohTerpandu: {
        title: "Transisi State B: Dari Panduan Parsial ke Keputusan Mandiri",
        stateAHint:
          "State A (Panduan Lengkap): Gunakan tombol 'Buka Aturan JA' di tiap slot bila membutuhkan petunjuk aturan sebelum memilih perbaikan.",
        stateBHint:
          "State B (Pelengkapan): Lengkapi 5 slot perbaikan dan tulis alasan ringkas per slot menggunakan aturan JA-02, JA-04, JA-05, dan JA-06.",
        stateCHint:
          "State C (Referensi Cepat): Selesaikan seluruh 5 slot tanpa membuka petunjuk untuk menguji ketajaman audit Stage 2-3.",
        keyPoints: [
          "Tiga puluh persen struktur dasar Dinkes sudah benar, sehingga fokus Anda diarahkan ke 5 celah kualitas yang paling sering menurunkan skor EPSS.",
          "Perhatikan keterkaitan antara kolom status_laporan_unit (4.4), kode Fasyankes (1.4.1), dan penghapusan identitas mikro pada tabel terbuka.",
        ],
      },
      terapanLab: {
        title: "Meja Kerja Kasus Dinkes (IP-02 State B Completion)",
        instruction:
          "Pilih perbaikan yang tepat pada seluruh 5 slot kasus Dinkes dan tuliskan alasan singkat lalu tekan Periksa Perbaikan.",
        embed: {
          kind: "case-workbench",
          caseId: "CASE-02",
        },
      },
      aksiJa: {
        jobAidCode: "JA-05",
        title: "Terapkan Checklist Pelengkapan pada Berkas Rutin OPD",
        checklistSteps: [
          "Periksa ulang apakah berkas unit Anda masih memuat kode internal buatan sendiri atau sel 0 untuk unit belum melapor.",
          "Catat perubahan perbaikan berkas ke dalam arsip kerja bersama Walidata Pendukung.",
        ],
        archiveNameTemplate: "[NamaOPD]_02_Pelengkapan_Akuisisi",
      },
    },
    {
      unitId: "MOD-02-U4",
      unitNumber: 4,
      title: "Lab Deteksi Cacat Spreadsheet & MS-Var (IP-03 Click-to-Flag)",
      estMinutes: 10,
      sdiSubtask: "Tahap 2.4: Praktik Pembersihan Tabel & Pratinjau CSV Bersih",
      activeRail: "quality",
      epssCodes: ["1.3.1", "1.4.1", "2.2.1", "2.5.1", "3.2.1"],
      glossaryTerms: [
        { termId: "GLOSS-04", term: "Interoperabilitas Data" },
        { termId: "GLOSS-03", term: "Metadata Statistik" },
      ],
      masalahNyata: {
        headline: "Mengubah Spreadsheet Kotor Menjadi CSV Siap Portal SDI",
        narrative:
          "Di meja kerja harian, berkas masuk dari Dinkes dan Distan sering menggabungkan cacat format tabel, unit campuran teks-angka, status BELUM_LAPOR tersembunyi di angka 0, kode unit non-standar, hingga ketidakcocokan rumus MS-Var dalam satu file.",
      },
      contohTerpandu: {
        title: "6 Pola Cacat Inti pada Berkas Kompromin OPD",
        stateAHint:
          "State A (Panduan Lengkap): Tandai sel pada Tab 1 Dinkes terlebih dahulu, lanjutkan ke Tab 2 Distan, lalu periksa panel MS-Var di bawah tabel.",
        stateBHint:
          "State B (Pelengkapan): Identifikasi seluruh 6 target pelanggaran dan buka modal Pratinjau CSV Bersih untuk melihat hasil transformasi tidy data.",
        stateCHint:
          "State C (Referensi Cepat): Kejar akurasi percobaan pertama 100% di seluruh 6 target cacat sebelum melanjutkan ke Tahap 3.",
        keyPoints: [
          "Setiap klik pada sel bermasalah memicu umpan balik FT+FP+FR deterministik dan memperbaiki pratinjau CSV siap Portal SDI secara bertahap.",
          "Pratinjau CSV Bersih dapat diekspor sebagai referensi struktur baku bagi bidang/UPTD pengirim data.",
        ],
      },
      terapanLab: {
        title: "Lab Deteksi Cacat Tabel & Metadata OPD (IP-03)",
        instruction:
          "Klik sel, banner merge, atau bidang MS-Var yang bermasalah pada kedua tab lalu pilih tag pelanggaran yang tepat hingga seluruh 6 target selesai.",
        embed: {
          kind: "defect-spotter",
        },
      },
      aksiJa: {
        jobAidCode: "JA-04",
        title: "Bakukan Templat Masuk CSV/XLSX Unit Anda",
        checklistSteps: [
          "Unduh atau salin struktur kolom Pratinjau CSV Bersih sebagai templat masuk resmi bidang/UPTD.",
          "Pastikan seluruh berkas masuk diperiksa terhadap 6 pola cacat inti sebelum dikirim ke Tahap 3.",
        ],
        archiveNameTemplate: "[NamaOPD]_02_CSV_Rapi_Siap_Olah",
      },
    },
  ],
};

export const STAGE_1_2_MODULES: Readonly<Record<string, InteractiveModuleDefinition>> = {
  "MOD-01": MOD_01_DEFINITION,
  "MOD-02": MOD_02_DEFINITION,
};

export function getStage12Module(
  moduleId: string,
): InteractiveModuleDefinition | undefined {
  return STAGE_1_2_MODULES[moduleId];
}

// Validate all embedded quick-check FeedbackPayloads at module load.
for (const mod of Object.values(STAGE_1_2_MODULES)) {
  for (const unit of mod.units) {
    if (unit.terapanLab.embed.kind === "quick-check") {
      assertValidFeedbackPayload(unit.terapanLab.embed.correctFeedback);
      assertValidFeedbackPayload(unit.terapanLab.embed.incorrectFeedback);
    }
  }
}
