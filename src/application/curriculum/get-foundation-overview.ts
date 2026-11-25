import {
  calculateCompetencySummary,
  type CompetencySummary,
  type DomainCompletionMap,
  type EpssDomainRepository,
  type EpssDomainSpec,
} from "@/domain/curriculum/epss-domains";

export interface FoundationOverview {
  readonly domains: readonly EpssDomainSpec[];
  readonly totalAspects: number;
  readonly totalIndicators: number;
  readonly summary: CompetencySummary;
}

/** Builds the curriculum overview across all EPSS domains for a given completion map. */
export function getFoundationOverview(
  repository: EpssDomainRepository,
  completions: DomainCompletionMap = {},
): FoundationOverview {
  const domains = repository.listDomains();
  const totalAspects = domains.reduce((sum, domain) => sum + domain.aspectCount, 0);
  const totalIndicators = domains.reduce(
    (sum, domain) => sum + domain.indicatorCount,
    0,
  );

  return {
    domains,
    totalAspects,
    totalIndicators,
    summary: calculateCompetencySummary(completions, domains),
  };
}
