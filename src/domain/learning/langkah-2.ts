// Kelas 0, Langkah 2 ("Siapa Bermain di Panggung Data?") domain model & ecosystem simulator (D-31).
// Uses a distinct Role / Bucket Mapper + Document Desk approach (different from Langkah 1's pipeline)
// grounded in Perpres 39/2019 (SDI regional actors), UU 16/1997 (3 statistical types), and Data vs Statistik.
// Content authority: docs/content/kelas-0/langkah-2.md.

export const TASK_CONTEXT_S1 =
  "Kepala Dinas meminta persentase Posyandu aktif rutin bulan ini untuk rapat evaluasi";

export const TASK_CONTEXT_S2 =
  "Terbitkan data Posyandu aktif Solok Selatan secara resmi di Portal Satu Data";

// ---------- Screen 1: Data Mentah vs Statistik ----------

export type MeetingDocId = "catatan-harian" | "ringkasan-capaian" | "daftar-kader";
export type InfoKind = "data" | "statistik";

export type MeetingDoc = {
  id: MeetingDocId;
  title: string;
  sourceLabel: string;
  kind: InfoKind;
  previewLines: readonly string[];
};

export const DATA_VS_STAT_DOCS: readonly MeetingDoc[] = [
  {
    id: "catatan-harian",
    title: "Catatan Kehadiran Harian",
    sourceLabel: "Buku log puskesmas",
    kind: "data",
    previewLines: [
      "Posyandu Melati: 4 Mei buka, 12 balita",
      "Posyandu Mawar: 6 Mei buka, 9 balita",
      "Posyandu Anggrek: 8 Mei tutup sementara",
    ],
  },
  {
    id: "ringkasan-capaian",
    title: "Ringkasan Capaian Kecamatan",
    sourceLabel: "Tabel bulanan dinas",
    kind: "statistik",
    previewLines: [
      "Aktif rutin: 35 dari 40 Posyandu (87,5%)",
      "Kec. Sangir 93%, Kec. KPGD 86%, Kec. Pauh Duo 83%",
      "Periode Mei, cakupan seluruh wilayah kerja",
    ],
  },
  {
    id: "daftar-kader",
    title: "Daftar Nama Kader & Kontak",
    sourceLabel: "Arsip administrasi nagari",
    kind: "data",
    previewLines: [
      "Ibu Sari, Posyandu Melati, 0812-xxxx-1102",
      "Ibu Rina, Posyandu Mawar, 0813-xxxx-4420",
      "Ibu Dewi, Posyandu Kenanga, 0852-xxxx-8911",
    ],
  },
] as const;

export type MeetingDocResult = {
  passed: boolean;
  classifiedAs: InfoKind;
  badgeLabel: string;
  headlineMetric: string;
  headlineCaption: string;
  feedback: string;
};

export function evaluateMeetingDoc(docId: MeetingDocId): MeetingDocResult {
  if (docId === "ringkasan-capaian") {
    return {
      passed: true,
      classifiedAs: "statistik",
      badgeLabel: "Statistik (Data Terolah)",
      headlineMetric: "87,5%",
      headlineCaption: "35 dari 40 Posyandu aktif rutin",
      feedback:
        "Tepat. Berkas ini sudah menjadi Statistik karena catatan mentah telah diolah dan diringkas hingga siap dipakai pimpinan mengambil keputusan.",
    };
  }

  if (docId === "catatan-harian") {
    return {
      passed: false,
      classifiedAs: "data",
      badgeLabel: "Data Mentah",
      headlineMetric: "Belum terhitung",
      headlineCaption: "Pimpinan harus menghitung manual satu per satu",
      feedback:
        "Catatan harian ini masih berupa Data mentah (kumpulan fakta harian). Untuk menjawab rapat evaluasi, fakta mentah perlu diolah dulu menjadi Statistik.",
    };
  }

  return {
    passed: false,
    classifiedAs: "data",
    badgeLabel: "Data Mentah",
    headlineMetric: "Tidak relevan",
    headlineCaption: "Berisi daftar identitas, bukan capaian layanan",
    feedback:
      "Daftar nama dan nomor telepon adalah Data mentah identitas kader, bukan Statistik yang meringkas persentase Posyandu aktif.",
  };
}

