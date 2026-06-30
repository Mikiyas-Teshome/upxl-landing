import { motion as motionTokens } from "./tokens";

/** Premium easing curves */
export const easings = {
  smooth: motionTokens.ease,
  out: [0.16, 1, 0.3, 1] as const,
  inOut: [0.65, 0, 0.35, 1] as const,
  spring: { type: "spring" as const, stiffness: 100, damping: 20 },
} as const;

/** Default viewport for scroll-triggered animations */
export const scrollViewport = {
  once: true,
  margin: "-12%" as const,
  amount: 0.25 as const,
};

/** Hero load-in (animate on mount) */
export const fadeUpVariants = {
  hidden: { opacity: 0, y: motionTokens.revealY },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: motionTokens.fadeUpDuration,
      delay: motionTokens.fadeUpInitialDelay + i * motionTokens.fadeUpStagger,
      ease: motionTokens.ease,
    },
  }),
};

/** Scroll reveal — fade + lift */
export const scrollFadeUp = {
  hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: easings.out },
  },
};

/** Scroll reveal — from left (copy columns) */
export const scrollFadeLeft = {
  hidden: { opacity: 0, x: -36, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: easings.out },
  },
};

/** Scroll reveal — from right (visual columns) */
export const scrollFadeRight = {
  hidden: { opacity: 0, x: 36, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: easings.out },
  },
};

/** Scroll reveal — scale in (cards) */
export const scrollScaleIn = {
  hidden: { opacity: 0, y: 32, scale: 0.94 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.75, ease: easings.out },
  },
};

/** Stagger container for scroll sections */
export const scrollStaggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
};

/** Stagger item — use inside scrollStaggerContainer */
export const scrollStaggerItem = {
  hidden: { opacity: 0, y: 36, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: easings.out },
  },
};

/** Horizontal line draw */
export const lineDrawX = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: { duration: 1, ease: easings.inOut, delay: 0.1 },
  },
};

/** Glow pulse for accent elements */
export const glowPulse = {
  hidden: { opacity: 0.4, scale: 0.95 },
  visible: {
    opacity: [0.4, 0.7, 0.4],
    scale: [0.95, 1.02, 0.95],
    transition: { duration: 4, repeat: Infinity, ease: "easeInOut" },
  },
};

export const fadeUpEase = motionTokens.ease;
