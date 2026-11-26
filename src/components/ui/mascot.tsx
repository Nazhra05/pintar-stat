"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import {
  mascotIdleAnimate,
  mascotIdleTransition,
  tactilePress,
} from "@/components/motion/presets";

export type MascotCharacter = "pandu" | "jojo" | "susi";

export type MascotMood =
  | "greeting"
  | "work"
  | "point"
  | "celebrate"
  | "guidance"
  | "calm"
  | "present";

export type MascotSize = "sm" | "md" | "lg";

export type MascotAnimate = "idle" | "pop" | "none";

export interface MascotProps {
  character: MascotCharacter;
  mood?: MascotMood;
  size?: MascotSize;
  animate?: MascotAnimate;
  interactive?: boolean;
  className?: string;
  alt?: string;
}

interface MascotAssetMeta {
  src: string;
  width: number;
  height: number;
  label: string;
}

const DEFAULT_MOODS: Record<MascotCharacter, MascotMood> = {
  pandu: "greeting",
  jojo: "guidance",
  susi: "present",
};

const MASCOT_ASSETS: Record<MascotCharacter, Partial<Record<MascotMood, MascotAssetMeta>>> = {
  pandu: {
    greeting: {
      src: "/mascots/pandu-greeting.png",
      width: 360,
      height: 515,
      label: "Pandu menyapa hangat",
    },
    work: {
      src: "/mascots/pandu-work.png",
      width: 360,
      height: 980,
      label: "Pandu membawa laptop kerja",
    },
    point: {
      src: "/mascots/pandu-point.png",
      width: 360,
      height: 1064,
      label: "Pandu menunjuk poin penting",
    },
    celebrate: {
      src: "/mascots/pandu-celebrate.png",
      width: 360,
      height: 613,
      label: "Pandu mengacungkan jempol",
    },
  },
  jojo: {
    guidance: {
      src: "/mascots/jojo-guidance.png",
      width: 360,
      height: 483,
      label: "Jojo membimbing analisis data",
    },
    calm: {
      src: "/mascots/jojo-calm.png",
      width: 360,
      height: 514,
      label: "Jojo memberi panduan tenang",
    },
  },
  susi: {
    present: {
      src: "/mascots/susi-present.png",
      width: 360,
      height: 500,
      label: "Susi mempresentasikan statistik daerah",
    },
    celebrate: {
      src: "/mascots/susi-celebrate.png",
      width: 360,
      height: 555,
      label: "Susi merayakan capaian belajar",
    },
  },
};

const SIZE_CLASSES: Record<MascotSize, string> = {
  sm: "h-[112px] w-auto max-w-[112px]",
  md: "h-[168px] w-auto max-w-[168px]",
  lg: "h-[216px] w-auto max-w-[216px]",
};

function resolveAsset(character: MascotCharacter, mood?: MascotMood): MascotAssetMeta {
  const characterAssets = MASCOT_ASSETS[character];
  if (mood && characterAssets[mood]) {
    return characterAssets[mood];
  }
  const fallbackMood = DEFAULT_MOODS[character];
  return characterAssets[fallbackMood]!;
}

export function Mascot({
  character,
  mood,
  size = "md",
  animate = "idle",
  interactive = false,
  className = "",
  alt,
}: MascotProps) {
  const prefersReducedMotion = useReducedMotion();
  const asset = resolveAsset(character, mood);

  const shouldAnimate = !prefersReducedMotion && animate !== "none";
  const initialProps =
    shouldAnimate && animate === "pop"
      ? { opacity: 0, scale: 0.9, y: 8 }
      : undefined;
  const animateProps = shouldAnimate
    ? animate === "pop"
      ? { opacity: 1, scale: 1, y: 0 }
      : mascotIdleAnimate
    : undefined;
  const transitionProps = shouldAnimate
    ? animate === "pop"
      ? tactilePress
      : mascotIdleTransition
    : undefined;

  const interactiveProps =
    interactive && !prefersReducedMotion
      ? {
          whileHover: { rotate: -2, scale: 1.03, transition: tactilePress },
          whileTap: { scale: 0.95, y: 2, transition: tactilePress },
        }
      : undefined;

  return (
    <motion.div
      initial={initialProps}
      animate={animateProps}
      transition={transitionProps}
      whileHover={interactiveProps?.whileHover}
      whileTap={interactiveProps?.whileTap}
      className={[
        "inline-flex shrink-0 items-end justify-center select-none",
        SIZE_CLASSES[size],
        interactive ? "cursor-pointer" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <Image
        src={asset.src}
        alt={alt ?? asset.label}
        width={asset.width}
        height={asset.height}
        unoptimized
        draggable={false}
        className="h-full w-auto max-w-full select-none object-contain"
      />
    </motion.div>
  );
}
