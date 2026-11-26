import type { ComponentType } from "react";

export type StatVectorTone = "default" | "accent" | "correct" | "hint" | "inverse";

export type StatVectorName =
  | "desk-data"
  | "decision-compass"
  | "metric-lens"
  | "metadata-tag"
  | "gsbpm-flow"
  | "romantik-seal"
  | "sdi-bridge"
  | "quality-gate"
  | "period-slider"
  | "walidata-sync"
  | "nav-path"
  | "nav-ranking"
  | "nav-badge"
  | "nav-toolbox"
  | "weekly-rhythm-wave"
  | "checklist-audit"
  | "spreadsheet-clean"
  | "clinic-ticket";

export interface StatVectorIconProps {
  className?: string;
  tone?: StatVectorTone;
  "aria-hidden"?: boolean;
  "aria-label"?: string;
}

interface TonePalette {
  stroke: string;
  accent: string;
  fill: string;
  fillStrong: string;
}

const TONE_PALETTES: Record<StatVectorTone, TonePalette> = {
  default: {
    stroke: "var(--ink-secondary, #334155)",
    accent: "var(--accent, #0093DD)",
    fill: "var(--accent-tint, #E8F5FD)",
    fillStrong: "var(--accent-tint-strong, #D0ECFA)",
  },
  accent: {
    stroke: "var(--accent-ink-on-tint, #005A8D)",
    accent: "var(--accent, #0093DD)",
    fill: "var(--accent-tint, #E8F5FD)",
    fillStrong: "var(--accent-tint-strong, #D0ECFA)",
  },
  correct: {
    stroke: "var(--correct-deep, #227B36)",
    accent: "var(--correct, #2E9E47)",
    fill: "var(--correct-tint, #EAF7ED)",
    fillStrong: "rgba(46, 158, 71, 0.22)",
  },
  hint: {
    stroke: "var(--hint-deep, #B45309)",
    accent: "var(--hint, #D97706)",
    fill: "var(--hint-tint, #FEF3C7)",
    fillStrong: "rgba(217, 119, 6, 0.22)",
  },
  inverse: {
    stroke: "#FFFFFF",
    accent: "#FFFFFF",
    fill: "rgba(255, 255, 255, 0.22)",
    fillStrong: "rgba(255, 255, 255, 0.36)",
  },
};

function svgProps(props: StatVectorIconProps) {
  const { className, "aria-label": ariaLabel } = props;
  const ariaHidden = props["aria-hidden"] ?? (ariaLabel ? undefined : true);
  return {
    viewBox: "0 0 48 48",
    fill: "none",
    strokeWidth: 2.25,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": ariaHidden,
    "aria-label": ariaLabel,
    role: ariaLabel ? ("img" as const) : undefined,
  };
}

export function DeskDataIcon(props: StatVectorIconProps) {
  const t = TONE_PALETTES[props.tone ?? "default"];
  return (
    <svg {...svgProps(props)}>
      <rect x="8" y="9" width="32" height="24" rx="5" fill={t.fill} stroke={t.stroke} />
      <path d="M14 25V21" stroke={t.accent} />
      <path d="M20 25V17" stroke={t.accent} />
      <path d="M26 25V19" stroke={t.accent} />
      <path d="M31 16H35M31 21H35M31 26H35" stroke={t.stroke} />
      <path d="M6 37H42" stroke={t.stroke} />
      <path d="M18 33L16 37M30 33L32 37" stroke={t.stroke} />
    </svg>
  );
}

export function DecisionCompassIcon(props: StatVectorIconProps) {
  const t = TONE_PALETTES[props.tone ?? "default"];
  return (
    <svg {...svgProps(props)}>
      <circle cx="24" cy="24" r="16" fill={t.fill} stroke={t.stroke} />
      <path
        d="M29.5 18.5L26 26L18.5 29.5L22 22L29.5 18.5Z"
        fill={t.fillStrong}
        stroke={t.accent}
      />
      <circle cx="24" cy="24" r="1.75" fill={t.accent} stroke="none" />
      <path d="M24 8V11M24 37V40M8 24H11M37 24H40" stroke={t.stroke} />
    </svg>
  );
}

