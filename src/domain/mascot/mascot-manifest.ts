export type MascotCharacter = "pandu" | "jojo" | "susi";

export type CanonicalMascotMood =
  | "idle"
  | "explain"
  | "curious"
  | "focus"
  | "alert"
  | "celebrate";

export type LegacyMascotMood =
  | "greeting"
  | "work"
  | "point"
  | "celebrate"
  | "guidance"
  | "calm"
  | "present";

export type MascotSourceKind =
  | "ref05-portrait"
  | "ref05-landscape"
  | "ref05-video-keyframe";

export interface NormalizedPoint {
  /** Horizontal coordinate normalized to [0..1] on the 420x560 (3:4) canvas. */
  x: number;
  /** Vertical coordinate normalized to [0..1] on the 420x560 (3:4) canvas. */
  y: number;
}

export interface MascotRigAnchors {
  eyeLineY: number;
  headTopY: number;
  chinY: number;
  faceCenterX: number;
  leftEye: NormalizedPoint;
  rightEye: NormalizedPoint;
  mouth: NormalizedPoint;
  leftShoulder: NormalizedPoint;
  rightShoulder: NormalizedPoint;
  headPivot: NormalizedPoint;
  torsoPivot: NormalizedPoint;
  vestLogo: NormalizedPoint;
}

export interface MascotAssetEntry {
  id: string;
  character: MascotCharacter;
  mood: CanonicalMascotMood;
  legacyMood?: LegacyMascotMood;
  file: string;
  src: string;
  width: number;
  height: number;
  label: string;
  sourceKind: MascotSourceKind;
  hasCompositedVestLogo: boolean;
  /** Whether the source pose already has happy closed/arc smiling eyes (`^ ^` / serene closed lashes). */
  hasSmilingEyes: boolean;
  rig: MascotRigAnchors;
}

export const MASCOT_CANVAS = {
  width: 420,
  height: 560,
  aspectRatio: 3 / 4,
  lockedEyeLineY: 0.3393,
  maxBytes4G: 45 * 1024,
} as const;

export const LEGACY_MASCOT_FILES = [
  "pandu-greeting.png",
  "pandu-work.png",
  "pandu-point.png",
  "pandu-celebrate.png",
  "jojo-guidance.png",
  "jojo-calm.png",
  "susi-present.png",
  "susi-celebrate.png",
] as const;

