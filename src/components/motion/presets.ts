export const tactilePress = {
  type: "spring" as const,
  stiffness: 520,
  damping: 30,
  mass: 0.8,
};

export const popoverReveal = {
  type: "spring" as const,
  stiffness: 380,
  damping: 28,
};

export const mascotIdleAnimate = { y: [0, -4, 0] };

export const mascotIdleTransition = {
  duration: 3.6,
  repeat: Infinity,
  ease: "easeInOut" as const,
};

export const nodePulseAnimate = {
  scale: [1, 1.08, 1],
  opacity: [0.55, 0.2, 0.55],
};

export const nodePulseTransition = {
  duration: 2.4,
  repeat: Infinity,
  ease: "easeInOut" as const,
};