// ---------- Screen 2: 3 Regional SDI Actors (Role Mapper) ----------

export type ActorId = "produsen" | "walidata" | "pembina";
export type DutyId = "himpun-metadata" | "periksa-rilis" | "bina-rekomendasi";

export type ActorStation = {
  id: ActorId;
  roleLabel: string;
  institution: string;
  actionHint: string;
  tone: "lime" | "sky" | "yellow";
};

export const ACTOR_STATIONS: readonly ActorStation[] = [
  {
    id: "produsen",
    roleLabel: "Produsen Data",
    institution: "OPD",
    actionHint: "Pemilik data urusan dinas",
    tone: "lime",
  },
  {
    id: "walidata",
    roleLabel: "Walidata",
    institution: "Diskominfo",
    actionHint: "Pengelola pintu data daerah",
    tone: "sky",
  },
  {
    id: "pembina",
    roleLabel: "Pembina Data",
    institution: "BPS",
    actionHint: "Rujukan metodologi statistik",
    tone: "yellow",
  },
] as const;

export type ActorDuty = {
  id: DutyId;
  label: string;
  detail: string;
  expectedActor: ActorId;
};

export const ACTOR_DUTIES: readonly ActorDuty[] = [
  {
    id: "himpun-metadata",
    label: "Himpun Catatan & Lengkapi Metadata",
    detail: "Rekap angka Posyandu dari puskesmas plus catatan definisi & sumber (metadata)",
    expectedActor: "produsen",
  },
  {
    id: "periksa-rilis",
    label: "Verifikasi Prinsip SDI & Tayangkan",
    detail: "Cek kelengkapan standar lalu publikasikan resmi ke Portal Satu Data",
    expectedActor: "walidata",
  },
  {
    id: "bina-rekomendasi",
    label: "Telaah Rancangan & Beri Rekomendasi",
    detail: "Berikan rekomendasi kelayakan metodologi kegiatan statistik serta pendampingan standar",
    expectedActor: "pembina",
  },
] as const;

export const SHUFFLED_DUTY_IDS: readonly DutyId[] = [
  "periksa-rilis",
  "bina-rekomendasi",
  "himpun-metadata",
] as const;

export type ActorRoleAssignments = Record<ActorId, DutyId>;

export type ActorRoleSimulation = {
  passed: boolean;
  wrongActors: readonly ActorId[];
  bottleneckNote: string;
  feedback: string;
};

const EXPECTED_DUTY_BY_ACTOR: Record<ActorId, DutyId> = {
  produsen: "himpun-metadata",
  walidata: "periksa-rilis",
  pembina: "bina-rekomendasi",
};

export function simulateActorRoles(assignments: ActorRoleAssignments): ActorRoleSimulation {
  const wrongActors = (["produsen", "walidata", "pembina"] as const).filter(
    (actor) => assignments[actor] !== EXPECTED_DUTY_BY_ACTOR[actor],
  );

  if (wrongActors.length === 0) {
    return {
      passed: true,
      wrongActors: [],
      bottleneckNote: "Produsen Data → Walidata → Portal SDI, dibina oleh Pembina Data",
      feedback:
        "Tepat. OPD sebagai Produsen Data menghasilkan data dan metadata, Diskominfo sebagai Walidata memeriksa dan merilis ke Portal SDI, dan BPS sebagai Pembina Data menjaga standar serta rekomendasi.",
    };
  }

  if (assignments.produsen === "periksa-rilis") {
    return {
      passed: false,
      wrongActors,
      bottleneckNote: "OPD merilis sendiri tanpa pemeriksaan Walidata di Portal Satu Data",
      feedback:
        "OPD tidak menayangkan langsung ke Portal SDI. Tugas memeriksa kesesuaian dan menyebarluaskan data resmi ada pada Diskominfo sebagai Walidata.",
    };
  }

  if (assignments.produsen === "bina-rekomendasi") {
    return {
      passed: false,
      wrongActors,
      bottleneckNote: "OPD tidak menerbitkan rekomendasi statistik lintas instansi",
      feedback:
        "Rekomendasi kegiatan statistik dan pembinaan standar data adalah tugas BPS sebagai Pembina Data, sedangkan OPD bertugas menghimpun data dan metadatanya.",
    };
  }

  return {
    passed: false,
    wrongActors,
    bottleneckNote: "Diskominfo dan BPS tertukar antara fungsi portal dan pembinaan standar",
    feedback:
      "Hampir tepat, tetapi peran Diskominfo dan BPS tertukar. Diskominfo (Walidata) memeriksa dan merilis di Portal SDI, sedangkan BPS (Pembina Data) memberi rekomendasi dan pembinaan.",
  };
}

