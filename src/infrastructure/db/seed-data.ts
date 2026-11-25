import type { Database } from "@/infrastructure/db/client";
import {
  activityDays,
  concepts,
  credentials,
  opds,
  progress,
  users,
} from "@/infrastructure/db/schema";

const SOLSEL_OPDS = [
  {
    slug: "bps-solsel",
    name: "BPS Kabupaten Solok Selatan",
    shortName: "BPS Solsel",
    warkopCohortCode: "SOLSEL-BPS",
    isActive: true,
  },
  {
    slug: "diskominfo-solsel",
    name: "Dinas Komunikasi dan Informatika Kabupaten Solok Selatan",
    shortName: "Diskominfo",
    warkopCohortCode: "SOLSEL-DISKOMINFO",
    isActive: true,
  },
  {
    slug: "bappeda-solsel",
    name: "Badan Perencanaan Pembangunan Daerah Kabupaten Solok Selatan",
    shortName: "Bappeda",
    warkopCohortCode: "SOLSEL-BAPPEDA",
    isActive: true,
  },
  {
    slug: "dinkes-solsel",
    name: "Dinas Kesehatan Kabupaten Solok Selatan",
    shortName: "Dinkes",
    warkopCohortCode: "SOLSEL-DINKES",
    isActive: true,
  },
  {
    slug: "disdik-solsel",
    name: "Dinas Pendidikan Kabupaten Solok Selatan",
    shortName: "Disdik",
    warkopCohortCode: "SOLSEL-DISDIK",
    isActive: true,
  },
  {
    slug: "disparbud-solsel",
    name: "Dinas Pariwisata dan Kebudayaan Kabupaten Solok Selatan",
    shortName: "Disparbud",
    warkopCohortCode: "SOLSEL-DISPARBUD",
    isActive: true,
  },
] as const;

const CORE_CONCEPTS = [
  {
    slug: "metadata-statistik",
    domainId: "sdi" as const,
    title: "Metadata Statistik Sektoral",
    summary:
      "Mengungkap satuan, cakupan wilayah, dan definisi operasional agar tabel data OPD tidak menimbulkan salah tafsir.",
    archetype: "reveal" as const,
    estimatedMinutes: 4,
    orderIndex: 1,
  },
  {
    slug: "standar-data-sdi",
    domainId: "sdi" as const,
    title: "Standar Data dan Kode Referensi",
    summary:
      "Menyusun elemen standar data Satu Data Indonesia agar dataset antar-OPD saling terhubung konsisten.",
    archetype: "construct" as const,
    estimatedMinutes: 4,
    orderIndex: 2,
  },
  {
    slug: "validasi-kualitas-data",
    domainId: "kualitas-data" as const,
    title: "Penjaminan Kualitas dan Quality Gates",
    summary:
      "Membandingkan data mentah dengan data tervalidasi untuk mendeteksi anomali kelengkapan dan konsistensi.",
    archetype: "compare" as const,
    estimatedMinutes: 4,
    orderIndex: 3,
  },
  {
    slug: "sensitivitas-cakupan-periode",
    domainId: "kualitas-data" as const,
    title: "Sensitivitas Cakupan dan Periode Rujukan",
    summary:
      "Mengamati dampak perubahan cakupan kecamatan dan periode waktu terhadap keterbandingan indikator daerah.",
    archetype: "manipulate" as const,
    estimatedMinutes: 5,
    orderIndex: 4,
  },
  {
    slug: "dokumentasi-proses-data",
    domainId: "proses-bisnis" as const,
    title: "Dokumentasi Proses Bisnis GSBPM",
    summary:
      "Mendiagnosis celah dokumentasi pada tahapan pengumpulan hingga diseminasi data sebelum review triwulanan.",
    archetype: "diagnose" as const,
    estimatedMinutes: 4,
    orderIndex: 5,
  },
  {
    slug: "tata-kelola-walidata",
    domainId: "kelembagaan" as const,
    title: "Peran Produsen Data dan Walidata",
    summary:
      "Memprediksi dampak koordinasi Forum Satu Data terhadap ketepatan waktu rilis statistik sektoral daerah.",
    archetype: "predict" as const,
    estimatedMinutes: 4,
    orderIndex: 6,
  },
  {
    slug: "rekomendasi-romantik",
    domainId: "statistik-nasional" as const,
    title: "Sistem Statistik Nasional dan ROMANTIK",
    summary:
      "Membedakan penyelenggaraan statistik dasar, sektoral, dan pengajuan rekomendasi kegiatan statistik OPD.",
    archetype: "compare" as const,
    estimatedMinutes: 4,
    orderIndex: 7,
  },
] as const;

