import type { CSSProperties, ReactNode } from "react";

// Inked line illustrations for the seven Langkah of Kelas 0, each with one small looping motion (D-28).
const INK = {
  fill: "none",
  stroke: "var(--il-ink)",
  strokeWidth: 2.1,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;
const PAPER = { ...INK, fill: "var(--il-paper)" };
const ACCENT = { ...INK, fill: "var(--il-accent)" };
const ACCENT_INK = "var(--il-accent-ink, var(--il-paper))";
const LIGHT = { ...INK, stroke: ACCENT_INK };
const NUM = { fontSize: 17, fontWeight: 700, textAnchor: "middle", letterSpacing: -0.4 } as const;

const swing = (x: number, y: number, dir: 1 | -1, delay = 0) =>
  ({ transformOrigin: `${x}px ${y}px`, "--sw": dir, animationDelay: `${delay}s` }) as CSSProperties;

function Sparkle({ x, y, size = 4 }: { x: number; y: number; size?: number }) {
  return (
    <path
      className="dv-il-twinkle"
      d={`M${x} ${y - size}v${size * 2}m-${size} -${size}h${size * 2}`}
      {...INK}
    />
  );
}

// 1. Satu angka, dua versi: two cards on one string, each with its own number.
function TwoVersions() {
  return (
    <>
      <path d="M6 30Q80 6 156 22" {...INK} />
      <g className="dv-il-swing" style={swing(44, 20, -1)}>
        <rect x="18" y="28" width="52" height="64" rx="7" transform="rotate(-8 44 60)" {...PAPER} />
        <text x="44" y="62" transform="rotate(-8 44 60)" fill="var(--il-ink)" {...NUM}>
          128
        </text>
        <path d="M31 75l26-4M33 83l16-2" {...INK} />
        <rect x="40" y="16" width="8" height="13" rx="2" fill="var(--il-ink)" />
      </g>
      <g className="dv-il-swing" style={swing(114, 16, 1, -1.4)}>
        <rect x="88" y="24" width="54" height="66" rx="7" transform="rotate(7 115 57)" {...ACCENT} />
        <text x="115" y="60" transform="rotate(7 115 57)" fill={ACCENT_INK} {...NUM}>
          131
        </text>
        <path d="M101 70l26 3M101 79l16 2" {...LIGHT} />
        <rect x="110" y="12" width="8" height="13" rx="2" fill="var(--il-ink)" />
      </g>
      <circle cx="80" cy="110" r="11" {...PAPER} />
      <path d="M75 107h10M75 113h10M83 103l-6 14" {...INK} />
      <Sparkle x={148} y={104} />
    </>
  );
}

// 2. Kamu juga produsen statistik: a laptop whose chart keeps growing.
function Producer() {
  const bars = [
    { x: 50, h: 18 },
    { x: 66, h: 28 },
    { x: 82, h: 22 },
    { x: 98, h: 36 },
  ];
  return (
    <>
      <rect x="34" y="18" width="92" height="66" rx="8" {...PAPER} />
      <path d="M34 30h92" {...INK} />
      <circle cx="43" cy="24" r="1.8" fill="var(--il-ink)" />
      <circle cx="50" cy="24" r="1.8" fill="var(--il-ink)" />
      {bars.map((b, j) => (
        <rect
          key={b.x}
          className="dv-il-bar"
          x={b.x}
          y={74 - b.h}
          width="11"
          height={b.h}
          rx="2.5"
          style={{ animationDelay: `${-j * 0.45}s` } as CSSProperties}
          {...(j === bars.length - 1 ? ACCENT : PAPER)}
        />
      ))}
      <path d="M44 74h72" {...INK} />
      <path d="M22 90h116l-8 12H30Z" {...PAPER} />
      <path d="M70 96h20" {...INK} />
      <g className="dv-il-bob">
        <circle cx="136" cy="30" r="12" {...ACCENT} />
        <path d="M131 31l4 4 7-8" {...LIGHT} />
      </g>
      <Sparkle x={18} y={36} />
    </>
  );
}

// 3. Dari mana angkamu datang?: a dashed trail from a folder to the table, under a magnifier.
function WhereFrom() {
  return (
    <>
      <path d="M14 78h16l5 6h23v28H14Z" {...ACCENT} />
      <path d="M14 88h44" {...INK} />
      <path className="dv-il-march" d="M44 76C56 46 72 92 92 52" {...INK} strokeDasharray="5 5" />
      <rect x="88" y="12" width="56" height="70" rx="7" {...PAPER} />
      <path d="M88 28h56M106 28v54M88 44h56M88 60h56" {...INK} />
      <rect x="110" y="48" width="30" height="8" rx="2" fill="var(--il-accent)" />
      <g className="dv-il-bob">
        <circle cx="104" cy="96" r="15" {...PAPER} />
        <circle cx="104" cy="96" r="7" fill="var(--il-accent)" opacity=".35" />
        <path d="M115 107l14 14" {...INK} strokeWidth={4.5} />
      </g>
      <text x="30" y="58" fill="var(--il-ink)" className="dv-il-twinkle" {...NUM}>
        ?
      </text>
    </>
  );
}

// 4. Kalau tiap OPD punya angkanya sendiri: three offices, each waving its own number.
function OwnNumbers() {
  const offices = [
    { x: 14, y: 60, w: 38, fill: PAPER, num: "12", tag: ACCENT, text: ACCENT_INK },
    { x: 62, y: 42, w: 38, fill: ACCENT, num: "17", tag: PAPER, text: "var(--il-ink)" },
    { x: 110, y: 64, w: 36, fill: PAPER, num: "9", tag: ACCENT, text: ACCENT_INK },
  ];
  return (
    <>
      <path d="M6 112h148" {...INK} />
      {offices.map((o, i) => {
        const cx = o.x + o.w / 2;
        return (
          <g key={o.num}>
            <rect x={o.x} y={o.y} width={o.w} height={112 - o.y} rx="4" {...o.fill} />
            <path
              d={`M${o.x + 9} ${o.y + 14}h6M${o.x + o.w - 15} ${o.y + 14}h6M${o.x + 9} ${o.y + 28}h6M${o.x + o.w - 15} ${o.y + 28}h6`}
              {...(o.fill === ACCENT ? LIGHT : INK)}
            />
            <g className="dv-il-swing" style={swing(cx, o.y, i === 1 ? 1 : -1, -i * 0.9)}>
              <path d={`M${cx} ${o.y}v-10`} {...INK} />
              <rect x={cx - 14} y={o.y - 30} width="28" height="20" rx="5" {...o.tag} />
              <text x={cx} y={o.y - 14} fill={o.text} {...NUM} fontSize={13}>
                {o.num}
              </text>
            </g>
          </g>
        );
      })}
    </>
  );
}

// 5. Ternyata ada urutannya: numbered blocks rising to a waving flag.
function InOrder() {
  const blocks = [
    { x: 14, y: 86, n: "1", fill: PAPER, text: "var(--il-ink)" },
    { x: 50, y: 64, n: "2", fill: ACCENT, text: ACCENT_INK },
    { x: 86, y: 42, n: "3", fill: PAPER, text: "var(--il-ink)" },
  ];
  return (
    <>
      <path d="M6 112h148" {...INK} />
      {blocks.map((b) => (
        <g key={b.n}>
          <rect x={b.x} y={b.y} width="36" height={112 - b.y} rx="4" {...b.fill} />
          <text x={b.x + 18} y={b.y + 20} fill={b.text} {...NUM}>
            {b.n}
          </text>
        </g>
      ))}
      <path className="dv-il-march" d="M24 76C34 60 50 60 62 56S86 38 98 32" {...INK} strokeDasharray="4 6" opacity=".55" />
      <path d="M112 42V10" {...INK} />
      <g className="dv-il-swing" style={swing(112, 10, 1)}>
        <path d="M112 10h26l-7 8 7 8h-26Z" {...ACCENT} />
      </g>
      <Sparkle x={146} y={46} />
    </>
  );
}

// 6. Kalau satu langkah dilewati: stepping stones with one missing, a token hovering over the gap.
function Skipped() {
  return (
    <>
      <rect x="8" y="96" width="32" height="14" rx="7" {...PAPER} />
      <rect x="44" y="96" width="32" height="14" rx="7" {...ACCENT} />
      <rect className="dv-il-march" x="82" y="96" width="32" height="14" rx="7" {...INK} strokeDasharray="4 5" />
      <rect x="120" y="96" width="32" height="14" rx="7" {...PAPER} />
      <path d="M62 90Q98 34 136 90" {...INK} strokeDasharray="4 7" opacity=".55" />
      <g className="dv-il-bob">
        <circle cx="98" cy="60" r="13" {...PAPER} />
        <text x="98" y="66" fill="var(--il-ink)" {...NUM} fontSize={16}>
          ?
        </text>
      </g>
      <g className="dv-il-swing" style={swing(28, 60, -1)}>
        <path d="M28 22 44 50H12Z" {...ACCENT} />
        <path d="M28 32v8" {...LIGHT} />
        <circle cx="28" cy="45" r="1.6" fill={ACCENT_INK} />
      </g>
      <Sparkle x={146} y={34} />
    </>
  );
}

// 7. Pekerjaan saya ada di mana?: a folded map with a dashed route and a bouncing pin.
function WhereAmI() {
  return (
    <>
      <path d="M12 30 52 18 96 30 148 18V100L96 112 52 100 12 112Z" {...PAPER} />
      <path d="M52 18v82M96 30v82" {...INK} />
      <path className="dv-il-march" d="M26 96C38 74 60 88 72 70S102 58 116 64" {...INK} strokeDasharray="5 5" />
      <circle cx="26" cy="96" r="4.5" fill="var(--il-ink)" />
      <g className="dv-il-bob">
        <path d="M116 66C106 55 101 47 101 40a15 15 0 0 1 30 0c0 7-5 15-15 26Z" {...ACCENT} />
        <circle cx="116" cy="40" r="5.5" {...PAPER} />
      </g>
      <Sparkle x={32} y={46} />
    </>
  );
}

const ART: Record<number, () => ReactNode> = {
  1: TwoVersions,
  2: Producer,
  3: WhereFrom,
  4: OwnNumbers,
  5: InOrder,
  6: Skipped,
  7: WhereAmI,
};

export function hasLangkahArt(kelas: number, step: number) {
  return kelas === 0 && step in ART;
}

export function LangkahArt({ step }: { step: number }) {
  const Art = ART[step];
  return (
    <svg className="dv-il" viewBox="0 0 160 130" aria-hidden="true">
      <Art />
    </svg>
  );
}
