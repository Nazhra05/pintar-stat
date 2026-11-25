import { describe, expect, it } from "vitest";
import {
  EPSS_DOMAINS,
  calculateCompetencySummary,
} from "@/domain/curriculum/epss-domains";

describe("EPSS domain specifications", () => {
  it("matches the 5 official BPS EPSS domains totaling 100%, 19 aspects, and 38 indicators", () => {
    expect(EPSS_DOMAINS).toHaveLength(5);

    expect(
      EPSS_DOMAINS.map((domain) => ({
        id: domain.id,
        weightPercent: domain.weightPercent,
        aspectCount: domain.aspectCount,
        indicatorCount: domain.indicatorCount,
      })),
    ).toEqual([
      { id: "sdi", weightPercent: 28, aspectCount: 4, indicatorCount: 4 },
      { id: "kualitas-data", weightPercent: 24, aspectCount: 5, indicatorCount: 10 },
      { id: "proses-bisnis", weightPercent: 19, aspectCount: 4, indicatorCount: 7 },
      { id: "kelembagaan", weightPercent: 17, aspectCount: 3, indicatorCount: 10 },
      { id: "statistik-nasional", weightPercent: 12, aspectCount: 3, indicatorCount: 7 },
    ]);

    const totalWeight = EPSS_DOMAINS.reduce((sum, domain) => sum + domain.weightPercent, 0);
    const totalAspects = EPSS_DOMAINS.reduce((sum, domain) => sum + domain.aspectCount, 0);
    const totalIndicators = EPSS_DOMAINS.reduce((sum, domain) => sum + domain.indicatorCount, 0);

    expect(totalWeight).toBe(100);
    expect(totalAspects).toBe(19);
    expect(totalIndicators).toBe(38);
  });
});

describe("calculateCompetencySummary", () => {
  it("returns zero weighted progress when no domain is started", () => {
    expect(calculateCompetencySummary({})).toEqual({
      weightedPercent: 0,
      completedDomainCount: 0,
      totalDomainCount: 5,
    });
  });

  it("weights partial and completed domain ratios accurately", () => {
    expect(
      calculateCompetencySummary({
        sdi: 0.5,
        "kualitas-data": 1,
      }),
    ).toEqual({
      weightedPercent: 38,
      completedDomainCount: 1,
      totalDomainCount: 5,
    });
  });

  it("returns 100% and 5 completed domains when every domain is completed", () => {
    expect(
      calculateCompetencySummary({
        sdi: 1,
        "kualitas-data": 1,
        "proses-bisnis": 1,
        kelembagaan: 1,
        "statistik-nasional": 1,
      }),
    ).toEqual({
      weightedPercent: 100,
      completedDomainCount: 5,
      totalDomainCount: 5,
    });
  });

  it("rejects out-of-range or non-finite completion ratios", () => {
    expect(() => calculateCompetencySummary({ sdi: -0.1 })).toThrow(RangeError);
    expect(() => calculateCompetencySummary({ sdi: 1.2 })).toThrow(RangeError);
    expect(() => calculateCompetencySummary({ sdi: Number.NaN })).toThrow(RangeError);
  });
});
