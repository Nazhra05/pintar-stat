import { assertValidFeedbackPayload } from "@/domain/assessment/feedback-validator";
import type { InteractiveModuleDefinition } from "@/domain/learning/modules-stage-1-2";

export const MOD_03_DEFINITION: InteractiveModuleDefinition = {
  moduleId: "MOD-03",
  title: "Tahap 3 SDI: Pemeriksaan Kualitas, Kode Referensi, & Privasi 6.4",
  subtitle:
    "Deduplikasi NIK, Kode Referensi Kemendagri-Wilkerstat dan Fasyankes (1.4.1), Quality Gate 3, SOP Revisi Data, Break in Series, dan Disclosure Control (GSBPM 6.4).",
  sdiStageTag: "Stage 3",
  activeRail: "both",
  estJp: 1.25,
  learningObjectiveIds: ["LO-08", "LO-09", "LO-10"],
  epssCodes: ["1.4.1", "2.2.1", "2.5.1", "2.5.2", "3.3.1", "3.3.2", "4.1.4", "5.3.2"],
  misconceptionIds: ["M-08", "M-10", "M-11", "M-15"],
  nextModuleId: "MOD-04",
  units: [
    {
      unitId: "MOD-03-U1",
      unitNumber: 1,
      title: "Deduplikasi GSBPM 5.1 & Penyeragaman Kode Referensi (1.4.1)",
      estMinutes: 10,
      sdiSubtask: "Tahap 3.1: Integrasi Data Kompromin & Kode Referensi Baku (1.4.1)",
      activeRail: "quality",
      epssCodes: ["1.4.1", "3.3.1"],
      glossaryTerms: [
        { termId: "GLOSS-05", term: "Kode Referensi" },
        { termId: "GLOSS-10", term: "Kompilasi Produk Administrasi (Kompromin)" },
      ],
      masalahNyata: {
        headline: "Nama Ganda & Kode Kecamatan Berbeda Antar-Bidang",
        narrative:
          "Saat menggabungkan daftar penerima bantuan sosial dan layanan kesehatan, satu warga bernama 'M. Yusuf' dan 'Muhamad Yusuf' terhitung dua kali karena digabung menurut ejaan nama, bukan kunci identitas tunggal. Di saat yang sama, dua bidang dalam satu dinas memakai nama 'Kec. Sungai Pagu' dan singkatan buatan 'SPG' sehingga integrasi lintas portal gagal.",
      },
      contohTerpandu: {
        title: "Aturan Deduplikasi 5.1 & Syarat Level 3 Indikator 1.4.1 (7,00% IPS)",
        stateAHint:
          "State A (Panduan Lengkap): Ikuti urutan integrasi 5.1 (kunci identitas unik + periode) lalu selaraskan seluruh kolom wilayah dan fasilitas ke kode referensi nasional.",
        stateBHint:
          "State B (Pelengkapan): Fokus pada deteksi baris duplikat berbasis NIK+periode dan periksa keseragaman kode antar-bidang dalam satu OPD.",
        stateCHint:
          "State C (Referensi Cepat): Verifikasi kepatuhan syarat Level 3 indikator 1.4.1 serta jembatan Kemendagri-Wilkerstat dan Kepmenkes Fasyankes.",
        keyPoints: [
          "Deduplikasi Kompromin (GSBPM 5.1): Gabungkan tabel lintas bidang memakai kunci identitas unik (kode identitas penduduk terverifikasi, NPSN, atau ID Fasyankes) plus periode, lalu hapus baris duplikat sebelum agregasi.",
          "Syarat Tegas Level 3 Indikator 1.4.1 (7,00% IPS, cegah M-08): Antar produsen data dalam satu instansi pemerintah wajib menerapkan satu kode referensi yang sama, bukan kode buatan per bidang.",
          "Rujukan Kode Nasional: Kependudukan memakai NIK (hanya di ruang pengolahan internal), kewilayahan memakai jembatan Kode Wilayah Kemendagri dan Wilkerstat BPS (sig.bps.go.id), dan fasilitas kesehatan memakai standar Fasyankes Kepmenkes No. HK.01.07/MENKES/223/2022.",
        ],
      },
      terapanLab: {
        title: "Uji Kepatuhan Kode Referensi Level 3 (1.4.1)",
        instruction:
          "Di sebuah Dinas Lingkungan Hidup, Bidang Pengendalian Pencemaran memakai kode kecamatan versi laporan kementerian (K-01, K-02), sedangkan Bidang Pengelolaan Sampah di dinas yang sama memakai singkatan huruf buatan sendiri (SMG, PGD). Pilih evaluasi paling tepat:",
        embed: {
          kind: "quick-check",
          question: "Mengapa kondisi di atas menggagalkan pencapaian Level 3 pada indikator 1.4.1?",
          options: [
            {
              id: "opt-a",
              label:
                "Karena Level 3 indikator 1.4.1 mewajibkan seluruh produsen data dalam satu instansi menerapkan satu kode referensi nasional yang seragam (Kemendagri-Wilkerstat di sig.bps.go.id), bukan kode berbeda tiap bidang.",
              isCorrect: true,
            },
            {
              id: "opt-b",
              label:
                "Sudah memenuhi Level 3 asalkan masing-masing bidang melampirkan kamus singkatan buatan sendiri di lembar terpisah.",
              isCorrect: false,
            },
            {
              id: "opt-c",
              label:
                "Kode referensi hanya diwajibkan untuk data survei BPS, sedangkan kompromin dinas bebas memakai singkatan huruf.",
              isCorrect: false,
            },
          ],
          correctFeedback: {
            correctness_state: "correct",
            task_correction_ft:
              "Tepat: Level 3 pada indikator 1.4.1 (bobot 7,00% IPS) mewajibkan keseragaman satu kode referensi lintas seluruh bidang di dalam instansi, merujuk Kemendagri-Wilkerstat (sig.bps.go.id) atau Fasyankes Kepmenkes 223/2022.",
            process_guidance_fp:
              "Gunakan daftar periksa JA-04 untuk mengganti singkatan lokal dengan Kode Wilayah Kemendagri dan pasangkan dengan kode Wilkerstat sebelum masuk Gate 3.",
            self_regulation_fr:
              "Periksa dua berkas dari bidang berbeda di OPD Anda minggu ini: apakah penulisan kode kecamatan dan desa keduanya sudah identik 100%?",
            validator_flag: "NO_FS_PRAISE",
          },
          incorrectFeedback: {
            correctness_state: "incorrect",
            task_correction_ft:
              "Belum tepat: membiarkan tiap bidang memakai kode buatan sendiri melanggar syarat Level 3 EPSS 1.4.1 (M-08) yang menuntut satu kode referensi seragam di seluruh unit instansi.",
            process_guidance_fp:
              "Buka JA-04 dan tetapkan tabel referensi Kemendagri-Wilkerstat tunggal yang wajib dipakai seluruh bidang dan UPTD pengirim data.",
            self_regulation_fr:
              "Cek ulang sistem pencatatan di unit Anda: bidang mana yang masih menyimpan singkatan wilayah buatan sendiri?",
            validator_flag: "NO_FS_PRAISE",
          },
        },
      },
      aksiJa: {
        jobAidCode: "JA-04",
        title: "Seragamkan Kunci Gabung & Kode Referensi Lintas Bidang",
        checklistSteps: [
          "Jalankan penghapusan duplikat (Remove Duplicates) berbasis kunci unik plus periode pada ruang kerja internal.",
          "Petakan seluruh kolom kecamatan/desa ke Kode Wilayah Kemendagri-Wilkerstat (sig.bps.go.id) atau kode Fasyankes Kepmenkes 223/2022.",
        ],
        archiveNameTemplate: "[NamaOPD]_03_Kode_Referensi_Seragam",
      },
    },
    {
      unitId: "MOD-03-U2",
      unitNumber: 2,
      title: "Quality Gate 3 Kewajaran, Konsistensi, Break in Series, & SOP Revisi Data",
      estMinutes: 10,
      sdiSubtask: "Tahap 3.2: Quality Gate 3 (2.2.1), Konsistensi (2.5.1/2.5.2), & SOP Revisi",
      activeRail: "both",
      epssCodes: ["2.2.1", "2.5.1", "2.5.2", "3.3.1", "3.3.2"],
      glossaryTerms: [
        { termId: "GLOSS-12", term: "Quality Gates (QG)" },
        { termId: "GLOSS-03", term: "Metadata Statistik" },
      ],
      masalahNyata: {
        headline: "Angka Umur Balita 99 Bulan Lolos & Ralat Diam-Diam di Portal",
        narrative:
          "Pada tabel penerima intervensi gizi, sel umur balita tercatat 99 bulan (salah ketik dari 19 bulan) dan terlanjur terbit ke publik. Sebulan kemudian, staf mengganti angka di portal secara diam-diam tanpa catatan revisi, sehingga angka LPPD berbeda dengan Portal SDI. Sementara itu, selisih data Poktan Dinas Pertanian vs Sakernas BPS dibiarkan tanpa penjelasan cakupan.",
      },
      contohTerpandu: {
        title: "Kewajaran Gate 3, Penjelasan Konsistensi, & SOP Revisi 1 Halaman (JA-05)",
        stateAHint:
          "State A (Panduan Lengkap): Periksa tiga kontrol pasca-olahan secara berurutan: rentang logis Gate 3, catatan jeda seri/konsistensi, dan prosedur ralat terbuka.",
        stateBHint:
          "State B (Pelengkapan): Tandai kondisi Lampu Merah Gate 3 (outlier tak terjelaskan) dan siapkan 3 baris catatan metodologi 2.5.1/2.5.2.",
        stateCHint:
          "State C (Referensi Cepat): Pastikan 1-halaman SOP Revisi Data (2.2.1) dan catatan break in series (2.5.1) melekat pada setiap rilis koreksi.",
        keyPoints: [
          "Quality Gate 3 Kewajaran Data (2.2.1 = 3,84% IPS): Uji rentang wajar (misal balita 0-59 bulan, persentase 0-100%). Lampu Kuning hanya boleh lewat jika ada konfirmasi tertulis dari unit sumber; Lampu Merah (outlier tak terjelaskan seperti 99 bulan) wajib ditahan dan dikonfirmasi ulang ke UPTD/unit pengirim, bukan ditebak asal.",
          "Konsistensi & Break in Series (2.5.1 & 2.5.2, cegah M-11): Selisih angka register OPD (misal anggota Poktan) dengan survei BPS (Sakernas) tidak berarti data dinas otomatis salah, namun wajib dijelaskan perbedaan cakupannya. Bila definisi atau ambang tahun ini berubah, wajib cantumkan catatan kaki break in series.",
          "SOP Revisi Data 1 Halaman (2.2.1, cegah M-15): Mengubah angka terbit secara diam-diam merusak kredibilitas. Wajib ada SOP Revisi Data tertulis yang mengumumkan tanggal revisi, versi berkas, bagian yang berubah, dan alasan teknisnya.",
        ],
      },
      terapanLab: {
        title: "Evaluasi Prosedur Ralat Angka Terlanjur Terbit (M-15)",
        instruction:
          "Dua minggu setelah tabel guru honorer tayang di Portal SDI, Dinas Pendidikan menemukan 45 guru swasta terlambat masuk. Kepala Subbag meminta staf menimpa file portal diam-diam agar kesalahan tidak diketahui Bappeda. Pilih penilaian paling tepat:",
        embed: {
          kind: "quick-check",
          question: "Mengapa menimpa angka terpublikasi secara diam-diam melanggar indikator EPSS 2.2.1?",
          options: [
            {
              id: "opt-a",
              label:
                "Melanggar kriteria SOP Revisi Data pada indikator 2.2.1 karena setiap ralat pasca-rilis wajib diumumkan terbuka (kapan revisi dilakukan, versi baru, dan alasannya) serta disinkronkan ke Walidata Diskominfo.",
              isCorrect: true,
            },
            {
              id: "opt-b",
              label:
                "Sudah benar asalkan angka total di Excel portal berubah menjadi jumlah terbaru sebelum rapat Bappeda.",
              isCorrect: false,
            },
            {
              id: "opt-c",
              label:
                "Data yang sudah terbit di Portal SDI tidak boleh pernah direvisi sepanjang tahun anggaran berjalan.",
              isCorrect: false,
            },
          ],
          correctFeedback: {
            correctness_state: "correct",
            task_correction_ft:
              "Tepat: kriteria ke-5 indikator 2.2.1 menuntut adanya SOP Revisi Data resmi agar pengguna yang mengunduh versi sebelumnya mengetahui perubahan angka dan alasannya (cegah M-15).",
            process_guidance_fp:
              "Terapkan templat 1-halaman SOP Revisi Data pada JA-05: terbitkan versi v1.1 dengan catatan tanggal ralat ('susulan 45 guru sekolah swasta') lalu kirim notifikasi sinkronisasi ke Walidata.",
            self_regulation_fr:
              "Apakah OPD Anda saat ini sudah memiliki dokumen SOP tertulis untuk mengumumkan pembaruan atau ralat tabel yang terlanjur tayang?",
            validator_flag: "NO_FS_PRAISE",
          },
          incorrectFeedback: {
            correctness_state: "incorrect",
            task_correction_ft:
              "Belum tepat: data salah wajib dikoreksi (bukan dibiarkan), tetapi menimpa diam-diam melanggar 2.2.1 dan memicu angka ganda antara file unduhan lama dan portal (M-15).",
            process_guidance_fp:
              "Gunakan alur revisi terbuka di JA-05: catat versi, tanggal, sel yang berubah, serta alasan teknis sebelum mengunggah pembaruan ke Walidata.",
            self_regulation_fr:
              "Periksa riwayat perubahan angka pada portal atau laporan OPD Anda: adakah koreksi bulan lalu yang tidak disertai catatan versi?",
            validator_flag: "NO_FS_PRAISE",
          },
        },
      },
      aksiJa: {
        jobAidCode: "JA-05",
        title: "Jalankan Gate 3, Catatan Seri, & SOP Revisi 1 Halaman",
        checklistSteps: [
          "Uji rentang wajar seluruh kolom numerik (Gate 3) dan tahan nilai Lampu Merah untuk dikonfirmasi ke unit sumber.",
          "Tulis catatan kaki 3 baris bila terjadi break in series (2.5.1) atau perbedaan cakupan lintas sumber (2.5.2).",
          "Lampirkan log templat 1-halaman SOP Revisi Data bila terjadi ralat pasca-rilis.",
        ],
        archiveNameTemplate: "[NamaOPD]_03_Gate3_LogRevisi",
      },
    },
    {
      unitId: "MOD-03-U3",
      unitNumber: 3,
      title: "GSBPM 6.4 Disclosure Control: Hapus SIM-NIK & Tekan Sel Kecil n <= 2",
      estMinutes: 12,
      sdiSubtask: "Tahap 3.3: Kontrol Kerahasiaan GSBPM 6.4 & Klasifikasi Akses (4.1.4, 5.3.2)",
      activeRail: "quality",
      epssCodes: ["3.3.2", "4.1.4", "5.3.2"],
      glossaryTerms: [
        { termId: "GLOSS-13", term: "Statistical Disclosure Control" },
      ],
      masalahNyata: {
        headline: "Tabel Desa Tanpa Nama Masih Membocorkan Identitas Pasien",
        narrative:
          "Dengan dalih transparansi (M-10), sebuah tabel publik Excel memuat kode identitas SIM-NIK dan kolom Desa + Jenis Penyakit Langka dengan nilai sel n = 1. Meski nama dihapus pada draf kedua, warga desa tetap langsung mengenali siapa satu-satunya warga dengan kondisi tersebut di desanya.",
      },
      contohTerpandu: {
        title: "3 Lapis Kontrol Kerahasiaan GSBPM 6.4 (UU 16/1997 Ps. 21 & UU 27/2022)",
        stateAHint:
          "State A (Panduan Lengkap): Jalankan ketiga lapis proteksi berurutan sebelum berkas dipindahkan ke folder rilis Walidata.",
        stateBHint:
          "State B (Pelengkapan): Fokus pada deteksi identifikasi tidak langsung (sel n = 1 atau n = 2 per desa) dan pemisahan tingkat akses.",
        stateCHint:
          "State C (Referensi Cepat): Verifikasi bahwa berkas Terbuka bebas pengenal langsung maupun risiko sel kecil n <= 2 serta sel komplementernya.",
        keyPoints: [
          "Lapis 1 Hapus Pengenal Langsung (SIM-NIK & Identitas): Berkas Terbuka (Open) dilarang keras memuat Nama Lengkap, NIK/SIM-NIK, Nomor KK, Alamat RT/RW, atau koordinat rumah individu.",
          "Lapis 2 Tekan Sel Kecil (n <= 2) & Agregasi Wilayah (GSBPM 6.4): Bila tabel silang tingkat desa memiliki n = 1 atau n = 2 pada atribut sensitif (penyakit langka, kekerasan anak, disabilitas berat, kemiskinan ekstrem), naikkan agregasi ke tingkat Kecamatan, gabungkan kategori, atau tekan sel sensitif beserta sel komplementernya.",
          "Lapis 3 Klasifikasi Akses 3 Tingkat (5.3.2 & 4.1.4): Terbuka (tabel agregat bersih untuk Portal SDI), Terbatas (data mikro terpseudonimisasi ber-NDA/PKS dan log audit), dan Tertutup (data ber-NIK mentah hanya untuk operasional internal terbatas).",
        ],
      },
      terapanLab: {
        title: "Lab Pembersihan & Kontrol Privasi 6.4 (DefectSpotterLab IP-03)",
        instruction:
          "Klik setiap sel bermasalah pada kedua tab spreadsheet dan panel MS-Var di bawah ini, lalu pilih tag pelanggaran yang tepat (perhatikan target RISIKO_PRIVASI_6_4, KODE_REFERENSI_1_4_1, dan SINKRON_METADATA_6_1_1) hingga pratinjau CSV bersih lolos aturan privasi.",
        embed: {
          kind: "defect-spotter",
        },
      },
      aksiJa: {
        jobAidCode: "JA-06",
        title: "Terapkan Daftar Periksa Privasi 6.4 & Label Tingkat Akses",
        checklistSteps: [
          "Hapus total kolom identitas langsung (Nama, SIM-NIK/NIK, Alamat) dari salinan rilis Terbuka.",
          "Periksa setiap sel tabel desa: agregasikan ke Kecamatan atau tekan sel bernilai n <= 2 pada variabel sensitif.",
          "Beri label akses resmi (Terbuka, Terbatas, atau Tertutup) pada berkas kerja di JA-06.",
        ],
        archiveNameTemplate: "[NamaOPD]_03_Uji_Privasi_64",
      },
    },
    {
      unitId: "MOD-03-U4",
      unitNumber: 4,
      title: "Audit Mandiri Lintas OPD: Dinsos-Dukcapil (Integrasi 1.4.1 & Privasi 4.1.4)",
      estMinutes: 12,
      sdiSubtask: "Tahap 3.4: Audit Kasus Lintas OPD & Resolusi Forum SDI (CASE-05)",
      activeRail: "both",
      epssCodes: ["1.4.1", "3.3.2", "4.1.4", "4.3.2", "5.3.2"],
      glossaryTerms: [
        { termId: "GLOSS-05", term: "Kode Referensi" },
        { termId: "GLOSS-13", term: "Statistical Disclosure Control" },
      ],
      masalahNyata: {
        headline: "Integrasi Kemiskinan Ekstrem Macet 38% & Bocornya SIM-NIK Publik",
        narrative:
          "Penggabungan data penerima bansos Dinsos (ID lokal KSM-2025), Dinkes (kartu JKN), dan Dukcapil gagal memadankan 38% nama warga karena tidak memakai kunci identitas seragam. Di saat yang sama, seorang staf mengunggah berkas daftar penerima ber-SIM-NIK dan alamat rumah ke web publik dengan label Data Terbuka.",
      },
      contohTerpandu: {
        title: "Penertiban Darurat Privasi + PKS Forum SDI (Kasus Dinsos-Dukcapil)",
        stateAHint:
          "State A (Panduan Lengkap): Gabungkan tindakan darurat take down berkas publik, penyeragaman kunci 1.4.1, dan Berita Acara Forum SDI (4.3.2).",
        stateBHint:
          "State B (Pelengkapan): Pastikan Anda membedakan paket Terbuka (agregat lolos 6.4) dari paket Terbatas (ber-PKS dan log akses).",
        stateCHint:
          "State C (Referensi Cepat): Susun diagnosis audit mandiri penuh tanpa petunjuk awal pada CaseWorkbench CASE-05.",
        keyPoints: [
          "Tindakan Darurat 4.1.4 & 5.3.2: Turunkan (take down) seketika berkas publik yang memuat kode identitas warga, nama ibu kandung, atau alamat rumah.",
          "Standar Kunci Gabung 1.4.1 & Forum SDI 4.3.2: Seluruh OPD wajib menyepakati satu kunci referensi pertukaran internal dan Kode Wilayah Kemendagri melalui Berita Acara/PKS Forum SDI (data minimization + log audit akses), bukan menyalahkan ego sektoral.",
        ],
      },
      terapanLab: {
        title: "Meja Audit Mandiri Kasus Dinsos-Dukcapil (CASE-05 State C)",
        instruction:
          "Pilih seluruh pelanggaran EPSS pada berkas integrasi Dinsos-Dukcapil serta susun langkah koreksi dan resolusi Forum SDI yang tepat.",
        embed: {
          kind: "case-workbench",
          caseId: "CASE-05",
        },
      },
      aksiJa: {
        jobAidCode: "JA-06",
        title: "Pisahkan Paket Rilis Terbuka dari Berkas Terbatas Ber-PKS",
        checklistSteps: [
          "Pastikan seluruh tabel penerima bantuan yang diunggah ke web terbuka hanya berupa agregat lolos uji sel n <= 2.",
          "Ajukan draf Berita Acara/PKS Berbagi Pakai Data Terbatas ke Forum SDI bila memerlukan pertukaran mikro lintas OPD.",
        ],
        archiveNameTemplate: "[NamaOPD]_03_Audit_Privasi_LintasOPD",
      },
    },
  ],
};

