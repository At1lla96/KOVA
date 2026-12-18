export const motionTokens = {
  duration: {
    instant: 0.08,
    fast: 0.18,
    normal: 0.32,
    slow: 0.56,
    crawl: 0.9,
  },
  easing: {
    smooth: [0.22, 1, 0.36, 1] as const,
    sharp: [0.4, 0, 0.2, 1] as const,
    linear: [0, 0, 1, 1] as const,
  },
  distance: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 40,
  },
  scale: {
    subtle: 0.985,
    press: 0.97,
    pop: 1.025,
  },
} as const;

export const springs = {
  snappy: { type: "spring" as const, stiffness: 340, damping: 32 },
  gentle: { type: "spring" as const, stiffness: 200, damping: 24 },
  instant: { type: "spring" as const, stiffness: 520, damping: 36 },
} as const;