// ---------- Screen 3: Office Coordination Switchboard ----------

export type OfficeCase = {
  id: string;
  department: string;
  situation: string;
  pendingTag: string;
  resolvedTag: string;
  expectedActor: ActorId;
  correctFeedback: string;
  wrongHints: Record<ActorId, string>;
};

export const OFFICE_CASES: readonly OfficeCase[] = [
  {
    id: "disdik-rekomendasi",
    department: "Dinas Pendidikan",
    situation:
      "Kami berencana membuat pendataan minat baca siswa se-kabupaten dan butuh telaah rancangan agar kuesioner serta konsepnya tidak tumpang tindih.",
    pendingTag: "Menunggu rujukan",
    resolvedTag: "Ditangani Pembina Data (BPS)",
    expectedActor: "pembina",
    correctFeedback:
      "Tepat. BPS sebagai Pembina Data memberikan rekomendasi rancangan kegiatan statistik dan pembinaan standar data sebelum pengumpulan dimulai.",
    wrongHints: {
      produsen:
        "OPD adalah penyusun rancangan, tetapi penerbit rekomendasi kegiatan statistik bukan OPD sendiri. Coba arahkan ke Pembina Data.",
      walidata:
        "Diskominfo memeriksa dan merilis data jadi ke portal, sedangkan telaah rancangan dan rekomendasi statistik diterbitkan oleh Pembina Data.",
      pembina: "",
    },
  },
  {
    id: "pupr-portal",
    department: "Dinas PUPR",
    situation:
      "Tabel kondisi jalan kabupaten beserta catatan definisinya sudah rampung di dinas. Siapa yang memeriksa kelayakannya sebelum resmi tayang ke publik?",
    pendingTag: "Menunggu rujukan",
    resolvedTag: "Ditangani Walidata (Diskominfo)",
    expectedActor: "walidata",
    correctFeedback:
      "Tepat. Diskominfo sebagai Walidata memeriksa kesesuaian prinsip SDI dari data OPD lalu menayangkannya secara resmi di Portal Satu Data.",
    wrongHints: {
      produsen:
        "Dinas PUPR sudah selesai menjalankan peran Produsen Data. Tahap verifikasi dan penayangan portal daerah adalah tugas Walidata.",
      walidata: "",
      pembina:
        "BPS membina standar dan rekomendasi, tetapi pengelolaan verifikasi rutin serta penayangan Portal SDI daerah dijalankan oleh Walidata.",
    },
  },
  {
    id: "dinkes-himpun",
    department: "Dinas Kesehatan",
    situation:
      "Laporan bulanan kunjungan ibu hamil dari seluruh puskesmas masuk setiap tanggal 5 dan perlu direkap serta didokumentasikan definisinya.",
    pendingTag: "Menunggu rujukan",
    resolvedTag: "Ditangani Produsen Data (OPD)",
    expectedActor: "produsen",
    correctFeedback:
      "Tepat. Menghimpun catatan layanan sesuai kewenangan dinas dan melengkapi metadatanya adalah tugas utama OPD sebagai Produsen Data.",
    wrongHints: {
      produsen: "",
      walidata:
        "Walidata menerima data yang sudah dihimpun beserta metadatanya, bukan mengambil catatan mentah langsung dari unit layanan dinas.",
      pembina:
        "BPS tidak menghimpun catatan administrasi rutin milik dinas. Pemilik kegiatan dan datanya adalah OPD sebagai Produsen Data.",
    },
  },
] as const;

