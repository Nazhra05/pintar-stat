"use client";

import { MotionConfig, motion } from "motion/react";
import type { ReactNode } from "react";

interface FoundationMotionFrameProps {
  children: ReactNode;
}

export function FoundationMotionFrame({ children }: FoundationMotionFrameProps) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.main
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="mx-auto max-w-3xl px-5 py-10 sm:py-16"
      >
        {children}
      </motion.main>
    </MotionConfig>
  );
}
