import type { CSSProperties, ReactNode } from "react";

// Inked line illustrations for the six Langkah of Kelas 0 (D-28, D-31), each with one small looping motion.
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
const NUM = { fontSize: 16, fontWeight: 700, textAnchor: "middle", letterSpacing: -0.4 } as const;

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

// 1. Kenapa Data Tidak Bisa Langsung Jadi?: 4-stage pipeline with a skipped stage, jump arc, and warning sign.
function WhyOrderMatters() {
  return (
    <>
      <rect x="10" y="82" width="28" height="28" rx="7" {...PAPER} />
      <text x="24" y="102" fill="var(--il-ink)" {...NUM} fontSize={15}>
        1
      </text>
      <path d="M38 96h10" {...INK} />
      <rect x="48" y="82" width="28" height="28" rx="7" {...ACCENT} />
      <text x="62" y="102" fill={ACCENT_INK} {...NUM} fontSize={15}>
        2
      </text>
      <rect className="dv-il-march" x="86" y="82" width="28" height="28" rx="7" {...INK} strokeDasharray="4 4" />
      <rect x="124" y="82" width="28" height="28" rx="7" {...PAPER} />
      <text x="138" y="102" fill="var(--il-ink)" {...NUM} fontSize={15}>
        4
      </text>
      <path d="M62 78Q99 24 136 76" {...INK} strokeDasharray="4 6" opacity=".6" />
      <path d="M130 74l6 3 2-7" {...INK} />
      <g className="dv-il-bob">
        <circle cx="100" cy="52" r="13" {...PAPER} />
        <text x="100" y="58" fill="var(--il-ink)" {...NUM}>
          ?
        </text>
      </g>
      <g className="dv-il-swing" style={swing(28, 52, -1)}>
        <path d="M28 18 44 46H12Z" {...ACCENT} />
        <path d="M28 28v8" {...LIGHT} />
        <circle cx="28" cy="41" r="1.6" fill={ACCENT_INK} />
      </g>
      <Sparkle x={146} y={26} />
    </>
  );
}

// 2. Siapa Bermain di Panggung Data?: three connected data-ecosystem actors (Produsen, Walidata, Pembina) on one stage.
function EcosystemStage() {
  return (
    <>
      <path d="M12 114h136" {...INK} />
      <path className="dv-il-march" d="M80 34 36 88 124 88Z" {...INK} strokeDasharray="5 5" opacity=".7" />
      <g className="dv-il-bob">
        <circle cx="80" cy="34" r="20" {...ACCENT} />
        <circle cx="80" cy="29" r="5.5" {...LIGHT} />
        <path d="M69 44c2.4-6 19.6-6 22 0" {...LIGHT} />
      </g>
      <g>
        <circle cx="36" cy="88" r="20" {...PAPER} />
        <circle cx="36" cy="83" r="5.5" {...INK} />
        <path d="M25 98c2.4-6 19.6-6 22 0" {...INK} />
        <circle cx="20" cy="70" r="8" {...ACCENT} />
        <path d="M17 73v-3M20 73v-5M23 73v-2" {...LIGHT} />
      </g>
      <g>
        <circle cx="124" cy="88" r="20" {...PAPER} />
        <circle cx="124" cy="83" r="5.5" {...INK} />
        <path d="M113 98c2.4-6 19.6-6 22 0" {...INK} />
        <circle cx="140" cy="70" r="8" {...ACCENT} />
        <path d="M136.5 70.5l2.4 2.4 4.4-5" {...LIGHT} />
      </g>
      <Sparkle x={24} y={26} />
      <Sparkle x={136} y={26} />
    </>
  );
}

// 3. Dua Jalur: Kompromin vs Survei: administrative folder and survey clipboard converging into one statistical output.
function TwoTracks() {
  const bars = [
    { x: 114, h: 18, accent: false },
    { x: 125, h: 28, accent: true },
    { x: 136, h: 22, accent: false },
  ];
  return (
    <>
      <path d="M12 18h16l5 6h25v28H12Z" {...ACCENT} />
      <path d="M12 28h46M20 37h22M20 44h14" {...LIGHT} />
      <rect x="16" y="72" width="40" height="44" rx="6" {...PAPER} />
      <rect x="27" y="67" width="18" height="9" rx="2.5" fill="var(--il-ink)" />
      <path d="M23 86l3 3 5-5M36 86h13M23 101l3 3 5-5M36 101h13" {...INK} />
      <path className="dv-il-march" d="M60 36C78 36 74 64 90 64" {...INK} strokeDasharray="4 5" />
      <path className="dv-il-march" d="M58 94C78 94 74 64 90 64" {...INK} strokeDasharray="4 5" />
      <g className="dv-il-bob">
        <circle cx="90" cy="64" r="8" {...ACCENT} />
        <path d="M87 64h6m-2.5-2.5L93 64l-2.5 2.5" {...LIGHT} />
      </g>
      <rect x="106" y="28" width="44" height="72" rx="8" {...PAPER} />
      <path d="M106 41h44" {...INK} />
      <circle cx="114" cy="34.5" r="1.6" fill="var(--il-ink)" />
      <circle cx="120" cy="34.5" r="1.6" fill="var(--il-ink)" />
      {bars.map((b, j) => (
        <rect
          key={b.x}
          className="dv-il-bar"
          x={b.x}
          y={88 - b.h}
          width="8"
          height={b.h}
          rx="2"
          style={{ animationDelay: `${-j * 0.45}s` } as CSSProperties}
          {...(b.accent ? ACCENT : PAPER)}
        />
      ))}
      <path d="M112 88h32" {...INK} />
      <Sparkle x={144} y={16} />
    </>
  );
}