export function MetricLensIcon(props: StatVectorIconProps) {
  const t = TONE_PALETTES[props.tone ?? "default"];
  return (
    <svg {...svgProps(props)}>
      <rect x="7" y="10" width="24" height="26" rx="4.5" fill={t.fill} stroke={t.stroke} />
      <path d="M12 17H22M12 23H19M12 29H17" stroke={t.stroke} />
      <circle cx="29" cy="26" r="8.5" fill={t.fillStrong} stroke={t.accent} />
      <path d="M26 26H32M29 23V29" stroke={t.accent} />
      <path d="M35.2 32.2L40.5 37.5" stroke={t.stroke} />
    </svg>
  );
}

export function MetadataTagIcon(props: StatVectorIconProps) {
  const t = TONE_PALETTES[props.tone ?? "default"];
  return (
    <svg {...svgProps(props)}>
      <rect x="8" y="10" width="22" height="28" rx="4.5" fill={t.fill} stroke={t.stroke} />
      <path d="M13 17H25M13 23H22M13 29H19" stroke={t.stroke} />
      <path
        d="M24 20.5L32.5 12H39V18.5L30.5 27C29.3 28.2 27.4 28.2 26.2 27L24 24.8C22.8 23.6 22.8 21.7 24 20.5Z"
        fill={t.fillStrong}
        stroke={t.accent}
      />
      <circle cx="34.5" cy="16.5" r="1.6" fill={t.accent} stroke="none" />
    </svg>
  );
}

export function GsbpmFlowIcon(props: StatVectorIconProps) {
  const t = TONE_PALETTES[props.tone ?? "default"];
  return (
    <svg {...svgProps(props)}>
      <path d="M14 29C17 29 19 19 24 19C29 19 31 29 34 29" stroke={t.accent} />
      <circle cx="11" cy="29" r="5" fill={t.fill} stroke={t.stroke} />
      <circle cx="24" cy="18" r="5" fill={t.fillStrong} stroke={t.accent} />
      <circle cx="37" cy="29" r="5" fill={t.fill} stroke={t.stroke} />
      <path d="M18.5 17L20 19.5L17.2 20.6" stroke={t.accent} />
      <path d="M30.5 24.5L33 26.5L30.2 28.2" stroke={t.accent} />
    </svg>
  );
}

export function RomantikSealIcon(props: StatVectorIconProps) {
  const t = TONE_PALETTES[props.tone ?? "default"];
  return (
    <svg {...svgProps(props)}>
      <path
        d="M11 8H28L34 14V36C34 38.2 32.2 40 30 40H11C8.8 40 7 38.2 7 36V12C7 9.8 8.8 8 11 8Z"
        fill={t.fill}
        stroke={t.stroke}
      />
      <path d="M13 17H26M13 23H24M13 29H20" stroke={t.stroke} />
      <circle cx="32.5" cy="30.5" r="7.5" fill={t.fillStrong} stroke={t.accent} />
      <path d="M29.5 30.5L31.6 32.6L35.8 28.4" stroke={t.accent} />
    </svg>
  );
}

export function SdiBridgeIcon(props: StatVectorIconProps) {
  const t = TONE_PALETTES[props.tone ?? "default"];
  return (
    <svg {...svgProps(props)}>
      <rect x="7" y="13" width="15" height="15" rx="4" fill={t.fill} stroke={t.stroke} />
      <rect x="26" y="20" width="15" height="15" rx="4" fill={t.fillStrong} stroke={t.accent} />
      <path d="M22 20.5H27C29.2 20.5 30.5 22 30.5 24" stroke={t.accent} />
      <path d="M11.5 20.5H17.5M14.5 17.5V23.5" stroke={t.stroke} />
      <path d="M30.5 27.5H36.5" stroke={t.accent} />
    </svg>
  );
}

export function QualityGateIcon(props: StatVectorIconProps) {
  const t = TONE_PALETTES[props.tone ?? "default"];
  return (
    <svg {...svgProps(props)}>
      <path
        d="M11 38V21C11 13.8 16.8 8 24 8C31.2 8 37 13.8 37 21V38"
        fill={t.fill}
        stroke={t.stroke}
      />
      <path d="M7 38H41" stroke={t.stroke} />
      <circle cx="24" cy="24" r="7.5" fill={t.fillStrong} stroke={t.accent} />
      <path d="M20.8 24.2L23.1 26.5L27.6 21.8" stroke={t.accent} />
    </svg>
  );
}

