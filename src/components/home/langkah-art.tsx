import type { CSSProperties, ReactNode } from "react";
import type { ModuleId } from "@/domain/curriculum/types";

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
const NUM = {
  fontSize: 15,
  fontWeight: 700,
  textAnchor: "middle",
  letterSpacing: -0.3,
} as const;

const swing = (x: number, y: number, dir: 1 | -1, delay = 0) =>
  ({
    transformOrigin: `${x}px ${y}px`,
    "--sw": dir,
    animationDelay: `${delay}s`,
  }) as CSSProperties;

function Sparkle({ x, y, size = 4 }: { x: number; y: number; size?: number }) {
  return (
    <path
      className="dv-il-twinkle"
      d={`M${x} ${y - size}v${size * 2}m-${size} -${size}h${size * 2}`}
      {...INK}
    />
  );
}

// MOD-00: Ecosystem triad + diagnostic placement checkpoint
function Mod00Art() {
  return (
    <>
      <path d="M12 114h136" {...INK} />
      <path
        className="dv-il-march"
        d="M80 32 36 88 124 88Z"
        {...INK}
        strokeDasharray="5 5"
        opacity=".7"
      />
      <g className="dv-il-bob">
        <circle cx="80" cy="32" r="19" {...ACCENT} />
        <text x="80" y="38" fill={ACCENT_INK} {...NUM}>
          SDI
        </text>
      </g>
      <circle cx="36" cy="88" r="18" {...PAPER} />
      <circle cx="36" cy="83" r="5" {...INK} />
      <path d="M26 97c2.2-5.5 17.8-5.5 20 0" {...INK} />
      <circle cx="124" cy="88" r="18" {...PAPER} />
      <path d="m117 88 4.8 4.8 8.8-9.2" {...INK} />
      <Sparkle x={24} y={24} />
      <Sparkle x={136} y={24} />
    </>
  );
}

// MOD-01: SDI Stage 1 Planning, 5-Component SDS Blueprint & Flag
function Mod01Art() {
  const rows = [34, 52, 70, 88];
  return (
    <>
      <rect x="20" y="20" width="90" height="92" rx="10" {...PAPER} />
      <rect x="20" y="20" width="90" height="14" rx="5" {...ACCENT} />
      {rows.map((y) => (
        <path key={y} d={`M32 ${y + 10}h66`} {...INK} opacity=".8" />
      ))}
      <g className="dv-il-swing" style={swing(124, 96, 1)}>
        <path d="M124 98V26" {...INK} />
        <path d="M124 26h26l-6 9 6 9h-26Z" {...ACCENT} />
      </g>
      <Sparkle x={144} y={84} />
    </>
  );
}

// MOD-02: SDI Stage 2 Tidy Flat Table & Gate 2 Completeness
function Mod02Art() {
  return (
    <>
      <rect x="14" y="22" width="132" height="88" rx="10" {...PAPER} />
      <path d="M14 42h132M56 22v88M104 22v88M14 65h132M14 88h132" {...INK} />
      <circle className="dv-il-bob" cx="126" cy="54" r="10" {...ACCENT} />
      <path d="m121.5 54 3 3 5.5-5.5" {...LIGHT} />
      <rect x="64" y="72" width="32" height="10" rx="3" {...ACCENT} />
      <Sparkle x={28} y={14} />
    </>
  );
}

// MOD-03: SDI Stage 3 Processing & Disclosure Control Shield (6.4)
function Mod03Art() {
  return (
    <>
      <path
        className="dv-il-march"
        d="M16 66h28M116 66h28"
        {...INK}
        strokeDasharray="4 4"
      />
      <path
        d="M80 20 42 36v30c0 24 16 40 38 48 22-8 38-24 38-48V36L80 20Z"
        {...PAPER}
      />
      <g className="dv-il-bob">
        <rect x="64" y="60" width="32" height="24" rx="5" {...ACCENT} />
        <path d="M71 60v-7a9 9 0 0 1 18 0v7" {...INK} />
        <circle cx="80" cy="72" r="2.6" fill={ACCENT_INK} />
      </g>
      <Sparkle x={28} y={34} />
      <Sparkle x={134} y={96} />
    </>
  );
}

// MOD-04: SDI Stage 4 Open Release & Annual ARC Cycle
function Mod04Art() {
  return (
    <>
      <rect x="18" y="34" width="66" height="68" rx="9" {...PAPER} />
      <path d="M18 52h66" {...INK} />
      <rect x="28" y="62" width="46" height="28" rx="5" {...ACCENT} />
      <text x="51" y="81" fill={ACCENT_INK} {...NUM} fontSize={13}>
        CSV
      </text>
      <g className="dv-il-bob">
        <circle cx="118" cy="68" r="24" {...PAPER} />
        <path
          className="dv-il-march"
          d="M104 60a16 16 0 0 1 28-2M132 76a16 16 0 0 1-28 2"
          {...INK}
          strokeDasharray="4 3"
        />
        <circle cx="118" cy="68" r="7" {...ACCENT} />
      </g>
      <Sparkle x={142} y={28} />
    </>
  );
}

// MOD-05: Survey Branch & Big Data Gates
function Mod05Art() {
  const bars = [
    { x: 24, h: 24, accent: false },
    { x: 46, h: 46, accent: true },
    { x: 68, h: 62, accent: false },
    { x: 90, h: 42, accent: true },
    { x: 112, h: 26, accent: false },
  ];
  return (
    <>
      <path d="M16 106h128" {...INK} />
      {bars.map((b, idx) => (
        <rect
          key={b.x}
          className="dv-il-bar"
          x={b.x}
          y={106 - b.h}
          width="16"
          height={b.h}
          rx="4"
          style={{ animationDelay: `${-idx * 0.35}s` } as CSSProperties}
          {...(b.accent ? ACCENT : PAPER)}
        />
      ))}
      <path
        className="dv-il-march"
        d="M22 76Q76 14 134 76"
        {...INK}
        strokeDasharray="5 4"
      />
      <Sparkle x={136} y={24} />
    </>
  );
}

// MOD-06: Governance, Walidata Audit & SIMBATIK N-2
function Mod06Art() {
  return (
    <>
      <rect x="26" y="20" width="76" height="94" rx="10" {...PAPER} />
      <rect x="48" y="13" width="32" height="13" rx="4" fill="var(--il-ink)" />
      <path d="M40 48l5 5 10-10M62 48h28" {...INK} />
      <path d="M40 72l5 5 10-10M62 72h28" {...INK} />
      <path d="M40 94h50" {...INK} />
      <g className="dv-il-bob">
        <circle cx="118" cy="78" r="22" {...ACCENT} />
        <text x="118" y="83" fill={ACCENT_INK} {...NUM} fontSize={14}>
          N-2
        </text>
      </g>
      <Sparkle x={136} y={32} />
    </>
  );
}

const MODULE_ART: Record<ModuleId, () => ReactNode> = {
  "MOD-00": Mod00Art,
  "MOD-01": Mod01Art,
  "MOD-02": Mod02Art,
  "MOD-03": Mod03Art,
  "MOD-04": Mod04Art,
  "MOD-05": Mod05Art,
  "MOD-06": Mod06Art,
};

export function ModuleArt({ moduleId }: { moduleId: ModuleId }) {
  const Art = MODULE_ART[moduleId];
  return (
    <svg className="dv-il" viewBox="0 0 160 130" aria-hidden="true">
      <Art />
    </svg>
  );
}
