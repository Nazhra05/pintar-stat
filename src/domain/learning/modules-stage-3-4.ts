import { assertValidFeedbackPayload } from "@/domain/assessment/feedback-validator";
import type { InteractiveModuleDefinition } from "@/domain/learning/modules-stage-1-2";

export const MOD_03_DEFINITION: InteractiveModuleDefinition = {
  moduleId: "MOD-03",
  title: "Pemeriksaan Kualitas, Kode Wilayah, & Perlindungan Privasi Data",
  subtitle:
    "Bersihkan data ganda, seragamkan kode wilayah dan fasilitas, uji kewajaran angka, tulis SOP revisi terbuka, dan lindungi identitas warga sebelum rilis.",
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
      title: "Hapus Data Ganda & Seragamkan Kode Wilayah Antar-Bidang",
      estMinutes: 10,
      sdiSubtask: "Pemeriksaan Data: Kunci Identitas Tunggal & Kode Referensi Baku",
      activeRail: "quality",
      epssCodes: ["1.4.1", "3.3.1"],
      glossaryTerms: [
        { termId: "GLOSS-05", term: "Kode Referensi" },
        { termId: "GLOSS-10", term: "Kompilasi Produk Administrasi (Kompromin)" },
      ],
      visualCue: {
        kind: "before-after",
        title: "Gabung Data Bansos & Kecamatan: Ejaan Campur vs Kode Baku",
        beforeLabel: "Contoh Bermasalah",
        afterLabel: "Contoh Rapi",
        beforeItems: [
          {
            label: "Gabung Nama",
            value: "'M. Yusuf' dan 'Muhamad Yusuf' dihitung sebagai dua penerima",
            issueNote: "Menggabung memakai ejaan nama membuat warga yang sama terhitung ganda.",
          },
          {
            label: "Nama Kecamatan",
            value: "Bidang A tulis 'Kec. Sungai Pagu', Bidang B tulis 'SPG'",
            issueNote: "Singkatan buatan sendiri membuat data dua bidang gagal menyambung.",
          },
          {
            label: "Kode Puskesmas",
            value: "Pakai nomor urut lokal 'PKM-01' di luar daftar kesehatan resmi",
            issueNote: "Tidak cocok saat digabungkan dengan laporan dinas kesehatan.",
          },
        ],
        afterItems: [
          {
            label: "Kunci Unik",
            value: "Gabung pakai ID identitas resmi + periode lalu hapus duplikat",
            benefitNote: "Satu warga hanya terhitung satu kali per periode layanan.",
          },
          {
            label: "Kode Wilayah",
            value: "Gunakan kode Kemendagri-Wilkerstat resmi (misal 131102)",
            benefitNote: "Semua bidang di satu dinas memakai kode kecamatan yang identik.",
          },
          {
            label: "Kode Fasyankes",
            value: "Rujuk kode fasilitas resmi Kementerian Kesehatan",
            benefitNote: "Data puskesmas dan rumah sakit langsung nyambung lintas OPD.",
          },
        ],
        panduNote:
          "Samakan kunci identitas dan kode wilayah antar-bidang dulu sebelum menjumlah angka.",
      },
      coachReference: {
        epssIndicators: ["1.4.1", "3.3.1"],
        coachNote:
          "Pembina mendampingi deduplikasi tahap integrasi GSBPM 5.1 (kunci identitas unik + periode) serta pemenuhan syarat Level 3 EPSS 1.4.1 (bobot 7,00% IPS, cegah M-08): seluruh unit dalam satu instansi wajib memakai satu kode referensi baku (Kemendagri-Wilkerstat di sig.bps.go.id dan Fasyankes Kepmenkes HK.01.07/MENKES/223/2022).",
      },
      masalahNyata: {
        headline: "Nama Warga Terhitung Ganda & Kode Kecamatan Beda Antar-Bidang",
        narrative:
          "Saat dua bidang dalam satu dinas menggabungkan daftar penerima bantuan sosial dan layanan kesehatan, warga bernama 'M. Yusuf' dan 'Muhamad Yusuf' terhitung dua kali karena dicocokkan menurut ejaan nama. Di saat yang sama, satu bidang menulis 'Kec. Sungai Pagu' sementara bidang lain memakai singkatan buatan 'SPG', sehingga rekap lintas bidang gagal menyambung ke peta dan portal.",
      },
      contohTerpandu: {
        title: "Tiga Aturan Gabung Tabel & Penyeragaman Kode di Dinas",
        stateAHint:
          "Bandingkan kolom Bermasalah dan Rapi pada kartu di atas: cek bagaimana kunci identitas tunggal dan kode wilayah resmi menghentikan hitung ganda.",
        stateBHint:
          "Pastikan seluruh bidang dalam satu OPD memakai daftar kode wilayah dan kode fasilitas yang persis sama sebelum tabel digabungkan.",
        stateCHint:
          "Verifikasi keseragaman kunci gabung plus periode serta kepatuhan kode wilayah nasional dan kode fasilitas kesehatan sebelum uji kewajaran.",
        keyPoints: [
          "Hapus Duplikat dengan Kunci Unik + Periode: Gabungkan data lintas bidang memakai identitas tunggal resmi (di ruang pengolahan internal), NPSN sekolah, atau ID fasilitas kesehatan plus periode bulan atau tahun, lalu hapus baris ganda sebelum dijumlahkan.",
          "Satu Kode Wilayah untuk Seluruh Bidang: Semua unit dalam satu dinas wajib memakai satu kode referensi yang seragam, yakni jembatan Kode Wilayah Kemendagri dan Wilkerstat BPS (sig.bps.go.id), bukan singkatan buatan tiap bidang.",
          "Kode Resmi Fasilitas Kesehatan: Untuk puskesmas, klinik, dan rumah sakit, pakai standar kode Fasyankes sesuai Kepmenkes No. HK.01.07/MENKES/223/2022 agar laporan kesehatan selalu konsisten.",
        ],
      },
      terapanLab: {
        title: "Pilah Masalah Penggabungan Data & Cara Membereskannya",
        instruction:
          "Pasangkan tiga temuan harian di berkas Excel OPD berikut ke langkah perbaikan yang paling tepat.",
        embed: {
          kind: "mini-role-sort",
          sortSpec: {
            kind: "mini-role-sort",
            title: "Kelompokkan Solusi Gabung Data OPD",
            prompt:
              "Pilih kelompok tindakan yang paling tepat untuk tiap temuan pada berkas gabungan berikut.",
            buckets: [
              {
                id: "dedup-kunci",
                label: "Kunci Unik + Periode",
                hint: "Gabung memakai ID resmi agar satu orang tidak terhitung dua kali",
              },
              {
                id: "kode-wilayah",
                label: "Kode Wilayah Baku",
                hint: "Samakan nama kecamatan dan nagari ke Kemendagri-Wilkerstat",
              },
              {
                id: "kode-fasyankes",
                label: "Kode Fasyankes Resmi",
                hint: "Gunakan kode fasilitas kesehatan standar Kementerian Kesehatan",
              },
            ],
            items: [
              {
                id: "item-1",
                text: "'M. Yusuf' dan 'Muhamad Yusuf' muncul sebagai dua penerima pada bulan yang sama",
                correctBucketId: "dedup-kunci",
                wrongHint:
                  "Dua ejaan nama untuk warga yang sama harus disatukan memakai kunci identitas resmi plus periode, bukan kode wilayah.",
              },
              {
                id: "item-2",
                text: "Bidang A menulis 'Kec. Sungai Pagu', sedangkan Bidang B menulis singkatan 'SPG'",
                correctBucketId: "kode-wilayah",
                wrongHint:
                  "Perbedaan ejaan dan singkatan kecamatan dibereskan dengan memetakan seluruh kolom ke Kode Wilayah Kemendagri-Wilkerstat.",
              },
              {
                id: "item-3",
                text: "Puskesmas Muara Labuh diberi kode lokal 'PKM-01' yang berbeda dengan daftar Dinas Kesehatan",
                correctBucketId: "kode-fasyankes",
                wrongHint:
                  "Kode lokal fasilitas kesehatan harus diganti ke kode Fasyankes resmi Kepmenkes agar selaras lintas dinas.",
              },
            ],
            solvedFeedback:
              "Tepat: kunci gabung unik plus periode mencegah hitung ganda, sedangkan pemetaan ke Kemendagri-Wilkerstat dan kode Fasyankes resmi menyatukan seluruh bidang dalam satu OPD.",
          },
        },
      },
      aksiJa: {
        jobAidCode: "JA-04",
        title: "Seragamkan Kunci Gabung & Kode Referensi Lintas Bidang",
        checklistSteps: [
          "Jalankan penghapusan duplikat berbasis kunci identitas unik plus periode pada ruang kerja internal tertutup.",
          "Petakan seluruh kolom kecamatan dan desa ke Kode Wilayah Kemendagri-Wilkerstat (sig.bps.go.id) atau kode Fasyankes Kepmenkes HK.01.07/MENKES/223/2022.",
        ],
        archiveNameTemplate: "[NamaOPD]_03_Kode_Referensi_Seragam",
      },
    },
    {
      unitId: "MOD-03-U2",
      unitNumber: 2,
      title: "Uji Kewajaran Angka, Catat Jeda Seri, & SOP Revisi Terbuka",
      estMinutes: 10,
      sdiSubtask: "Pemeriksaan Kualitas: Uji Kewajaran (Gate 3), Konsistensi Seri, & SOP Revisi Data",
      activeRail: "both",
      epssCodes: ["2.2.1", "2.5.1", "2.5.2", "3.3.1", "3.3.2"],
      glossaryTerms: [
        { termId: "GLOSS-12", term: "Quality Gates (QG)" },
        { termId: "GLOSS-03", term: "Metadata Statistik" },
      ],
      visualCue: {
        kind: "live-rule-toggle",
        title: "Lihat Efek Penahanan Outlier & Ralat Terbuka di Portal",
        prompt:
          "Nyalakan dua aturan pemeriksaan pasca-olahan pada kasus salah ketik umur balita 99 bulan dan susulan 45 guru honorer.",
        rules: [
          {
            id: "tahan-outlier",
            label: "Tahan angka janggal (99 bulan) & konfirmasi ke unit pengirim",
            defaultOn: false,
          },
          {
            id: "revisi-terbuka",
            label: "Terbitkan revisi terbuka v1.1 + catatan jeda seri 3 baris",
            defaultOn: false,
          },
        ],
        states: [
          {
            activeRuleIds: [],
            headline: "Angka Janggal Tayang & Versi Portal Membingungkan",
            metricLabel: "Kepercayaan Data",
            metricValue: "Ralat diam-diam merusak jejak",
            status: "bermasalah",
            consequence:
              "Umur 99 bulan lolos ke publik dan angka portal ditimpa tanpa jejak sehingga file unduhan Bappeda berbeda dengan angka portal.",
          },
          {
            activeRuleIds: ["tahan-outlier"],
            headline: "Angka Salah Tertahan, Tapi Riwayat Ralat Masih Gelap",
            metricLabel: "Kepercayaan Data",
            metricValue: "Outlier aman, revisi masih tertutup",
            status: "perlu-perbaikan",
            consequence:
              "Kesalahan ketik 99 bulan tertahan sebelum rilis, namun perbaikan angka susulan tanpa catatan versi tetap membuat pengguna bingung.",
          },
          {
            activeRuleIds: ["revisi-terbuka"],
            headline: "Ralat Sudah Terbuka, Tapi Filter Kewajaran Belum Jalan",
            metricLabel: "Kepercayaan Data",
            metricValue: "Revisi rapi, outlier masih lolos",
            status: "perlu-perbaikan",
            consequence:
              "Pengguna mengetahui tanggal pembaruan versi, tetapi angka mustahil seperti 99 bulan masih berisiko lolos jika tidak ditahan sejak awal.",
          },
          {
            activeRuleIds: ["tahan-outlier", "revisi-terbuka"],
            headline: "Data Wajar, Konsisten, & Ralat Tercatat Rapi",
            metricLabel: "Kepercayaan Data",
            metricValue: "Siap rilis & dapat diaudit",
            status: "rapi",
            consequence:
              "Outlier dikonfirmasi langsung ke sumber, jeda seri dijelaskan dalam 3 baris, dan setiap koreksi tercatat terbuka pada versi v1.1.",
          },
        ],
        fallbackConsequence:
          "Gabungkan penahanan angka janggal sebelum tayang dan pengumuman revisi terbuka setiap kali ada perbaikan pasca-rilis.",
      },
      coachReference: {
        epssIndicators: ["2.2.1", "2.5.1", "2.5.2", "3.3.1", "3.3.2"],
        coachNote:
          "Pembina mengawal Quality Gate 3 (EPSS 2.2.1 = 3,84% IPS), penjelasan konsistensi lintas sumber & break in series (2.5.1/2.5.2, cegah M-11), serta dokumen 1-halaman SOP Revisi Data (2.2.1 kriteria ke-5, cegah M-15).",
      },
      masalahNyata: {
        headline: "Angka Umur Balita 99 Bulan Lolos & Ralat Diam-Diam di Portal",
        narrative:
          "Pada tabel penerima bantuan gizi, sel umur balita tercatat 99 bulan karena salah ketik dari 19 bulan dan terlanjur tayang ke publik. Sebulan kemudian, staf mengganti angka di portal secara diam-diam tanpa catatan revisi, sehingga angka laporan tahunan dinas berbeda dengan versi unduhan lama di Bappeda. Sementara itu, selisih data anggota kelompok tani dengan hasil survei BPS dibiarkan tanpa penjelasan cakupan.",
      },
      contohTerpandu: {
        title: "Tiga Pengaman Pasca-Olahan: Uji Kewajaran, Jeda Seri, & Revisi Terbuka",
        stateAHint:
          "Nyalakan dua sakelar aturan pada simulasi di atas untuk melihat dampak menahan angka janggal dan mengumumkan revisi terbuka.",
        stateBHint:
          "Bedakan angka mustahil yang harus dikonfirmasi ulang dari selisih sah antar-sumber akibat perbedaan cakupan.",
        stateCHint:
          "Pastikan setiap rilis koreksi memakai versi berkas baru, tanggal ralat, dan catatan jeda seri bila definisi tahun ini berubah.",
        keyPoints: [
          "Uji Kewajaran (Gate 3): Periksa rentang masuk akal seluruh kolom (misal umur balita 0-59 bulan, persentase 0-100%). Angka mustahil seperti 99 bulan wajib ditahan dan dikonfirmasi ke Puskesmas atau unit pengirim, bukan ditebak asal.",
          "Penjelasan Selisih Sumber & Jeda Seri (break in series): Selisih angka register dinas (misal anggota kelompok tani) dengan survei BPS tidak berarti data dinas salah, namun perbedaan cakupannya wajib ditulis jelas. Bila definisi tahun ini berubah, sertakan catatan kaki break in series.",
          "SOP Revisi Data 1 Halaman: Mengubah angka tayang secara diam-diam merusak kepercayaan pengguna. Wajib terapkan SOP Revisi Data tertulis yang mencatat tanggal revisi, versi baru, bagian yang berubah, dan alasan teknisnya.",
        ],
      },
      terapanLab: {
        title: "Pilih Prosedur Ralat Angka yang Sudah Terlanjur Tayang",
        instruction:
          "Dua minggu setelah tabel guru honorer tayang di Portal Satu Data, Dinas Pendidikan menemukan 45 guru swasta terlambat masuk. Kepala Subbag meminta staf menimpa file portal diam-diam agar kesalahan tidak diketahui Bappeda. Pilih penilaian paling tepat:",
        embed: {
          kind: "quick-check",
          question:
            "Mengapa menimpa angka yang sudah terbit secara diam-diam merusak tata kelola data OPD?",
          options: [
            {
              id: "opt-a",
              label:
                "Melanggar SOP Revisi Data karena setiap ralat pasca-rilis wajib mengumumkan versi baru, tanggal, dan alasan perubahan ke pengguna serta Walidata.",
              isCorrect: true,
            },
            {
              id: "opt-b",
              label:
                "Sudah cukup aman selama angka total di file Excel portal langsung berubah ke jumlah terbaru sebelum rapat pembahasan anggaran bersama Bappeda.",
              isCorrect: false,
            },
            {
              id: "opt-c",
              label:
                "Tidak diperbolehkan merevisi angka jenis apa pun sepanjang tahun anggaran berjalan walaupun ditemukan kekurangan data susulan dari sekolah swasta.",
              isCorrect: false,
            },
          ],
          correctFeedback: {
            correctness_state: "correct",
            task_correction_ft:
              "Tepat: SOP Revisi Data memastikan setiap pengguna yang telanjur mengunduh file versi lama mengetahui adanya pembaruan angka beserta tanggal dan alasannya.",
            process_guidance_fp:
              "Terapkan templat 1-halaman SOP Revisi Data: terbitkan versi v1.1 dengan keterangan tanggal ralat ('susulan 45 guru sekolah swasta') lalu kirim pemberitahuan ke Walidata Diskominfo.",
            self_regulation_fr:
              "Apakah OPD Anda saat ini sudah memiliki catatan SOP tertulis untuk mengumumkan pembaruan atau ralat tabel yang telanjur tayang?",
            validator_flag: "NO_FS_PRAISE",
          },
          incorrectFeedback: {
            correctness_state: "incorrect",
            task_correction_ft:
              "Belum tepat: angka yang kurang tetap wajib dikoreksi (bukan dibiarkan salah), tetapi menimpa file diam-diam memicu angka ganda antara arsip unduhan lama dan portal.",
            process_guidance_fp:
              "Gunakan alur revisi terbuka: catat nomor versi baru, tanggal, bagian yang berubah, serta alasan teknisnya sebelum mengunggah pembaruan ke Walidata.",
            self_regulation_fr:
              "Periksa riwayat perubahan angka pada portal atau laporan OPD Anda: adakah koreksi bulan lalu yang tidak disertai catatan versi?",
            validator_flag: "NO_FS_PRAISE",
          },
        },
      },
      aksiJa: {
        jobAidCode: "JA-05",
        title: "Jalankan Uji Kewajaran, Catatan Seri, & SOP Revisi 1 Halaman",
        checklistSteps: [
          "Uji rentang wajar seluruh kolom numerik (Gate 3) dan tahan nilai janggal untuk dikonfirmasi ulang ke unit pengirim.",
          "Tulis catatan kaki 3 baris bila terjadi jeda seri (break in series) atau perbedaan cakupan dengan data sumber lain.",
          "Lampirkan catatan 1-halaman SOP Revisi Data setiap kali terjadi ralat angka setelah tabel terbit.",
        ],
        archiveNameTemplate: "[NamaOPD]_03_Gate3_LogRevisi",
      },
    },
    {
      unitId: "MOD-03-U3",
      unitNumber: 3,
      title: "Lindungi Privasi Warga: Hapus Pengenal & Tekan Sel Kecil",
      estMinutes: 12,
      sdiSubtask: "Perlindungan Privasi: Hapus SIM-NIK & Kontrol Sel Kecil n <= 2",
      activeRail: "quality",
      epssCodes: ["3.3.2", "4.1.4", "5.3.2"],
      glossaryTerms: [
        { termId: "GLOSS-13", term: "Statistical Disclosure Control" },
      ],
      visualCue: {
        kind: "before-after",
        title: "Tabel Kasus Desa: Risiko Bocor Identitas vs Perlindungan Sel Kecil",
        beforeLabel: "Contoh Bermasalah",
        afterLabel: "Contoh Aman",
        beforeItems: [
          {
            label: "Kolom Identitas",
            value: "Sheet publik memuat kode SIM-NIK-0003 dan alamat RT/RW warga",
            issueNote: "Identitas warga tetap bisa dilacak meski kolom nama sudah dihapus.",
          },
          {
            label: "Sel Kecil Desa",
            value: "Nagari Lubuk Gadang: 1 penderita penyakit langka (n = 1)",
            issueNote: "Satu-satunya warga dengan kondisi tersebut langsung dikenali tetangga.",
          },
          {
            label: "Paket Unduhan",
            value: "Data mentah individu dan tabel agregat ditaruh di tautan yang sama",
            issueNote: "Siapa pun yang membuka tautan publik bisa mengunduh rincian pribadi.",
          },
        ],
        afterItems: [
          {
            label: "Hapus Pengenal",
            value: "Hapus Nama, NIK/SIM-NIK, KK, dan alamat sebelum jadi berkas publik",
            benefitNote: "File terbuka hanya berisi angka ringkasan yang bersih.",
          },
          {
            label: "Tekan Sel n <= 2",
            value: "Gabungkan sel n = 1 atau n = 2 ke tingkat Kecamatan atau beri tanda tekan",
            benefitNote: "Melindungi warga pada kasus sensitif dari tebakan tidak langsung.",
          },
          {
            label: "Pisah 3 Akses",
            value: "Pisahkan Terbuka (portal), Terbatas (ber-PKS), dan Tertutup (internal)",
            benefitNote: "Kerja sama lintas dinas tetap jalan dengan izin dan catatan akses.",
          },
        ],
        panduNote:
          "Menghapus kolom nama saja belum aman jika masih ada nomor identitas atau sel desa yang hanya berisi 1 sampai 2 orang.",
      },
      coachReference: {
        epssIndicators: ["3.3.2", "4.1.4", "5.3.2"],
        coachNote:
          "Pembina mengawal penerapan Statistical Disclosure Control GSBPM 6.4 (UU 16/1997 Ps. 21 & UU 27/2022 PDP), penekanan sel kecil n <= 2 beserta sel komplementer, penghapusan SIM-NIK dari berkas terbuka (4.1.4), serta klasifikasi 3 tingkat akses (5.3.2, cegah M-10).",
      },
      masalahNyata: {
        headline: "Tabel Desa Tanpa Nama Masih Membocorkan Identitas Pasien",
        narrative:
          "Dengan alasan keterbukaan informasi, sebuah tabel Excel publik memuat kode identitas SIM-NIK dan rincian Desa beserta Jenis Penyakit Langka yang bernilai sel n = 1. Meski kolom nama sudah dihapus pada draf kedua, warga desa tetap langsung mengenali siapa satu-satunya warga dengan kondisi tersebut di nagarinya.",
      },
      contohTerpandu: {
        title: "Tiga Lapis Perlindungan Privasi Sebelum Berkas Rilis",
        stateAHint:
          "Bandingkan contoh bermasalah dan aman pada kartu di atas, lalu periksa apakah ada sel bernilai 1 atau 2 di tabel desa Anda.",
        stateBHint:
          "Pastikan penghapusan kolom nama tidak menyisakan kombinasi alamat atau kasus langka yang mudah ditebak.",
        stateCHint:
          "Verifikasi bahwa berkas Terbuka bebas pengenal langsung maupun risiko sel kecil n <= 2 beserta sel pasangannya.",
        keyPoints: [
          "Lapis 1 Hapus Pengenal Langsung (SIM-NIK & Identitas): Berkas Terbuka dilarang keras memuat Nama Lengkap, NIK atau SIM-NIK, Nomor KK, Alamat RT/RW, atau koordinat rumah warga.",
          "Lapis 2 Tekan Sel Kecil (n <= 2) & Gabungkan Wilayah: Bila rincian tingkat desa memiliki n = 1 atau n = 2 pada data sensitif (penyakit langka, kekerasan anak, disabilitas berat, kemiskinan ekstrem), naikkan ringkasan ke tingkat Kecamatan atau sembunyikan sel sensitif beserta sel pasangannya.",
          "Lapis 3 Pisahkan Tiga Tingkat Akses: Terbuka (tabel ringkasan bersih untuk Portal Satu Data), Terbatas (data rinci tanpa nama dengan perjanjian kerja sama dan catatan akses), dan Tertutup (data ber-NIK mentah hanya untuk operasional internal resmi).",
        ],
      },
      terapanLab: {
        title: "Lab Pembersihan Tabel & Kontrol Privasi",
        instruction:
          "Klik setiap sel bermasalah pada kedua lembar tabel dan panel rincian variabel di bawah ini, lalu pilih alasan pelanggaran yang tepat hingga pratinjau CSV bersih lolos aturan privasi.",
        embed: {
          kind: "defect-spotter",
        },
      },
      aksiJa: {
        jobAidCode: "JA-06",
        title: "Terapkan Daftar Periksa Privasi & Label Tingkat Akses",
        checklistSteps: [
          "Hapus total kolom identitas langsung (Nama, SIM-NIK/NIK, Alamat) dari salinan rilis Terbuka.",
          "Periksa setiap sel tabel desa: gabungkan ke Kecamatan atau tekan sel bernilai n <= 2 pada variabel sensitif.",
          "Beri label akses resmi (Terbuka, Terbatas, atau Tertutup) sebelum berkas dibagikan atau diarsipkan.",
        ],
        archiveNameTemplate: "[NamaOPD]_03_Uji_Privasi_64",
      },
    },
    {
      unitId: "MOD-03-U4",
      unitNumber: 4,
      title: "Audit Kasus Lintas Dinas: Penertiban Privasi & Kesepakatan Data",
      estMinutes: 12,
      sdiSubtask: "Audit Kasus Lintas OPD: Penyelarasan Kunci Data & Perlindungan Privasi",
      activeRail: "both",
      epssCodes: ["1.4.1", "3.3.2", "4.1.4", "4.3.2", "5.3.2"],
      glossaryTerms: [
        { termId: "GLOSS-05", term: "Kode Referensi" },
        { termId: "GLOSS-13", term: "Statistical Disclosure Control" },
      ],
      visualCue: {
        kind: "live-rule-toggle",
        title: "Uji Dampak Penertiban Kebocoran & Kesepakatan Kunci Lintas Dinas",
        prompt:
          "Nyalakan langkah perbaikan pada kasus gagal padan 38% data kemiskinan Dinsos-Dinkes-Dukcapil dan terlanjur tayangnya SIM-NIK di web.",
        rules: [
          {
            id: "tarik-berkas-publik",
            label: "Tarik berkas ber-SIM-NIK dari web & ganti agregat aman",
            defaultOn: false,
          },
          {
            id: "sepakati-kunci-forum",
            label: "Kunci satu identitas gabung internal lewat Berita Acara Forum Satu Data",
            defaultOn: false,
          },
        ],
        states: [
          {
            activeRuleIds: [],
            headline: "Data Warga Bocor & 38% Penerima Gagal Dipadankan",
            metricLabel: "Status Kepatuhan",
            metricValue: "Pelanggaran privasi & kunci beda",
            status: "bermasalah",
            consequence:
              "Alamat dan SIM-NIK warga terbuka untuk umum, sementara Dinsos dan Dinkes tetap gagal mencocokkan 38% daftar penerima bantuan.",
          },
          {
            activeRuleIds: ["tarik-berkas-publik"],
            headline: "Web Publik Aman, Tapi Ego Kunci Lintas Dinas Masih Buntu",
            metricLabel: "Status Kepatuhan",
            metricValue: "Privasi aman, padan data masih macet",
            status: "perlu-perbaikan",
            consequence:
              "Berkas sensitif sudah ditarik dari publik, namun Dinsos dan Dinkes belum sepakat memakai kunci identitas dan kode wilayah yang sama.",
          },
          {
            activeRuleIds: ["sepakati-kunci-forum"],
            headline: "Kunci Internal Seragam, Tapi Berkas Publik Masih Bocor",
            metricLabel: "Status Kepatuhan",
            metricValue: "Padan lancar, web publik masih berisiko",
            status: "perlu-perbaikan",
            consequence:
              "Integrasi lintas OPD mulai berjalan mulus, namun daftar penerima ber-SIM-NIK di situs terbuka harus segera diturunkan.",
          },
          {
            activeRuleIds: ["tarik-berkas-publik", "sepakati-kunci-forum"],
            headline: "Publik Terima Agregat Aman & Pertukaran Internal Ber-PKS",
            metricLabel: "Status Kepatuhan",
            metricValue: "Privasi terjaga & integrasi tuntas",
            status: "rapi",
            consequence:
              "Situs publik hanya memuat agregat lolos kontrol sel n <= 2, sedangkan pertukaran mikro lintas dinas berjalan resmi berdasar Berita Acara dan log akses.",
          },
        ],
        fallbackConsequence:
          "Tarik seketika berkas publik yang memuat identitas warga, lalu kunci standar pertukaran data internal melalui Forum Satu Data.",
      },
      coachReference: {
        epssIndicators: ["1.4.1", "3.3.2", "4.1.4", "4.3.2", "5.3.2"],
        coachNote:
          "Pembina mengarahkan State C Audit Mandiri (CASE-05): penertiban darurat kebocoran data mikro (4.1.4, 5.3.2), penyeragaman kunci integrasi lintas instansi (1.4.1), serta pengesahan PKS/Berita Acara Forum SDI (4.3.2).",
      },
      masalahNyata: {
        headline: "Integrasi Kemiskinan Ekstrem Macet 38% & Bocornya SIM-NIK Publik",
        narrative:
          "Penggabungan data penerima bansos Dinsos (memakai ID lokal KSM-2025), Dinkes (nomor kartu JKN), dan Dukcapil gagal memadankan 38% nama warga karena tidak memakai kunci identitas yang sama. Di saat yang sama, seorang staf mengunggah daftar penerima ber-SIM-NIK dan alamat rumah ke web publik dengan label Data Terbuka.",
      },
      contohTerpandu: {
        title: "Penertiban Darurat Privasi & Kesepakatan Forum Satu Data",
        stateAHint:
          "Coba nyalakan kedua langkah pada simulasi di atas untuk melihat pemisahan paket publik dari pertukaran terbatas lintas dinas.",
        stateBHint:
          "Bedakan paket Terbuka (agregat lolos uji sel kecil) dari paket Terbatas yang mensyaratkan perjanjian kerja sama dan catatan akses.",
        stateCHint:
          "Susun diagnosis audit mandiri penuh tanpa petunjuk awal pada meja studi kasus di bawah ini.",
        keyPoints: [
          "Tindakan Darurat Kebocoran: Turunkan (take down) seketika berkas publik yang memuat kode identitas warga, nama ibu kandung, atau alamat rumah, lalu ganti dengan agregat kecamatan.",
          "Kunci Gabung Seragam & Berita Acara Forum Satu Data: Seluruh OPD wajib menyepakati satu kunci pertukaran internal dan Kode Wilayah Kemendagri melalui Berita Acara atau PKS Forum Satu Data lengkap dengan prinsip minimasi data dan log akses, bukan saling menyalahkan antar-dinas.",
        ],
      },
      terapanLab: {
        title: "Meja Audit Mandiri Kasus Dinsos-Dukcapil",
        instruction:
          "Pilih seluruh masalah tata kelola dan privasi pada berkas penggabungan Dinsos-Dukcapil, lalu susun langkah koreksi dan kesepakatan Forum Satu Data yang tepat.",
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
          "Ajukan draf Berita Acara atau PKS Berbagi Pakai Data Terbatas ke Forum Satu Data bila memerlukan pertukaran data rinci lintas OPD.",
        ],
        archiveNameTemplate: "[NamaOPD]_03_Audit_Privasi_LintasOPD",
      },
    },
  ],
};