export function PeriodSliderIcon(props: StatVectorIconProps) {
  const t = TONE_PALETTES[props.tone ?? "default"];
  return (
    <svg {...svgProps(props)}>
      <path d="M9 28L17 20L24 23L34 12L39 15" stroke={t.accent} />
      <circle cx="17" cy="20" r="2.2" fill={t.fill} stroke={t.accent} />
      <circle cx="34" cy="12" r="2.5" fill={t.fillStrong} stroke={t.accent} />
      <path d="M9 36H39" stroke={t.stroke} />
      <rect x="21" y="32" width="10" height="8" rx="4" fill={t.fillStrong} stroke={t.stroke} />
    </svg>
  );
}

export function WalidataSyncIcon(props: StatVectorIconProps) {
  const t = TONE_PALETTES[props.tone ?? "default"];
  return (
    <svg {...svgProps(props)}>
      <path d="M13 30C15 24 19 20 24 17" stroke={t.accent} />
      <path d="M35 30C33 24 29 20 24 17" stroke={t.accent} />
      <path d="M18 35H30" stroke={t.stroke} />
      <circle cx="24" cy="14" r="5.5" fill={t.fillStrong} stroke={t.accent} />
      <circle cx="12" cy="34" r="4.5" fill={t.fill} stroke={t.stroke} />
      <circle cx="36" cy="34" r="4.5" fill={t.fill} stroke={t.stroke} />
    </svg>
  );
}

export function NavPathIcon(props: StatVectorIconProps) {
  const t = TONE_PALETTES[props.tone ?? "default"];
  return (
    <svg {...svgProps(props)}>
      <path d="M14 36C14 29 34 27 34 20C34 15 28 12 20 12" stroke={t.accent} />
      <circle cx="14" cy="36" r="4.2" fill={t.fill} stroke={t.stroke} />
      <circle cx="32" cy="22" r="4.2" fill={t.fillStrong} stroke={t.accent} />
      <circle cx="19" cy="12" r="4.2" fill={t.fill} stroke={t.stroke} />
    </svg>
  );
}

export function NavRankingIcon(props: StatVectorIconProps) {
  const t = TONE_PALETTES[props.tone ?? "default"];
  return (
    <svg {...svgProps(props)}>
      <rect x="8" y="24" width="8" height="14" rx="3" fill={t.fill} stroke={t.stroke} />
      <rect x="20" y="13" width="8" height="25" rx="3" fill={t.fillStrong} stroke={t.accent} />
      <rect x="32" y="20" width="8" height="18" rx="3" fill={t.fill} stroke={t.stroke} />
      <path d="M24 8.5V9.5" stroke={t.accent} />
    </svg>
  );
}

export function NavBadgeIcon(props: StatVectorIconProps) {
  const t = TONE_PALETTES[props.tone ?? "default"];
  return (
    <svg {...svgProps(props)}>
      <path d="M18 29L15 40L24 36L33 40L30 29" fill={t.fill} stroke={t.stroke} />
      <circle cx="24" cy="20" r="11" fill={t.fillStrong} stroke={t.accent} />
      <path d="M18.5 21.5C20.5 18 23.5 17 25.5 20.5C27 23 29 21 30 18.5" stroke={t.accent} />
    </svg>
  );
}

export function NavToolboxIcon(props: StatVectorIconProps) {
  const t = TONE_PALETTES[props.tone ?? "default"];
  return (
    <svg {...svgProps(props)}>
      <path d="M18 15V12C18 10.3 19.3 9 21 9H27C28.7 9 30 10.3 30 12V15" stroke={t.stroke} />
      <rect x="8" y="15" width="32" height="23" rx="5" fill={t.fill} stroke={t.stroke} />
      <path d="M8 24H40" stroke={t.accent} />
      <rect x="20" y="21" width="8" height="6" rx="2" fill={t.fillStrong} stroke={t.accent} />
    </svg>
  );
}

