import { assertValidFeedbackPayload } from "@/domain/assessment/feedback-validator";
import type {
  GsbpmRailMode,
  ModuleId,
  SDIStageTag,
} from "@/domain/curriculum/types";
import type {
  GlossaryReference,
  MicroSessionEmbed,
} from "@/domain/learning/modules-stage-1-2";
import type {
  UnitCoachReference,
  UnitVisualCue,
} from "@/domain/learning/visual-primitives";

export type Stage56MicroSessionEmbed =
  | MicroSessionEmbed
  | {
      kind: "survey-precision-lab";
      initialTab?: "yamane-rse" | "bigdata";
    }
  | {
      kind: "simbatik-adjudicator-lab";
      initialPart?: "n2" | "eviden" | "tpb";
    };

export interface Stage56MicroSessionUnit {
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
    embed: Stage56MicroSessionEmbed;
  };
  aksiJa: {
    jobAidCode: string;
    title: string;
    checklistSteps: readonly string[];
    archiveNameTemplate: string;
  };
}

export interface Stage56ModuleDefinition {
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
  units: readonly Stage56MicroSessionUnit[];
}

export const MOD_05_DEFINITION: Stage56ModuleDefinition = {
  moduleId: "MOD-05",
  title: "Cabang Khusus: Penyelenggaraan Survei & Pemanfaatan Big Data (5.3.3)",
  subtitle:
    "Wajib hukum ROMANTIK survei, kerangka sampel, metode probabilistik vs non-probabilistik, Yamane (1967), kuesioner bebas bias, penimbang & RSE (2.2.1), kasus hibrida Distan, serta 5 syarat kumulatif Big Data (5.3.3).",
  sdiStageTag: "Survey Branch",
  activeRail: "both",
  estJp: 1.0,
  learningObjectiveIds: ["LO-13", "LO-14"],
  epssCodes: ["2.2.1", "3.1.2", "3.1.3", "3.2.1", "3.3.1", "5.2.1", "5.3.3"],
  misconceptionIds: ["M-03", "M-04"],
  nextModuleId: "MOD-06",
  units: [
    {
      unitId: "MOD-05-U1",
      unitNumber: 1,
      title: "Wajib Hukum ROMANTIK Survei, Kerangka Sampel, & Metode Probabilistik",
      estMinutes: 10,
      sdiSubtask: "Cabang Survei 5.1: Rekomendasi ROMANTIK (5.2.1) & Desain Kerangka Sampel (3.1.2)",
      activeRail: "metadata",
      epssCodes: ["3.1.2", "5.2.1"],
      glossaryTerms: [
        { termId: "GLOSS-14", term: "ROMANTIK" },
        { termId: "GLOSS-15", term: "INDAH" },
      ],
      masalahNyata: {
        headline: "Survei Omzet UMKM di Loket Dinas Tanpa ROMANTIK dan Tanpa List Frame",
        narrative:
          "Dinas Koperasi dan UMKM hendak menaksir rata-rata omzet bulanan dari 2.400 UMKM terdaftar karena izin NIB tidak mencatat nilai omzet. Staf mewawancarai 50 pedagang yang kebetulan datang ke loket dinas tanpa mendaftar ke ROMANTIK, lalu mengklaim angkanya mewakili seluruh kabupaten.",
      },
      contohTerpandu: {
        title: "4 Kewajiban Tambahan Mutlak Saat OPD Menjalankan Survei Sampel",
        stateAHint:
          "State A (Panduan Lengkap): Pelajari keempat syarat hukum dan metodologi survei sampel sebelum merancang kuesioner.",
        stateBHint:
          "State B (Pelengkapan): Fokus pada pemisahan metode probabilistik (SRS, Systematic, PPS) dari non-probabilistik.",
        stateCHint:
          "State C (Referensi Cepat): Verifikasi kepatuhan PP 51/1999 Ps. 26 untuk ROMANTIK survei dan kesesuaian kerangka sampel (List/Area Frame).",
        keyPoints: [
          "Wajib Hukum ROMANTIK (PP 51/1999 Ps. 26, 5.2.1 = 3,96% IPS): Ajukan FS3 melalui romantik.web.bps.go.id sebelum turun lapangan, tunggu Surat Rekomendasi BPS, cantumkan nomornya di kuesioner, dan serahkan hasil kegiatan ke BPS.",
          "Kerangka Sampel Mutakhir (3.1.2): Siapkan List Frame (misal direktori 2.400 UMKM aktif) atau Area Frame (blok sensus); kerangka yang bolong memicu coverage error.",
          "Probabilistik vs Non-Probabilistik (Modul 3 Tabel 6): Hanya rancangan probabilistik (SRS, Systematic Sampling, PPS) yang memiliki peluang terpilih terukur. Metode Accidental/Convenience tidak dapat menghitung sampling error dan tidak sah digeneralisasi ke populasi kabupaten.",
        ],
      },
      terapanLab: {
        title: "Cek Sahnya Generalisasi Sampel Pengunjung Loket (3.1.2)",
        instruction:
          "Staf menyarankan mewawancarai 200 pengunjung pertama di pintu gerbang objek wisata pada hari Minggu agar tidak perlu menyusun daftar populasi, lalu mengklaim hasilnya mewakili seluruh wisatawan kabupaten sepanjang tahun. Pilih evaluasi paling tepat:",
        embed: {
          kind: "quick-check",
          question: "Apakah klaim generalisasi populasi tahunan dari 200 pengunjung hari Minggu tersebut sah?",
          options: [
            {
              id: "opt-a",
              label:
                "Tidak sah: wawancara pintu gerbang hari Minggu merupakan Accidental/Convenience Sampling (non-probabilistik) yang tidak dapat menghitung sampling error dan bias waktu akhir pekan.",
              isCorrect: true,
            },
            {
              id: "opt-b",
              label:
                "Sah secara metodologi selama jumlah responden minimal 200 orang dan diketik di Excel.",
              isCorrect: false,
            },
            {
              id: "opt-c",
              label:
                "Sah jika kegiatan dibiayai APBD kabupaten sehingga tidak memerlukan rekomendasi ROMANTIK.",
              isCorrect: false,
            },
          ],
          correctFeedback: {
            correctness_state: "correct",
            task_correction_ft:
              "Tepat: teknik non-probabilistik (Accidental/Convenience) tidak memiliki peluang terpilih terukur sehingga tidak dapat menghitung sampling error dan tidak sah digeneralisasi ke seluruh populasi tahunan (3.1.2, Modul 3 Tabel 6).",
            process_guidance_fp:
              "Terapkan rancangan probabilistik terjadwal (hari kerja dan akhir pekan) atau batasi keterangan metadata 2.2.1 secara jujur, serta ajukan ROMANTIK (JA-01) sebelum lapangan.",
            self_regulation_fr:
              "Pernahkah survei OPD Anda menarik kesimpulan umum kabupaten dari tautan formulir daring terbuka yang dibagikan di grup pesan?",
            validator_flag: "NO_FS_PRAISE",
          },
          incorrectFeedback: {
            correctness_state: "incorrect",
            task_correction_ft:
              "Belum tepat: besar sampel 200 atau sumber APBD tidak membenarkan generalisasi dari sampel convenience dan tidak membebaskan kewajiban ROMANTIK PP 51/1999 Ps. 26(2).",
            process_guidance_fp:
              "Gunakan panduan JA-01 untuk memastikan survei memakai kerangka sampel probabilistik serta mengantongi Surat Rekomendasi ROMANTIK.",
            self_regulation_fr:
              "Periksa rancangan survei terakhir di unit Anda: apakah setiap unit populasi memiliki peluang terpilih yang jelas?",
            validator_flag: "NO_FS_PRAISE",
          },
        },
      },
      aksiJa: {
        jobAidCode: "JA-01",
        title: "Siapkan Kerangka Sampel & Pengajuan ROMANTIK Survei",
        checklistSteps: [
          "Periksa INDAH terlebih dahulu untuk memastikan data tidak duplikasi dengan survei BPS (3.1.1).",
          "Susun List Frame atau Area Frame, tetapkan teknik probabilistik, dan ajukan FS3 di ROMANTIK minimal 3-4 minggu sebelum pencacahan.",
        ],
        archiveNameTemplate: "[NamaOPD]_05_Rancangan_Sampel_ROMANTIK",
      },
    },
    {
      unitId: "MOD-05-U2",
      unitNumber: 2,
      title: "Kalkulator Yamane (1967), Kuesioner Bebas Bias, Penimbang, & RSE (IP-04C)",
      estMinutes: 12,
      sdiSubtask: "Cabang Survei 5.2: Ukuran Sampel Yamane, Kuesioner (3.3.1), Penimbang & RSE (2.2.1)",
      activeRail: "quality",
      epssCodes: ["2.2.1", "3.1.3", "3.2.1", "3.3.1"],
      glossaryTerms: [
        { termId: "GLOSS-03", term: "Metadata Statistik" },
        { termId: "GLOSS-12", term: "Quality Gates (QG)" },
      ],
      masalahNyata: {
        headline: "Rumus Sampel Asal Tebak, Pertanyaan Ganda, & Estimasi Kecamatan Tanpa RSE",
        narrative:
          "Tanpa menghitung ukuran sampel baku dan antisipasi non-respons, survei UMKM kekurangan responden di tiga kecamatan. Pertanyaan kuesioner menggabungkan dua variabel sekaligus tanpa batas waktu, dan staf langsung merata-ratakan hasil mentah tanpa penimbang (weight) maupun pelaporan SE dan RSE di metadata 2.2.1.",
      },
      contohTerpandu: {
        title: "Formula Yamane (1967) Bebas Cacat OCR, 6 Aturan Kuesioner, & Klasifikasi RSE",
        stateAHint:
          "State A (Panduan Lengkap): Jalankan simulasi UMKM (N=2.400, e=0.05, r=0.90 -> n0=343, n_akhir=382) lalu uji batas aman RSE <= 25%.",
        stateBHint:
          "State B (Pelengkapan): Bandingkan dampak perubahan margin of error e dan SE terhadap klasifikasi keandalan RSE (Aman, Hati-hati, Tidak Andal).",
        stateCHint:
          "State C (Referensi Cepat): Verifikasi rumus Yamane n = N / (1 + N * e^2), penimbang w = 1 / f, dan batas pelaporan RSE/CI 95% di MS-Keg.",
        keyPoints: [
          "Formula Baku Yamane (1967): n0 = N / (1 + N * e^2) dengan N > 0 dan 0 < e < 1 (lazim 5%-10% pada kepercayaan 95%), lalu bagi tingkat respons r (misal 0,90) sehingga untuk N=2.400 dan e=0.05 diperoleh n0=343 dan n_akhir=382.",
          "6 Aturan Emas Kuesioner (3.3.1) & Pilot Test (3.1.3/3.3.3): Hindari pertanyaan ganda, mengarahkan (leading), sensitif tanpa pengantar netral, mengintimidasi, lupa time reference, dan tanpa skip pattern; lanjutkan pilot test dan pelatihan role-play petugas.",
          "Penimbang (w = 1 / f) & Klasifikasi RSE (2.2.1): RSE = (SE / estimasi) x 100%. Batas <= 25% berstatus Aman (Andal), 25% < RSE <= 50% berstatus Hati-hati (beri catatan peringatan), dan > 50% Tidak Andal (tahan atau gabung wilayah).",
        ],
      },
      terapanLab: {
        title: "Lab Presisi Survei: Kalkulator Yamane (1967) & Pemeriksa RSE (IP-04 Sub-Pola C)",
        instruction:
          "Uji prasetel Survei UMKM (N=2.400) maupun angka Anda sendiri pada kalkulator Yamane dan penilai RSE di bawah ini untuk memverifikasi kecukupan sampel dan status keandalan estimasi.",
        embed: {
          kind: "survey-precision-lab",
          initialTab: "yamane-rse",
        },
      },
      aksiJa: {
        jobAidCode: "JA-03",
        title: "Catat Ukuran Sampel, Penimbang, & RSE pada MS-Keg",
        checklistSteps: [
          "Dokumentasikan populasi N, toleransi e, antisipasi non-respons, dan hasil sampel Yamane di dokumen rancangan.",
          "Laporkan nilai Standard Error (SE), RSE, Design Effect (Deff), dan selang kepercayaan 95% pada MS-Keg di INDAH (2.2.1).",
        ],
        archiveNameTemplate: "[NamaOPD]_05_Yamane_Penimbang_RSE",
      },
    },
    {
      unitId: "MOD-05-U3",
      unitNumber: 3,
      title: "Studi Kasus Hibrida: Dinas Pertanian (Kompromin Pupuk + Survei GKP)",
      estMinutes: 12,
      sdiSubtask: "Cabang Survei 5.3: Pemisahan Jalur Hibrida Kompromin dan Survei (CASE-03)",
      activeRail: "both",
      epssCodes: ["1.3.1", "2.2.1", "3.1.2", "3.1.3", "3.2.1", "3.3.1", "5.2.1"],
      glossaryTerms: [
        { termId: "GLOSS-10", term: "Kompilasi Produk Administrasi (Kompromin)" },
        { termId: "GLOSS-14", term: "ROMANTIK" },
      ],
      masalahNyata: {
        headline: "Distan Menjalankan Kompromin Kios Pupuk dan Survei Padi Bersamaan Secara Keliru",
        narrative:
          "Dinas Pertanian menggabungkan header 2 baris dan baris subtotal kuning pada rekap 42 kios pupuk (Kompromin), sementara pada saat sama menurunkan penyuluh mewawancarai 160 petani dekat jalan raya tanpa ROMANTIK, tanpa list frame, tanpa penimbang, dan tanpa perhitungan SE/RSE.",
      },
      contohTerpandu: {
        title: "Pemilahan Jalur Hibrida 30% (State B Pelengkapan CASE-03)",
        stateAHint:
          "State A (Panduan Lengkap): Pisahkan perbaikan berkas Kompromin (JA-04) dari perbaikan desain survei probabilistik (MOD-05).",
        stateBHint:
          "State B (Pelengkapan): Sekitar 30% konteks target N=3.800 sudah terisi; lengkapi 5 perbaikan cacat pada papan kasus Distan.",
        stateCHint:
          "State C (Referensi Cepat): Verifikasi kepatuhan ganda 5.2.1 (Survei wajib hukum vs Kompromin sukarela), 1.3.1 tabel rapi, dan 2.2.1 pelaporan RSE.",
        keyPoints: [
          "Pemilahan 5.2.1: Kegiatan B (Survei 160 petani APBD) wajib hukum ROMANTIK berdasarkan PP 51/1999 Ps. 26(2), sedangkan Kegiatan A (Kompromin 42 kios) sangat dianjurkan mendaftar sukarela demi poin 5.2.1.",
          "Perbaikan Kegiatan A (1.3.1): Hapus merge cells, pisahkan teks satuan dari angka, hapus baris subtotal kuning, dan ubah menjadi tabel tidy.",
          "Perbaikan Kegiatan B (3.1.2 & 2.2.1): Hentikan convenience sampling pinggir jalan, susun List Frame RDKK/Simluhtan dengan Stratified Systematic Sampling, samakan konversi GKP/GKG, pakai bobot w_i = 1 / pi_i, dan laporkan SE/RSE.",
        ],
      },
      terapanLab: {
        title: "Papan Kasus Hibrida Distan (CaseWorkbench CASE-03)",
        instruction:
          "Tinjau pratinjau berkas Distan dan selesaikan seluruh 5 butir perbaikan Jalur Hibrida (ROMANTIK survei vs kompromin, tabel rapi 1.3.1, kerangka sampel, serta penimbang dan RSE).",
        embed: {
          kind: "case-workbench",
          caseId: "CASE-03",
        },
      },
      aksiJa: {
        jobAidCode: "JA-01",
        title: "Pisahkan Daftar Periksa Kompromin vs Survei OPD",
        checklistSteps: [
          "Tandai kegiatan mana yang murni kompromin (JA-04/JA-05) dan mana yang mengandung survei sampel (JA-01 + desain sampel + RSE).",
          "Pastikan setiap kegiatan survei mengecek KSA/Ubinan BPS di INDAH sebelum mengajukan ROMANTIK.",
        ],
        archiveNameTemplate: "[NamaOPD]_05_Audit_Hibrida_Distan",
      },
    },
    {
      unitId: "MOD-05-U4",
      unitNumber: 4,
      title: "Pemanfaatan Big Data (Cara Lain): 5 Syarat Kumulatif Indikator EPSS 5.3.3",
      estMinutes: 10,
      sdiSubtask: "Cabang Survei 5.4: Audit Kesiapan 5 Syarat Kumulatif Big Data (5.3.3)",
      activeRail: "quality",
      epssCodes: ["5.3.3"],
      glossaryTerms: [
        { termId: "GLOSS-01", term: "Satu Data Indonesia (SDI)" },
        { termId: "GLOSS-12", term: "Quality Gates (QG)" },
      ],
      masalahNyata: {
        headline: "Klaim Level 4 Big Data Bermodal Tangkapan Layar Dasbor Media Sosial Vendor",
        narrative:
          "Pada pengisian SIMBATIK, sebuah dinas mengklaim Level 4 pada indikator 5.3.3 hanya dengan melampirkan dasbor sentimen komentar wisatawan buatan vendor aplikasi gratis dan foto rapat peluncuran, tanpa kebijakan resmi, tanpa SOP metodologi, tanpa tim khusus, dan tanpa evaluasi bias representasi pengguna.",
      },
      contohTerpandu: {
        title: "5 Syarat Kumulatif Mutlak Indikator 5.3.3 (Modul 5 Bab 4.3.3)",
        stateAHint:
          "State A (Panduan Lengkap): Periksa kelima syarat kumulatif secara berurutan; kehilangan satu syarat saja menahan skor di Level 1-2.",
        stateBHint:
          "State B (Pelengkapan): Gunakan pemeriksa 5 syarat di bawah untuk mensimulasikan dampak kelengkapan bukti terhadap prediksi skor TPB.",
        stateCHint:
          "State C (Referensi Cepat): Timbang prioritas anggaran Pemda antara mengejar 71% indikator inti Domain 1-3 vs memenuhi penuh 5 syarat 5.3.3.",
        keyPoints: [
          "5 Syarat Kumulatif 5.3.3: (1) Kebijakan resmi K/L/D/I pemanfaatan Big Data, (2) SOP/pedoman teknis metodologi, (3) Unit/fungsi/tim khusus pengelola, (4) Laporan evaluasi & penjaminan kualitas (QA) atas bias platform, dan (5) Produk statistik publik plus bukti reviu berkala dan tindak lanjut.",
          "Risiko Bias Sumber Modern: Data media sosial atau web scraping hanya merekam pengguna platform aktif sehingga wajib dilengkapi laporan QA agar tidak menyesatkan kebijakan publik.",
          "Prioritas Strategis Pemda: Jika kelima syarat belum terpenuhi, utamakan pengamanan bobot inti 71% (Domain 1-3) sebelum mengklaim kematangan Big Data di SIMBATIK.",
        ],
      },
      terapanLab: {
        title: "Pemeriksa Kesiapan 5 Syarat Kumulatif Big Data 5.3.3 (IP-04 Sub-Pola C)",
        instruction:
          "Buka tab Audit 5 Syarat Big Data 5.3.3 dan centang bukti yang dimiliki instansi untuk menguji status kelayakan klaim Level 3 ke atas saat verifikasi TPB.",
        embed: {
          kind: "survey-precision-lab",
          initialTab: "bigdata",
        },
      },
      aksiJa: {
        jobAidCode: "JA-07",
        title: "Audit Kelengkapan 5 Syarat 5.3.3 Sebelum Klaim SIMBATIK",
        checklistSteps: [
          "Cocokkan bukti inisiatif Big Data OPD dengan kelima syarat kumulatif di matriks JA-07.",
          "Bila belum seluruhnya sah dan terdokumentasi QA, hindari klaim prematur Level 3-4 pada SIMBATIK.",
        ],
        archiveNameTemplate: "[NamaOPD]_05_Audit_BigData_533",
      },
    },
  ],
};