// 4. Paruh Awal Peta: Sebelum Data Dikumpulkan (Fase 1-4): four ascending numbered phase blocks up to a waving flag.
function FirstHalfMap() {
  const blocks = [
    { x: 10, y: 84, n: "1", fill: PAPER, text: "var(--il-ink)" },
    { x: 46, y: 68, n: "2", fill: ACCENT, text: ACCENT_INK },
    { x: 82, y: 52, n: "3", fill: PAPER, text: "var(--il-ink)" },
    { x: 118, y: 36, n: "4", fill: ACCENT, text: ACCENT_INK },
  ];
  return (
    <>
      <path d="M6 112h148" {...INK} />
      {blocks.map((b) => (
        <g key={b.n}>
          <rect x={b.x} y={b.y} width="30" height={112 - b.y} rx="4" {...b.fill} />
          <text x={b.x + 15} y={b.y + 19} fill={b.text} {...NUM} fontSize={15}>
            {b.n}
          </text>
        </g>
      ))}
      <path className="dv-il-march" d="M22 76C38 62 52 58 66 50S94 34 114 28" {...INK} strokeDasharray="4 5" opacity=".6" />
      <path d="M133 36V10" {...INK} />
      <g className="dv-il-swing" style={swing(133, 10, 1)}>
        <path d="M133 10h20l-5 7 5 7h-20Z" {...PAPER} />
      </g>
      <Sparkle x={22} y={32} />
    </>
  );
}

// 5. Paruh Akhir Peta: Dari Angka Mentah ke Siklus Baru (Fase 5-8): phases 5 to 8 looping back into a new annual cycle.
function SecondHalfCycle() {
  const blocks = [
    { x: 12, n: "5", fill: PAPER, text: "var(--il-ink)" },
    { x: 48, n: "6", fill: ACCENT, text: ACCENT_INK },
    { x: 84, n: "7", fill: PAPER, text: "var(--il-ink)" },
    { x: 120, n: "8", fill: ACCENT, text: ACCENT_INK },
  ];
  return (
    <>
      <path d="M40 91h8M76 91h8M112 91h8" {...INK} />
      {blocks.map((b) => (
        <g key={b.n}>
          <rect x={b.x} y="74" width="28" height="34" rx="7" {...b.fill} />
          <text x={b.x + 14} y="97" fill={b.text} {...NUM} fontSize={15}>
            {b.n}
          </text>
        </g>
      ))}
      <path className="dv-il-march" d="M134 70C134 18 26 18 26 66" {...INK} strokeDasharray="5 5" />
      <path d="M21 60l5 7 6-6" {...INK} />
      <g className="dv-il-bob">
        <circle cx="80" cy="31" r="14" {...PAPER} />
        <path d="M74.5 29a6 6 0 0 1 10.6-2.5M85.1 23.5v3.5h-3.5" {...INK} />
        <path d="M85.5 33a6 6 0 0 1-10.6 2.5M74.9 38.5V35h3.5" {...INK} />
      </g>
      <Sparkle x={146} y={32} />
    </>
  );
}

// 6. Pekerjaan Saya Ada di Fase Mana?: a folded map with a dashed route and a bouncing pin.
function WhereAmI() {
  return (
    <>
      <path d="M12 30 52 18 96 30 148 18V100L96 112 52 100 12 112Z" {...PAPER} />
      <path d="M52 18v82M96 30v82" {...INK} />
      <path className="dv-il-march" d="M26 96C38 74 60 88 72 70S102 58 116 64" {...INK} strokeDasharray="5 5" />
      <circle cx="26" cy="96" r="4.5" fill="var(--il-ink)" />
      <circle cx="72" cy="70" r="3" {...ACCENT} />
      <g className="dv-il-bob">
        <path d="M116 66C106 55 101 47 101 40a15 15 0 0 1 30 0c0 7-5 15-15 26Z" {...ACCENT} />
        <circle cx="116" cy="40" r="5.5" {...PAPER} />
      </g>
      <Sparkle x={32} y={46} />
    </>
  );
}

const ART: Record<number, () => ReactNode> = {
  1: WhyOrderMatters,
  2: EcosystemStage,
  3: TwoTracks,
  4: FirstHalfMap,
  5: SecondHalfCycle,
  6: WhereAmI,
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