export const MOD_04_DEFINITION: InteractiveModuleDefinition = {
  moduleId: "MOD-04",
  title: "Tahap 4 SDI: Penyebarluasan Multi-Format, ARC, & Reviu Tahunan",
  subtitle:
    "Verifikasi berlapis Walidata, sinkronisasi data-metadata 6.1.1, format terbuka CSV/API, tingkat akses, Advanced Release Calendar (ARC), pengarsipan, dan siklus tahunan Reviu-Evaluasi-Pemutakhiran Level 4-5.",
  sdiStageTag: "Stage 4",
  activeRail: "both",
  estJp: 1.0,
  learningObjectiveIds: ["LO-11", "LO-12"],
  epssCodes: [
    "1.2.1",
    "1.3.1",
    "2.1.1",
    "2.1.2",
    "2.3.2",
    "2.4.1",
    "2.4.2",
    "2.4.3",
    "3.4.1",
    "4.3.4",
  ],
  misconceptionIds: ["M-07", "M-09", "M-13"],
  units: [
    {
      unitId: "MOD-04-U1",
      unitNumber: 1,
      title: "Verifikasi Walidata & Sinkronisasi Data-Metadata 6.1.1 (CASE-04 PUPR)",
      estMinutes: 12,
      sdiSubtask: "Tahap 4.1: Gerbang Verifikasi Walidata & Sinkronisasi Metadata (6.1.1)",
      activeRail: "metadata",
      epssCodes: ["1.2.1", "1.3.1", "2.5.1", "3.4.1", "4.3.4"],
      glossaryTerms: [
        { termId: "GLOSS-07", term: "Walidata" },
        { termId: "GLOSS-08", term: "Walidata Pendukung" },
        { termId: "GLOSS-03", term: "Metadata Statistik" },
      ],
      masalahNyata: {
        headline: "Berkas PUPR Ditolak Walidata: PDF Scan, Kode Lokal, & Metadata Kosong",
        narrative:
          "Dinas PUPR mengirim berkas Rekap_RTLH_AirMinum_2025.pdf hasil scan tanda tangan tanpa file CSV, menunda pengisian MS-Var hingga November, memakai kode buatan KEC-PEM-09, dan menyembunyikan perubahan definisi (lonjakan 8,1% ke 14,6%). Akibatnya, metadata INDAH dan Portal SDI tidak sinkron dengan angka rilis.",
      },
      contohTerpandu: {
        title: "Umpan Balik Penolakan Walidata & Sinkronisasi 6.1.1 (M-09)",
        stateAHint:
          "State A (Panduan Lengkap): Periksa alur pemeriksaan berjenjang (Walidata Pendukung -> Diskominfo -> Pembina Data BPS untuk Data Prioritas) sebelum rilis.",
        stateBHint:
          "State B (Pelengkapan): Fokus pada 3 syarat masuk Walidata (CSV rapi, MS-Keg/Var/Ind sinkron 6.1.1, dan kode wilayah sah) plus catatan break in series.",
        stateCHint:
          "State C (Referensi Cepat): Susun Nota Pengembalian Verifikasi Walidata mandiri pada kasus Dinas PUPR (CASE-04).",
        keyPoints: [
          "Sinkronisasi Akhir Data-Metadata (GSBPM 7.1 / 6.1.1): Selaraskan MS-Kegiatan (9 atribut), MS-Variabel (12 atribut), dan MS-Indikator (14 atribut) dengan tabel final sebelum mengunggah ke INDAH, Portal SDI, dan e-Walidata SIPD-RI (Permendagri 5/2024).",
          "Fungsi Anti-Mutasi Metadata: Metadata wajib melekat bersama datanya saat disebarluaskan agar pegawai baru pasca-mutasi langsung memahami definisi dan rumus indikator.",
          "Batas Peran Walidata (4.3.4): Walidata Diskominfo tidak memperbaiki angka Produsen Data secara sepihak; Walidata mengembalikan berkas disertai catatan perbaikan EPSS dan menawarkan sesi Coaching Clinic.",
        ],
      },
      terapanLab: {
        title: "Nota Pengembalian Verifikasi Walidata: Kasus Dinas PUPR (CASE-04)",
        instruction:
          "Dalam peran sebagai Walidata Diskominfo, identifikasi seluruh pelanggaran EPSS pada berkas ajuan Dinas PUPR serta pilih langkah perbaikan wajib sebelum rilis ulang.",
        embed: {
          kind: "case-workbench",
          caseId: "CASE-04",
        },
      },
      aksiJa: {
        jobAidCode: "JA-03",
        title: "Sinkronkan MS-Keg/Var/Ind Final Sebelum Serah Terima Walidata",
        checklistSteps: [
          "Cocokkan cakupan wilayah, periode rujukan, dan rumus pada MS-Keg (9), MS-Var (12), dan MS-Ind (14) terhadap tabel final.",
          "Pastikan tautan metadata INDAH dan entri e-Walidata SIPD-RI sudah konsisten sebelum persetujuan tayang Portal SDI.",
        ],
        archiveNameTemplate: "[NamaOPD]_04_Sinkron_Metadata_611",
      },
    },
    {
      unitId: "MOD-04-U2",
      unitNumber: 2,
      title: "Format Terbuka (CSV/API), Tingkat Akses, Katalog, & Pengarsipan (2.4.1-2.4.3)",
      estMinutes: 10,
      sdiSubtask: "Tahap 4.2: Diseminasi Multi-Format, Tingkat Akses, & Arsip Resmi",
      activeRail: "quality",
      epssCodes: ["1.3.1", "2.4.1", "2.4.2", "2.4.3", "3.4.1", "5.3.2"],
      glossaryTerms: [
        { termId: "GLOSS-04", term: "Interoperabilitas Data" },
        { termId: "GLOSS-01", term: "Satu Data Indonesia (SDI)" },
      ],
      masalahNyata: {
        headline: "Hanya Merilis PDF Statis di Berita Web Tanpa Arsip & Layanan Bantuan",
        narrative:
          "Sebuah dinas mengunggah tabel laporan hanya berupa berkas PDF statis di halaman berita situs web pribadi dinas tanpa versi CSV atau XLSX bersih, tanpa katalog dataset, tanpa kontak layanan bantuan pengguna, dan menimpa file tahun lalu sehingga seri historisnya hilang.",
      },
      contohTerpandu: {
        title: "Standar Aksesibilitas & Diseminasi Multi-Format Portal SDI",
        stateAHint:
          "State A (Panduan Lengkap): Gabungkan syarat format terbuka terbaca mesin, 3 tingkat akses data, dan tata kelola arsip historis.",
        stateBHint:
          "State B (Pelengkapan): Pastikan setiap paket rilis memiliki versi CSV/XLSX/API, catatan teknis, jadwal SLA bantuan, dan SOP arsip.",
        stateCHint:
          "State C (Referensi Cepat): Verifikasi kepatuhan indikator 2.4.1, 2.4.2, 2.4.3, dan 3.4.1 sebelum rilis publik.",
        keyPoints: [
          "Multi-Format Terbuka (2.4.3 & 1.3.1, cegah M-07): Rilis tabel olahan dalam format terbuka terbaca mesin seperti CSV, XLSX rapi, dan HTML/API (JSON) di samping ringkasan infografis atau PDF.",
          "Tingkat Akses & Pintu Tunggal Portal SDI (5.3.2): Publikasikan dataset Terbuka lewat Portal SDI dan e-Walidata dengan metadata melekat; simpan data Terbatas (ber-NDA/PKS) dan Tertutup (internal ber-NIK) secara terpisah.",
          "Pengarsipan & Layanan Pengguna (2.4.1, 2.4.2, 3.4.1): Simpan versi historis tahun lalu sesuai SOP pengarsipan resmi agar tidak tertimpa, tampilkan katalog publikasi, serta cantumkan jam layanan bantuan dan SLA jawaban secara terbuka.",
        ],
      },
      terapanLab: {
        title: "Uji Kepatuhan Format, Kanal Rilis, & Arsip Portal SDI",
        instruction:
          "Diskominfo mendapati sebuah OPD mengunggah angka kemiskinan dalam format PDF scan ke web pribadi dinas tanpa CSV, tanpa metadata variabel/indikator, dan menimpa arsip tahun lalu. Pilih paket langkah koreksi paling tepat:",
        embed: {
          kind: "quick-check",
          question: "Apa paket tindakan wajib bagi Diskominfo (Walidata) dan OPD (Produsen Data) pada kasus tersebut?",
          options: [
            {
              id: "opt-a",
              label:
                "Diskominfo mengembalikan berkas agar OPD menyelaraskan rilis satu pintu lewat Portal SDI dalam format terbuka CSV/XLSX/API beserta MS-Keg/Var/Ind sinkron (6.1.1), label akses Terbuka, dan pencatatan arsip historis (2.4.1).",
              isCorrect: true,
            },
            {
              id: "opt-b",
              label:
                "Membiarkan PDF scan di web pribadi dinas karena sudah ditandatangani kepala dinas dan mudah dibuka di ponsel.",
              isCorrect: false,
            },
            {
              id: "opt-c",
              label:
                "Menghapus arsip tahun lalu agar halaman katalog dinas terlihat ringkas dan hanya memuat tahun terbaru.",
              isCorrect: false,
            },
          ],
          correctFeedback: {
            correctness_state: "correct",
            task_correction_ft:
              "Tepat: rilis resmi mengikuti mekanisme pintu tunggal Portal SDI dalam format terbuka terbaca mesin (CSV/API, 2.4.3), disertai metadata melekat (6.1.1) dan arsip historis yang tidak tertimpa (2.4.1).",
            process_guidance_fp:
              "Gunakan checklist paket rilis JA-04 dan JA-06: siapkan file CSV/XLSX/API bersih, tautkan metadata INDAH, dan daftarkan di katalog arsip resmi OPD.",
            self_regulation_fr:
              "Apakah arsip tabel tahun sebelumnya di situs atau folder dinas Anda masih tersimpan utuh tanpa tertimpa file tahun berjalan?",
            validator_flag: "NO_FS_PRAISE",
          },
          incorrectFeedback: {
            correctness_state: "incorrect",
            task_correction_ft:
              "Belum tepat: PDF scan non-terbaca mesin melanggar 1.3.1 dan 2.4.3, rilis terpisah di luar Portal SDI melanggar 5.3.2, dan menghapus arsip historis melanggar 2.4.1.",
            process_guidance_fp:
              "Terapkan alur penolakan Walidata (4.3.4) dan wajibkan ekspor CSV/XLSX/API dengan label akses Terbuka serta penyimpanan versi historis.",
            self_regulation_fr:
              "Cek halaman data pada situs dinas Anda: apakah pengunjung sudah bisa mengunduh dataset dalam format CSV atau hanya PDF?",
            validator_flag: "NO_FS_PRAISE",
          },
        },
      },
      aksiJa: {
        jobAidCode: "JA-06",
        title: "Siapkan Paket Rilis Multi-Format, Label Akses, & Arsip",
        checklistSteps: [
          "Ekspor tabel final menjadi format terbuka CSV dan XLSX rapi (atau endpoint API) bersama ringkasan PDF bila perlu.",
          "Cantumkan label akses (Terbuka/Terbatas/Tertutup), catatan teknis, dan kontak unit layanan bantuan pengguna.",
          "Simpan versi tahunan ke folder arsip resmi (2.4.1) tanpa menimpa rilis tahun sebelumnya.",
        ],
        archiveNameTemplate: "[NamaOPD]_04_Paket_Rilis_MultiFormat",
      },
    },
    {
      unitId: "MOD-04-U3",
      unitNumber: 3,
      title: "Advanced Release Calendar (ARC) & Loop Non-Linear Kembali ke Tahap 2",
      estMinutes: 10,
      sdiSubtask: "Tahap 4.3: ARC Ketepatan Waktu (2.3.2) & Alur Balik ke Tahap 2 (4.4)",
      activeRail: "quality",
      epssCodes: ["2.3.1", "2.3.2", "3.2.1", "3.4.1"],
      glossaryTerms: [
        { termId: "GLOSS-16", term: "Advanced Release Calendar (ARC)" },
        { termId: "GLOSS-11", term: "GSBPM" },
      ],
      masalahNyata: {
        headline: "Rilis Dadakan Tanpa ARC & Unit Tertinggal Terbaca Saat Hendak Tayang",
        narrative:
          "Sebuah dinas mengklaim selalu tepat waktu karena langsung menyetor data setiap kali diminta pimpinan, padahal publik tidak pernah tahu tanggal terbit rutinnya. Selain itu, saat meninjau tabel final di Tahap 4, ditemukan 2 kecamatan belum setor data: staf bingung apakah langsung menerbitkan angka parsial atau memutar alur kembali ke Tahap 2.",
      },
      contohTerpandu: {
        title: "ARC Publik (2.3.2) & Panah Umpan Balik Non-Linear Tahap 4 -> Tahap 2",
        stateAHint:
          "State A (Panduan Lengkap): Pahami cara memantau selisih jadwal target ARC vs rilis aktual dan kapan harus memutar kembali dari Tahap 4 ke Tahap 2.",
        stateBHint:
          "State B (Pelengkapan): Fokus pada aturan pengumuman penundaan resmi ARC dan pencegahan rilis angka parsial.",
        stateCHint:
          "State C (Referensi Cepat): Verifikasi tabel log ARC (Target vs Aktual) serta pemicu eskalasi balik ke Gate 2 (GSBPM 4.4).",
        keyPoints: [
          "Advanced Release Calendar / ARC (2.3.2): Terbitkan jadwal rencana rilis (triwulanan/tahunan) di muka pada Portal SDI/halaman OPD, lalu catat tanggal target vs aktual serta rasio ketepatan waktu.",
          "Pemberitahuan Penundaan Resmi: Bila terpaksa mundur (misal menunggu rekonsiliasi izin baru), pasang pengumuman penundaan sebelum tanggal target beserta tanggal rilis baru.",
          "Alur Balik Non-Linear Tahap 4 -> Tahap 2 (cegah M-12): GSBPM bersifat iteratif! Jika saat verifikasi rilis Tahap 4 ditemukan unit pelapor yang masih hilang atau berstatus SUSULAN_TERTUNDA, hentikan rilis dan putar kembali ke Tahap 2 (MOD-02 / GSBPM 4.4) untuk menagih kelengkapan 100% unit sesuai SLA (2.3.1).",
        ],
      },
      terapanLab: {
        title: "Uji Kepatuhan Pemantauan Ketepatan Waktu Diseminasi (2.3.2)",
        instruction:
          "Sebuah OPD menyatakan telah memenuhi indikator 2.3.2 karena setiap kali diminta pimpinan selalu langsung mengumpulkan data dalam sehari. Pilih penilaian paling tepat:",
        embed: {
          kind: "quick-check",
          question: "Mengapa klaim lisan tersebut belum memenuhi indikator EPSS 2.3.2?",
          options: [
            {
              id: "opt-a",
              label:
                "Karena ketepatan waktu pada 2.3.2 diukur terhadap jadwal rilis yang diumumkan di muka kepada publik (ARC), disertai pencatatan tanggal target vs aktual dan pemberitahuan resmi bila terjadi penundaan.",
              isCorrect: true,
            },
            {
              id: "opt-b",
              label:
                "Sudah memenuhi Level 4 karena pimpinan merasa puas dengan kecepatan respons staf internal.",
              isCorrect: false,
            },
            {
              id: "opt-c",
              label:
                "Indikator 2.3.2 hanya mewajibkan kalender rilis bagi instansi yang memproduksi data bulanan, bukan tahunan.",
              isCorrect: false,
            },
          ],
          correctFeedback: {
            correctness_state: "correct",
            task_correction_ft:
              "Tepat: indikator 2.3.2 menilai keberadaan ARC yang diumumkan lebih awal kepada publik/Walidata, pemantauan selisih tanggal target vs aktual, serta pemberitahuan penundaan yang transparan.",
            process_guidance_fp:
              "Susun tabel ARC tahunan di JA-05 bersama Daftar Data awal tahun; jika ada unit belum setor saat mendekati tenggat, putar alur ke Tahap 2 (MOD-02) atau umumkan penundaan resmi di ARC.",
            self_regulation_fr:
              "Apakah pengguna data di luar OPD Anda saat ini dapat melihat tanggal rilis terencana untuk tabel tahunan dinas Anda?",
            validator_flag: "NO_FS_PRAISE",
          },
          incorrectFeedback: {
            correctness_state: "incorrect",
            task_correction_ft:
              "Belum tepat: reaksi mendadak saat diminta pimpinan tidak memberi kepastian jadwal bagi publik dan tidak menghasilkan catatan rasio ketepatan rilis sebagaimana disyaratkan 2.3.2.",
            process_guidance_fp:
              "Tetapkan jadwal rilis tahunan di ARC (JA-05) dan log setiap tanggal terbit aktual beserta keterangan apabila terjadi perputaran kembali ke Tahap 2.",
            self_regulation_fr:
              "Lihat jadwal setor data rutin di unit Anda: tanggal rilis publik mana yang bisa dikunci mulai awal tahun ini?",
            validator_flag: "NO_FS_PRAISE",
          },
        },
      },
      aksiJa: {
        jobAidCode: "JA-05",
        title: "Publikasikan ARC & Log Eskalasi Balik Tahap 2",
        checklistSteps: [
          "Cantumkan seluruh dataset tahunan dan triwulanan ke dalam tabel ARC beserta tanggal target rilis.",
          "Catat tanggal rilis aktual; bila ada unit terlambat saat pra-rilis, putar kembali ke Gate 2 (MOD-02) dan terbitkan catatan penundaan ARC.",
        ],
        archiveNameTemplate: "[NamaOPD]_04_ARC_KetepatanRilis",
      },
    },
    {
      unitId: "MOD-04-U4",
      unitNumber: 4,
      title: "Siklus Reviu, Evaluasi, & Pemutakhiran Tahunan Level 4-5 (M-13)",
      estMinutes: 12,
      sdiSubtask: "Tahap 4.4: Reviu Tahunan Minimal 1 Kali Setahun & Pemutakhiran Level 4-5",
      activeRail: "both",
      epssCodes: ["2.1.1", "2.1.2", "2.2.1", "2.4.3", "3.4.1"],
      glossaryTerms: [
        { termId: "GLOSS-01", term: "Satu Data Indonesia (SDI)" },
        { termId: "GLOSS-16", term: "Advanced Release Calendar (ARC)" },
      ],
      masalahNyata: {
        headline: "SOP Bagus Sejak 2 Tahun Lalu, Tapi Skor EPSS Mandek di Level 3",
        narrative:
          "Pada evaluasi EPSS, sebuah dinas memiliki SOP kualitas data lengkap (Level 3), tetapi klaim Level 4 dan Level 5 diturunkan karena tidak ada bukti pertemuan evaluasi akhir tahun untuk indikator 2.1.1 (Relevansi) dan 2.4.3 (Format Data), serta tidak ada perubahan SOP atau dummy table pada tahun berikutnya.",
      },
      contohTerpandu: {
        title: "Syarat Mutlak Level 4-5 Domain 2 & 4 Dokumen Wajib JA-07",
        stateAHint:
          "State A (Panduan Lengkap): Pelajari aturan eksplisit Modul 2 Bab 4 dan siapkan 4 dokumen bukti rapat evaluasi 45 menit per tahun.",
        stateBHint:
          "State B (Pelengkapan): Cocokkan temuan tahun berjalan (misal masukan pengguna 2.1.1 & keterlambatan ARC 2.3.2) dengan aksi pemutakhiran tahun depan.",
        stateCHint:
          "State C (Referensi Cepat): Audit kesiapan eviden Level 4 (reviu tahunan formal) dan Level 5 (tindak lanjut pemutakhiran nyata) di JA-07.",
        keyPoints: [
          "Aturan Wajib Domain 2 (Modul 2 Bab 4): Pada seluruh 10 indikator Kualitas Data, kegiatan harus dilakukan reviu dan evaluasi minimal 1 (satu) kali dalam setahun (syarat Level 4), lalu dilakukan pemutakhiran berdasarkan hasil reviu dan evaluasi tersebut (syarat Level 5).",
          "Resep 4 Dokumen Rapat Reviu Tahunan (JA-07, ~45 menit/tahun): (1) Undangan resmi (libatkan Produsen Data, Walidata Pendukung, Diskominfo, dan pengguna/Bappeda), (2) Daftar hadir, (3) Notulen/Laporan Evaluasi (masukan 2.1.1, capaian ARC 2.3.2, temuan Gate 1-3, kendala 4.4), dan (4) Matriks Rencana Aksi / bukti pemutakhiran nyata (misal dummy table v2.0, revisi cut-off SOP, penambahan format CSV/API).",
          "Penangkal M-13: SOP statis tanpa berita acara reviu minimal 1 (satu) kali dalam setahun dan tanpa tindak lanjut pemutakhiran akan tertahan maksimal di Level 3.",
        ],
      },
      terapanLab: {
        title: "Audit Eviden Level 3 vs Level 4-5 pada Penilaian Mandiri EPSS",
        instruction:
          "Dinas Perhubungan sudah memiliki SOP kualitas data yang berjalan baik (Level 3), namun belum pernah membuat rapat evaluasi tahunan maupun pembaruan instrumen untuk 2.1.1 dan 2.4.3. Dokumen minimal apa yang membuka Level 4 dan Level 5 tahun ini?",
        embed: {
          kind: "quick-check",
          question: "Pilih paket bukti dukung yang sah membuka Level 4 dan Level 5 untuk indikator kualitas data:",
          options: [
            {
              id: "opt-a",
              label:
                "Bukti pelaksanaan reviu dan evaluasi formal minimal 1 (satu) kali dalam setahun (Undangan, Daftar Hadir, Notulen evaluasi masukan pengguna 2.1.1 & format 2.4.3) untuk Level 4, ditambah bukti nyata pemutakhiran SOP atau templat versi terbaru (v2.0) untuk Level 5.",
              isCorrect: true,
            },
            {
              id: "opt-b",
              label:
                "Cukup melampirkan ulang SK SOP lama yang ditandatangani dua tahun lalu dengan sampul tahun berjalan.",
              isCorrect: false,
            },
            {
              id: "opt-c",
              label:
                "Cukup melampirkan foto rapat umum akhir tahun tanpa notulen evaluasi indikator maupun matriks tindak lanjut.",
              isCorrect: false,
            },
          ],
          correctFeedback: {
            correctness_state: "correct",
            task_correction_ft:
              "Tepat: Level 4 Domain 2 mewajibkan reviu dan evaluasi minimal 1 (satu) kali dalam setahun yang terdokumentasi utuh, sedangkan Level 5 menuntut bukti tindak lanjut pemutakhiran nyata berdasarkan hasil reviu tersebut (JA-07).",
            process_guidance_fp:
              "Jadwalkan rapat evaluasi tahunan 45 menit memakai templat Berita Acara JA-07 dan catat minimal satu pemutakhiran konkret pada SOP atau dummy table untuk siklus tahun berikutnya.",
            self_regulation_fr:
              "Kapan tanggal rapat reviu dan evaluasi tahunan penyediaan data OPD Anda akan dikunci di kalender resmi tahun ini?",
            validator_flag: "NO_FS_PRAISE",
          },
          incorrectFeedback: {
            correctness_state: "incorrect",
            task_correction_ft:
              "Belum tepat: dokumen SOP statis atau foto rapat umum tanpa notulen khusus indikator gagal memenuhi syarat reviu dan evaluasi minimal 1 (satu) kali dalam setahun (Level 4) dan tindak lanjut pemutakhiran (Level 5).",
            process_guidance_fp:
              "Lengkapi keempat berkas wajib JA-07 (Undangan, Daftar Hadir, Notulen Evaluasi, dan Matriks Pemutakhiran) sebelum klaim Level 4-5 di SIMBATIK.",
            self_regulation_fr:
              "Periksa map eviden OPD Anda tahun lalu: perubahan nyata apa yang sudah tercatat setelah menerima masukan pengguna Bappeda atau Diskominfo?",
            validator_flag: "NO_FS_PRAISE",
          },
        },
      },
      aksiJa: {
        jobAidCode: "JA-07",
        title: "Susun Bundel Berita Acara Reviu & Pemutakhiran Tahunan",
        checklistSteps: [
          "Siapkan Undangan, Daftar Hadir, dan Notulen Reviu Tahunan yang mengevaluasi kepatuhan ARC, Gate 1-3, dan masukan pengguna (minimal 1 (satu) kali dalam setahun).",
          "Tetapkan minimal 1 pembaruan nyata (revisi SOP, dummy table v2.0, atau format CSV/API) di Matriks Pemutakhiran untuk siklus tahun berikutnya.",
        ],
        archiveNameTemplate: "[NamaOPD]_04_Reviu_Pemutakhiran_Tahunan",
      },
    },
  ],
};

export const STAGE_3_4_MODULES: Readonly<Record<string, InteractiveModuleDefinition>> = {
  "MOD-03": MOD_03_DEFINITION,
  "MOD-04": MOD_04_DEFINITION,
};

export function getStage34Module(
  moduleId: string,
): InteractiveModuleDefinition | undefined {
  return STAGE_3_4_MODULES[moduleId];
}

// Validate all embedded quick-check FeedbackPayloads at module load.
for (const mod of Object.values(STAGE_3_4_MODULES)) {
  for (const unit of mod.units) {
    if (unit.terapanLab.embed.kind === "quick-check") {
      assertValidFeedbackPayload(unit.terapanLab.embed.correctFeedback);
      assertValidFeedbackPayload(unit.terapanLab.embed.incorrectFeedback);
    }
  }
}
