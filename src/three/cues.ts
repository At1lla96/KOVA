export type CameraShot = {
  /** Target object height/width in mm to frame consistently across desktop and mobile */
  frameMm: number;
  polarDeg: number;
  azimuthDeg: number;
  offsetX: number;
  offsetY: number;
  explode: number;
  timeScale: number;
};

export type CameraCue = {
  id: string;
  at: number; // normalized 0..1 progress within craft section
  shot: CameraShot;
};

export const HERO_SHOT: CameraShot = {
  frameMm: 430,
  polarDeg: 38,
  azimuthDeg: -14,
  offsetX: 0,
  offsetY: 0,
  explode: 0,
  timeScale: 1,
};

export const CRAFT_CUES: CameraCue[] = [
  {
    id: "hero",
    at: 0,
    shot: {
      frameMm: 465,
      polarDeg: 34,
      azimuthDeg: -18,
      offsetX: 0,
      offsetY: 0,
      explode: 0,
      timeScale: 1,
    },
  },
  {
    id: "closeup",
    at: 0.28,
    shot: {
      frameMm: 220,
      polarDeg: 28,
      azimuthDeg: 34,
      offsetX: -0.05,
      offsetY: 0.03,
      explode: 0.05,
      timeScale: 0.22,
    },
  },
  {
    id: "apart",
    at: 0.58,
    shot: {
      frameMm: 540,
      polarDeg: 22,
      azimuthDeg: -26,
      offsetX: 0,
      offsetY: -0.01,
      explode: 1,
      timeScale: 0.5,
    },
  },
  {
    id: "around",
    at: 0.82,
    shot: {
      frameMm: 520,
      polarDeg: 20,
      azimuthDeg: 26,
      offsetX: 0,
      offsetY: 0,
      explode: 0.92,
      timeScale: 0.65,
    },
  },
  {
    id: "rebuild",
    at: 1,
    shot: {
      frameMm: 465,
      polarDeg: 34,
      azimuthDeg: -14,
      offsetX: 0,
      offsetY: 0,
      explode: 0,
      timeScale: 1,
    },
  },
];

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

export function sampleCraftCues(progress: number): CameraShot {
  const p = Math.max(0, Math.min(1, progress));
  for (let i = 0; i < CRAFT_CUES.length - 1; i++) {
    const a = CRAFT_CUES[i];
    const b = CRAFT_CUES[i + 1];
    if (p >= a.at && p <= b.at) {
      const local = smoothstep((p - a.at) / Math.max(0.0001, b.at - a.at));
      return {
        frameMm: lerp(a.shot.frameMm, b.shot.frameMm, local),
        polarDeg: lerp(a.shot.polarDeg, b.shot.polarDeg, local),
        azimuthDeg: lerp(a.shot.azimuthDeg, b.shot.azimuthDeg, local),
        offsetX: lerp(a.shot.offsetX, b.shot.offsetX, local),
        offsetY: lerp(a.shot.offsetY, b.shot.offsetY, local),
        explode: lerp(a.shot.explode, b.shot.explode, local),
        timeScale: lerp(a.shot.timeScale, b.shot.timeScale, local),
      };
    }
  }
  return CRAFT_CUES[CRAFT_CUES.length - 1].shot;
}

export function easeOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - c, 3);
}