export type OfficeCaseEvaluation = {
  correct: boolean;
  feedback: string;
  isFinalItem: boolean;
};

export function evaluateOfficeCase(caseIndex: number, actorId: ActorId): OfficeCaseEvaluation {
  const item = OFFICE_CASES[caseIndex];
  if (!item) {
    throw new Error(`Invalid office case index: ${caseIndex}`);
  }
  const correct = actorId === item.expectedActor;
  return {
    correct,
    feedback: correct ? item.correctFeedback : item.wrongHints[actorId],
    isFinalItem: caseIndex === OFFICE_CASES.length - 1,
  };
}

// ---------- Screen 4: 3 Types of Statistics (UU 16/1997 Bucket Mapper) ----------

export type StatisticBucketId = "dasar" | "sektoral" | "khusus";
export type StatisticItemId =
  | "kemiskinan-inflasi"
  | "posyandu-aktif"
  | "ruang-kelas"
  | "survei-kedai-kopi";

export type StatisticBucket = {
  id: StatisticBucketId;
  label: string;
  ownerLabel: string;
  scopeHint: string;
  tone: "yellow" | "lime" | "sky";
};

export const STATISTIC_BUCKETS: readonly StatisticBucket[] = [
  {
    id: "dasar",
    label: "Statistik Dasar",
    ownerLabel: "Penyelenggara: BPS",
    scopeHint: "Lintas sektor & skala makro",
    tone: "yellow",
  },
  {
    id: "sektoral",
    label: "Statistik Sektoral",
    ownerLabel: "Penyelenggara: OPD",
    scopeHint: "Tugas pokok instansi daerah",
    tone: "lime",
  },
  {
    id: "khusus",
    label: "Statistik Khusus",
    ownerLabel: "Penyelenggara: Masyarakat",
    scopeHint: "Kebutuhan usaha atau komunitas",
    tone: "sky",
  },
] as const;

export type StatisticItem = {
  id: StatisticItemId;
  label: string;
  clue: string;
  expectedBucket: StatisticBucketId;
  correctionHint: string;
};

export const STATISTIC_ITEMS: readonly StatisticItem[] = [
  {
    id: "kemiskinan-inflasi",
    label: "Tingkat Kemiskinan & PDRB Kabupaten",
    clue: "Acuan makro lintas instansi se-kabupaten",
    expectedBucket: "dasar",
    correctionHint:
      "Kemiskinan dan PDRB bersifat makro lintas sektor untuk kepentingan luas sehingga masuk Statistik Dasar oleh BPS.",
  },
  {
    id: "posyandu-aktif",
    label: "Jumlah Posyandu Aktif per Kecamatan",
    clue: "Dipakai mengevaluasi layanan kesehatan ibu & anak",
    expectedBucket: "sektoral",
    correctionHint:
      "Data Posyandu dihasilkan untuk urusan Dinas Kesehatan sehingga masuk Statistik Sektoral oleh OPD.",
  },
  {
    id: "ruang-kelas",
    label: "Data Ruang Kelas & Guru Sekolah Negeri",
    clue: "Dipakai merencanakan rehabilitasi sekolah tahun depan",
    expectedBucket: "sektoral",
    correctionHint:
      "Data ruang kelas dan guru menjadi kebutuhan urusan Dinas Pendidikan sehingga masuk Statistik Sektoral oleh OPD.",
  },
  {
    id: "survei-kedai-kopi",
    label: "Survei Kepuasan Pelanggan Kedai Kopi",
    clue: "Dipakai pemilik kedai mengatur jam buka & menu baru",
    expectedBucket: "khusus",
    correctionHint:
      "Survei pelanggan kedai kopi memenuhi kebutuhan usaha swasta/masyarakat sehingga masuk Statistik Khusus.",
  },
] as const;

export type StatisticBucketPlacements = Record<StatisticItemId, StatisticBucketId>;

export type StatisticBucketEvaluation = {
  passed: boolean;
  wrongItemIds: readonly StatisticItemId[];
  feedback: string;
};

