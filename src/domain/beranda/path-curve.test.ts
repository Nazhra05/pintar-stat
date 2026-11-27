import { describe, expect, it } from "vitest";
import { buildCurve, nodeY } from "@/domain/beranda/path-curve";

describe("path curve (DESIGN.md 4.5)", () => {
  it("nodeY follows y = 60 - 16 sin(2 pi i / (n-1))", () => {
    expect(nodeY(0, 7)).toBeCloseTo(60);
    expect(nodeY(1, 7)).toBeCloseTo(60 - 16 * Math.sin(Math.PI / 3));
    expect(nodeY(3, 7)).toBeCloseTo(60);
    expect(nodeY(6, 7)).toBeCloseTo(60);
  });

  it("one segment per gap, Catmull-Rom controls with repeated end points", () => {
    const segs = buildCurve(3);
    expect(segs).toHaveLength(2);
    // P0=(0,60) P1=(500,60-16 sin(pi)=60) P2=(1000,60): flat line.
    expect(segs[0].d).toBe("M0 60C83.33 60 333.33 60 500 60");
    expect(segs[1].index).toBe(1);
  });

  it("a single node has no segments", () => {
    expect(buildCurve(1)).toEqual([]);
  });
});
