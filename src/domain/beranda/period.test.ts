import { describe, expect, it } from "vitest";
import { periodOf } from "@/domain/beranda/period";

describe("periodOf", () => {
  it("27 November gives November and 4 days left", () => {
    expect(periodOf(new Date("2026-11-27T05:00:00Z"))).toEqual({ monthName: "November", daysLeft: 4, daysInMonth: 30 });
  });

  it("the last day counts as 1 day left", () => {
    expect(periodOf(new Date("2026-11-30T05:00:00Z"))).toEqual({ monthName: "November", daysLeft: 1, daysInMonth: 30 });
  });

  it("uses Asia/Jakarta, not UTC: 17:00Z on 30 Nov is already 1 Dec", () => {
    expect(periodOf(new Date("2026-11-30T17:00:00Z"))).toEqual({ monthName: "Desember", daysLeft: 31, daysInMonth: 31 });
  });

  it("February in a leap year", () => {
    expect(periodOf(new Date("2028-02-10T05:00:00Z"))).toEqual({ monthName: "Februari", daysLeft: 20, daysInMonth: 29 });
  });

  it("February in a common year has 28 days", () => {
    expect(periodOf(new Date("2027-02-28T05:00:00Z"))).toEqual({ monthName: "Februari", daysLeft: 1, daysInMonth: 28 });
  });
});
