// QGX Motion Language Spec (derived from iart-ai/motion-skills: animation-principles + motion-art-direction)
// Tone: Calm-Sharp Nostalgic Editorial with Restrained Kinetic Accents
// Two core curves only: EASE_OUT_EXPO (entrances/landings) & EASE_MASCOT_POP (sparing mascot personality)

export const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const EASE_MASCOT_POP: [number, number, number, number] = [0.34, 1.56, 0.64, 1];

export const MOTION_DURATION = {
  micro: 0.2,
  ui: 0.38,
  enter: 0.55,
  hero: 0.72,
} as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.2,
} as const;

export const fadeUpVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: MOTION_DURATION.enter,
      delay,
      ease: EASE_OUT_EXPO,
    },
  }),
};

export const staggerContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.06,
    },
  },
};

export const staggerCardVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: MOTION_DURATION.enter,
      ease: EASE_OUT_EXPO,
    },
  },
};
