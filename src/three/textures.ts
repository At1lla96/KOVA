import {
  CanvasTexture,
  LinearFilter,
  LinearMipmapLinearFilter,
  RepeatWrapping,
  SRGBColorSpace,
} from "three";

const CASE_W = 316.0;
const CASE_D = 114.0;
const PITCH = 19.05;
const START_X = -142.875;

type KeyLegendSpec = {
  u: number;
  main: string;
  top?: string;      // shifted top-left symbol (!, @, #, {, :, etc.)
  sub?: string;      // bottom-right AltGr / sub-legend (€, @, etc.)
  icon?: string;     // modifier symbol (←, ⇥, ⇪, ⇧, ↵)
};

// Authentic Cherry dual-legend layout inspired by user's reference
const LAYOUT_ROWS: [number, KeyLegendSpec[]][] = [
  [
    -38.1,
    [
      { u: 1, main: "Esc" },
      { u: 1, top: "!", main: "1" },
      { u: 1, top: "@", main: "2" },
      { u: 1, top: "#", main: "3" },
      { u: 1, top: "$", main: "4" },
      { u: 1, top: "%", main: "5", sub: "€" },
      { u: 1, top: "^", main: "6" },
      { u: 1, top: "&", main: "7" },
      { u: 1, top: "*", main: "8" },
      { u: 1, top: "(", main: "9" },
      { u: 1, top: ")", main: "0" },
      { u: 1, top: "_", main: "-" },
      { u: 1, top: "+", main: "=" },
      { u: 2, main: "Backspace", icon: "←" },
    ],
  ],
  [
    -19.05,
    [
      { u: 1.5, main: "Tab", icon: "⇥" },
      { u: 1, main: "Q" },
      { u: 1, main: "W" },
      { u: 1, main: "E", sub: "€" },
      { u: 1, main: "R" },
      { u: 1, main: "T" },
      { u: 1, main: "Y" },
      { u: 1, main: "U" },
      { u: 1, main: "I" },
      { u: 1, main: "O" },
      { u: 1, main: "P" },
      { u: 1, top: "{", main: "[" },
      { u: 1, top: "}", main: "]" },
      { u: 1.5, top: "|", main: "\\" },
      { u: 1, main: "Del" },
    ],
  ],
  [
    0,
    [
      { u: 1.75, main: "Caps Lock", icon: "⇪" },
      { u: 1, main: "A" },
      { u: 1, main: "S" },
      { u: 1, main: "D" },
      { u: 1, main: "F" },
      { u: 1, main: "G" },
      { u: 1, main: "H" },
      { u: 1, main: "J" },
      { u: 1, main: "K" },
      { u: 1, main: "L" },
      { u: 1, top: ":", main: ";" },
      { u: 1, top: '"', main: "'" },
      { u: 2.25, main: "Enter", icon: "↵" },
      { u: 1, main: "PgUp" },
    ],
  ],
  [
    19.05,
    [
      { u: 2.25, main: "Shift", icon: "⇧" },
      { u: 1, main: "Z" },
      { u: 1, main: "X" },
      { u: 1, main: "C" },
      { u: 1, main: "V" },
      { u: 1, main: "B" },
      { u: 1, main: "N" },
      { u: 1, main: "M" },
      { u: 1, top: "<", main: "," },
      { u: 1, top: ">", main: "." },
      { u: 1, top: "?", main: "/" },
      { u: 1.75, main: "Shift", icon: "⇧" },
      { u: 1, main: "↑" },
      { u: 1, main: "PgDn" },
    ],
  ],
  [
    38.1,
    [
      { u: 1.25, main: "Ctrl" },
      { u: 1.25, main: "Win" },
      { u: 1.25, main: "Alt" },
      { u: 6.25, main: "" },
      { u: 1, main: "Alt Gr" },
      { u: 1, main: "Fn" },
      { u: 1, main: "←" },
      { u: 1, main: "↓" },
      { u: 1, main: "→" },
    ],
  ],
];