export function evaluateStatisticBuckets(
  placements: StatisticBucketPlacements,
): StatisticBucketEvaluation {
  const wrongItems = STATISTIC_ITEMS.filter((item) => placements[item.id] !== item.expectedBucket);

  if (wrongItems.length === 0) {
    return {
      passed: true,
      wrongItemIds: [],
      feedback:
        "Tepat semua. Sekarang jelas bedanya: OPD mengelola Statistik Sektoral sesuai tugas pokoknya, BPS menyelenggarakan Statistik Dasar, dan masyarakat menyelenggarakan Statistik Khusus.",
    };
  }

  return {
    passed: false,
    wrongItemIds: wrongItems.map((i) => i.id),
    feedback: wrongItems[0].correctionHint,
  };
}

// ---------- Screen 5: Interactive Ecosystem Map & Pustaka Takeaway ----------

export type EcosystemActorCard = {
  id: ActorId;
  roleLabel: string;
  institution: string;
  scopeBadge: string;
  summary: string;
  forumTouchpoint: string;
};

export const ECOSYSTEM_ACTOR_CARDS: readonly EcosystemActorCard[] = [
  {
    id: "produsen",
    roleLabel: "Produsen Data",
    institution: "OPD",
    scopeBadge: "Statistik Sektoral",
    summary:
      "Menghasilkan data sesuai tugas pokok dinas, memenuhi prinsip SDI, dan menyerahkan data beserta metadata ke Walidata.",
    forumTouchpoint: "Memberi masukan standar data dan menyepakati Daftar Data di Forum SDI.",
  },
  {
    id: "walidata",
    roleLabel: "Walidata",
    institution: "Diskominfo",
    scopeBadge: "Portal Satu Data",
    summary:
      "Memeriksa kesesuaian data dari OPD terhadap prinsip SDI, menayangkan ke Portal Satu Data, dan mendampingi pembinaan OPD.",
    forumTouchpoint: "Menghubungkan OPD dengan Pembina Data dalam Forum SDI tingkat kabupaten.",
  },
  {
    id: "pembina",
    roleLabel: "Pembina Data",
    institution: "BPS",
    scopeBadge: "Statistik Dasar & Pembinaan",
    summary:
      "Menyelenggarakan Statistik Dasar, memberikan rekomendasi kelayakan metodologi kegiatan statistik (ROMANTIK), dan membina penerapan standar serta metadata.",
    forumTouchpoint: "Menjadi rujukan teknis metodologi dan standar data di Forum SDI.",
  },
] as const;

export const SDI_FOUR_PRINCIPLES = [
  "Standar Data",
  "Metadata",
  "Interoperabilitas",
  "Kode Referensi",
] as const;

export type SdiPrincipleDetail = {
  name: (typeof SDI_FOUR_PRINCIPLES)[number];
  gloss: string;
};

export const SDI_PRINCIPLE_DETAILS: readonly SdiPrincipleDetail[] = [
  {
    name: "Standar Data",
    gloss: "Kesepakatan konsep, definisi, klasifikasi, dan satuan agar angka seragam.",
  },
  {
    name: "Metadata",
    gloss: "Catatan sumber, cara hitung, dan periode agar data mudah dipahami pengguna.",
  },
  {
    name: "Interoperabilitas",
    gloss: "Format terbuka siap olah mesin (misalnya CSV) agar mudah dipakai lintas sistem.",
  },
  {
    name: "Kode Referensi",
    gloss: "Kode baku wilayah atau kategori (misalnya kode kecamatan/nagari) agar mudah digabung.",
  },
] as const;

export const FORUM_SDI_NOTE =
  "Ketiga aktor bertemu di Forum SDI Kabupaten (dikoordinasikan Bappeda) untuk menyepakati Daftar Data dan Data Prioritas.";

export const TAKEAWAY_CARD = {
  title: "Peta Peran Ekosistem Satu Data",
  rule: "OPD sebagai Produsen Data menghasilkan Statistik Sektoral beserta metadatanya, Diskominfo sebagai Walidata memeriksa dan merilis ke Portal SDI, dan BPS sebagai Pembina Data menjaga standar serta rekomendasi.",
} as const;