export interface SeedSummary {
  readonly opds: number;
  readonly concepts: number;
  readonly users: number;
  readonly progress: number;
  readonly activityDays: number;
  readonly credentials: number;
}

/** Seeds core Kabupaten Solok Selatan OPDs, EPSS concepts, and demo records idempotently. */
export async function seedCoreData(database: Database): Promise<SeedSummary> {
  const now = new Date();
  const oneDayAgo = new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000);
  const twoDaysAgo = new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000);
  const tenDaysAgo = new Date(now.getTime() - 10 * 24 * 60 * 60 * 1000);

  const opdIdBySlug = new Map<string, string>();
  for (const item of SOLSEL_OPDS) {
    const [row] = await database
      .insert(opds)
      .values(item)
      .onConflictDoUpdate({
        target: opds.slug,
        set: {
          name: item.name,
          shortName: item.shortName,
          warkopCohortCode: item.warkopCohortCode,
          isActive: item.isActive,
          updatedAt: now,
        },
      })
      .returning({ id: opds.id, slug: opds.slug });
    opdIdBySlug.set(row.slug, row.id);
  }

  const conceptIdBySlug = new Map<string, string>();
  for (const item of CORE_CONCEPTS) {
    const [row] = await database
      .insert(concepts)
      .values({
        ...item,
        isPublished: true,
      })
      .onConflictDoUpdate({
        target: concepts.slug,
        set: {
          domainId: item.domainId,
          title: item.title,
          summary: item.summary,
          archetype: item.archetype,
          estimatedMinutes: item.estimatedMinutes,
          orderIndex: item.orderIndex,
          isPublished: true,
          updatedAt: now,
        },
      })
      .returning({ id: concepts.id, slug: concepts.slug });
    conceptIdBySlug.set(row.slug, row.id);
  }

  const demoUsers = [
    {
      opdId: opdIdBySlug.get("bps-solsel") ?? null,
      warkopUserId: "warkop-solsel-coach-01",
      nip: "198801012014031001",
      fullName: "Pembina Statistik BPS Solok Selatan",
      email: "coach.pss@solsel.local",
      role: "coach" as const,
      pdpConsentAt: now,
      weeklyTargetMinutes: 20,
      lastActiveAt: oneDayAgo,
    },
    {
      opdId: opdIdBySlug.get("diskominfo-solsel") ?? null,
      warkopUserId: "warkop-solsel-part-01",
      nip: "199104122019032004",
      fullName: "Rani Puspita",
      email: "walidata.diskominfo@solsel.local",
      role: "participant" as const,
      pdpConsentAt: now,
      weeklyTargetMinutes: 15,
      lastActiveAt: oneDayAgo,
    },
    {
      opdId: opdIdBySlug.get("bappeda-solsel") ?? null,
      warkopUserId: "warkop-solsel-part-02",
      nip: "198607192015031002",
      fullName: "Hendra Wijaya",
      email: "perencana.bappeda@solsel.local",
      role: "participant" as const,
      pdpConsentAt: now,
      weeklyTargetMinutes: 15,
      lastActiveAt: twoDaysAgo,
    },
    {
      opdId: opdIdBySlug.get("dinkes-solsel") ?? null,
      warkopUserId: "warkop-solsel-part-03",
      nip: "198211052010012008",
      fullName: "Siti Rahma",
      email: "data.dinkes@solsel.local",
      role: "participant" as const,
      pdpConsentAt: now,
      weeklyTargetMinutes: 15,
      lastActiveAt: tenDaysAgo,
    },
  ];

  const userIdByEmail = new Map<string, string>();
  for (const item of demoUsers) {
    const [row] = await database
      .insert(users)
      .values(item)
      .onConflictDoUpdate({
        target: users.email,
        set: {
          opdId: item.opdId,
          warkopUserId: item.warkopUserId,
          nip: item.nip,
          fullName: item.fullName,
          role: item.role,
          pdpConsentAt: item.pdpConsentAt,
          weeklyTargetMinutes: item.weeklyTargetMinutes,
          lastActiveAt: item.lastActiveAt,
          updatedAt: now,
        },
      })
      .returning({ id: users.id, email: users.email });
    userIdByEmail.set(row.email, row.id);
  }

  const raniId = userIdByEmail.get("walidata.diskominfo@solsel.local")!;
  const hendraId = userIdByEmail.get("perencana.bappeda@solsel.local")!;
  const metadataConceptId = conceptIdBySlug.get("metadata-statistik")!;
  const standarConceptId = conceptIdBySlug.get("standar-data-sdi")!;

  const progressEntries = [
    {
      userId: raniId,
      conceptId: metadataConceptId,
      status: "completed" as const,
      bestScore: 100,
      attemptCount: 1,
      completedAt: oneDayAgo,
    },
    {
      userId: raniId,
      conceptId: standarConceptId,
      status: "in_progress" as const,
      bestScore: 70,
      attemptCount: 1,
      completedAt: null,
    },
    {
      userId: hendraId,
      conceptId: metadataConceptId,
      status: "completed" as const,
      bestScore: 90,
      attemptCount: 2,
      completedAt: twoDaysAgo,
    },
  ];

  for (const item of progressEntries) {
    await database
      .insert(progress)
      .values(item)
      .onConflictDoUpdate({
        target: [progress.userId, progress.conceptId],
        set: {
          status: item.status,
          bestScore: item.bestScore,
          attemptCount: item.attemptCount,
          completedAt: item.completedAt,
          updatedAt: now,
        },
      });
  }

  const activityEntries = [
    {
      userId: raniId,
      activityDate: "2026-11-24",
      completedConcepts: 1,
      minutesSpent: 4,
    },
    {
      userId: raniId,
      activityDate: "2026-11-25",
      completedConcepts: 1,
      minutesSpent: 5,
    },
    {
      userId: hendraId,
      activityDate: "2026-11-24",
      completedConcepts: 1,
      minutesSpent: 4,
    },
  ];

  for (const item of activityEntries) {
    await database
      .insert(activityDays)
      .values(item)
      .onConflictDoUpdate({
        target: [activityDays.userId, activityDays.activityDate],
        set: {
          completedConcepts: item.completedConcepts,
          minutesSpent: item.minutesSpent,
        },
      });
  }

  const credentialEntries = [
    {
      userId: raniId,
      code: "sdi-metadata-practitioner",
      title: "Praktisi Metadata Statistik Sektoral",
      skillDescription:
        "Mampu melengkapi metadata indikator, satuan, cakupan, dan definisi operasional sesuai standar Satu Data Indonesia.",
      domainId: "sdi" as const,
      awardedAt: oneDayAgo,
    },
  ];

  for (const item of credentialEntries) {
    await database
      .insert(credentials)
      .values(item)
      .onConflictDoUpdate({
        target: [credentials.userId, credentials.code],
        set: {
          title: item.title,
          skillDescription: item.skillDescription,
          domainId: item.domainId,
          awardedAt: item.awardedAt,
        },
      });
  }

  return {
    opds: SOLSEL_OPDS.length,
    concepts: CORE_CONCEPTS.length,
    users: demoUsers.length,
    progress: progressEntries.length,
    activityDays: activityEntries.length,
    credentials: credentialEntries.length,
  };
}