export function WeeklyRhythmWaveIcon(props: StatVectorIconProps) {
  const t = TONE_PALETTES[props.tone ?? "default"];
  return (
    <svg {...svgProps(props)}>
      <path
        d="M7 27C10 27 11.5 17 15 17C18.5 17 20 31 24 31C28 31 29.5 15 33 15C36.5 15 38 25 41 25"
        stroke={t.accent}
      />
      <circle cx="15" cy="17" r="2.3" fill={t.fillStrong} stroke={t.accent} />
      <circle cx="24" cy="31" r="2.3" fill={t.fill} stroke={t.stroke} />
      <circle cx="33" cy="15" r="2.5" fill={t.fillStrong} stroke={t.accent} />
      <path d="M7 37H41" stroke={t.stroke} />
    </svg>
  );
}

export function ChecklistAuditIcon(props: StatVectorIconProps) {
  const t = TONE_PALETTES[props.tone ?? "default"];
  return (
    <svg {...svgProps(props)}>
      <rect x="10" y="10" width="28" height="30" rx="5" fill={t.fill} stroke={t.stroke} />
      <rect x="18" y="7" width="12" height="6" rx="3" fill={t.fillStrong} stroke={t.accent} />
      <path d="M15.5 21.5L17.5 23.5L21 19.5" stroke={t.accent} />
      <path d="M24 21.5H32.5" stroke={t.stroke} />
      <path d="M15.5 30.5L17.5 32.5L21 28.5" stroke={t.accent} />
      <path d="M24 30.5H32.5" stroke={t.stroke} />
    </svg>
  );
}

export function SpreadsheetCleanIcon(props: StatVectorIconProps) {
  const t = TONE_PALETTES[props.tone ?? "default"];
  return (
    <svg {...svgProps(props)}>
      <rect x="8" y="10" width="32" height="28" rx="4.5" fill={t.fill} stroke={t.stroke} />
      <path d="M8 18H40" stroke={t.accent} />
      <path d="M8 28H40" stroke={t.stroke} />
      <path d="M19 10V38M30 10V38" stroke={t.stroke} />
      <rect x="10" y="12" width="28" height="4" rx="1.5" fill={t.fillStrong} stroke="none" />
    </svg>
  );
}

export function ClinicTicketIcon(props: StatVectorIconProps) {
  const t = TONE_PALETTES[props.tone ?? "default"];
  return (
    <svg {...svgProps(props)}>
      <path
        d="M9 14H39C40.1 14 41 14.9 41 16V20.5C38.8 20.5 37 22.1 37 24C37 25.9 38.8 27.5 41 27.5V32C41 33.1 40.1 34 39 34H9C7.9 34 7 33.1 7 32V27.5C9.2 27.5 11 25.9 11 24C11 22.1 9.2 20.5 7 20.5V16C7 14.9 7.9 14 9 14Z"
        fill={t.fill}
        stroke={t.stroke}
      />
      <path
        d="M17 21.5C17 19.8 18.6 18.5 20.5 18.5H27.5C29.4 18.5 31 19.8 31 21.5V25C31 26.7 29.4 28 27.5 28H23L19.5 30.5V28C18.1 27.7 17 26.5 17 25V21.5Z"
        fill={t.fillStrong}
        stroke={t.accent}
      />
    </svg>
  );
}

export const STAT_VECTOR_MAP: Record<StatVectorName, ComponentType<StatVectorIconProps>> = {
  "desk-data": DeskDataIcon,
  "decision-compass": DecisionCompassIcon,
  "metric-lens": MetricLensIcon,
  "metadata-tag": MetadataTagIcon,
  "gsbpm-flow": GsbpmFlowIcon,
  "romantik-seal": RomantikSealIcon,
  "sdi-bridge": SdiBridgeIcon,
  "quality-gate": QualityGateIcon,
  "period-slider": PeriodSliderIcon,
  "walidata-sync": WalidataSyncIcon,
  "nav-path": NavPathIcon,
  "nav-ranking": NavRankingIcon,
  "nav-badge": NavBadgeIcon,
  "nav-toolbox": NavToolboxIcon,
  "weekly-rhythm-wave": WeeklyRhythmWaveIcon,
  "checklist-audit": ChecklistAuditIcon,
  "spreadsheet-clean": SpreadsheetCleanIcon,
  "clinic-ticket": ClinicTicketIcon,
};

export interface StatVectorProps extends StatVectorIconProps {
  name: StatVectorName;
}

export function StatVector({ name, ...props }: StatVectorProps) {
  const IconComponent = STAT_VECTOR_MAP[name];
  return <IconComponent {...props} />;
}
