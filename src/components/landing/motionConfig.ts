// QGX Motion & Smoked Glass Timing System
// Single animation engine: motion/react + native scroll + CSS transitions

export const EASE_PREMIUM: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const EASE_EXPO_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const MOTION_DURATION = {
  bubble: 0.18, // 180ms speech bubble pop (0.96 -> 1)
  button: 0.18, // 150-220ms button feedback
  hover: 0.28, // 250-350ms hover
  banner: 0.65, // 650ms nostalgic banner frame open (96% -> 100%)
  reveal: 0.62, // section editorial reveal
  hero: 1.0, // ~1s Hero camera settle (1.035 -> 1)
} as const;

export const MOTION_STAGGER = {
  roadmap: 0.06, // 60ms stagger across 3 roadmap stages
  community: 0.06, // 60ms crisp community cards
  phrase: 0.085,
} as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.18,
} as const;

export const NAV_INDICATOR_SPRING = {
  type: 'spring' as const,
  stiffness: 380,
  damping: 34,
  mass: 0.9,
};

export const editorialFadeVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: MOTION_DURATION.reveal,
      delay,
      ease: EASE_PREMIUM,
    },
  }),
};

// Roadmap 3 cards reveal once with 60ms stagger
export const roadmapContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: MOTION_STAGGER.roadmap,
      delayChildren: 0.04,
    },
  },
};

export const roadmapCardVariants = {
  hidden: { opacity: 0, x: -16 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.58,
      ease: EASE_PREMIUM,
    },
  },
};

// Community 5 cards fast reveal
export const communityContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: MOTION_STAGGER.community,
      delayChildren: 0.04,
    },
  },
};

export const communityCardVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.54,
      ease: EASE_PREMIUM,
    },
  },
};