/**
 * Draws a crisp 2048×1024 Cherry double-shot dual-legend atlas aligned to the
 * exact Blender top-face UV projection.
 */
export function createKeycapLegendTexture(
  bgColor: string,
  legendColor: string,
  subLegendColor: string
): CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle matte PBT surface grain
  ctx.fillStyle = "rgba(255,255,255,0.016)";
  for (let i = 0; i < 4500; i++) {
    ctx.fillRect(
      Math.random() * canvas.width,
      Math.random() * canvas.height,
      2,
      2
    );
  }

  const pxPerMmX = canvas.width / CASE_W;
  const pxPerMmY = canvas.height / CASE_D;

  for (const [zMm, cols] of LAYOUT_ROWS) {
    let cursor = START_X;
    for (const key of cols) {
      const wMm = key.u * PITCH;
      const cxMm = cursor + wMm / 2;
      cursor += wMm;

      const cx = (cxMm + CASE_W / 2) * pxPerMmX;
      const cy = (zMm + CASE_D / 2) * pxPerMmY;
      const topW = (wMm - 5.2) * pxPerMmX;
      const topH = (PITCH - 5.6) * pxPerMmY;

      // Subtle concave dish highlight vignette on every keycap top face
      const dishGrad = ctx.createRadialGradient(
        cx,
        cy + 2,
        4,
        cx,
        cy,
        Math.max(topW, topH) * 0.56
      );
      dishGrad.addColorStop(0, "rgba(0,0,0,0.08)");
      dishGrad.addColorStop(1, "rgba(255,255,255,0.05)");
      ctx.fillStyle = dishGrad;
      ctx.fillRect(cx - topW / 2, cy - topH / 2, topW, topH);

      if (!key.main && !key.icon) continue;

      const leftX = cx - topW * 0.36;
      const rightX = cx + topW * 0.34;
      const topY = cy - topH * 0.24;
      const botY = cy + topH * 0.22;

      if (key.top) {
        // Dual-legend key (numbers & punctuation): shifted symbol top-left, primary bottom-left
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.font = `600 22px "Space Grotesk", "Inter", system-ui, sans-serif`;
        ctx.fillStyle = subLegendColor;
        ctx.fillText(key.top, leftX, topY);

        ctx.font = `700 28px "Space Grotesk", "Inter", system-ui, sans-serif`;
        ctx.fillStyle = legendColor;
        ctx.fillText(key.main, leftX, botY);

        if (key.sub) {
          ctx.textAlign = "right";
          ctx.font = `600 20px "Space Grotesk", "Inter", system-ui, sans-serif`;
          ctx.fillStyle = "#e68a67";
          ctx.fillText(key.sub, rightX, botY);
        }
      } else if (key.icon) {
        // Modifier with crisp icon + label (Backspace ←, Tab ⇥, Caps Lock ⇪, Shift ⇧, Enter ↵)
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        const modFont = key.main.length > 6 ? 17 : 20;
        ctx.font = `600 ${modFont}px "Space Grotesk", "Inter", system-ui, sans-serif`;
        ctx.fillStyle = legendColor;
        ctx.fillText(key.main, leftX, topY + 2);

        ctx.font = `700 24px "Space Grotesk", "Inter", system-ui, sans-serif`;
        ctx.fillStyle = subLegendColor;
        ctx.fillText(key.icon, leftX, botY + 2);
      } else if (key.main.length === 1) {
        // Single-character alpha or arrow key — Cherry upper-left alignment (arrows centered)
        const isArrow = ["↑", "↓", "←", "→"].includes(key.main);
        ctx.textBaseline = "middle";
        if (isArrow) {
          ctx.textAlign = "center";
          ctx.font = `700 32px "Space Grotesk", "Inter", system-ui, sans-serif`;
          ctx.fillStyle = legendColor;
          ctx.fillText(key.main, cx, cy);
        } else {
          ctx.textAlign = "left";
          ctx.font = `700 32px "Space Grotesk", "Inter", system-ui, sans-serif`;
          ctx.fillStyle = legendColor;
          ctx.fillText(key.main, leftX, topY + 6);

          if (key.sub) {
            ctx.textAlign = "right";
            ctx.font = `600 20px "Space Grotesk", "Inter", system-ui, sans-serif`;
            ctx.fillStyle = "#e68a67";
            ctx.fillText(key.sub, rightX, botY);
          }
        }
      } else {
        // Compact word modifier (Esc, Del, Ctrl, Win, Alt, Fn, Alt Gr, PgUp, PgDn)
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        const wordFont = key.main.length >= 5 ? 17 : 21;
        ctx.font = `600 ${wordFont}px "Space Grotesk", "Inter", system-ui, sans-serif`;
        ctx.fillStyle = key.main === "Alt Gr" ? "#e68a67" : legendColor;
        ctx.fillText(key.main, leftX, cy);
      }
    }
  }

  const tex = new CanvasTexture(canvas);
  // CRITICAL: glTF 2.0 UVs use top-left origin (v=0 at top of image),
  // so CanvasTexture MUST set flipY = false to prevent upside-down / row-inverted legends!
  tex.flipY = false;
  tex.colorSpace = SRGBColorSpace;
  tex.minFilter = LinearMipmapLinearFilter;
  tex.magFilter = LinearFilter;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a pure black-background + bright white legend mask texture for
 * shine-through keycap backlighting (emissiveMap). When LED ON is toggled,
 * only the legends glow cleanly from within.
 */
