import { describe, expect, it } from "vitest";
import { getFoundationOverview } from "@/application/curriculum/get-foundation-overview";
import {
  EPSS_DOMAINS,
  type EpssDomainRepository,
} from "@/domain/curriculum/epss-domains";

describe("getFoundationOverview", () => {
  it("aggregates domains, totals, and competency summary from the repository port", () => {
    const repository: EpssDomainRepository = {
      listDomains: () => EPSS_DOMAINS,
    };

    const overview = getFoundationOverview(repository, {
      sdi: 1,
      "proses-bisnis": 0.5,
    });

    expect(overview.domains).toHaveLength(5);
    expect(overview.totalAspects).toBe(19);
    expect(overview.totalIndicators).toBe(38);
    expect(overview.summary).toEqual({
      weightedPercent: 37.5,
      completedDomainCount: 1,
      totalDomainCount: 5,
    });
  });
});
