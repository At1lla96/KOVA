export const motionConfig = {
  isLowEnd(): boolean {
    if (typeof navigator === "undefined") return false;
    return typeof navigator.hardwareConcurrency === "number" && navigator.hardwareConcurrency <= 4;
  },

  prefersReduced(): boolean {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  },

  shouldAnimate({ essential = false }: { essential?: boolean } = {}): boolean {
    if (this.prefersReduced()) return false;
    if (!essential && this.isLowEnd()) return false;
    return true;
  },
};
