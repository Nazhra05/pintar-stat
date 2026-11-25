export type EpssDomainId =
  | "sdi"
  | "kualitas-data"
  | "proses-bisnis"
  | "kelembagaan"
  | "statistik-nasional";

export interface EpssDomainSpec {
  readonly id: EpssDomainId;
  readonly name: string;
  readonly weightPercent: number;
  readonly aspectCount: number;
  readonly indicatorCount: number;
}

export type DomainCompletionMap = Partial<Record<EpssDomainId, number>>;

export interface CompetencySummary {
  readonly weightedPercent: number;
  readonly completedDomainCount: number;
  readonly totalDomainCount: number;
}

export interface EpssDomainRepository {
  listDomains(): readonly EpssDomainSpec[];
}

export const EPSS_DOMAINS: readonly EpssDomainSpec[] = [
  {
    id: "sdi",
    name: "Prinsip SDI",
    weightPercent: 28,
    aspectCount: 4,
    indicatorCount: 4,
  },
  {
    id: "kualitas-data",
    name: "Kualitas Data",
    weightPercent: 24,
    aspectCount: 5,
    indicatorCount: 10,
  },
  {
    id: "proses-bisnis",
    name: "Proses Bisnis Statistik",
    weightPercent: 19,
    aspectCount: 4,
    indicatorCount: 7,
  },
  {
    id: "kelembagaan",
    name: "Kelembagaan",
    weightPercent: 17,
    aspectCount: 3,
    indicatorCount: 10,
  },
  {
    id: "statistik-nasional",
    name: "Statistik Nasional",
    weightPercent: 12,
    aspectCount: 3,
    indicatorCount: 7,
  },
];

/** Calculates weighted IPS-aligned domain competency summary from [0, 1] completion ratios. */
export function calculateCompetencySummary(
  completions: DomainCompletionMap,
  domains: readonly EpssDomainSpec[] = EPSS_DOMAINS,
): CompetencySummary {
  let weightedSum = 0;
  let completedDomainCount = 0;

  for (const domain of domains) {
    const ratio = completions[domain.id] ?? 0;

    if (!Number.isFinite(ratio) || ratio < 0 || ratio > 1) {
      throw new RangeError(
        `Completion ratio for domain "${domain.id}" must be between 0 and 1.`,
      );
    }

    weightedSum += domain.weightPercent * ratio;
    if (ratio === 1) {
      completedDomainCount += 1;
    }
  }

  return {
    weightedPercent: Math.round(weightedSum * 10) / 10,
    completedDomainCount,
    totalDomainCount: domains.length,
  };
}