export function createKeycapEmissiveMask(): CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const pxPerMmX = canvas.width / CASE_W;
  const pxPerMmY = canvas.height / CASE_D;

  for (const [zMm, cols] of LAYOUT_ROWS) {
    let cursor = START_X;
    for (const key of cols) {
      const wMm = key.u * PITCH;
      const cxMm = cursor + wMm / 2;
      cursor += wMm;

      if (!key.main && !key.icon) continue;

      const cx = (cxMm + CASE_W / 2) * pxPerMmX;
      const cy = (zMm + CASE_D / 2) * pxPerMmY;
      const topW = (wMm - 5.2) * pxPerMmX;
      const topH = (PITCH - 5.6) * pxPerMmY;

      const leftX = cx - topW * 0.36;
      const rightX = cx + topW * 0.34;
      const topY = cy - topH * 0.24;
      const botY = cy + topH * 0.22;

      ctx.shadowColor = "#ffffff";
      ctx.shadowBlur = 8;

      if (key.top) {
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.font = `600 22px "Space Grotesk", "Inter", system-ui, sans-serif`;
        ctx.fillStyle = "#d4d4d4";
        ctx.fillText(key.top, leftX, topY);

        ctx.font = `700 28px "Space Grotesk", "Inter", system-ui, sans-serif`;
        ctx.fillStyle = "#ffffff";
        ctx.fillText(key.main, leftX, botY);

        if (key.sub) {
          ctx.textAlign = "right";
          ctx.font = `600 20px "Space Grotesk", "Inter", system-ui, sans-serif`;
          ctx.fillStyle = "#ffb899";
          ctx.fillText(key.sub, rightX, botY);
        }
      } else if (key.icon) {
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        const modFont = key.main.length > 6 ? 17 : 20;
        ctx.font = `600 ${modFont}px "Space Grotesk", "Inter", system-ui, sans-serif`;
        ctx.fillStyle = "#ffffff";
        ctx.fillText(key.main, leftX, topY + 2);

        ctx.font = `700 24px "Space Grotesk", "Inter", system-ui, sans-serif`;
        ctx.fillStyle = "#e5e5e5";
        ctx.fillText(key.icon, leftX, botY + 2);
      } else if (key.main.length === 1) {
        const isArrow = ["↑", "↓", "←", "→"].includes(key.main);
        ctx.textBaseline = "middle";
        ctx.fillStyle = "#ffffff";
        if (isArrow) {
          ctx.textAlign = "center";
          ctx.font = `700 32px "Space Grotesk", "Inter", system-ui, sans-serif`;
          ctx.fillText(key.main, cx, cy);
        } else {
          ctx.textAlign = "left";
          ctx.font = `700 32px "Space Grotesk", "Inter", system-ui, sans-serif`;
          ctx.fillText(key.main, leftX, topY + 6);
          if (key.sub) {
            ctx.textAlign = "right";
            ctx.font = `600 20px "Space Grotesk", "Inter", system-ui, sans-serif`;
            ctx.fillStyle = "#ffb899";
            ctx.fillText(key.sub, rightX, botY);
          }
        }
      } else {
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        const wordFont = key.main.length >= 5 ? 17 : 21;
        ctx.font = `600 ${wordFont}px "Space Grotesk", "Inter", system-ui, sans-serif`;
        ctx.fillStyle = "#ffffff";
        ctx.fillText(key.main, leftX, cy);
      }
    }
  }

  const tex = new CanvasTexture(canvas);
  tex.flipY = false;
  tex.colorSpace = SRGBColorSpace;
  tex.minFilter = LinearMipmapLinearFilter;
  tex.magFilter = LinearFilter;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