export const MOD_04_DEFINITION: InteractiveModuleDefinition = {
  moduleId: "MOD-04",
  title: "Penyebarluasan Format Terbuka, Jadwal Rilis, & Reviu Tahunan",
  subtitle:
    "Lengkapi verifikasi Walidata dan sinkronisasi metadata, rilis CSV/API dengan arsip terjaga, terbitkan kalender rilis resmi, dan lakukan evaluasi serta pembaruan setiap tahun.",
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
      title: "Pemeriksaan Walidata & Sinkronisasi Metadata Sebelum Tayang",
      estMinutes: 12,
      sdiSubtask: "Gerbang Verifikasi Walidata & Penyelarasan Metadata Akhir",
      activeRail: "metadata",
      epssCodes: ["1.2.1", "1.3.1", "2.5.1", "3.4.1", "4.3.4"],
      glossaryTerms: [
        { termId: "GLOSS-07", term: "Walidata" },
        { termId: "GLOSS-08", term: "Walidata Pendukung" },
        { termId: "GLOSS-03", term: "Metadata Statistik" },
      ],
      visualCue: {
        kind: "before-after",
        title: "Berkas Kiriman ke Walidata: Ditolak vs Lolos Verifikasi",
        beforeLabel: "Berkas Ditolak",
        afterLabel: "Paket Lolos Tayang",
        beforeItems: [
          {
            label: "Format File",
            value: "Hanya PDF scan tanda tangan tanpa tabel CSV atau XLSX rapi",
            issueNote: "Portal Satu Data tidak dapat membaca angka dari gambar pindai.",
          },
          {
            label: "Metadata & Kode",
            value: "Metadata ditunda November dan memakai kode lokal KEC-PEM-09",
            issueNote: "Angka rilis tidak punya catatan rumus dan gagal dipetakan.",
          },
          {
            label: "Lonjakan Angka",
            value: "Angka 8,1% naik jadi 14,6% tanpa keterangan perubahan definisi",
            issueNote: "Pembaca salah mengira kondisi memburuk drastis dalam setahun.",
          },
        ],
        afterItems: [
          {
            label: "Tabel Terbuka",
            value: "Lampirkan CSV atau XLSX satu baris judul plus kode Kemendagri sah",
            benefitNote: "Siap diimpor ke Portal Satu Data dan e-Walidata SIPD-RI.",
          },
          {
            label: "Metadata Melekat",
            value: "Isian Kegiatan, Variabel, dan Indikator persis cocok dengan tabel final",
            benefitNote: "Pegawai baru pasca-mutasi langsung paham cara menghitungnya.",
          },
          {
            label: "Catatan Jeda Seri",
            value: "Cantumkan catatan 3 baris tentang tambahan syarat definisi baru",
            benefitNote: "Walidata menyetujui rilis karena perubahan seri dijelaskan jujur.",
          },
        ],
        panduNote:
          "Walidata Diskominfo tidak memperbaiki angka dinas secara diam-diam, tetapi mengembalikan berkas beserta daftar perbaikan jelas.",
      },
      coachReference: {
        epssIndicators: ["1.2.1", "1.3.1", "2.5.1", "3.4.1", "4.3.4"],
        coachNote:
          "Pembina mengawal sinkronisasi data-metadata GSBPM 7.1 / 6.1.1 (MS-Keg 9, MS-Var 12, MS-Ind 14 atribut) pada INDAH, Portal SDI, dan e-Walidata SIPD-RI (Permendagri 5/2024), serta batas kewenangan pembinaan Walidata (4.3.4) melalui studi kasus PUPR (CASE-04, cegah M-09).",
      },
      masalahNyata: {
        headline: "Berkas PUPR Ditolak Walidata: PDF Scan, Kode Lokal, & Metadata Kosong",
        narrative:
          "Dinas PUPR mengirim berkas Rekap_RTLH_AirMinum_2025.pdf hasil scan tanda tangan tanpa file CSV, menunda pengisian metadata variabel hingga November, memakai kode buatan KEC-PEM-09, dan menyembunyikan perubahan definisi yang membuat angka melonjak dari 8,1% ke 14,6%. Akibatnya, catatan di INDAH dan Portal Satu Data tidak sinkron dengan tabel rilis.",
      },
      contohTerpandu: {
        title: "Gerbang Pemeriksaan Walidata & Penyelarasan Metadata",
        stateAHint:
          "Bandingkan berkas ditolak dan paket lolos tayang pada kartu di atas sebelum mengaudit kasus Dinas PUPR di bawah.",
        stateBHint:
          "Pastikan tiga syarat masuk Walidata terpenuhi bersama: CSV rapi, metadata selaras dengan tabel final, dan kode wilayah resmi plus catatan jeda seri.",
        stateCHint:
          "Susun Nota Pengembalian Verifikasi Walidata secara mandiri agar produsen data tahu persis bagian mana yang wajib diperbaiki.",
        keyPoints: [
          "Sinkronisasi Akhir Data dan Metadata: Selaraskan catatan Kegiatan (9 isian), Variabel (12 isian), dan Indikator (14 isian) dengan tabel final sebelum diunggah ke INDAH, Portal Satu Data, dan e-Walidata SIPD-RI (Permendagri 5/2024).",
          "Fungsi Anti-Mutasi Metadata: Metadata harus melekat bersama datanya saat tayang agar pegawai pengganti setelah mutasi langsung memahami definisi dan rumus indikator.",
          "Batas Peran Walidata: Walidata Diskominfo tidak memperbaiki angka Produsen Data secara sepihak; Walidata mengembalikan berkas disertai catatan perbaikan jelas dan menawarkan sesi pendampingan.",
        ],
      },
      terapanLab: {
        title: "Nota Pengembalian Verifikasi Walidata: Kasus Dinas PUPR",
        instruction:
          "Dalam peran sebagai Walidata Diskominfo, identifikasi seluruh kekurangan pada berkas ajuan Dinas PUPR serta pilih langkah perbaikan wajib sebelum tabel boleh tayang ulang.",
        embed: {
          kind: "case-workbench",
          caseId: "CASE-04",
        },
      },
      aksiJa: {
        jobAidCode: "JA-03",
        title: "Sinkronkan Metadata Final Sebelum Serah Terima Walidata",
        checklistSteps: [
          "Cocokkan cakupan wilayah, periode rujukan, dan rumus pada catatan Kegiatan, Variabel, serta Indikator terhadap tabel final.",
          "Pastikan tautan metadata INDAH dan entri e-Walidata SIPD-RI sudah konsisten sebelum persetujuan tayang Portal Satu Data.",
        ],
        archiveNameTemplate: "[NamaOPD]_04_Sinkron_Metadata_611",
      },
    },
    {
      unitId: "MOD-04-U2",
      unitNumber: 2,
      title: "Format Terbuka CSV/API, Klasifikasi Akses, & Arsip Terjaga",
      estMinutes: 10,
      sdiSubtask: "Penyebarluasan Multi-Format, Tingkat Akses, & Pengarsipan Resmi",
      activeRail: "quality",
      epssCodes: ["1.3.1", "2.4.1", "2.4.2", "2.4.3", "3.4.1", "5.3.2"],
      glossaryTerms: [
        { termId: "GLOSS-04", term: "Interoperabilitas Data" },
        { termId: "GLOSS-01", term: "Satu Data Indonesia (SDI)" },
      ],
      visualCue: {
        kind: "before-after",
        title: "Rilis Tabel Tahunan: PDF di Blog Dinas vs Paket Portal Satu Data",
        beforeLabel: "Cara Lama (Bermasalah)",
        afterLabel: "Standar Paket Rilis",
        beforeItems: [
          {
            label: "Format Unduhan",
            value: "Hanya PDF scan statis di halaman berita situs pribadi dinas",
            issueNote: "Angka tidak bisa disalin atau diolah ulang oleh Bappeda maupun peneliti.",
          },
          {
            label: "Arsip Tahunan",
            value: "File tahun lalu langsung ditimpa oleh file tahun berjalan",
            issueNote: "Riwayat angka tahun sebelumnya hilang dan tidak bisa dibandingkan.",
          },
          {
            label: "Layanan Tanya",
            value: "Tidak ada katalog dataset maupun kontak bantuan pengguna",
            issueNote: "Pengguna data bingung harus bertanya ke bidang mana saat ada kendala.",
          },
        ],
        afterItems: [
          {
            label: "Multi-Format",
            value: "Sediakan CSV, XLSX rapi, dan API selain ringkasan infografis/PDF",
            benefitNote: "Langsung terbaca mesin, portal, maupun alat analisis data.",
          },
          {
            label: "Pintu & Arsip",
            value: "Rilis lewat Portal Satu Data dan simpan tiap versi tahunan di arsip",
            benefitNote: "Data Terbuka terpisah dari Terbatas/Tertutup dan riwayat tetap utuh.",
          },
          {
            label: "Layanan Resmi",
            value: "Tampilkan katalog rilis, jam layanan bantuan, dan target waktu jawab",
            benefitNote: "Pengguna data mendapat kepastian jalur bantuan saat butuh klarifikasi.",
          },
        ],
        panduNote:
          "PDF bagus untuk dibaca sekilas, tetapi CSV atau API wajib ada agar data bisa dipakai ulang dan arsip tahun lalu tidak boleh ditimpa.",
      },
      coachReference: {
        epssIndicators: ["1.3.1", "2.4.1", "2.4.2", "2.4.3", "3.4.1", "5.3.2"],
        coachNote:
          "Pembina memastikan diseminasi multi-format terbuka terbaca mesin (2.4.3, 1.3.1, cegah M-07), pintu tunggal Portal SDI dengan 3 tingkat akses (5.3.2), katalog publikasi dan layanan pengguna ber-SLA (2.4.2, 3.4.1), serta SOP pengarsipan historis (2.4.1).",
      },
      masalahNyata: {
        headline: "Hanya Merilis PDF Statis di Berita Web Tanpa Arsip & Layanan Bantuan",
        narrative:
          "Sebuah dinas mengunggah tabel laporan hanya berupa berkas PDF statis di halaman berita situs web pribadi dinas tanpa versi CSV atau XLSX bersih, tanpa katalog dataset, tanpa kontak layanan bantuan pengguna, dan menimpa file tahun lalu sehingga seri historisnya hilang.",
      },
      contohTerpandu: {
        title: "Standar Aksesibilitas & Penyebarluasan Multi-Format Portal Satu Data",
        stateAHint:
          "Bandingkan rilis PDF statis dengan standar paket multi-format pada kartu di atas.",
        stateBHint:
          "Pastikan setiap paket rilis memiliki versi CSV/XLSX/API, catatan teknis, kontak layanan bantuan, dan penyimpanan arsip terpisah.",
        stateCHint:
          "Verifikasi kepatuhan format terbuka, pintu tunggal Portal Satu Data, tiga tingkat akses, serta kelengkapan arsip historis sebelum rilis.",
        keyPoints: [
          "Multi-Format Terbuka: Rilis tabel olahan dalam format terbuka terbaca mesin seperti CSV, XLSX rapi, dan layanan API (JSON) di samping ringkasan infografis atau PDF.",
          "Tingkat Akses & Pintu Tunggal Portal Satu Data: Publikasikan dataset Terbuka lewat Portal Satu Data dan e-Walidata dengan metadata melekat; simpan berkas Terbatas (ber-perjanjian) dan Tertutup (internal ber-NIK) secara terpisah.",
          "Pengarsipan & Layanan Pengguna: Simpan versi historis tahun lalu di arsip resmi agar tidak tertimpa, tampilkan katalog publikasi, serta cantumkan jam layanan bantuan dan batas waktu jawaban secara terbuka.",
        ],
      },
      terapanLab: {
        title: "Kelompokkan Tugas Penyebarluasan & Pengarsipan OPD",
        instruction:
          "Pasangkan tiga temuan rilis data OPD berikut ke aturan penyebarluasan yang paling sesuai.",
        embed: {
          kind: "mini-role-sort",
          sortSpec: {
            kind: "mini-role-sort",
            title: "Pilah Aturan Rilis Multi-Format & Arsip",
            prompt:
              "Tentukan kelompok aturan yang tepat untuk menyelesaikan tiap kendala rilis data berikut.",
            buckets: [
              {
                id: "format-terbuka",
                label: "Format Terbuka CSV/API",
                hint: "Sediakan tabel terbaca mesin selain PDF",
              },
              {
                id: "kanal-akses",
                label: "Portal Tunggal & Akses",
                hint: "Pisahkan Terbuka, Terbatas, dan Tertutup di Portal Satu Data",
              },
              {
                id: "arsip-layanan",
                label: "Arsip & Layanan Pengguna",
                hint: "Simpan riwayat tahun lalu dan cantumkan kontak bantuan",
              },
            ],
            items: [
              {
                id: "item-1",
                text: "Tabel kemiskinan hanya tersedia sebagai foto atau PDF scan tanda tangan",
                correctBucketId: "format-terbuka",
                wrongHint:
                  "PDF scan tidak dapat dibaca mesin; wajib sertakan berkas CSV, XLSX rapi, atau endpoint API.",
              },
              {
                id: "item-2",
                text: "Data ber-NIK ikut tercampur pada tautan unduhan umum di situs web pribadi dinas",
                correctBucketId: "kanal-akses",
                wrongHint:
                  "Data Terbuka harus melewati Portal Satu Data dan dipisahkan tegas dari berkas Terbatas atau Tertutup.",
              },
              {
                id: "item-3",
                text: "File tahun 2024 dihapus setiap kali tabel tahun 2025 diunggah ke folder publik",
                correctBucketId: "arsip-layanan",
                wrongHint:
                  "Riwayat tahun sebelumnya tidak boleh ditimpa dan harus tersimpan rapi dalam arsip resmi OPD.",
              },
            ],
            solvedFeedback:
              "Tepat: paket rilis resmi memadukan format terbuka CSV/API, pemisahan akses lewat Portal Satu Data, serta arsip historis yang tidak pernah tertimpa.",
          },
        },
      },
      aksiJa: {
        jobAidCode: "JA-06",
        title: "Siapkan Paket Rilis Multi-Format, Label Akses, & Arsip",
        checklistSteps: [
          "Ekspor tabel final menjadi format terbuka CSV dan XLSX rapi (atau endpoint API) bersama ringkasan PDF bila perlu.",
          "Cantumkan label akses (Terbuka, Terbatas, atau Tertutup), catatan teknis, dan kontak unit layanan bantuan pengguna.",
          "Simpan versi tahunan ke folder arsip resmi tanpa menimpa rilis tahun sebelumnya.",
        ],
        archiveNameTemplate: "[NamaOPD]_04_Paket_Rilis_MultiFormat",
      },
    },
    {
      unitId: "MOD-04-U3",
      unitNumber: 3,
      title: "Kalender Rilis Terjadwal (ARC) & Alur Balik Jika Unit Belum Setor",
      estMinutes: 10,
      sdiSubtask: "Ketepatan Jadwal Rilis (ARC) & Pengulangan Tahap 2 Saat Data Kurang",
      activeRail: "quality",
      epssCodes: ["2.3.1", "2.3.2", "3.2.1", "3.4.1"],
      glossaryTerms: [
        { termId: "GLOSS-16", term: "Advanced Release Calendar (ARC)" },
        { termId: "GLOSS-11", term: "GSBPM" },
      ],
      visualCue: {
        kind: "live-rule-toggle",
        title: "Lihat Efek Kalender Rilis ARC & Pengulangan ke Tahap 2",
        prompt:
          "Nyalakan aturan jadwal dan kelengkapan unit saat 2 kecamatan terlambat setor menjelang tanggal rilis.",
        rules: [
          {
            id: "umumkan-arc",
            label: "Umumkan tanggal target di kalender ARC sejak awal tahun",
            defaultOn: false,
          },
          {
            id: "putar-tahap-2",
            label: "Tahan angka parsial & putar balik ke Tahap 2 saat unit kurang",
            defaultOn: false,
          },
        ],
        states: [
          {
            activeRuleIds: [],
            headline: "Rilis Dadakan & Angka Setengah Jadi Terbit",
            metricLabel: "Kepastian Jadwal",
            metricValue: "Tanpa ARC & unit kurang lolos",
            status: "bermasalah",
            consequence:
              "Publik tidak tahu kapan data rutin terbit, sementara angka parsial tanpa 2 kecamatan membuat total kabupaten salah baca.",
          },
          {
            activeRuleIds: ["umumkan-arc"],
            headline: "Jadwal Sudah Jelas, Tapi Angka Parsial Berisiko Tayang",
            metricLabel: "Kepastian Jadwal",
            metricValue: "ARC ada, kelengkapan unit belum aman",
            status: "perlu-perbaikan",
            consequence:
              "Tanggal target sudah diumumkan di ARC, namun memaksakan rilis saat 2 kecamatan belum setor tetap merusak akurasi.",
          },
          {
            activeRuleIds: ["putar-tahap-2"],
            headline: "Kelengkapan Dijaga, Tapi Publik Tidak Tahu Jadwal Rutin",
            metricLabel: "Kepastian Jadwal",
            metricValue: "Unit lengkap, tanpa kepastian ARC",
            status: "perlu-perbaikan",
            consequence:
              "Rilis parsial berhasil ditahan, tetapi pengguna luar tetap harus menebak-nebak kapan dinas akan menerbitkan tabelnya.",
          },
          {
            activeRuleIds: ["umumkan-arc", "putar-tahap-2"],
            headline: "Jadwal Transparan & Hanya Rilis Setelah 100% Lengkap",
            metricLabel: "Kepastian Jadwal",
            metricValue: "ARC aktif & penundaan resmi",
            status: "rapi",
            consequence:
              "Tanggal target dan aktual tercatat di ARC; saat ada unit terlambat, proses diputar ke Tahap 2 disertai pengumuman penundaan resmi.",
          },
        ],
        fallbackConsequence:
          "Kunci jadwal rilis rutin di ARC sejak awal tahun dan tahan angka parsial dengan memutar alur ke Tahap 2 bila ada unit tertinggal.",
      },
      coachReference: {
        epssIndicators: ["2.3.1", "2.3.2", "3.2.1", "3.4.1"],
        coachNote:
          "Pembina memantau Advanced Release Calendar / ARC (EPSS 2.3.2: target vs aktual + pemberitahuan penundaan resmi) dan alur non-linear GSBPM 4.4 kembali ke Tahap 2 (MOD-02 / 2.3.1, cegah M-12) bila unit pelapor masih berstatus SUSULAN_TERTUNDA.",
      },
      masalahNyata: {
        headline: "Rilis Dadakan Tanpa ARC & Unit Tertinggal Terbaca Saat Hendak Tayang",
        narrative:
          "Sebuah dinas mengklaim selalu tepat waktu karena langsung menyetor data setiap kali diminta pimpinan, padahal publik tidak pernah tahu tanggal terbit rutinnya. Selain itu, saat meninjau tabel final menjelang rilis, ditemukan 2 kecamatan belum setor data: staf bingung apakah langsung menerbitkan angka parsial atau memutar alur kembali ke Tahap 2.",
      },
      contohTerpandu: {
        title: "Kalender Rilis Publik (ARC) & Alur Putar Balik ke Tahap 2",
        stateAHint:
          "Nyalakan dua sakelar aturan pada simulasi di atas untuk melihat fungsi pengumuman ARC dan penahanan tabel setengah jadi.",
        stateBHint:
          "Pastikan penundaan rilis diumumkan resmi sebelum tanggal target tiba, bukan dibiarkan lewat tenggat tanpa kabar.",
        stateCHint:
          "Catat tanggal target vs tanggal terbit aktual dan segera putar alur kembali ke Tahap 2 bila ada unit pelapor yang belum lengkap.",
        keyPoints: [
          "Advanced Release Calendar (ARC): Terbitkan jadwal rencana rilis (triwulanan atau tahunan) di muka pada Portal Satu Data atau halaman OPD, lalu catat tanggal target vs aktual serta rasio ketepatannya.",
          "Pemberitahuan Penundaan Resmi: Bila jadwal terpaksa mundur (misal menunggu rekonsiliasi izin baru), pasang pengumuman penundaan sebelum tanggal target beserta tanggal rilis baru.",
          "Alur Balik ke Tahap 2 Saat Unit Kurang: Alur pengolahan data bersifat berulang, bukan satu arah. Jika menjelang rilis ditemukan unit pelapor yang belum masuk atau masih tertunda, hentikan penayangan parsial dan putar kembali ke Tahap 2 untuk menagih kelengkapan 100% unit sesuai tenggat.",
        ],
      },
      terapanLab: {
        title: "Tentukan Keputusan Jadwal Rilis (ARC) & Kelengkapan Unit",
        instruction:
          "Pasangkan tiga situasi menjelang hari rilis di OPD berikut ke keputusan alur kerja yang paling tepat.",
        embed: {
          kind: "mini-role-sort",
          sortSpec: {
            kind: "mini-role-sort",
            title: "Kelompokkan Tindakan Kalender Rilis & Alur Balik",
            prompt:
              "Pilih tindakan yang paling tepat untuk masing-masing situasi menjelang tanggal rilis berikut.",
            buckets: [
              {
                id: "kunci-arc",
                label: "Kunci Jadwal di ARC",
                hint: "Umumkan tanggal target rilis dan catat realisasinya",
              },
              {
                id: "tunda-resmi",
                label: "Umumkan Penundaan Resmi",
                hint: "Pasang pemberitahuan sebelum tanggal target beserta jadwal baru",
              },
              {
                id: "kembali-tahap-2",
                label: "Putar ke Tahap 2",
                hint: "Tahan angka parsial dan tagih unit yang belum melapor",
              },
            ],
            items: [
              {
                id: "item-1",
                text: "Menetapkan tanggal terbit rutin tabel tahunan sejak Januari agar Bappeda dan publik tahu kapan mengunduh",
                correctBucketId: "kunci-arc",
                wrongHint:
                  "Kepastian tanggal terbit rutin sejak awal tahun dicatat dan dipublikasikan melalui kalender ARC.",
              },
              {
                id: "item-2",
                text: "Jadwal terbit lusa, namun rekonsiliasi izin baru belum selesai sehingga rilis mundur seminggu",
                correctBucketId: "tunda-resmi",
                wrongHint:
                  "Perubahan jadwal harus diumumkan secara resmi sebelum tanggal target tiba beserta tanggal terbit barunya.",
              },
              {
                id: "item-3",
                text: "Saat pra-rilis ditemukan 2 dari 7 kecamatan masih berstatus belum melapor di lembar rekap",
                correctBucketId: "kembali-tahap-2",
                wrongHint:
                  "Jangan menayangkan angka parsial; tahan rilis dan putar proses kembali ke Tahap 2 untuk menagih unit tertinggal.",
              },
            ],
            solvedFeedback:
              "Tepat: ARC memberi kepastian jadwal bagi pengguna, penundaan diumumkan terbuka, dan tabel parsial ditahan dengan memutar alur kembali ke Tahap 2.",
          },
        },
      },
      aksiJa: {
        jobAidCode: "JA-05",
        title: "Publikasikan ARC & Log Pengulangan Tahap 2",
        checklistSteps: [
          "Cantumkan seluruh dataset tahunan dan triwulanan ke dalam tabel ARC beserta tanggal target rilis.",
          "Catat tanggal rilis aktual; bila ada unit terlambat saat pra-rilis, putar kembali ke pemeriksaan kelengkapan Tahap 2 dan terbitkan catatan penundaan ARC.",
        ],
        archiveNameTemplate: "[NamaOPD]_04_ARC_KetepatanRilis",
      },
    },
    {
      unitId: "MOD-04-U4",
      unitNumber: 4,
      title: "Rapat Reviu Tahunan & Pembaruan Nyata untuk Naik Tingkat",
      estMinutes: 12,
      sdiSubtask: "Reviu Tahunan Minimal 1 Kali Setahun & Pemutakhiran Siklus Berikutnya",
      activeRail: "both",
      epssCodes: ["2.1.1", "2.1.2", "2.2.1", "2.4.3", "3.4.1"],
      glossaryTerms: [
        { termId: "GLOSS-01", term: "Satu Data Indonesia (SDI)" },
        { termId: "GLOSS-16", term: "Advanced Release Calendar (ARC)" },
      ],
      visualCue: {
        kind: "live-rule-toggle",
        title: "Lihat Efek Rapat Reviu Tahunan & Pembaruan Nyata terhadap Skor OPD",
        prompt:
          "Nyalakan dua kebiasaan evaluasi tahunan pada dinas yang sudah memiliki SOP kualitas data rapi sejak dua tahun lalu.",
        rules: [
          {
            id: "reviu-tahunan",
            label: "Gelar rapat reviu formal minimal 1 kali setahun (Undangan, Hadir, Notulen)",
            defaultOn: false,
          },
          {
            id: "pemutakhiran-nyata",
            label: "Wujudkan pembaruan nyata tahun depan (revisi SOP / templat v2.0)",
            defaultOn: false,
          },
        ],
        states: [
          {
            activeRuleIds: [],
            headline: "Skor Tata Kelola Mandek di Tingkat Menengah",
            metricLabel: "Capaian Kematangan",
            metricValue: "Tertahan di tingkat dasar-menengah",
            status: "bermasalah",
            consequence:
              "Meskipun SOP sudah lengkap sejak 2 tahun lalu, tanpa bukti reviu tahunan dan pembaruan nyata, capaian penilaian dinas tidak dapat naik.",
          },
          {
            activeRuleIds: ["reviu-tahunan"],
            headline: "Evaluasi Tercatat, Tapi Tindak Lanjut Masih Nol",
            metricLabel: "Capaian Kematangan",
            metricValue: "Masuk tahap reviu formal",
            status: "perlu-perbaikan",
            consequence:
              "Berita acara reviu tahunan sudah lengkap, namun tanpa perubahan nyata pada templat atau aturan kerja, tingkat tertinggi belum terbuka.",
          },
          {
            activeRuleIds: ["pemutakhiran-nyata"],
            headline: "Templat Berubah, Tapi Tanpa Bukti Rapat Reviu Formal",
            metricLabel: "Capaian Kematangan",
            metricValue: "Pembaruan tanpa berita acara",
            status: "perlu-perbaikan",
            consequence:
              "Perubahan SOP atau templat tidak terbaca sebagai siklus evaluasi resmi jika tidak didahului undangan, daftar hadir, dan notulen reviu tahunan.",
          },
          {
            activeRuleIds: ["reviu-tahunan", "pemutakhiran-nyata"],
            headline: "Siklus Perbaikan Berkelanjutan Terbukti Utuh",
            metricLabel: "Capaian Kematangan",
            metricValue: "Siap ke tingkat tertinggi",
            status: "rapi",
            consequence:
              "Empat berkas reviu tahunan 45 menit lengkap dan langsung menghasilkan pembaruan nyata seperti templat v2.0 atau penambahan format CSV/API.",
          },
        ],
        fallbackConsequence:
          "Gabungkan rapat reviu formal minimal 1 kali setahun dengan minimal satu pembaruan nyata untuk siklus tahun berikutnya.",
      },
      coachReference: {
        epssIndicators: ["2.1.1", "2.1.2", "2.2.1", "2.4.3", "3.4.1"],
        coachNote:
          "Pembina menekankan aturan eksplisit Domain 2 Modul 2 Bab 4 (penangkal M-13): seluruh 10 indikator Kualitas Data wajib reviu dan evaluasi minimal 1 (satu) kali dalam setahun (Level 4) dan pemutakhiran berdasarkan hasil reviu tersebut (Level 5), terdokumentasi lewat 4 berkas JA-07 (~45 menit/tahun).",
      },
      masalahNyata: {
        headline: "SOP Bagus Sejak 2 Tahun Lalu, Tapi Penilaian Kematangan Data Mandek",
        narrative:
          "Pada penilaian tata kelola data tahunan, sebuah dinas sudah memiliki SOP kualitas data yang lengkap, tetapi nilainya diturunkan karena tidak ada bukti pertemuan evaluasi akhir tahun untuk menilai kesesuaian kebutuhan pengguna dan format data, serta tidak ada pembaruan SOP atau templat tabel pada tahun berikutnya.",
      },
      contohTerpandu: {
        title: "Aturan Reviu Tahunan & Empat Dokumen Rapat 45 Menit",
        stateAHint:
          "Nyalakan kedua sakelar di atas untuk melihat mengapa SOP statis tetap mandek tanpa reviu tahunan dan pembaruan nyata.",
        stateBHint:
          "Cocokkan masukan pengguna tahun berjalan (seperti permintaan Bappeda dan catatan keterlambatan ARC) dengan rencana pembaruan tahun depan.",
        stateCHint:
          "Pastikan keempat dokumen bukti rapat evaluasi 45 menit dan bukti pembaruan templat tersimpan rapi sebelum masa penilaian.",
        keyPoints: [
          "Aturan Wajib Reviu Tahunan: Pada seluruh kegiatan kualitas data, pengelolaan wajib menjalani reviu dan evaluasi minimal 1 (satu) kali dalam setahun, lalu diikuti pemutakhiran berdasarkan hasil evaluasi tersebut.",
          "Empat Dokumen Rapat Reviu (~45 menit/tahun): (1) Undangan resmi kepada Produsen Data, pengelola data, Diskominfo, dan pengguna seperti Bappeda; (2) Daftar hadir; (3) Notulen evaluasi masukan pengguna, ketepatan ARC, dan temuan pemeriksaan; serta (4) Matriks Rencana Aksi berisi pembaruan nyata (misal templat tabel v2.0, revisi tanggal batas setor, atau penambahan format CSV/API).",
          "Hindari Jebakan SOP Statis: Dokumen SOP lama tanpa berita acara reviu minimal 1 (satu) kali dalam setahun dan tanpa tindak lanjut pembaruan akan menahan capaian dinas di tingkat menengah.",
        ],
      },
      terapanLab: {
        title: "Pilih Paket Bukti Reviu & Pembaruan Tahunan yang Sah",
        instruction:
          "Dinas Perhubungan sudah memiliki SOP kualitas data yang berjalan baik, namun belum pernah membuat rapat evaluasi tahunan maupun pembaruan instrumen sejak dua tahun lalu. Paket dokumen apa yang melengkapi siklus reviu dan pembaruan tahun ini?",
        embed: {
          kind: "quick-check",
          question:
            "Paket bukti dukung mana yang sah membuktikan terlaksananya reviu tahunan sekaligus pemutakhiran tata kelola data OPD?",
          options: [
            {
              id: "opt-a",
              label:
                "Undangan, daftar hadir, dan notulen rapat reviu tahunan minimal 1 kali setahun ditambah bukti pembaruan nyata pada SOP atau templat tabel versi terbaru.",
              isCorrect: true,
            },
            {
              id: "opt-b",
              label:
                "Melampirkan ulang SK standar kualitas data yang ditandatangani dua tahun lalu cukup dengan mengganti sampul dan nomor surat tahun berjalan.",
              isCorrect: false,
            },
            {
              id: "opt-c",
              label:
                "Cukup melampirkan foto rapat umum akhir tahun seluruh pegawai dinas tanpa notulen evaluasi indikator maupun daftar tindak lanjut perbaikannya.",
              isCorrect: false,
            },
          ],
          correctFeedback: {
            correctness_state: "correct",
            task_correction_ft:
              "Tepat: tata kelola kualitas data menuntut reviu dan evaluasi formal minimal 1 (satu) kali dalam setahun yang terdokumentasi utuh, disertai bukti nyata tindak lanjut pemutakhiran dari hasil reviu tersebut.",
            process_guidance_fp:
              "Jadwalkan rapat evaluasi tahunan 45 menit memakai templat Berita Acara resmi dan catat minimal satu pemutakhiran konkret pada SOP atau templat tabel untuk siklus tahun berikutnya.",
            self_regulation_fr:
              "Kapan tanggal rapat reviu dan evaluasi tahunan penyediaan data OPD Anda akan dikunci di kalender kerja resmi tahun ini?",
            validator_flag: "NO_FS_PRAISE",
          },
          incorrectFeedback: {
            correctness_state: "incorrect",
            task_correction_ft:
              "Belum tepat: dokumen SOP lama yang sekadar diganti sampul atau foto rapat umum tanpa notulen evaluasi gagal membuktikan reviu minimal 1 (satu) kali dalam setahun dan pemutakhiran nyata.",
            process_guidance_fp:
              "Lengkapi keempat berkas wajib rapat evaluasi (Undangan, Daftar Hadir, Notulen Evaluasi, dan Matriks Pemutakhiran) sebelum masa pelaporan tahunan.",
            self_regulation_fr:
              "Periksa map bukti kerja OPD Anda tahun lalu: perubahan nyata apa yang sudah dicatat setelah menerima masukan pengguna Bappeda atau Diskominfo?",
            validator_flag: "NO_FS_PRAISE",
          },
        },
      },
      aksiJa: {
        jobAidCode: "JA-07",
        title: "Susun Bundel Berita Acara Reviu & Pemutakhiran Tahunan",
        checklistSteps: [
          "Siapkan Undangan, Daftar Hadir, dan Notulen Reviu Tahunan yang mengevaluasi kepatuhan ARC, pemeriksaan kualitas, dan masukan pengguna (minimal 1 (satu) kali dalam setahun).",
          "Tetapkan minimal 1 pembaruan nyata (revisi SOP, templat tabel v2.0, atau format CSV/API) di Matriks Pemutakhiran untuk siklus tahun berikutnya.",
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