export const MOD_06_DEFINITION: Stage56ModuleDefinition = {
  moduleId: "MOD-06",
  title: "Tata Kelola Walidata, Kelembagaan (Domain 4: 17%), Pemanfaatan (Domain 5: 12%), & Audit SIMBATIK",
  subtitle:
    "Anatomi Domain 4 (4.1-4.3), Domain 5 (5.1-5.3), strategi pemilihan 2 kegiatan N-2 (PerBPS 3/2022), adjudikasi eviden Level 2 vs 3 vs 4/5 untuk mencegah penurunan TPB (M-13), serta persiapan interviu TPB.",
  sdiStageTag: "Governance",
  activeRail: "both",
  estJp: 1.5,
  learningObjectiveIds: ["LO-15", "LO-16", "LO-17", "LO-18"],
  epssCodes: [
    "2.2.1",
    "4.1.1",
    "4.1.2",
    "4.1.3",
    "4.1.4",
    "4.2.1",
    "4.2.2",
    "4.3.1",
    "4.3.2",
    "4.3.3",
    "4.3.4",
    "5.1.1",
    "5.1.2",
    "5.1.3",
    "5.2.1",
    "5.3.1",
    "5.3.2",
    "5.3.3",
  ],
  misconceptionIds: ["M-02", "M-10", "M-13"],
  units: [
    {
      unitId: "MOD-06-U1",
      unitNumber: 1,
      title: "Anatomi Domain 4 (17% IPS): Profesionalitas, SDM DAMA, & Mandat Walidata",
      estMinutes: 10,
      sdiSubtask: "Tata Kelola 6.1: Domain 4 Kelembagaan (4.1-4.3) & Mekanisme 4.3.4",
      activeRail: "both",
      epssCodes: [
        "4.1.1",
        "4.1.2",
        "4.1.3",
        "4.1.4",
        "4.2.1",
        "4.2.2",
        "4.3.1",
        "4.3.2",
        "4.3.3",
        "4.3.4",
      ],
      glossaryTerms: [
        { termId: "GLOSS-07", term: "Walidata" },
        { termId: "GLOSS-08", term: "Walidata Pendukung" },
        { termId: "GLOSS-09", term: "Pembina Data" },
      ],
      masalahNyata: {
        headline: "Nilai Mandiri 3,10 Anjlok ke 2,15 dan Diskominfo Ragu Menolak Berkas OPD Setara Eselon II",
        narrative:
          "Pemda mengklaim Level 4 pada aspek Profesionalitas dan SDM Domain 4, padahal tidak memiliki survei kepuasan pengguna (4.1.2), SK Tim QA (4.1.3), audit keamanan TI (4.1.4), maupun pelacakan mutasi staf (4.2.1). Di sisi lain, staf Diskominfo ragu menolak tabel Excel rusak milik Dinas Pendidikan karena merasa jabatannya setara Eselon II.",
      },
      contohTerpandu: {
        title: "Peta Bobot Domain 4 (17% IPS) & 3 Pengungkit Kewenangan Walidata (4.3.4)",
        stateAHint:
          "State A (Panduan Lengkap): Pahami rincian bobot Domain 4 (4.1 = 5,95%, 4.2 = 5,10%, 4.3 = 5,95%) dan bukti kelembagaan yang dinilai pada level Pemda.",
        stateBHint:
          "State B (Pelengkapan): Fokus pada titik rawan penurunan skor di 4.1.2, 4.1.4, 4.2.1 (mitigasi mutasi), 4.2.2 (8 komponen DAMA), dan 4.3.2 Forum SDI.",
        stateCHint:
          "State C (Referensi Cepat): Kunci tiga pengungkit mandat Walidata 4.3.4 (Perkada SDI, Forum SDI/e-Walidata SIPD-RI, dan Walidata Pendukung OPD).",
        keyPoints: [
          "Aspek 4.1 Profesionalitas (5,95% IPS): Mencakup transparansi (4.1.1), netralitas termasuk survei kepuasan pengguna, logo non-politik, & kebijakan tanggapan media negatif (4.1.2), SK Tim QA & evaluasi QA (4.1.3), serta kebijakan keamanan TI, audit keamanan data, & manajemen risiko konfidensialitas (4.1.4).",
          "Aspek 4.2 SDM Memadai & Kapabel (5,10% IPS): 4.2.1 memantau formasi JF Statistisi dan pemetaan staf terlatih aktif pasca-mutasi; 4.2.2 menilai kompetensi 8 komponen DAMA (arsitektur, pemodelan, database, integrasi, analitik, kualitas, keamanan, tata kelola data).",
          "Aspek 4.3 Pengorganisasian (5,95% IPS): SK Tim Kerja internal (4.3.1), 8 agenda Forum SDI & tindak lanjut (4.3.2), kolaborasi KISS dengan BPS (4.3.3), dan peran ganda Walidata 4.3.4 (memeriksa, menyebarluaskan di Portal SDI, dan membina Produsen Data).",
        ],
      },
      terapanLab: {
        title: "Memecahkan Kebuntuan Kewenangan Walidata Lintas Eselon II (4.3.4, M-02)",
        instruction:
          "Staf Diskominfo mengeluh tidak berani menolak berkas Excel rusak milik Dinas Pendidikan karena jabatan Kepala Dinas setara Eselon II. Pilih mekanisme tata kelola yang sah agar tugas verifikasi 4.3.4 berjalan tanpa konflik birokrasi:",
        embed: {
          kind: "quick-check",
          question: "Kombinasi mekanisme apa yang membuat Diskominfo sah dan efektif menjalankan 4.3.4?",
          options: [
            {
              id: "opt-a",
              label:
                "Mandat penolakan dalam Perkada SDI Kepala Daerah (JA-08), gerbang Forum SDI dan e-Walidata SIPD-RI sebelum masuk perencanaan, serta peran Walidata Pendukung di internal OPD.",
              isCorrect: true,
            },
            {
              id: "opt-b",
              label:
                "Staf Diskominfo diam-diam memperbaiki sendiri angka dan tabel Excel Dinas Pendidikan tanpa memberitahu OPD.",
              isCorrect: false,
            },
            {
              id: "opt-c",
              label:
                "Meloloskan seluruh file rusak ke Portal SDI agar tidak memicu perselisihan antar-kepala dinas.",
              isCorrect: false,
            },
          ],
          correctFeedback: {
            correctness_state: "correct",
            task_correction_ft:
              "Tepat: Perkada SDI (mandat Kepala Daerah), gerbang Forum SDI/e-Walidata SIPD-RI, dan kolaborasi dengan Walidata Pendukung OPD memungkinkan Walidata menolak berkas tidak layak sekaligus membina Produsen Data (4.3.4).",
            process_guidance_fp:
              "Gunakan Nota Pengembalian Verifikasi berbasis daftar periksa JA-06 dan ajukan penguatan Perkada SDI serta Coaching Clinic melalui paket JA-08 di Forum SDI.",
            self_regulation_fr:
              "Apakah Perkada SDI di daerah Anda sudah menuliskan secara tegas kewenangan Walidata mengembalikan data tidak standar?",
            validator_flag: "NO_FS_PRAISE",
          },
          incorrectFeedback: {
            correctness_state: "incorrect",
            task_correction_ft:
              "Belum tepat: memperbaiki angka OPD sepihak maupun meloloskan berkas rusak merusak akurasi SDI serta melanggar pemisahan tanggung jawab 4.3.4 (M-02).",
            process_guidance_fp:
              "Buka JA-08 dan bangun kesepakatan gerbang verifikasi di Forum SDI bersama Bappeda, Sekda, dan Walidata Pendukung OPD.",
            self_regulation_fr:
              "Periksa alur masuk data ke Portal SDI daerah Anda: di titik mana Walidata dapat menahan berkas sebelum tayang?",
            validator_flag: "NO_FS_PRAISE",
          },
        },
      },
      aksiJa: {
        jobAidCode: "JA-08",
        title: "Kunci Mandat Perkada SDI, Mutasi SDM, & Dukungan Forum SDI",
        checklistSteps: [
          "Pastikan Perkada SDI menegaskan tugas Walidata 4.3.4, peran Walidata Pendukung OPD, dan mekanisme serah terima mutasi JA-01.",
          "Petakan kebutuhan 8 komponen DAMA (4.2.2) dan usulan ABK JF Statistisi (4.2.1) bersama BKPSDM dan Bappeda.",
        ],
        archiveNameTemplate: "[NamaPemda]_06_TataKelola_Domain4",
      },
    },
    {
      unitId: "MOD-06-U2",
      unitNumber: 2,
      title: "Domain 5 (12% IPS) & Kurasi 2 Kegiatan N-2 (PerBPS 3/2022)",
      estMinutes: 10,
      sdiSubtask: "Tata Kelola 6.2: Pemanfaatan Data (Domain 5) & Pemilihan 2 Kegiatan N-2 (IP-07 Bagian 1)",
      activeRail: "metadata",
      epssCodes: ["5.1.1", "5.1.2", "5.1.3", "5.2.1", "5.3.1", "5.3.2"],
      glossaryTerms: [
        { termId: "GLOSS-01", term: "Satu Data Indonesia (SDI)" },
        { termId: "GLOSS-16", term: "Advanced Release Calendar (ARC)" },
      ],
      masalahNyata: {
        headline: "Memilih Survei Tahun Berjalan (t) Membuat 17 Indikator Domain 2 & 3 Kehilangan Eviden",
        narrative:
          "Menjelang pengisian SIMBATIK, TPI memilih satu survei yang baru berjalan pada tahun t karena dianggap proyek terbaru kepala daerah. Saat verifikasi TPB, kegiatan tahun t dinyatakan tidak sah karena belum tuntas diseminasi, sehingga 10 indikator Domain 2 dan 7 indikator Domain 3 kehilangan bukti pelaksanaan.",
      },
      contohTerpandu: {
        title: "Anatomi Domain 5 (12% IPS) & Aturan Emas Pemilihan 2 Kegiatan N-2",
        stateAHint:
          "State A (Panduan Lengkap): Pelajari aturan PerBPS 3/2022 (maksimal 2 kegiatan selesai dalam jendela N-2) serta pembedaan IPS < 2,60 vs >= 2,60.",
        stateBHint:
          "State B (Pelengkapan): Uji portofolio 3 kandidat kegiatan pada simulasi Part 1 di bawah dan amati dampak pilihan band skor IPS tahun lalu.",
        stateCHint:
          "State C (Referensi Cepat): Kunci 2 kegiatan dengan 8 indikator aspek tunggal terlengkap (44,73% bobot IPS) serta cek Domain 5 (5.1.1-5.3.2).",
        keyPoints: [
          "Anatomi Domain 5 (12% IPS): Pemanfaatan Statistik Dasar/Sektoral dalam RPJMD/RKPD/SAKIP (5.1.1-5.1.2), literasi plus layanan data berprosedur & survei kepuasan (5.1.3), ROMANTIK 5.2.1 (3,96% IPS), Renaksi SDI 6 unsur (5.3.1), dan rilis satu pintu Open/Restricted/Closed (5.3.2).",
          "Aturan Waktu N-2 (PerBPS 3/2022): Maksimal 2 kegiatan yang dipilih HARUS sudah selesai dilaksanakan pada rentang tahun t-2 atau t-1 sampai tahap diseminasi. Kegiatan yang baru direncanakan atau sedang berjalan pada tahun t gugur mutlak.",
          "Aturan Kontinuitas (< 2,60 vs >= 2,60): Pemda dengan IPS tahun lalu < 2,60 boleh mengajukan ulang judul yang sama pada pelaksanaan terbaru untuk membuktikan perbaikan proses; sedangkan Pemda >= 2,60 diarahkan memilih kegiatan baru untuk memperluas pembinaan OPD.",
        ],
      },
      terapanLab: {
        title: "Simulator Kurasi 2 Kegiatan N-2 (IP-07 Bagian 1)",
        instruction:
          "Periksa ketiga kandidat kegiatan OPD (tahun berjalan t, kompilasi stunting t-2, dan perdagangan t-1) lalu pilih tepat 2 kegiatan sah sesuai PerBPS 3/2022 dan rentang skor Pemda (< 2,60 vs >= 2,60).",
        embed: {
          kind: "simbatik-adjudicator-lab",
          initialPart: "n2",
        },
      },
      aksiJa: {
        jobAidCode: "JA-07",
        title: "Kunci Portofolio 2 Kegiatan N-2 Paling Siap Eviden",
        checklistSteps: [
          "Pastikan kedua kegiatan terpilih sudah selesai 100% sampai rilis di Portal SDI dan memiliki bukti pada 8 indikator aspek tunggal (44,73% IPS).",
          "Verifikasi kesesuaian judul terhadap aturan kontinuitas IPS tahun lalu (< 2,60 vs >= 2,60).",
        ],
        archiveNameTemplate: "[NamaPemda]_06_Kurasi_N2_SIMBATIK",
      },
    },
    {
      unitId: "MOD-06-U3",
      unitNumber: 3,
      title: "Adjudikasi Eviden SIMBATIK (Gate A/B/C) & Persiapan Interviu TPB (IP-07)",
      estMinutes: 12,
      sdiSubtask: "Tata Kelola 6.3: Hakim Eviden Level 1..5 & Kartu Pertahanan Interviu TPB (IP-07 Bagian 2-3)",
      activeRail: "quality",
      epssCodes: ["2.2.1", "4.2.1", "4.3.2", "4.3.4", "5.2.1", "5.3.3"],
      glossaryTerms: [
        { termId: "GLOSS-07", term: "Walidata" },
        { termId: "GLOSS-14", term: "ROMANTIK" },
      ],
      masalahNyata: {
        headline: "Inflasi Klaim Level 4-5 di SIMBATIK Runtuh Saat Pleno TPK dan Verifikasi TPB",
        narrative:
          "Banyak TPI menganggap ketersediaan Perkada umum atau rapat koordinasi sambil lalu sudah cukup untuk mengklaim Level 4 (M-13). Akibatnya, saat TPB memeriksa berkas dukung 2.2.1, 4.2.1, 5.2.1, dan 5.3.3 secara berantai, skor mandiri Pemda turun drastis.",
      },
      contohTerpandu: {
        title: "Uji 3-Lapis Gerbang TPB: Gate A (Aturan), Gate B (Implementasi), Gate C (Reviu & Pemutakhiran)",
        stateAHint:
          "State A (Panduan Lengkap): Periksa setiap berkas dukung secara berurutan melalui Gate A (syarat Level 3), Gate B (pelaksanaan nyata), dan Gate C (reviu tahunan Level 4 + tindak lanjut Level 5).",
        stateBHint:
          "State B (Pelengkapan): Uji 4 klaim Pemda (2.2.1, 4.2.1, 5.2.1, 5.3.3) pada tab Audit Klaim Eviden, lalu latih jawaban panel pada tab Kartu Interviu TPB.",
        stateCHint:
          "State C (Referensi Cepat): Terapkan aturan tegas minimal 1 (satu) kali dalam setahun untuk Domain 2 Level 4, bukti berantai 3 langkah 5.2.1, dan anti-downgrade M-13.",
        keyPoints: [
          "Gate A (Aturan Lintas Instansi - Lantai Level 3): Perkada/SOP baku harus berlaku seragam bagi seluruh Produsen Data/Walidata, bukan surat sektoral satu bidang saja.",
          "Gate B (Implementasi Nyata): Harus terlihat pada 2 kegiatan N-2 terpilih, termasuk mitigasi mutasi SDM (4.2.1), bukti 3-langkah terbit+kode+serah hasil ROMANTIK (5.2.1), serta seluruh 5 syarat kumulatif Big Data (5.3.3).",
          "Gate C (Reviu Tahunan & Pemutakhiran): Level 4 mewajibkan Berita Acara + Daftar Hadir + Notulen reviu (minimal 1 (satu) kali dalam setahun di Domain 2), dan Level 5 menuntut bukti tindak lanjut/revisi nyata dari evaluasi tersebut.",
        ],
      },
      terapanLab: {
        title: "Simulator Audit Klaim Eviden & Kartu Interviu TPB (IP-07 Bagian 2 & 3)",
        instruction:
          "Pilih tiap berkas klaim Pemda (2.2.1, 4.2.1, 5.2.1, 5.3.3), evaluasi tiga berkas bukti melalui Gate A, Gate B, dan Gate C, tentukan prediksi skor TPB (Level 1-5), lalu latih pembelaan pada tab Kartu Interviu TPB.",
        embed: {
          kind: "simbatik-adjudicator-lab",
          initialPart: "eviden",
        },
      },
      aksiJa: {
        jobAidCode: "JA-07",
        title: "Jalankan Audit Pra-Unggah 1 Jam Empat Minggu Sebelum Tutup SIMBATIK",
        checklistSteps: [
          "Periksa setiap klaim Level 3-5 terhadap 3 gerbang (Aturan, Implementasi, Reviu minimal 1 (satu) kali dalam setahun + Tindak Lanjut).",
          "Siapkan juru bicara TPI dan Walidata dengan paket bukti Forum SDI (4.3.2), Nota Pengembalian Verifikasi (4.3.4), dan kejujuran skor (M-13).",
        ],
        archiveNameTemplate: "[NamaPemda]_06_PraAudit_SIMBATIK_TPB",
      },
    },
    {
      unitId: "MOD-06-U4",
      unitNumber: 4,
      title: "Audit Mandiri TPI & Diskominfo: Kasus Kabupaten Q (CASE-06)",
      estMinutes: 12,
      sdiSubtask: "Tata Kelola 6.4: Audit Mandiri Penuh Pra-TPB (CASE-06)",
      activeRail: "both",
      epssCodes: ["2.2.1", "3.1.2", "4.2.1", "4.3.2", "4.3.4", "5.2.1", "5.3.3"],
      glossaryTerms: [
        { termId: "GLOSS-07", term: "Walidata" },
        { termId: "GLOSS-14", term: "ROMANTIK" },
      ],
      masalahNyata: {
        headline: "Kabupaten Q (IPS 2,18) Menumpuk 5 Klaim Rapuh Menjelang Wawancara TPB",
        narrative:
          "Kabupaten Q meraih IPS 2,18 tahun lalu dan berharap menembus 2,60 tahun ini. Dalam paket draf SIMBATIK ditemukan survei tahun t berjalan, 2.2.1 Level 4 tanpa BA tahunan, 4.2.1 Level 4 dengan 8 dari 12 staf telah mutasi, draf ROMANTIK tanpa surat terbit (5.2.1), dan dasbor scraping cabai internal (5.3.3).",
      },
      contohTerpandu: {
        title: "Audit Mandiri State C Tanpa Petunjuk Awal (CASE-06)",
        stateAHint:
          "State A (Panduan Lengkap): Petakan kelima klaim Kabupaten Q satu per satu ke aturan N-2, Domain 2 tahunan, SDM mutasi, ROMANTIK, dan 5 syarat Big Data.",
        stateBHint:
          "State B (Pelengkapan): Tandai seluruh butir pelanggaran nyata dan pisahkan dari pengalih 6.4 yang bukan fokus kasus ini.",
        stateCHint:
          "State C (Referensi Cepat): Rangkum nota perbaikan cepat TPI sebelum batas penutupan unggah SIMBATIK.",
        keyPoints: [
          "Audit Lengkap 5 Item: (1) Ganti survei tahun t dengan kegiatan tuntas N-2; (2) Gelar rapat evaluasi akurasi 2.2.1 dengan Berita Acara atau klaim Level 3; (3) Mutakhirkan daftar SDM aktif pasca-mutasi 4.2.1 + usulkan ABK JF Statistisi.",
          "Lengkapi Rantai 5.2.1 & 5.3.3: (4) Pastikan surat terbit, kode terpasang, dan bukti serah hasil BPS pada 5.2.1; (5) Prioritaskan 71% indikator inti D1-D3 atau lengkapi 5 syarat kumulatif 5.3.3.",
          "Sinergi Lintas Peran (JA-07 + JA-08): TPI, Walidata Diskominfo, dan Bappeda menyelaraskan paket eviden minimal 4 minggu sebelum batas SIMBATIK.",
        ],
      },
      terapanLab: {
        title: "Papan Audit Mandiri TPI & Diskominfo (CaseWorkbench CASE-06)",
        instruction:
          "Tanpa petunjuk awal, pilih seluruh pelanggaran klaim SIMBATIK pada berkas Kabupaten Q (N-2, 2.2.1, 4.2.1, 5.2.1, dan 5.3.3), lalu susun langkah perbaikan cepat sebelum interviu TPB.",
        embed: {
          kind: "case-workbench",
          caseId: "CASE-06",
        },
      },
      aksiJa: {
        jobAidCode: "JA-07",
        title: "Terbitkan Nota Audit Pra-Unggah & Ringkasan Pimpinan (JA-08)",
        checklistSteps: [
          "Kunci daftar perbaikan cepat 2 kegiatan N-2 dan 10 indikator Domain 4 bersama Walidata Pendukung seluruh OPD.",
          "Serahkan paket JA-08 kepada Sekda/Bappeda menjelang Forum SDI guna mengunci dukungan Perkada, mutasi, dan Coaching Clinic BPS.",
        ],
        archiveNameTemplate: "[NamaPemda]_06_Nota_Audit_PraTPB",
      },
    },
  ],
};

export const STAGE_5_6_MODULES: Readonly<Record<string, Stage56ModuleDefinition>> = {
  "MOD-05": MOD_05_DEFINITION,
  "MOD-06": MOD_06_DEFINITION,
};

export function getStage56Module(
  moduleId: string,
): Stage56ModuleDefinition | undefined {
  return STAGE_5_6_MODULES[moduleId];
}

// Validate all embedded quick-check FeedbackPayloads at module load.
for (const mod of Object.values(STAGE_5_6_MODULES)) {
  for (const unit of mod.units) {
    if (unit.terapanLab.embed.kind === "quick-check") {
      assertValidFeedbackPayload(unit.terapanLab.embed.correctFeedback);
      assertValidFeedbackPayload(unit.terapanLab.embed.incorrectFeedback);
    }
  }
}
