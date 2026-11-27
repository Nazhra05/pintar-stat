// Langkah path geometry in viewBox units (DESIGN.md 4.5): viewBox 0 0 1000 104.
const WIDTH = 1000;

export function nodeY(i: number, n: number): number {
  return 60 - 16 * Math.sin((2 * Math.PI * i) / (n - 1));
}

const fmt = (v: number) => String(Number(v.toFixed(2)));

export function buildCurve(n: number): { index: number; d: string }[] {
  if (n < 2) return [];
  const pts = Array.from({ length: n }, (_, i) => ({ x: (WIDTH * i) / (n - 1), y: nodeY(i, n) }));
  const at = (i: number) => pts[Math.min(Math.max(i, 0), n - 1)];
  return pts.slice(0, -1).map((p, i) => {
    const prev = at(i - 1);
    const next = at(i + 1);
    const after = at(i + 2);
    const c1 = { x: p.x + (next.x - prev.x) / 6, y: p.y + (next.y - prev.y) / 6 };
    const c2 = { x: next.x - (after.x - p.x) / 6, y: next.y - (after.y - p.y) / 6 };
    return {
      index: i,
      d: `M${fmt(p.x)} ${fmt(p.y)}C${fmt(c1.x)} ${fmt(c1.y)} ${fmt(c2.x)} ${fmt(c2.y)} ${fmt(next.x)} ${fmt(next.y)}`,
    };
  });
}