export type ProceduralTextureSet = {
  brushedMetal: CanvasTexture;
  pcbTraces: CanvasTexture;
  dispose: () => void;
};

export function createProceduralTextures(): ProceduralTextureSet {
  const brushedCanvas = document.createElement("canvas");
  brushedCanvas.width = 256;
  brushedCanvas.height = 256;
  const bCtx = brushedCanvas.getContext("2d")!;
  bCtx.fillStyle = "#888888";
  bCtx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y++) {
    const shade = 114 + Math.floor(Math.random() * 34);
    bCtx.fillStyle = `rgb(${shade},${shade},${shade})`;
    bCtx.fillRect(0, y, 256, 1);
  }
  const brushedMetal = new CanvasTexture(brushedCanvas);
  brushedMetal.wrapS = RepeatWrapping;
  brushedMetal.wrapT = RepeatWrapping;
  brushedMetal.repeat.set(3, 1.5);
  brushedMetal.minFilter = LinearFilter;

  const pcbCanvas = document.createElement("canvas");
  pcbCanvas.width = 1024;
  pcbCanvas.height = 384;
  const cCtx = pcbCanvas.getContext("2d")!;
  cCtx.fillStyle = "#16181a";
  cCtx.fillRect(0, 0, 1024, 384);
  cCtx.strokeStyle = "#a37e47";
  cCtx.lineWidth = 1.6;
  cCtx.globalAlpha = 0.56;
  for (let row = 0; row < 5; row++) {
    const y = 46 + row * 72;
    cCtx.beginPath();
    cCtx.moveTo(28, y);
    cCtx.lineTo(996, y);
    cCtx.stroke();
  }
  for (let col = 0; col < 16; col++) {
    const x = 34 + col * 62;
    cCtx.beginPath();
    cCtx.moveTo(x, 22);
    cCtx.lineTo(x, 362);
    cCtx.stroke();
    for (let row = 0; row < 5; row++) {
      const y = 46 + row * 72;
      cCtx.fillStyle = "#e0b66c";
      cCtx.globalAlpha = 0.94;
      cCtx.beginPath();
      cCtx.arc(x - 6, y - 6, 4.5, 0, Math.PI * 2);
      cCtx.arc(x + 9, y + 5, 3.4, 0, Math.PI * 2);
      cCtx.fill();
    }
  }
  cCtx.globalAlpha = 1;
  const pcbTraces = new CanvasTexture(pcbCanvas);
  pcbTraces.colorSpace = SRGBColorSpace;

  return {
    brushedMetal,
    pcbTraces,
    dispose: () => {
      brushedMetal.dispose();
      pcbTraces.dispose();
    },
  };
}