export const MASCOT_MANIFEST: readonly MascotAssetEntry[] = [
  // --- PANDU (Biru BPS, 6 full-body waist-up canonical poses grounded at y=560) ---
  {
    id: "pandu-greeting",
    character: "pandu",
    mood: "idle",
    legacyMood: "greeting",
    file: "pandu-greeting.png",
    src: "/mascots/pandu-greeting.png",
    width: MASCOT_CANVAS.width,
    height: MASCOT_CANVAS.height,
    label: "Pandu menyapa hangat",
    sourceKind: "ref05-landscape",
    hasCompositedVestLogo: true,
    hasSmilingEyes: false,
    rig: {
      eyeLineY: 0.3393,
      headTopY: 0.0982,
      chinY: 0.4411,
      faceCenterX: 0.5571,
      leftEye: { x: 0.4909, y: 0.3393 },
      rightEye: { x: 0.6234, y: 0.3393 },
      mouth: { x: 0.5571, y: 0.4164 },
      leftShoulder: { x: 0.4017, y: 0.4936 },
      rightShoulder: { x: 0.7126, y: 0.4936 },
      headPivot: { x: 0.5571, y: 0.4554 },
      torsoPivot: { x: 0.5571, y: 1 },
      vestLogo: { x: 0.4571, y: 0.5339 },
    },
  },
  {
    id: "pandu-point",
    character: "pandu",
    mood: "explain",
    legacyMood: "point",
    file: "pandu-point.png",
    src: "/mascots/pandu-point.png",
    width: MASCOT_CANVAS.width,
    height: MASCOT_CANVAS.height,
    label: "Pandu menunjuk poin penting",
    sourceKind: "ref05-portrait",
    hasCompositedVestLogo: false,
    hasSmilingEyes: false,
    rig: {
      eyeLineY: 0.3393,
      headTopY: 0.0929,
      chinY: 0.4357,
      faceCenterX: 0.5143,
      leftEye: { x: 0.448, y: 0.3393 },
      rightEye: { x: 0.5806, y: 0.3393 },
      mouth: { x: 0.5143, y: 0.4164 },
      leftShoulder: { x: 0.3589, y: 0.4936 },
      rightShoulder: { x: 0.6697, y: 0.4936 },
      headPivot: { x: 0.5143, y: 0.45 },
      torsoPivot: { x: 0.5143, y: 1 },
      vestLogo: { x: 0.4333, y: 0.5036 },
    },
  },
  {
    id: "pandu-curious",
    character: "pandu",
    mood: "curious",
    file: "pandu-curious.png",
    src: "/mascots/pandu-curious.png",
    width: MASCOT_CANVAS.width,
    height: MASCOT_CANVAS.height,
    label: "Pandu bertanya penuh rasa ingin tahu",
    sourceKind: "ref05-portrait",
    hasCompositedVestLogo: false,
    hasSmilingEyes: false,
    rig: {
      eyeLineY: 0.3393,
      headTopY: 0.0929,
      chinY: 0.4357,
      faceCenterX: 0.5143,
      leftEye: { x: 0.448, y: 0.3393 },
      rightEye: { x: 0.5806, y: 0.3393 },
      mouth: { x: 0.5143, y: 0.4164 },
      leftShoulder: { x: 0.3589, y: 0.4936 },
      rightShoulder: { x: 0.6697, y: 0.4936 },
      headPivot: { x: 0.5143, y: 0.45 },
      torsoPivot: { x: 0.5143, y: 1 },
      vestLogo: { x: 0.4333, y: 0.5036 },
    },
  },
  {
    id: "pandu-work",
    character: "pandu",
    mood: "focus",
    legacyMood: "work",
    file: "pandu-work.png",
    src: "/mascots/pandu-work.png",
    width: MASCOT_CANVAS.width,
    height: MASCOT_CANVAS.height,
    label: "Pandu fokus bekerja dengan laptop",
    sourceKind: "ref05-portrait",
    hasCompositedVestLogo: false,
    hasSmilingEyes: false,
    rig: {
      eyeLineY: 0.3393,
      headTopY: 0.0929,
      chinY: 0.4357,
      faceCenterX: 0.5143,
      leftEye: { x: 0.448, y: 0.3393 },
      rightEye: { x: 0.5806, y: 0.3393 },
      mouth: { x: 0.5143, y: 0.4164 },
      leftShoulder: { x: 0.3589, y: 0.4936 },
      rightShoulder: { x: 0.6697, y: 0.4936 },
      headPivot: { x: 0.5143, y: 0.45 },
      torsoPivot: { x: 0.5143, y: 1 },
      vestLogo: { x: 0.4333, y: 0.5036 },
    },
  },
  {
    id: "pandu-alert",
    character: "pandu",
    mood: "alert",
    file: "pandu-alert.png",
    src: "/mascots/pandu-alert.png",
    width: MASCOT_CANVAS.width,
    height: MASCOT_CANVAS.height,
    label: "Pandu memberi peringatan tegas",
    sourceKind: "ref05-portrait",
    hasCompositedVestLogo: false,
    hasSmilingEyes: false,
    rig: {
      eyeLineY: 0.3393,
      headTopY: 0.0911,
      chinY: 0.4339,
      faceCenterX: 0.5143,
      leftEye: { x: 0.448, y: 0.3393 },
      rightEye: { x: 0.5806, y: 0.3393 },
      mouth: { x: 0.5143, y: 0.4164 },
      leftShoulder: { x: 0.3589, y: 0.4936 },
      rightShoulder: { x: 0.6697, y: 0.4936 },
      headPivot: { x: 0.5143, y: 0.4482 },
      torsoPivot: { x: 0.5143, y: 1 },
      vestLogo: { x: 0.4333, y: 0.5018 },
    },
  },
  {
    id: "pandu-celebrate",
    character: "pandu",
    mood: "celebrate",
    legacyMood: "celebrate",
    file: "pandu-celebrate.png",
    src: "/mascots/pandu-celebrate.png",
    width: MASCOT_CANVAS.width,
    height: MASCOT_CANVAS.height,
    label: "Pandu merayakan capaian belajar",
    sourceKind: "ref05-video-keyframe",
    hasCompositedVestLogo: true,
    hasSmilingEyes: false,
    rig: {
      eyeLineY: 0.3393,
      headTopY: 0.1,
      chinY: 0.4429,
      faceCenterX: 0.5143,
      leftEye: { x: 0.448, y: 0.3393 },
      rightEye: { x: 0.5806, y: 0.3393 },
      mouth: { x: 0.5143, y: 0.4164 },
      leftShoulder: { x: 0.3589, y: 0.4936 },
      rightShoulder: { x: 0.6697, y: 0.4936 },
      headPivot: { x: 0.5143, y: 0.4571 },
      torsoPivot: { x: 0.5143, y: 1 },
      vestLogo: { x: 0.4238, y: 0.5357 },
    },
  },

  // --- JOJO (Hijau BPS, 5 full-body waist-up canonical poses grounded at y=560) ---
  {
    id: "jojo-calm",
    character: "jojo",
    mood: "idle",
    legacyMood: "calm",
    file: "jojo-calm.png",
    src: "/mascots/jojo-calm.png",
    width: MASCOT_CANVAS.width,
    height: MASCOT_CANVAS.height,
    label: "Jojo memberi panduan tenang",
    sourceKind: "ref05-portrait",
    hasCompositedVestLogo: false,
    hasSmilingEyes: false,
    rig: {
      eyeLineY: 0.3393,
      headTopY: 0.1536,
      chinY: 0.475,
      faceCenterX: 0.5143,
      leftEye: { x: 0.4457, y: 0.3393 },
      rightEye: { x: 0.5829, y: 0.3393 },
      mouth: { x: 0.5143, y: 0.4213 },
      leftShoulder: { x: 0.3514, y: 0.5 },
      rightShoulder: { x: 0.6771, y: 0.5 },
      headPivot: { x: 0.5143, y: 0.4893 },
      torsoPivot: { x: 0.5143, y: 1 },
      vestLogo: { x: 0.4333, y: 0.5393 },
    },
  },
  {
    id: "jojo-guidance",
    character: "jojo",
    mood: "explain",
    legacyMood: "guidance",
    file: "jojo-guidance.png",
    src: "/mascots/jojo-guidance.png",
    width: MASCOT_CANVAS.width,
    height: MASCOT_CANVAS.height,
    label: "Jojo membimbing analisis data",
    sourceKind: "ref05-landscape",
    hasCompositedVestLogo: true,
    hasSmilingEyes: false,
    rig: {
      eyeLineY: 0.3393,
      headTopY: 0.1536,
      chinY: 0.475,
      faceCenterX: 0.5143,
      leftEye: { x: 0.4457, y: 0.3393 },
      rightEye: { x: 0.5829, y: 0.3393 },
      mouth: { x: 0.5143, y: 0.4213 },
      leftShoulder: { x: 0.3514, y: 0.5 },
      rightShoulder: { x: 0.6771, y: 0.5 },
      headPivot: { x: 0.5143, y: 0.4893 },
      torsoPivot: { x: 0.5143, y: 1 },
      vestLogo: { x: 0.4333, y: 0.5393 },
    },
  },
  {
    id: "jojo-point",
    character: "jojo",
    mood: "curious",
    file: "jojo-point.png",
    src: "/mascots/jojo-point.png",
    width: MASCOT_CANVAS.width,
    height: MASCOT_CANVAS.height,
    label: "Jojo mengulas detail indikator",
    sourceKind: "ref05-video-keyframe",
    hasCompositedVestLogo: true,
    hasSmilingEyes: false,
    rig: {
      eyeLineY: 0.3393,
      headTopY: 0.1536,
      chinY: 0.475,
      faceCenterX: 0.5143,
      leftEye: { x: 0.4457, y: 0.3393 },
      rightEye: { x: 0.5829, y: 0.3393 },
      mouth: { x: 0.5143, y: 0.4213 },
      leftShoulder: { x: 0.3514, y: 0.5 },
      rightShoulder: { x: 0.6771, y: 0.5 },
      headPivot: { x: 0.5143, y: 0.4893 },
      torsoPivot: { x: 0.5143, y: 1 },
      vestLogo: { x: 0.4476, y: 0.5393 },
    },
  },
  {
    id: "jojo-focus",
    character: "jojo",
    mood: "focus",
    file: "jojo-focus.png",
    src: "/mascots/jojo-focus.png",
    width: MASCOT_CANVAS.width,
    height: MASCOT_CANVAS.height,
    label: "Jojo mendampingi dengan tenang dan teliti",
    sourceKind: "ref05-video-keyframe",
    hasCompositedVestLogo: true,
    hasSmilingEyes: false,
    rig: {
      eyeLineY: 0.3393,
      headTopY: 0.1554,
      chinY: 0.4768,
      faceCenterX: 0.5143,
      leftEye: { x: 0.4457, y: 0.3393 },
      rightEye: { x: 0.5829, y: 0.3393 },
      mouth: { x: 0.5143, y: 0.4213 },
      leftShoulder: { x: 0.3514, y: 0.5 },
      rightShoulder: { x: 0.6771, y: 0.5 },
      headPivot: { x: 0.5143, y: 0.4911 },
      torsoPivot: { x: 0.5143, y: 1 },
      vestLogo: { x: 0.4357, y: 0.5411 },
    },
  },
  {
    id: "jojo-celebrate",
    character: "jojo",
    mood: "celebrate",
    file: "jojo-celebrate.png",
    src: "/mascots/jojo-celebrate.png",
    width: MASCOT_CANVAS.width,
    height: MASCOT_CANVAS.height,
    label: "Jojo mengapresiasi ketepatan data",
    sourceKind: "ref05-video-keyframe",
    hasCompositedVestLogo: true,
    hasSmilingEyes: false,
    rig: {
      eyeLineY: 0.3393,
      headTopY: 0.1536,
      chinY: 0.475,
      faceCenterX: 0.5143,
      leftEye: { x: 0.4457, y: 0.3393 },
      rightEye: { x: 0.5829, y: 0.3393 },
      mouth: { x: 0.5143, y: 0.4213 },
      leftShoulder: { x: 0.3514, y: 0.5 },
      rightShoulder: { x: 0.6771, y: 0.5 },
      headPivot: { x: 0.5143, y: 0.4893 },
      torsoPivot: { x: 0.5143, y: 1 },
      vestLogo: { x: 0.4524, y: 0.5393 },
    },
  },

  // --- SUSI (Oranye BPS, 5 full-body waist-up canonical poses grounded at y=560) ---
  {
    id: "susi-idle",
    character: "susi",
    mood: "idle",
    file: "susi-idle.png",
    src: "/mascots/susi-idle.png",
    width: MASCOT_CANVAS.width,
    height: MASCOT_CANVAS.height,
    label: "Susi tersenyum ramah membawa buku statistik",
    sourceKind: "ref05-landscape",
    hasCompositedVestLogo: true,
    hasSmilingEyes: false,
    rig: {
      eyeLineY: 0.3393,
      headTopY: 0.1161,
      chinY: 0.4518,
      faceCenterX: 0.5143,
      leftEye: { x: 0.4471, y: 0.3393 },
      rightEye: { x: 0.5814, y: 0.3393 },
      mouth: { x: 0.5143, y: 0.4148 },
      leftShoulder: { x: 0.371, y: 0.4904 },
      rightShoulder: { x: 0.6575, y: 0.4904 },
      headPivot: { x: 0.5143, y: 0.4661 },
      torsoPivot: { x: 0.5143, y: 1 },
      vestLogo: { x: 0.431, y: 0.5268 },
    },
  },
  {
    id: "susi-present",
    character: "susi",
    mood: "explain",
    legacyMood: "present",
    file: "susi-present.png",
    src: "/mascots/susi-present.png",
    width: MASCOT_CANVAS.width,
    height: MASCOT_CANVAS.height,
    label: "Susi mempresentasikan statistik daerah",
    sourceKind: "ref05-portrait",
    hasCompositedVestLogo: false,
    hasSmilingEyes: false,
    rig: {
      eyeLineY: 0.3393,
      headTopY: 0.125,
      chinY: 0.4607,
      faceCenterX: 0.5143,
      leftEye: { x: 0.4471, y: 0.3393 },
      rightEye: { x: 0.5814, y: 0.3393 },
      mouth: { x: 0.5143, y: 0.4148 },
      leftShoulder: { x: 0.371, y: 0.4904 },
      rightShoulder: { x: 0.6575, y: 0.4904 },
      headPivot: { x: 0.5143, y: 0.475 },
      torsoPivot: { x: 0.5143, y: 1 },
      vestLogo: { x: 0.4357, y: 0.5268 },
    },
  },
  {
    id: "susi-welcome",
    character: "susi",
    mood: "curious",
    file: "susi-welcome.png",
    src: "/mascots/susi-welcome.png",
    width: MASCOT_CANVAS.width,
    height: MASCOT_CANVAS.height,
    label: "Susi mengajak berdiskusi hangat",
    sourceKind: "ref05-video-keyframe",
    hasCompositedVestLogo: true,
    hasSmilingEyes: false,
    rig: {
      eyeLineY: 0.3393,
      headTopY: 0.1161,
      chinY: 0.4518,
      faceCenterX: 0.55,
      leftEye: { x: 0.4829, y: 0.3393 },
      rightEye: { x: 0.6171, y: 0.3393 },
      mouth: { x: 0.55, y: 0.4148 },
      leftShoulder: { x: 0.4068, y: 0.4904 },
      rightShoulder: { x: 0.6932, y: 0.4904 },
      headPivot: { x: 0.55, y: 0.4661 },
      torsoPivot: { x: 0.55, y: 1 },
      vestLogo: { x: 0.4476, y: 0.5393 },
    },
  },
  {
    id: "susi-focus",
    character: "susi",
    mood: "focus",
    file: "susi-focus.png",
    src: "/mascots/susi-focus.png",
    width: MASCOT_CANVAS.width,
    height: MASCOT_CANVAS.height,
    label: "Susi menyimak makna data daerah",
    sourceKind: "ref05-video-keyframe",
    hasCompositedVestLogo: true,
    hasSmilingEyes: false,
    rig: {
      eyeLineY: 0.3393,
      headTopY: 0.1161,
      chinY: 0.4518,
      faceCenterX: 0.5143,
      leftEye: { x: 0.4471, y: 0.3393 },
      rightEye: { x: 0.5814, y: 0.3393 },
      mouth: { x: 0.5143, y: 0.4148 },
      leftShoulder: { x: 0.371, y: 0.4904 },
      rightShoulder: { x: 0.6575, y: 0.4904 },
      headPivot: { x: 0.5143, y: 0.4661 },
      torsoPivot: { x: 0.5143, y: 1 },
      vestLogo: { x: 0.4333, y: 0.5214 },
    },
  },
  {
    id: "susi-celebrate",
    character: "susi",
    mood: "celebrate",
    legacyMood: "celebrate",
    file: "susi-celebrate.png",
    src: "/mascots/susi-celebrate.png",
    width: MASCOT_CANVAS.width,
    height: MASCOT_CANVAS.height,
    label: "Susi merayakan capaian belajar dengan mata tersenyum",
    sourceKind: "ref05-video-keyframe",
    hasCompositedVestLogo: true,
    hasSmilingEyes: true,
    rig: {
      eyeLineY: 0.3393,
      headTopY: 0.1161,
      chinY: 0.4518,
      faceCenterX: 0.5143,
      leftEye: { x: 0.4471, y: 0.3393 },
      rightEye: { x: 0.5814, y: 0.3393 },
      mouth: { x: 0.5143, y: 0.4148 },
      leftShoulder: { x: 0.371, y: 0.4904 },
      rightShoulder: { x: 0.6575, y: 0.4904 },
      headPivot: { x: 0.5143, y: 0.4661 },
      torsoPivot: { x: 0.5143, y: 1 },
      vestLogo: { x: 0.4381, y: 0.5232 },
    },
  },
] as const;

