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
  title: "Cabang Survei Lapangan & Pemanfaatan Data Modern",
  subtitle:
    "Kapan wajib mengajukan rekomendasi survei, cara menyusun daftar populasi acak, hitung jumlah responden dan batas ketelitian angka, pisahkan rekap rutin dari survei, serta 5 syarat memakai data modern.",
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
      title: "Izin Survei Resmi, Daftar Populasi, & Pemilihan Responden Acak",
      estMinutes: 10,
      sdiSubtask: "Cabang Survei: Pengajuan Rekomendasi Survei & Rancangan Daftar Populasi",
      activeRail: "metadata",
      epssCodes: ["3.1.2", "5.2.1"],
      glossaryTerms: [
        { termId: "GLOSS-14", term: "ROMANTIK" },
        { termId: "GLOSS-15", term: "INDAH" },
      ],
      visualCue: {
        kind: "before-after",
        title: "Survei Omzet UMKM: Wawancara di Loket vs Daftar Populasi & Izin Resmi",
        beforeLabel: "Cara Bermasalah",
        afterLabel: "Cara Rapi & Sah",
        beforeItems: [
          {
            label: "Izin Survei",
            value: "Langsung turun ke pasar tanpa mendaftar ke ROMANTIK",
            issueNote: "Survei lapangan tanpa rekomendasi resmi melanggar aturan statistik nasional.",
          },
          {
            label: "Daftar Responden",
            value: "Tanya 50 pedagang yang kebetulan datang ke loket dinas",
            issueNote: "Pedagang di nagari jauh tidak punya peluang terpilih sama sekali.",
          },
          {
            label: "Klaim Hasil",
            value: "Menyatakan angka 50 orang mewakili seluruh 2.400 UMKM kabupaten",
            issueNote: "Rata-rata meleset karena tidak memakai penarikan acak terukur.",
          },
        ],
        afterItems: [
          {
            label: "Izin Survei",
            value: "Cek portal INDAH dulu lalu ajukan rekomendasi ROMANTIK",
            benefitNote: "Nomor rekomendasi terbit resmi dan tercantum di kuesioner.",
          },
          {
            label: "Daftar Populasi",
            value: "Gunakan direktori resmi 2.400 UMKM aktif atau peta blok wilayah",
            benefitNote: "Seluruh wilayah di Solok Selatan terwakili dengan jelas.",
          },
          {
            label: "Cara Pilih",
            value: "Tarik responden secara acak terukur (SRS, Sistematis, atau PPS)",
            benefitNote: "Batas kesalahan sampel dapat dihitung dan hasil sah mewakili kabupaten.",
          },
        ],
        panduNote:
          "Setiap survei lapangan OPD wajib mengantongi rekomendasi ROMANTIK dan menarik responden secara acak dari daftar populasi resmi.",
      },
      coachReference: {
        epssIndicators: ["3.1.2", "5.2.1", "3.1.1"],
        coachNote:
          "Pembina mendampingi kewajiban hukum ROMANTIK PP 51/1999 Ps. 26 (EPSS 5.2.1, bobot 3,96% IPS), cek duplikasi di INDAH (3.1.1), pemutakhiran List/Area Frame (3.1.2), dan pemisahan rancangan probabilistik vs non-probabilistik (Modul 3 Tabel 6, cegah M-04).",
      },
      masalahNyata: {
        headline: "Survei Omzet UMKM di Loket Dinas Tanpa Izin Survei dan Daftar Populasi",
        narrative:
          "Dinas Koperasi dan UMKM Solok Selatan hendak menaksir rata-rata omzet bulanan dari 2.400 UMKM terdaftar karena izin usaha tidak mencatat nilai omzet. Staf mewawancarai 50 pedagang yang kebetulan datang ke loket dinas tanpa mendaftar ke ROMANTIK, lalu mengklaim angkanya mewakili seluruh kabupaten.",
      },
      contohTerpandu: {
        title: "Tiga Aturan Wajib Saat OPD Menjalankan Survei Sampel",
        stateAHint:
          "Bandingkan kolom Bermasalah dan Rapi pada kartu di atas: periksa mengapa wawancara di loket dinas tidak sah mewakili seluruh kabupaten.",
        stateBHint:
          "Pastikan survei memiliki daftar populasi lengkap dan memakai metode pemilihan acak sebelum kuesioner dicetak.",
        stateCHint:
          "Verifikasi surat rekomendasi ROMANTIK, kecukupan daftar populasi, dan kesiapan serah hasil ke BPS sebelum pencacahan.",
        keyPoints: [
          "Wajib Izin ROMANTIK (PP 51/1999 Pasal 26): Ajukan pendaftaran melalui romantik.web.bps.go.id sebelum turun lapangan, tunggu Surat Rekomendasi BPS, cantumkan nomornya di kuesioner, dan serahkan hasil kegiatan ke BPS.",
          "Daftar Populasi Mutakhir: Siapkan daftar lengkap seluruh unit sasaran (misal direktori 2.400 UMKM aktif) atau peta blok sensus; daftar yang bolong membuat sebagian kecamatan terlewat.",
          "Acak Terukur vs Asal Temui: Hanya cara acak terukur (SRS, Sistematis, atau PPS) yang sah menghitung batas kesalahan dan mewakili kabupaten; wawancara kebetulan di loket atau grup pesan hanya gambaran sementara.",
        ],
      },
      terapanLab: {
        title: "Pilah Langkah Sah Sebelum Turun Lapangan Survei Wisatawan",
        instruction:
          "Staf berencana mewawancarai 200 pengunjung pertama di pintu gerbang objek wisata hari Minggu agar tidak perlu menyusun daftar populasi. Pasangkan tiga temuan rencana tersebut ke kelompok langkah yang tepat.",
        embed: {
          kind: "mini-role-sort",
          sortSpec: {
            kind: "mini-role-sort",
            title: "Kelompokkan Langkah Survei yang Sah vs Keliru",
            prompt:
              "Pilih kelompok yang paling sesuai untuk setiap rencana kegiatan survei OPD berikut.",
            buckets: [
              {
                id: "wajib-romantik-acak",
                label: "Wajib Izin & Sampel Acak",
                hint: "Syarat hukum dan pemilihan responden terukur untuk survei kabupaten",
              },
              {
                id: "cek-daftar-populasi",
                label: "Susun Daftar Populasi Resmi",
                hint: "Cek data yang sudah ada di INDAH lalu lengkapi daftar unit sasaran",
              },
              {
                id: "tidak-sah-generalisasi",
                label: "Tidak Sah Mewakili Kabupaten",
                hint: "Pemilihan asal temui di satu waktu tidak bisa diklaim untuk satu tahun",
              },
            ],
            items: [
              {
                id: "item-1",
                text: "Wawancara 200 pengunjung pertama di gerbang wisata hari Minggu lalu mengklaim hasil berlaku setahun penuh",
                correctBucketId: "tidak-sah-generalisasi",
                wrongHint:
                  "Memilih orang yang kebetulan lewat di hari Minggu bukan cara acak dan tidak punya peluang terpilih yang terukur, sehingga tidak sah diklaim mewakili setahun.",
              },
              {
                id: "item-2",
                text: "Mengecek portal INDAH terlebih dahulu lalu mendaftarkan rancangan survei APBD ke ROMANTIK sebelum lapangan",
                correctBucketId: "wajib-romantik-acak",
                wrongHint:
                  "Setiap survei instansi termasuk yang didanai APBD tetap wajib mengecek INDAH dan mengajukan rekomendasi ROMANTIK sebelum turun lapangan.",
              },
              {
                id: "item-3",
                text: "Menyiapkan daftar seluruh pengelola objek wisata aktif dan menjadwalkan kunjungan acak hari kerja serta akhir pekan",
                correctBucketId: "cek-daftar-populasi",
                wrongHint:
                  "Daftar unit sasaran resmi dan jadwal seimbang hari kerja-akhir pekan memastikan populasi terwakili tanpa bias hari libur.",
              },
            ],
            solvedFeedback:
              "Tepat: cek INDAH dan ajukan rekomendasi ROMANTIK sebelum lapangan, bangun daftar populasi resmi, dan hindari klaim kabupaten dari wawancara kebetulan.",
          },
        },
      },
      aksiJa: {
        jobAidCode: "JA-01",
        title: "Siapkan Daftar Populasi & Pengajuan Rekomendasi Survei",
        checklistSteps: [
          "Periksa portal INDAH terlebih dahulu agar kegiatan survei dinas tidak mengulang data yang sudah dirilis BPS.",
          "Susun daftar populasi resmi, tetapkan cara pemilihan acak, dan ajukan rekomendasi ROMANTIK minimal 3 sampai 4 minggu sebelum turun lapangan.",
        ],
        archiveNameTemplate: "[NamaOPD]_05_Rancangan_Sampel_ROMANTIK",
      },
    },
    {
      unitId: "MOD-05-U2",
      unitNumber: 2,
      title: "Hitung Jumlah Sampel, Kuesioner Jelas, Penimbang, & Batas Ketelitian",
      estMinutes: 12,
      sdiSubtask: "Cabang Survei: Hitung Sampel Yamane, Kuesioner Bebas Bias, Penimbang & RSE",
      activeRail: "quality",
      epssCodes: ["2.2.1", "3.1.3", "3.2.1", "3.3.1"],
      glossaryTerms: [
        { termId: "GLOSS-03", term: "Metadata Statistik" },
        { termId: "GLOSS-12", term: "Quality Gates (QG)" },
      ],
      visualCue: {
        kind: "live-rule-toggle",
        title: "Lihat Efek Perhitungan Sampel & Pelaporan Ketelitian Angka",
        prompt:
          "Nyalakan dua aturan mutu survei pada contoh Survei UMKM (2.400 usaha) untuk melihat dampaknya pada keandalan angka.",
        rules: [
          {
            id: "hitung-yamane",
            label: "Hitung jumlah sampel dengan rumus Yamane + cadangan non-respons",
            defaultOn: false,
          },
          {
            id: "lapor-penimbang-rse",
            label: "Gunakan bobot penimbang & uji batas ketelitian RSE <= 25%",
            defaultOn: false,
          },
        ],
        states: [
          {
            activeRuleIds: [],
            headline: "Jumlah Responden Asal Tebak & Angka Kecamatan Meleset",
            metricLabel: "Keandalan Estimasi",
            metricValue: "RSE > 50% (Tidak Andal)",
            status: "bermasalah",
            consequence:
              "Tiga kecamatan kekurangan responden dan rata-rata dihitung langsung tanpa bobot sehingga angka tidak bisa dipertanggungjawabkan.",
          },
          {
            activeRuleIds: ["hitung-yamane"],
            headline: "Jumlah Sampel Cukup, Tetapi Estimasi Belum Ditimbang",
            metricLabel: "Keandalan Estimasi",
            metricValue: "382 responden siap, ketelitian belum teruji",
            status: "perlu-perbaikan",
            consequence:
              "Jumlah sampel sudah memperhitungkan cadangan 10% yang menolak wawancara, namun tanpa bobot penimbang dan catatan RSE pembaca tidak tahu seberapa teliti hasilnya.",
          },
          {
            activeRuleIds: ["lapor-penimbang-rse"],
            headline: "Ketelitian Diuji, Tetapi Sampel Lapangan Terlanjur Kurang",
            metricLabel: "Keandalan Estimasi",
            metricValue: "25% < RSE <= 50% (Hati-hati)",
            status: "perlu-perbaikan",
            consequence:
              "Uji RSE berhasil memperingatkan variasi yang lebar, tetapi ukuran sampel yang ditebak sejak awal memaksa angka kecamatan harus digabung.",
          },
          {
            activeRuleIds: ["hitung-yamane", "lapor-penimbang-rse"],
            headline: "Sampel Terukur & Batas Ketelitian Terbuka di Metadata",
            metricLabel: "Keandalan Estimasi",
            metricValue: "RSE <= 25% (Aman / Andal)",
            status: "rapi",
            consequence:
              "Rumus Yamane menghasilkan 382 unit sampel, bobot penimbang menjaga keterwakilan tiap wilayah, dan nilai SE serta RSE dicatat jujur di metadata kegiatan.",
          },
        ],
        fallbackConsequence:
          "Gabungkan perhitungan jumlah sampel sebelum turun lapangan dan pelaporan bobot serta RSE saat hasil diterbitkan.",
      },
      coachReference: {
        epssIndicators: ["2.2.1", "3.1.3", "3.2.1", "3.3.1", "3.3.3"],
        coachNote:
          "Pembina mendampingi formula Yamane (1967) n0 = N/(1+N*e^2) + antisipasi non-respons, 6 aturan desain kuesioner + pilot test (3.1.3/3.3.1/3.3.3), penghitungan penimbang w=1/f, dan klasifikasi RSE (<=25% Aman, 25-50% Hati-hati, >50% Tidak Andal) di MS-Keg untuk EPSS 2.2.1.",
      },
      masalahNyata: {
        headline: "Jumlah Sampel Asal Tebak, Pertanyaan Ganda, & Angka Kecamatan Tanpa Batas Ketelitian",
        narrative:
          "Tanpa menghitung ukuran sampel baku dan cadangan responden yang menolak diwawancara, survei UMKM kekurangan responden di tiga kecamatan. Pertanyaan kuesioner menggabungkan dua hal sekaligus tanpa batas waktu yang jelas, dan staf langsung merata-ratakan hasil mentah tanpa penimbang maupun catatan ketelitian (SE dan RSE).",
      },
      contohTerpandu: {
        title: "Rumus Sampel Yamane, 6 Aturan Pertanyaan Kuesioner, & Batas Ketelitian RSE",
        stateAHint:
          "Nyalakan dua sakelar aturan pada simulasi di atas, lalu uji angka UMKM (2.400 usaha, toleransi 5%, respons 90% menghasilkan 382 responden) pada kalkulator di bawah.",
        stateBHint:
          "Amati bagaimana perubahan batas toleransi kesalahan dan ukuran penyebaran memengaruhi status ketelitian: Aman, Hati-hati, atau Tidak Andal.",
        stateCHint:
          "Pastikan rumus sampel, catatan bobot penimbang, serta nilai SE, RSE, dan selang kepercayaan 95% terdokumentasi rapi pada metadata kegiatan.",
        keyPoints: [
          "Hitung Sampel Yamane (1967): Gunakan n0 = N / (1 + N * e^2) dengan batas kesalahan lazim 5% sampai 10%, lalu bagi perkiraan tingkat respons (misal 0,90) agar jumlah responden tetap cukup jika ada yang menolak.",
          "6 Aturan Pertanyaan Jelas & Uji Coba: Hindari pertanyaan ganda dalam satu kalimat, pertanyaan yang mengarahkan jawaban, kata sensitif tanpa pengantar netral, kalimat menekan, lupa batas waktu (misal sebulan terakhir), dan tanpa alur loncat; uji coba kuesioner dan latih petugas.",
          "Penimbang & Batas Ketelitian (RSE): Hitung RSE = (SE / perkiraan) x 100%. Nilai <= 25% berarti Aman (Andal), 25% sampai 50% berarti Hati-hati (beri catatan peringatan), dan > 50% berarti Tidak Andal (tahan rilis rincian atau gabungkan wilayah).",
        ],
      },
      terapanLab: {
        title: "Kalkulator Sampel Yamane & Pemeriksa Ketelitian RSE",
        instruction:
          "Uji contoh bawaan Survei UMKM (2.400 usaha) maupun angka kegiatan dinas Anda sendiri pada kalkulator di bawah ini untuk memastikan jumlah sampel dan keandalan angkanya.",
        embed: {
          kind: "survey-precision-lab",
          initialTab: "yamane-rse",
        },
      },
      aksiJa: {
        jobAidCode: "JA-03",
        title: "Catat Ukuran Sampel, Penimbang, & Ketelitian di Metadata Kegiatan",
        checklistSteps: [
          "Catat jumlah populasi sasaran, batas kesalahan yang dipilih, perkiraan tingkat respons, dan hasil hitungan sampel Yamane di dokumen rancangan.",
          "Laporkan nilai bobot penimbang, Standard Error (SE), RSE, dan selang kepercayaan 95% pada formulir Metadata Kegiatan di portal INDAH.",
        ],
        archiveNameTemplate: "[NamaOPD]_05_Yamane_Penimbang_RSE",
      },
    },
    {
      unitId: "MOD-05-U3",
      unitNumber: 3,
      title: "Kasus Gabungan Dinas Pertanian: Rekap Kios Pupuk & Survei Panen Padi",
      estMinutes: 12,
      sdiSubtask: "Cabang Survei: Memisahkan Aturan Rekap Rutin & Survei Lapangan",
      activeRail: "both",
      epssCodes: ["1.3.1", "2.2.1", "3.1.2", "3.1.3", "3.2.1", "3.3.1", "5.2.1"],
      glossaryTerms: [
        { termId: "GLOSS-10", term: "Kompilasi Produk Administrasi (Kompromin)" },
        { termId: "GLOSS-14", term: "ROMANTIK" },
      ],
      visualCue: {
        kind: "before-after",
        title: "Dua Kegiatan Dinas Pertanian: Campur Aduk vs Jalur Terpisah Rapi",
        beforeLabel: "Kondisi Bermasalah",
        afterLabel: "Perbaikan Jalur Gabungan",
        beforeItems: [
          {
            label: "Rekap Kios Pupuk",
            value: "Header 2 baris digabung, teks '14 ton', dan baris subtotal kuning",
            issueNote: "Gagal dibaca sistem Portal Satu Data saat diunggah.",
          },
          {
            label: "Survei 160 Petani",
            value: "Penyuluh pilih petani terdekat jalan raya tanpa izin ROMANTIK",
            issueNote: "Melanggar aturan survei dan hasilnya bias terhadap sawah jauh dari jalan.",
          },
          {
            label: "Hitungan Panen",
            value: "Langsung merata-ratakan angka mentah tanpa bobot dan tanpa nilai RSE",
            issueNote: "Angka produksi padi tidak diketahui batas ketelitiannya.",
          },
        ],
        afterItems: [
          {
            label: "Rekap Kios Pupuk",
            value: "Format memanjang 1 baris judul kolom, angka murni, bebas subtotal",
            benefitNote: "Rekap 42 kios langsung lolos portal dan dianjurkan daftar sukarela.",
          },
          {
            label: "Survei 160 Petani",
            value: "Cek data panen BPS di INDAH, ajukan ROMANTIK, pakai daftar RDKK resmi",
            benefitNote: "Setiap petani punya peluang terpilih yang terukur.",
          },
          {
            label: "Hitungan Panen",
            value: "Samakan konversi GKP/GKG, pakai bobot penimbang, dan lapor RSE",
            benefitNote: "Angka panen akurat dan batas ketelitian tercatat terbuka.",
          },
        ],
        panduNote:
          "Saat satu dinas menjalankan rekap administrasi dan survei sekaligus, pisahkan daftar periksa tabel rapi untuk rekap dari aturan sampel acak dan ROMANTIK untuk survei.",
      },
      coachReference: {
        epssIndicators: ["1.3.1", "2.2.1", "3.1.2", "3.1.3", "3.2.1", "3.3.1", "5.2.1"],
        coachNote:
          "Pembina memandu penyelesaian CASE-03 (State B 30% terisi): pemisahan kewajiban hukum ROMANTIK 5.2.1 (Survei wajib PP 51/1999 Ps. 26(2) vs Kompromin sukarela), perbaikan tabel rapi 1.3.1 kegiatan kios pupuk, List Frame RDKK/Simluhtan + Stratified Systematic Sampling (3.1.2), konversi GKP/GKG, bobot w_i=1/pi_i, serta SE/RSE (2.2.1).",
      },
      masalahNyata: {
        headline: "Dinas Pertanian Mencampur Aturan Rekap Kios Pupuk dengan Survei Petani Padi",
        narrative:
          "Dinas Pertanian menyusun rekap 42 kios pupuk dengan judul 2 baris yang digabung serta baris subtotal kuning. Pada bulan yang sama, penyuluh diminta mewawancarai 160 petani dekat jalan raya tanpa mendaftar ke ROMANTIK, tanpa daftar populasi kelompok tani, tanpa penimbang, dan tanpa menghitung batas ketelitian angka panen.",
      },
      contohTerpandu: {
        title: "Memilah Tugas Rekap Kios dan Survei Petani (Latihan Pelengkapan)",
        stateAHint:
          "Bandingkan kartu Sebelum dan Sesudah di atas untuk memisahkan langkah perbaikan berkas kios pupuk dari rancangan survei petani.",
        stateBHint:
          "Sebagian informasi awal (3.800 rumah tangga tani dan daftar 42 kios) sudah terisi; lengkapi 5 perbaikan pada papan kasus di bawah.",
        stateCHint:
          "Pastikan kewajiban hukum survei, pendaftaran sukarela rekap kios, kerapian tabel angka murni, daftar kelompok tani, serta bobot dan RSE semuanya terverifikasi.",
        keyPoints: [
          "Beda Aturan Izin Survei vs Rekap: Survei 160 petani berdana APBD tetap wajib mengantongi rekomendasi ROMANTIK (PP 51/1999 Pasal 26), sedangkan rekap rutin 42 kios sangat dianjurkan didaftarkan sukarela untuk mendapat pendampingan.",
          "Rapikan Berkas Rekap Kios: Hapus sel digabung dan baris subtotal kuning, pisahkan teks satuan dari angka, dan ubah tabel menjadi susunan memanjang satu baris judul kolom.",
          "Perbaiki Survei Petani: Cek data panen BPS di INDAH dulu, hentikan memilih petani pinggir jalan, susun daftar resmi dari RDKK/Simluhtan dengan pemilihan acak berstrata, samakan hitungan GKP/GKG, pakai bobot penimbang, serta laporkan SE dan RSE.",
        ],
      },
      terapanLab: {
        title: "Papan Latihan Kasus Gabungan Dinas Pertanian",
        instruction:
          "Tinjau cuplikan berkas Dinas Pertanian di bawah ini lalu lengkapi seluruh 5 perbaikan agar rekap kios dan survei panen berjalan sesuai standar.",
        embed: {
          kind: "case-workbench",
          caseId: "CASE-03",
        },
      },
      aksiJa: {
        jobAidCode: "JA-01",
        title: "Pisahkan Daftar Periksa Rekap Rutin vs Survei di OPD",
        checklistSteps: [
          "Tandai sejak awal kegiatan mana yang murni rekap administrasi dan mana yang turun lapangan mengambil sampel.",
          "Pastikan setiap kegiatan survei mengecek data BPS di portal INDAH terlebih dahulu sebelum mengajukan ROMANTIK.",
        ],
        archiveNameTemplate: "[NamaOPD]_05_Audit_Gabungan_Distan",
      },
    },
    {
      unitId: "MOD-05-U4",
      unitNumber: 4,
      title: "Memanfaatkan Data Modern (Big Data): 5 Syarat Mutlak Sebelum Klaim",
      estMinutes: 10,
      sdiSubtask: "Cabang Survei: Uji Kesiapan 5 Syarat Resmi Pemanfaatan Data Modern",
      activeRail: "quality",
      epssCodes: ["5.3.3"],
      glossaryTerms: [
        { termId: "GLOSS-01", term: "Satu Data Indonesia (SDI)" },
        { termId: "GLOSS-12", term: "Quality Gates (QG)" },
      ],
      visualCue: {
        kind: "live-rule-toggle",
        title: "Simulasi Kesiapan Memakai Sumber Data Modern (Big Data)",
        prompt:
          "Uji apakah dasbor komentar media sosial atau pemantauan harga pasar daring sudah layak diklaim matang atau baru sebatas uji coba internal.",
        rules: [
          {
            id: "sk-sop-tim",
            label: "Ada kebijakan resmi Pemda, SOP metodologi tertulis, dan SK tim khusus",
            defaultOn: false,
          },
          {
            id: "qa-dan-rilis",
            label: "Ada laporan uji bias platform (QA) dan keluaran terbuka plus reviu berkala",
            defaultOn: false,
          },
        ],
        states: [
          {
            activeRuleIds: [],
            headline: "Sekadar Dasbor Vendor Gratis: Ditolak Saat Verifikasi",
            metricLabel: "Kesiapan Data Modern",
            metricValue: "Belum layak klaim Level 3 ke atas",
            status: "bermasalah",
            consequence:
              "Tangkapan layar dasbor media sosial tanpa aturan, tanpa tim khusus, dan tanpa pemeriksaan bias hanya dinilai tahap awal (Level 1 sampai 2).",
          },
          {
            activeRuleIds: ["sk-sop-tim"],
            headline: "Dokumen Dasar Ada, Tetapi Belum Teruji dan Belum Dirilis",
            metricLabel: "Kesiapan Data Modern",
            metricValue: "3 dari 5 syarat terpenuhi",
            status: "perlu-perbaikan",
            consequence:
              "Kebijakan, SOP, dan tim sudah disahkan, namun tanpa laporan uji bias pengguna internet dan rilis publik yang direviu berkala, skor tetap tertahan.",
          },
          {
            activeRuleIds: ["qa-dan-rilis"],
            headline: "Keluaran Ada, Tetapi Payung Kebijakan & Tim Belum Sah",
            metricLabel: "Kesiapan Data Modern",
            metricValue: "2 dari 5 syarat terpenuhi",
            status: "perlu-perbaikan",
            consequence:
              "Produk statistik dan uji QA sudah dibuat staf, namun belum mengikat karena belum ada kebijakan resmi Pemda, SOP baku, dan tim pengelola.",
          },
          {
            activeRuleIds: ["sk-sop-tim", "qa-dan-rilis"],
            headline: "Seluruh 5 Syarat Kumulatif Terpenuhi Lengkap",
            metricLabel: "Kesiapan Data Modern",
            metricValue: "5 dari 5 syarat lengkap",
            status: "rapi",
            consequence:
              "Kebijakan resmi, SOP metodologi, tim khusus, laporan penjaminan kualitas bias, dan rilis publik disertai evaluasi berkala siap diverifikasi.",
          },
        ],
        fallbackConsequence:
          "Semua 5 syarat harus dipenuhi sekaligus; jika belum lengkap, prioritaskan dulu kerapian data rutin OPD.",
      },
      coachReference: {
        epssIndicators: ["5.3.3"],
        coachNote:
          "Pembina mendampingi evaluasi 5 syarat kumulatif EPSS 5.3.3 (Modul 5 Bab 4.3.3): (1) Kebijakan resmi, (2) SOP/pedoman metodologi, (3) Unit/tim khusus, (4) Laporan QA atas bias representasi platform, (5) Produk statistik publik + reviu berkala. Ingatkan prioritas anggaran Pemda pada 71% indikator inti Domain 1-3 sebelum klaim 5.3.3.",
      },
      masalahNyata: {
        headline: "Klaim Tinggi Pemanfaatan Big Data Bermodal Tangkapan Layar Dasbor Media Sosial",
        narrative:
          "Saat pengisian penilaian mandiri, sebuah dinas mengklaim capaian tinggi pada pemanfaatan data modern hanya dengan melampirkan tangkapan layar dasbor sentimen komentar warga buatan vendor gratis dan foto rapat peluncuran. Padahal belum ada aturan resmi Pemda, belum ada SOP pengolahan, belum ada tim khusus, dan tidak pernah ada pemeriksaan bias pengguna media sosial.",
      },
      contohTerpandu: {
        title: "Lima Syarat Kumulatif Pemanfaatan Big Data & Prioritas Kerja Pemda",
        stateAHint:
          "Nyalakan dua sakelar kesiapan pada kartu di atas untuk melihat mengapa kurang satu syarat saja menahan nilai di tingkat awal.",
        stateBHint:
          "Gunakan daftar periksa 5 syarat pada simulator di bawah ini untuk melihat seberapa banyak bukti nyata yang sudah dimiliki instansi.",
        stateCHint:
          "Bandingkan tenaga dan anggaran yang dibutuhkan untuk melengkapi 5 syarat data modern dengan pengamanan mutu data rutin OPD terlebih dahulu.",
        keyPoints: [
          "5 Syarat Wajib Sekaligus: (1) Kebijakan resmi Pemda pemanfaatan Big Data, (2) SOP atau pedoman teknis metodologi, (3) Unit atau tim khusus pengelola, (4) Laporan evaluasi dan penjaminan kualitas (QA) atas bias platform, serta (5) Produk statistik terbuka untuk publik disertai reviu berkala dan tindak lanjut.",
          "Waspadai Bias Pengguna Internet: Komentar media sosial atau data toko daring hanya merekam pengguna aplikasi yang aktif, bukan seluruh warga Solok Selatan, sehingga wajib ada uji kualitas tertulis.",
          "Dahulukan Fondasi Data Rutin: Jika kelima syarat belum terpenuhi utuh, lebih bijak membenahi standar data, metadata, tabel rapi, dan kelengkapan data rutin dinas terlebih dahulu sebelum mengklaim kematangan data modern.",
        ],
      },
      terapanLab: {
        title: "Pemeriksa 5 Syarat Kesiapan Big Data",
        instruction:
          "Centang bukti yang benar-benar dimiliki dinas pada panel di bawah ini untuk menguji apakah klaim pemanfaatan data modern sudah layak diajukan atau masih tertahan.",
        embed: {
          kind: "survey-precision-lab",
          initialTab: "bigdata",
        },
      },
      aksiJa: {
        jobAidCode: "JA-07",
        title: "Cek Kelengkapan 5 Syarat Data Modern Sebelum Pengajuan Nilai",
        checklistSteps: [
          "Cocokkan inisiatif pemanfaatan data modern di dinas dengan seluruh 5 syarat wajib secara jujur.",
          "Bila belum seluruhnya sah dan belum punya laporan uji bias tertulis, jangan paksakan klaim tinggi di aplikasi penilaian.",
        ],
        archiveNameTemplate: "[NamaOPD]_05_Audit_BigData",
      },
    },
  ],
};

