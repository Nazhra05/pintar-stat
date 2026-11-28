// Hand-drawn tally marks (turus) for a Langkah number (D-25): groups of four strokes, the fifth across them.
const WOBBLE = [
  [-0.7, 0.5],
  [0.5, -0.4],
  [-0.3, 0.7],
  [0.6, -0.5],
];

export function Tally({ count, className }: { count: number; className?: string }) {
  const strokes: { x1: number; y1: number; x2: number; y2: number }[] = [];
  for (let i = 0; i < count; i++) {
    const group = Math.floor(i / 5);
    const k = i % 5;
    const x0 = 3 + group * 22;
    if (k < 4) {
      const x = x0 + 2 + k * 4.6;
      const [top, bottom] = WOBBLE[k];
      strokes.push({ x1: x + top, y1: 4 + (k % 2), x2: x + bottom, y2: 20 - (k % 2) * 0.6 });
    } else {
      strokes.push({ x1: x0 - 1, y1: 17.5, x2: x0 + 17, y2: 6.5 });
    }
  }
  const lastGroup = Math.floor((count - 1) / 5);
  const inLast = count - lastGroup * 5;
  const width = 3 + lastGroup * 22 + (inLast === 5 ? 19 : 4 + (inLast - 1) * 4.6) + 3;

  return (
    <svg
      className={className}
      viewBox={`0 0 ${width} 24`}
      width={width}
      height={24}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.6}
      strokeLinecap="round"
      aria-hidden="true"
    >
      {strokes.map((s, i) => (
        <line key={i} {...s} />
      ))}
    </svg>
  );
}