const LEGACY_TO_CANONICAL_MOOD: Record<LegacyMascotMood, CanonicalMascotMood> = {
  greeting: "idle",
  calm: "idle",
  point: "explain",
  guidance: "explain",
  present: "explain",
  work: "focus",
  celebrate: "celebrate",
};

const MOOD_FALLBACK_ORDER: Record<CanonicalMascotMood, readonly CanonicalMascotMood[]> = {
  idle: ["idle", "explain"],
  explain: ["explain", "idle"],
  curious: ["curious", "explain", "idle"],
  focus: ["focus", "idle"],
  alert: ["alert", "focus", "explain", "idle"],
  celebrate: ["celebrate", "explain", "idle"],
};

export function getCharacterAssets(character: MascotCharacter): readonly MascotAssetEntry[] {
  return MASCOT_MANIFEST.filter((entry) => entry.character === character);
}

/**
 * Resolve a canonical or legacy mood for any character with deterministic fallback
 * so `<LivingMascot>` (R-05) and legacy `<Mascot>` share a single source of truth.
 */
export function resolveMascotAsset(
  character: MascotCharacter,
  mood: CanonicalMascotMood | LegacyMascotMood = "idle"
): MascotAssetEntry {
  const byLegacy = MASCOT_MANIFEST.find(
    (entry) => entry.character === character && entry.legacyMood === mood
  );
  if (byLegacy) {
    return byLegacy;
  }

  const canonicalMood: CanonicalMascotMood =
    mood in LEGACY_TO_CANONICAL_MOOD
      ? LEGACY_TO_CANONICAL_MOOD[mood as LegacyMascotMood]
      : (mood as CanonicalMascotMood);

  for (const candidate of MOOD_FALLBACK_ORDER[canonicalMood]) {
    const match = MASCOT_MANIFEST.find(
      (entry) => entry.character === character && entry.mood === candidate
    );
    if (match) {
      return match;
    }
  }

  return getCharacterAssets(character)[0]!;
}