export const MOD_06_DEFINITION: Stage56ModuleDefinition = {
  moduleId: "MOD-06",
  title: "Tata Kelola Walidata, Pemilihan Kegiatan Unggulan, & Audit Bukti Dukung",
  subtitle:
    "Kewenangan Walidata dan pengelolaan SDM pasca-mutasi, syarat memilih 2 kegiatan unggulan dua tahun terakhir, pemeriksaan 3 lapis bukti dukung agar nilai tidak anjlok saat evaluasi, serta persiapan wawancara tim penilai.",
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
      title: "Mandat Walidata Diskominfo, Kesiapan SDM, & Pelacakan Mutasi",
      estMinutes: 10,
      sdiSubtask: "Tata Kelola: Peran Walidata, Forum Satu Data, & Pengelolaan SDM",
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
      visualCue: {
        kind: "before-after",
        title: "Mengawal Mutu Lintas OPD: Ragu Menolak Berkas vs Mandat Resmi",
        beforeLabel: "Kebuntuan Lapangan",
        afterLabel: "Tata Kelola Berjalan",
        beforeItems: [
          {
            label: "Sikap Walidata",
            value: "Ragu menolak Excel rusak dinas lain karena segan jabatan setara",
            issueNote: "Berkas bermasalah lolos ke portal atau diedit diam-diam oleh Diskominfo.",
          },
          {
            label: "Staf Terlatih",
            value: "Pakai sertifikat pelatihan 3 tahun lalu milik pegawai yang sudah pindah",
            issueNote: "Dinilai tidak punya kapasitas aktif karena tanpa pelacakan mutasi.",
          },
          {
            label: "Kelembagaan",
            value: "Belum ada survei kepuasan pengguna dan audit keamanan data",
            issueNote: "Klaim nilai tinggi gugur seketika saat diperiksa bukti fisiknya.",
          },
        ],
        afterItems: [
          {
            label: "Mandat Resmi",
            value: "Perkada Satu Data memberi wewenang mengembalikan berkas tidak baku",
            benefitNote: "Diskominfo mengembalikan berkas ke Walidata Pendukung OPD plus pembinaan.",
          },
          {
            label: "Kelola SDM",
            value: "Catat serah terima saat mutasi, petakan 8 keahlian data, usul JF Statistisi",
            benefitNote: "Kapasitas pengolahan data di setiap dinas tetap terjaga saat staf berganti.",
          },
          {
            label: "Layanan & Aman",
            value: "Pasang form kepuasan pengguna, SK Tim QA, dan pemeriksaan keamanan TI",
            benefitNote: "Bukti kelembagaan Pemda lengkap dan sah dipertahankan.",
          },
        ],
        panduNote:
          "Kewenangan Walidata bersumber dari Perkada Satu Data dan keputusan Forum Satu Data, bukan kedudukan jabatan pribadi.",
      },
      coachReference: {
        epssIndicators: [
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
        coachNote:
          "Pembina menjelaskan anatomi Domain 4 (bobot 17% IPS: 4.1=5,95%, 4.2=5,10%, 4.3=5,95%), pencegahan downgrade 4.1.2/4.1.3/4.1.4/4.2.1 (mutasi & ABK JF Statistisi)/4.2.2 (8 komponen DAMA)/4.3.2 (8 agenda Forum SDI), serta 3 pengungkit mandat Walidata 4.3.4 (Perkada SDI, Forum SDI/e-Walidata SIPD-RI, Walidata Pendukung OPD; cegah M-02).",
      },
      masalahNyata: {
        headline: "Nilai Kelembagaan Anjlok & Staf Diskominfo Ragu Menolak Berkas Rusak OPD Lain",
        narrative:
          "Pemda mengklaim nilai tinggi pada kesiapan kelembagaan, padahal belum memiliki survei kepuasan pengguna, SK Tim penjamin mutu, audit keamanan sistem, maupun daftar staf aktif pasca-mutasi. Di sisi lain, staf Diskominfo ragu mengembalikan tabel Excel rusak milik Dinas Pendidikan karena segan dengan kepala dinas yang setara Eselon II.",
      },
      contohTerpandu: {
        title: "Tiga Pilar Kelembagaan Pemda & Tiga Pengungkit Kewenangan Walidata",
        stateAHint:
          "Bandingkan kolom Kebuntuan dan Tata Kelola pada kartu di atas untuk melihat bagaimana Perkada dan Forum Satu Data memecahkan rasa segan antar-OPD.",
        stateBHint:
          "Fokus pada titik rawan penurunan nilai: survei kepuasan pengguna, keamanan data, pelacakan mutasi pegawai, pemetaan 8 keahlian data, serta notulen Forum Satu Data.",
        stateCHint:
          "Pastikan tiga pengungkit Walidata berjalan serentak: Perkada Satu Data, gerbang Forum Satu Data atau SIPD-RI, serta peran Walidata Pendukung di setiap dinas.",
        keyPoints: [
          "Profesionalitas & Keamanan Layanan: Pastikan ada prosedur keterbukaan data, survei kepuasan pengguna, kebijakan respons berita keliru, SK Tim penjamin mutu, serta pemeriksaan keamanan TI dan kerahasiaan data.",
          "SDM Cukup & Tahan Mutasi: Pantau formasi JF Statistisi dan catat serah terima staf terlatih saat mutasi, serta petakan 8 keahlian pengelolaan data (arsitektur, pemodelan, basis data, integrasi, analitik, kualitas, keamanan, dan tata kelola).",
          "Tiga Pengungkit Mandat Walidata: Pengesahan Perkada Satu Data, penyaringan di Forum Satu Data dan SIPD-RI sebelum masuk perencanaan anggaran, serta keberadaan Walidata Pendukung di tiap OPD membuat Diskominfo sah mengembalikan berkas cacat sambil membina OPD.",
        ],
      },
      terapanLab: {
        title: "Pilah Jalur Kewenangan Walidata Mengatasi Berkas Rusak Lintas OPD",
        instruction:
          "Staf Diskominfo ragu mengembalikan tabel Excel rusak milik Dinas Pendidikan karena merasa jabatannya setara. Pasangkan tiga komponen solusi berikut ke peran resminya.",
        embed: {
          kind: "mini-role-sort",
          sortSpec: {
            kind: "mini-role-sort",
            title: "Kelompokkan Mekanisme Mandat Walidata",
            prompt:
              "Pilih kelompok peran yang paling tepat agar pemeriksaan berkas antar-OPD berjalan sah tanpa konflik pribadi.",
            buckets: [
              {
                id: "payung-perkada",
                label: "Payung Hukum Kepala Daerah",
                hint: "Dasar tertulis yang mewajibkan pengembalian berkas cacat sebelum tayang",
              },
              {
                id: "gerbang-forum-sdi",
                label: "Gerbang Forum Satu Data",
                hint: "Kesepakatan lintas dinas bersama Bappeda sebelum masuk perencanaan",
              },
              {
                id: "walidata-pendukung-opd",
                label: "Pemeriksa Internal OPD",
                hint: "Sekretariat atau Subbag Program yang menyaring berkas di dalam dinas",
              },
            ],
            items: [
              {
                id: "item-1",
                text: "Perkada Satu Data Daerah memberi hak dan tugas kepada Diskominfo untuk menerbitkan Nota Pengembalian Verifikasi resmi",
                correctBucketId: "payung-perkada",
                wrongHint:
                  "Kewenangan resmi mengembalikan berkas berasal dari Perkada Satu Data yang ditandatangani Kepala Daerah, bukan kemauan pribadi staf.",
              },
              {
                id: "item-2",
                text: "Menjadikan pemeriksaan kelengkapan data di Forum Satu Data dan e-Walidata SIPD-RI sebagai syarat masuk dokumen perencanaan Bappeda",
                correctBucketId: "gerbang-forum-sdi",
                wrongHint:
                  "Forum Satu Data bersama Bappeda dan Sekda berperan sebagai gerbang kesepakatan sebelum usulan program dan data berjalan.",
              },
              {
                id: "item-3",
                text: "Subbag Program di Dinas Pendidikan meninjau tabel bersama Diskominfo lewat klinik pendampingan sebelum dikirim ulang",
                correctBucketId: "walidata-pendukung-opd",
                wrongHint:
                  "Walidata Pendukung di internal Dinas Pendidikan bertugas memeriksa mutu data bidang sekaligus menjadi mitra pembinaan Diskominfo.",
              },
            ],
            solvedFeedback:
              "Tepat: Perkada Satu Data, gerbang Forum Satu Data bersama Bappeda, dan Walidata Pendukung di setiap OPD membuat peran pemeriksaan berjalan sah tanpa menebak atau mengedit angka OPD secara sepihak.",
          },
        },
      },
      aksiJa: {
        jobAidCode: "JA-08",
        title: "Kunci Mandat Perkada, Pelacakan Mutasi SDM, & Dukungan Forum",
        checklistSteps: [
          "Pastikan Perkada Satu Data menegaskan kewenangan Diskominfo mengembalikan berkas, peran pemeriksa internal OPD, dan serah terima staf saat mutasi.",
          "Petakan kebutuhan 8 keahlian pengelolaan data dan usulkan formasi JF Statistisi bersama BKPSDM dan Bappeda.",
        ],
        archiveNameTemplate: "[NamaPemda]_06_TataKelola_Kelembagaan",
      },
    },
    {
      unitId: "MOD-06-U2",
      unitNumber: 2,
      title: "Pemanfaatan Data & Memilih 2 Kegiatan Unggulan Dua Tahun Terakhir",
      estMinutes: 10,
      sdiSubtask: "Tata Kelola: Pemanfaatan Data & Kurasi 2 Kegiatan Tuntas (N-2)",
      activeRail: "metadata",
      epssCodes: ["5.1.1", "5.1.2", "5.1.3", "5.2.1", "5.3.1", "5.3.2"],
      glossaryTerms: [
        { termId: "GLOSS-01", term: "Satu Data Indonesia (SDI)" },
        { termId: "GLOSS-16", term: "Advanced Release Calendar (ARC)" },
      ],
      visualCue: {
        kind: "before-after",
        title: "Memilih 2 Kegiatan Penilaian Daerah: Proyek Berjalan vs Kegiatan Tuntas",
        beforeLabel: "Pilihan Gugur",
        afterLabel: "Portofolio Sah & Kuat",
        beforeItems: [
          {
            label: "Survei Tahun Ini",
            value: "Survei baru berjalan bulan ini dipilih karena proyek unggulan baru",
            issueNote: "Belum selesai diseminasi sehingga ditolak aturan PerBPS 3/2022.",
          },
          {
            label: "Dampak Nilai",
            value: "Seluruh indikator pengolahan, mutu, dan rilis kehilangan bukti sah",
            issueNote: "Penilaian belasan indikator langsung jatuh karena tidak ada bukti kegiatan.",
          },
          {
            label: "Pemanfaatan Data",
            value: "Data hanya disimpan di folder internal tanpa layanan atau jadwal rilis",
            issueNote: "Tidak terbaca dipakai untuk perencanaan daerah maupun layanan publik.",
          },
        ],
        afterItems: [
          {
            label: "Pilih Jendela N-2",
            value: "Pilih maksimal 2 kegiatan t-2 atau t-1 yang tuntas 100% sampai terbit",
            benefitNote: "Semua bukti dari standar data, metadata, mutu, hingga rilis tersedia.",
          },
          {
            label: "Aturan Skor Lalu",
            value: "Skor < 2,60 boleh perbaiki judul lama; skor >= 2,60 dorong judul OPD baru",
            benefitNote: "Sejalan dengan pedoman perluasan pembinaan OPD.",
          },
          {
            label: "Pemanfaatan Data",
            value: "Terpakai di RPJMD/RKPD, punya layanan dan survei kepuasan, serta rilis satu pintu",
            benefitNote: "Pemanfaatan data di Pemda terbukti lengkap dari hulu ke hilir.",
          },
        ],
        panduNote:
          "Jangan pernah mengajukan kegiatan yang masih berjalan pada tahun evaluasi; pilih tepat 2 kegiatan dari 1 sampai 2 tahun sebelumnya yang sudah tuntas 100%.",
      },
      coachReference: {
        epssIndicators: ["5.1.1", "5.1.2", "5.1.3", "5.2.1", "5.3.1", "5.3.2"],
        coachNote:
          "Pembina menjelaskan Domain 5 (bobot 12% IPS: 5.1.1-5.1.3, 5.2.1, 5.3.1-5.3.2) serta strategi kurasi maksimal 2 kegiatan N-2 (PerBPS 3/2022, IP-07 Bagian 1) yang memegang 8 indikator aspek tunggal (44,73% bobot IPS), dan aturan kontinuitas skor IPS tahun lalu (< 2,60 vs >= 2,60).",
      },
      masalahNyata: {
        headline: "Memilih Survei Tahun Berjalan Membuat Belasan Indikator Kehilangan Bukti Sah",
        narrative:
          "Menjelang pengisian aplikasi penilaian, tim daerah memilih satu survei yang baru berjalan pada tahun ini karena dianggap proyek terbaru kepala daerah. Saat diverifikasi tim penilai BPS, kegiatan tahun berjalan dinyatakan gugur karena belum tuntas sampai publikasi, sehingga belasan indikator penjaminan mutu dan pengolahan kehilangan bukti pelaksanaan.",
      },
      contohTerpandu: {
        title: "Pemanfaatan Data Pemda & Aturan Emas Pemilihan 2 Kegiatan Tuntas (N-2)",
        stateAHint:
          "Pelajari perbandingan pada kartu di atas: pahami batas waktu pelaksanaan 1 sampai 2 tahun sebelum evaluasi serta perbedaan aturan skor < 2,60 dan >= 2,60.",
        stateBHint:
          "Uji ketiga kandidat kegiatan pada simulator di bawah ini dan amati dampak perubahan rentang skor daerah tahun lalu.",
        stateCHint:
          "Kunci 2 kegiatan dengan kelengkapan dokumen terbaik dari tahap standar data hingga rilis portal dan pastikan pemanfaatannya masuk dokumen perencanaan.",
        keyPoints: [
          "Pemanfaatan Data Daerah: Pastikan data dipakai nyata dalam dokumen perencanaan (RPJMD, RKPD, SAKIP), tersedia prosedur layanan permintaan data beserta survei kepuasan pengguna, rekomendasi ROMANTIK lengkap, rencana aksi SDI, dan rilis satu pintu (Terbuka, Terbatas, Tertutup).",
          "Aturan Waktu N-2 (PerBPS 3/2022): Maksimal 2 kegiatan yang diajukan HARUS sudah selesai 100% sampai tahap publikasi pada rentang 1 atau 2 tahun sebelum tahun evaluasi. Kegiatan yang baru berjalan tahun ini gugur mutlak.",
          "Aturan Kontinuitas (< 2,60 vs >= 2,60): Daerah dengan nilai IPS tahun lalu di bawah 2,60 boleh mengajukan ulang judul yang sama pada pelaksanaan terbaru untuk membuktikan perbaikan; daerah bernilai >= 2,60 diarahkan memilih kegiatan dari OPD baru agar pembinaan meluas.",
        ],
      },
      terapanLab: {
        title: "Simulator Kurasi 2 Kegiatan Tuntas (N-2)",
        instruction:
          "Periksa tiga kandidat kegiatan daerah (survei yang masih berjalan tahun ini, kompilasi stunting dua tahun lalu, dan kompilasi perdagangan tahun lalu), lalu pilih tepat 2 kegiatan yang sah sesuai aturan.",
        embed: {
          kind: "simbatik-adjudicator-lab",
          initialPart: "n2",
        },
      },
      aksiJa: {
        jobAidCode: "JA-07",
        title: "Kunci Portofolio 2 Kegiatan Paling Lengkap Bukti Dukungnya",
        checklistSteps: [
          "Pastikan kedua kegiatan terpilih sudah selesai 100% sampai tayang di Portal Satu Data dan memiliki dokumen lengkap dari standar data sampai publikasi.",
          "Cek kesesuaian pilihan judul dengan ketentuan nilai IPS daerah tahun lalu (< 2,60 vs >= 2,60).",
        ],
        archiveNameTemplate: "[NamaPemda]_06_Kurasi_N2_SIMBATIK",
      },
    },
    {
      unitId: "MOD-06-U3",
      unitNumber: 3,
      title: "Uji 3 Lapis Bukti Dukung SIMBATIK & Latihan Wawancara Tim Penilai",
      estMinutes: 12,
      sdiSubtask: "Tata Kelola: Pemeriksaan Bukti Dukung & Persiapan Wawancara TPB",
      activeRail: "quality",
      epssCodes: ["2.2.1", "4.2.1", "4.3.2", "4.3.4", "5.2.1", "5.3.3"],
      glossaryTerms: [
        { termId: "GLOSS-07", term: "Walidata" },
        { termId: "GLOSS-14", term: "ROMANTIK" },
      ],
      visualCue: {
        kind: "live-rule-toggle",
        title: "Uji 3 Lapis Gerbang Nilai: Mengapa Klaim Level 4-5 Sering Turun",
        prompt:
          "Nyalakan tiga lapis bukti dukung untuk melihat batas nyata nilai yang diakui tim penilai BPS.",
        rules: [
          {
            id: "gate-a-aturan",
            label: "Gerbang A: Aturan atau SOP baku berlaku seragam lintas semua OPD",
            defaultOn: true,
          },
          {
            id: "gate-b-pelaksanaan",
            label: "Gerbang B: Bukti pelaksanaan nyata pada 2 kegiatan tuntas terpilih",
            defaultOn: true,
          },
          {
            id: "gate-c-reviu",
            label: "Gerbang C: Berita Acara & Notulen evaluasi tahunan + tindak lanjut",
            defaultOn: false,
          },
        ],
        states: [
          {
            activeRuleIds: [],
            headline: "Tanpa Aturan Lintas OPD & Tanpa Bukti Kegiatan",
            metricLabel: "Prediksi Nilai Sah",
            metricValue: "Level 1 sampai Level 2",
            status: "bermasalah",
            consequence:
              "Foto rapat atau draf yang belum disahkan untuk seluruh OPD langsung ditahan di Level 1 sampai Level 2 oleh tim penilai.",
          },
          {
            activeRuleIds: ["gate-a-aturan"],
            headline: "Ada SOP, Tetapi Belum Terbukti Dipakai di Kegiatan Nyata",
            metricLabel: "Prediksi Nilai Sah",
            metricValue: "Maksimal Level 2",
            status: "perlu-perbaikan",
            consequence:
              "Peraturan atau SOP hanya di atas kertas tanpa log pengerjaan pada 2 kegiatan terpilih gagal mencapai Level 3.",
          },
          {
            activeRuleIds: ["gate-a-aturan", "gate-b-pelaksanaan"],
            headline: "Aturan & Pelaksanaan Lengkap, Belum Ada Reviu Tahunan",
            metricLabel: "Prediksi Nilai Sah",
            metricValue: "Realistis di Level 3",
            status: "perlu-perbaikan",
            consequence:
              "Klaim Level 4 akan diturunkan ke Level 3 apabila rapat evaluasi kualitas data belum dilengkapi undangan, daftar hadir, dan berita acara minimal 1 (satu) kali dalam setahun.",
          },
          {
            activeRuleIds: ["gate-a-aturan", "gate-b-pelaksanaan", "gate-c-reviu"],
            headline: "Tiga Gerbang Lulus Penuh & Siap Dipertahankan di Wawancara",
            metricLabel: "Prediksi Nilai Sah",
            metricValue: "Layak Level 4 (atau Level 5 dengan revisi)",
            status: "rapi",
            consequence:
              "Aturan lintas dinas, bukti pelaksanaan kegiatan terpilih, berita acara reviu minimal 1 (satu) kali dalam setahun, serta bukti perbaikan berkelanjutan lengkap.",
          },
        ],
        fallbackConsequence:
          "Klaim nilai mandiri secara jujur sesuai gerbang bukti yang benar-benar ada agar kredibilitas tim terjaga saat wawancara.",
      },
      coachReference: {
        epssIndicators: ["2.2.1", "4.2.1", "4.3.2", "4.3.4", "5.2.1", "5.3.3"],
        coachNote:
          "Pembina mendampingi simulasi IP-07 Bagian 2 & 3 (Gate A/B/C Level 1..5, aturan minimal 1 (satu) kali dalam setahun Domain 2 Level 4, rantai 3 bukti 5.2.1, mitigasi mutasi 4.2.1, 5 syarat 5.3.3, serta kartu pertahanan wawancara TPB anti-downgrade M-13).",
      },
      masalahNyata: {
        headline: "Klaim Tinggi Level 4-5 di SIMBATIK Runtuh Saat Pleno & Wawancara Penilai",
        narrative:
          "Banyak tim penilai internal menganggap adanya peraturan umum atau foto rapat koordinasi sudah cukup untuk mengklaim Level 4 atau 5. Akibatnya, saat tim penilai BPS memeriksa berkas dukung keakuratan data, pelacakan mutasi pegawai, rekomendasi survei, dan data modern secara berantai, nilai mandiri Pemda turun drastis.",
      },
      contohTerpandu: {
        title: "Tiga Gerbang Pemeriksaan Bukti: Aturan, Pelaksanaan, & Reviu Tahunan",
        stateAHint:
          "Uji sakelar tiga gerbang pada kartu di atas: perhatikan bahwa gugurnya Berita Acara evaluasi tahunan langsung menahan skor di Level 3.",
        stateBHint:
          "Pilih tiap berkas klaim daerah pada tab Audit Klaim Eviden di bawah, lalu latih jawaban juru bicara pada tab Kartu Interviu TPB.",
        stateCHint:
          "Kunci aturan tegas: reviu formal minimal 1 (satu) kali dalam setahun untuk Domain Kualitas, bukti 3 langkah berantai untuk ROMANTIK, dan pengisian jujur sesuai bukti.",
        keyPoints: [
          "Gerbang A (Aturan Lintas Dinas untuk Level 3): Peraturan atau SOP baku harus berlaku seragam bagi seluruh Produsen Data dan Walidata, bukan surat keputusan untuk satu bidang saja.",
          "Gerbang B (Pelaksanaan Nyata): Harus terlihat pada 2 kegiatan tuntas terpilih, termasuk catatan staf aktif pasca-mutasi, rantai 3 bukti ROMANTIK (surat terbit, kode terpasang, serah hasil ke BPS), serta seluruh 5 syarat Big Data.",
          "Gerbang C (Reviu Tahunan & Pemutakhiran): Level 4 mewajibkan Berita Acara, Daftar Hadir, dan Notulen evaluasi minimal 1 (satu) kali dalam setahun, sedangkan Level 5 menuntut bukti tindak lanjut atau pembaruan nyata dari hasil evaluasi itu.",
        ],
      },
      terapanLab: {
        title: "Simulator Pemeriksa Bukti SIMBATIK & Kartu Wawancara Penilai",
        instruction:
          "Periksa empat berkas klaim daerah melalui Gerbang A, B, dan C, tentukan prediksi nilai yang realistis, lalu latih jawaban juru bicara pada tab Kartu Interviu TPB.",
        embed: {
          kind: "simbatik-adjudicator-lab",
          initialPart: "eviden",
        },
      },
      aksiJa: {
        jobAidCode: "JA-07",
        title: "Jalankan Pra-Audit 1 Jam Empat Minggu Sebelum Tutup SIMBATIK",
        checklistSteps: [
          "Periksa setiap klaim Level 3 sampai Level 5 terhadap 3 gerbang bukti (Aturan, Pelaksanaan, Reviu minimal 1 (satu) kali dalam setahun beserta Tindak Lanjut).",
          "Siapkan juru bicara tim penilai internal dan Walidata dengan bukti rapat Forum Satu Data, Nota Pengembalian Verifikasi, serta kejujuran pengisian nilai.",
        ],
        archiveNameTemplate: "[NamaPemda]_06_PraAudit_SIMBATIK_TPB",
      },
    },
    {
      unitId: "MOD-06-U4",
      unitNumber: 4,
      title: "Latihan Audit Mandiri TPI & Diskominfo: Kasus Kabupaten Q",
      estMinutes: 12,
      sdiSubtask: "Tata Kelola: Audit Mandiri Menyeluruh Sebelum Wawancara Penilai",
      activeRail: "both",
      epssCodes: ["2.2.1", "3.1.2", "4.2.1", "4.3.2", "4.3.4", "5.2.1", "5.3.3"],
      glossaryTerms: [
        { termId: "GLOSS-07", term: "Walidata" },
        { termId: "GLOSS-14", term: "ROMANTIK" },
      ],
      visualCue: {
        kind: "before-after",
        title: "Paket Draf Kabupaten Q: 5 Klaim Rapuh vs Perbaikan Sebelum Tutup Unggah",
        beforeLabel: "Draf Awal Bermasalah",
        afterLabel: "Langkah Perbaikan Cepat",
        beforeItems: [
          {
            label: "Pilihan Kegiatan",
            value: "Mengajukan survei tahun berjalan yang belum selesai pencacahan",
            issueNote: "Gugur otomatis oleh aturan batas waktu N-2.",
          },
          {
            label: "Akurasi & SDM",
            value: "Klaim Level 4 tanpa berita acara rapat dan 8 dari 12 staf sudah mutasi",
            issueNote: "Turun nilai karena tidak ada bukti evaluasi tahunan dan staf aktif.",
          },
          {
            label: "ROMANTIK & Big Data",
            value: "Hanya lampirkan draf formulir dan dasbor cabai buatan 1 staf IT",
            issueNote: "Belum ada surat rekomendasi terbit maupun 5 syarat kumulatif Big Data.",
          },
        ],
        afterItems: [
          {
            label: "Pilihan Kegiatan",
            value: "Ganti dengan kegiatan 1 sampai 2 tahun lalu yang sudah tuntas 100%",
            benefitNote: "Seluruh bukti tahapan kegiatan sah dan lengkap.",
          },
          {
            label: "Akurasi & SDM",
            value: "Gelar rapat evaluasi berberita acara (atau klaim jujur Level 3) & data staf aktif",
            benefitNote: "Skor terjaga dari penurunan mendadak dan usulan formasi JF Statistisi siap.",
          },
          {
            label: "ROMANTIK & Big Data",
            value: "Selesaikan surat terbit + serah hasil; dahulukan kelengkapan data rutin OPD",
            benefitNote: "Paket bukti siap diaudit empat minggu sebelum penutupan unggah.",
          },
        ],
        panduNote:
          "Pra-audit jujur empat minggu sebelum batas unggah memberi cukup waktu untuk mengganti kegiatan gugur dan menggelar rapat evaluasi yang sah.",
      },
      coachReference: {
        epssIndicators: ["2.2.1", "3.1.2", "4.2.1", "4.3.2", "4.3.4", "5.2.1", "5.3.3"],
        coachNote:
          "Pembina mendampingi CASE-06 (State C audit mandiri penuh Kabupaten Q, IPS 2,18): kurasi N-2 PerBPS 3/2022, syarat reviu minimal 1 (satu) kali dalam setahun pada 2.2.1, mutasi 8/12 SDM 4.2.1, rantai 3 bukti ROMANTIK 5.2.1, 5 syarat Big Data 5.3.3, serta pengecoh 6.4 yang bukan fokus kasus.",
      },
      masalahNyata: {
        headline: "Kabupaten Q (IPS 2,18) Menumpuk 5 Klaim Rapuh Menjelang Wawancara Penilai",
        narrative:
          "Kabupaten Q meraih nilai IPS 2,18 tahun lalu dan berharap menembus 2,60 tahun ini. Dalam paket draf unggahan ditemukan pengajuan survei tahun berjalan yang belum selesai, klaim tinggi keakuratan tanpa berita acara tahunan, daftar sertifikat milik 8 dari 12 staf yang sudah pindah tugas, draf ROMANTIK tanpa surat terbit, dan dasbor pemantau harga cabai internal tanpa kebijakan resmi.",
      },
      contohTerpandu: {
        title: "Audit Mandiri Menyeluruh Tanpa Petunjuk Awal: Kasus Kabupaten Q",
        stateAHint:
          "Periksa kelima celah pada kartu Sebelum dan Sesudah di atas satu per satu sebelum memulai papan audit kasus di bawah.",
        stateBHint:
          "Tandai seluruh pelanggaran nyata pada paket draf Kabupaten Q dan pisahkan dari butir pengalih kerahasiaan mikro yang tidak relevan dengan kasus ini.",
        stateCHint:
          "Susun rencana perbaikan cepat 4 minggu sebelum batas penutupan unggah bersama tim penilai internal, Diskominfo, dan Bappeda.",
        keyPoints: [
          "Benahi Kegiatan, Evaluasi, & SDM: Ganti survei tahun berjalan dengan kegiatan tuntas dua tahun terakhir, gelar rapat evaluasi kualitas data berberita acara atau sesuaikan klaim di Level 3, serta perbarui daftar staf aktif pasca-mutasi dan ajukan formasi JF Statistisi.",
          "Lengkapi Rantai Izin & Data Modern: Pastikan surat rekomendasi ROMANTIK benar-benar terbit dengan nomor terpasang di kuesioner dan bukti serah hasil ke BPS; dahulukan pembenahan data rutin sebelum mengklaim Big Data.",
          "Gerak Bersama Lintas Peran: Tim penilai internal, Walidata Diskominfo, dan Bappeda menyelaraskan seluruh berkas bukti minimal 4 minggu sebelum batas penutupan unggah.",
        ],
      },
      terapanLab: {
        title: "Papan Audit Mandiri Tim Penilai & Diskominfo",
        instruction:
          "Tanpa petunjuk awal, pilih seluruh kelemahan klaim penilaian pada berkas Kabupaten Q di bawah ini, lalu tetapkan langkah perbaikan cepat sebelum wawancara penilai.",
        embed: {
          kind: "case-workbench",
          caseId: "CASE-06",
        },
      },
      aksiJa: {
        jobAidCode: "JA-07",
        title: "Terbitkan Nota Audit Pra-Unggah & Ringkasan Kepala Daerah",
        checklistSteps: [
          "Kunci daftar perbaikan cepat untuk 2 kegiatan unggulan tuntas dan bukti kelembagaan bersama pemeriksa internal seluruh OPD.",
          "Serahkan ringkasan dukungan kepada Sekda dan Bappeda menjelang rapat Forum Satu Data untuk mengunci Perkada, serah terima mutasi, dan pendampingan BPS.",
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
