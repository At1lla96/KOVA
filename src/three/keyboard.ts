import {
  CanvasTexture,
  Color,
  EdgesGeometry,
  Group,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  Object3D,
  Vector3,
} from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import type { FinishId, SwitchId } from "@/types/store";
import { assetPath } from "@/lib/assets";
import { easeOutCubic } from "./cues";
import {
  createKeycapEmissiveMask,
  createKeycapLegendTexture,
  createProceduralTextures,
  type ProceduralTextureSet,
} from "./textures";

export type ExplodableLayer = {
  id: string;
  labelRo: string;
  labelEn: string;
  spec: string;
  column: "left" | "right";
  group: Object3D;
  base: Vector3;
  lift: Vector3;
  order: number;
};

export type BuiltKeyboard = {
  root: Group;
  layers: ExplodableLayer[];
  setExplode: (e: number) => void;
  setFinish: (finish: FinishId) => void;
  setSwitchType: (sw: SwitchId) => void;
  setBlueprint: (on: boolean) => void;
  setBacklight: (on: boolean) => void;
  setActuation: (amount: number) => void;
  dispose: () => void;
};

type FinishTheme = {
  chassisHex: number;
  chassisRoughness: number;
  alphaBg: string;
  alphaFg: string;
  alphaSub: string;
  modBg: string;
  modFg: string;
  modSub: string;
  accentBg: string;
  accentFg: string;
  brassHex: number;
};

const FINISH_THEMES: Record<"obsidian" | "silver" | "copper", FinishTheme> = {
  obsidian: {
    chassisHex: 0x262523,
    chassisRoughness: 0.27,
    alphaBg: "#31302e",
    alphaFg: "#f5f3ef",
    alphaSub: "#bdb8ae",
    modBg: "#21201e",
    modFg: "#e8e4dc",
    modSub: "#a8a399",
    accentBg: "#c84b1f",
    accentFg: "#ffffff",
    brassHex: 0xdeb762,
  },
  silver: {
    chassisHex: 0xc8ccd1,
    chassisRoughness: 0.24,
    alphaBg: "#eeebe4",
    alphaFg: "#171614",
    alphaSub: "#615d57",
    modBg: "#3e4046",
    modFg: "#f4f2ee",
    modSub: "#bfc2c9",
    accentBg: "#c84b1f",
    accentFg: "#ffffff",
    brassHex: 0xe0e4e8,
  },
  copper: {
    chassisHex: 0x9c4825,
    chassisRoughness: 0.26,
    alphaBg: "#2d2a28",
    alphaFg: "#f5e9da",
    alphaSub: "#cfa987",
    modBg: "#1e1c1a",
    modFg: "#ecc09b",
    modSub: "#b88d6b",
    accentBg: "#ece2d6",
    accentFg: "#1c1917",
    brassHex: 0xd0a458,
  },
};

const SWITCH_STEM_COLORS: Record<SwitchId, number> = {
  linear: 0xc84b1f,
  tactile: 0xd4a448,
  silent: 0x747c87,
  none: 0xc84b1f,
};

const LAYER_META: {
  nodeName: string;
  id: string;
  labelRo: string;
  labelEn: string;
  spec: string;
  column: "left" | "right";
  liftY: number;
  order: number;
}[] = [
  {
    nodeName: "Layer_Keycaps",
    id: "keycaps",
    labelRo: "Taste PBT + Encoder Alamă",
    labelEn: "Cherry PBT & Brass Knob",
    spec: "Dual-legend · 40-flute",
    column: "left",
    liftY: 1.08,
    order: 1.0,
  },
  {
    nodeName: "Layer_TopFrame",
    id: "top-frame",
    labelRo: "Ramă CNC + Inserții Alamă",
    labelEn: "CNC Top Frame & LEDs",
    spec: "6063-T6 · ±0.05 mm",
    column: "right",
    liftY: 0.8,
    order: 0.88,
  },
  {
    nodeName: "Layer_Switches",
    id: "switches",
    labelRo: "Switch-uri MX & Stabilizatoare",
    labelEn: "MX Switches & Stabilizers",
    spec: "5-pin · Encoder shaft",
    column: "left",
    liftY: 0.54,
    order: 0.76,
  },
  {
    nodeName: "Layer_PCPlate",
    id: "plate",
    labelRo: "Placă Policarbonat",
    labelEn: "PC Positioning Plate",
    spec: "1.5 mm · 67 cutouts",
    column: "right",
    liftY: 0.28,
    order: 0.64,
  },
  {
    nodeName: "Layer_PoronFoam",
    id: "poron",
    labelRo: "Spumă Acustică Poron",
    labelEn: "Poron Dampening Foam",
    spec: "2.2 mm · Acoustic",
    column: "left",
    liftY: 0.06,
    order: 0.52,
  },
  {
    nodeName: "Layer_IXPEPad",
    id: "ixpe",
    labelRo: "Folie IXPE & PET Pad",
    labelEn: "IXPE Switch & PET Pad",
    spec: "0.7 mm · Sound tune",
    column: "right",
    liftY: -0.14,
    order: 0.4,
  },
  {
    nodeName: "Layer_PCB",
    id: "pcb",
    labelRo: "PCB 1,6 mm + LED-uri SMD",
    labelEn: "Hot-Swap PCB + SMD LEDs",
    spec: "USB-C · South-facing",
    column: "left",
    liftY: -0.36,
    order: 0.28,
  },
  {
    nodeName: "Layer_CaseFoam",
    id: "case-foam",
    labelRo: "Amortizor Silicon & Spumă",
    labelEn: "Case Foam & Silicone Pad",
    spec: "Dual bottom dampener",
    column: "right",
    liftY: -0.6,
    order: 0.18,
  },
  {
    nodeName: "Layer_BottomCase",
    id: "bottom-case",
    labelRo: "Carcasă CNC & Greutate Alamă",
    labelEn: "CNC Base & Brass Weight",
    spec: "1,480 g · Silicone feet",
    column: "left",
    liftY: -0.88,
    order: 0.08,
  },
];

export async function loadBlenderKeyboard(): Promise<BuiltKeyboard> {
  const loader = new GLTFLoader();
  const gltf = await loader.loadAsync(assetPath("/models/kova-65.glb"));

  const root = new Group();
  const modelRoot = gltf.scene;
  modelRoot.scale.setScalar(100);
  modelRoot.rotation.x = 0.08;
  root.add(modelRoot);

  const textures: ProceduralTextureSet = createProceduralTextures();
  const emissiveMask = createKeycapEmissiveMask();

  const chassisMat = new MeshPhysicalMaterial({
    color: FINISH_THEMES.obsidian.chassisHex,
    metalness: 0.88,
    roughness: FINISH_THEMES.obsidian.chassisRoughness,
    bumpMap: textures.brushedMetal,
    bumpScale: 0.12,
    clearcoat: 0.18,
  });

  const brassMat = new MeshPhysicalMaterial({
    color: FINISH_THEMES.obsidian.brassHex,
    metalness: 1.0,
    roughness: 0.18,
    clearcoat: 0.25,
  });

  const alphaMat = new MeshPhysicalMaterial({
    metalness: 0.02,
    roughness: 0.56,
    emissive: new Color(0xff7b38),
    emissiveMap: emissiveMask,
    emissiveIntensity: 1.65,
  });

  const modMat = new MeshPhysicalMaterial({
    metalness: 0.02,
    roughness: 0.6,
    emissive: new Color(0xff7b38),
    emissiveMap: emissiveMask,
    emissiveIntensity: 1.5,
  });

  const accentMat = new MeshPhysicalMaterial({
    metalness: 0.04,
    roughness: 0.48,
    emissive: new Color(0xffd2b3),
    emissiveMap: emissiveMask,
    emissiveIntensity: 1.4,
  });

  const switchTopMat = new MeshPhysicalMaterial({
    color: 0x7a6cc2,
    metalness: 0.04,
    roughness: 0.22,
    transparent: true,
    opacity: 0.84,
  });

  const switchBotMat = new MeshStandardMaterial({
    color: 0x24252b,
    roughness: 0.52,
    metalness: 0.08,
  });

  const switchStemMat = new MeshStandardMaterial({
    color: SWITCH_STEM_COLORS.linear,
    roughness: 0.34,
    metalness: 0.06,
  });

  const stabMat = new MeshStandardMaterial({
    color: 0xd8dce2,
    metalness: 0.94,
    roughness: 0.16,
  });

  const pcPlateMat = new MeshPhysicalMaterial({
    color: 0xe3e8f0,
    roughness: 0.18,
    metalness: 0.0,
    transparent: true,
    opacity: 0.46,
    depthWrite: false,
  });

  const poronMat = new MeshStandardMaterial({
    color: 0xebe9e4,
    roughness: 0.9,
    metalness: 0.0,
  });

  const ixpeMat = new MeshStandardMaterial({
    color: 0xc2c4ca,
    roughness: 0.78,
    metalness: 0.05,
  });

  const pcbMat = new MeshStandardMaterial({
    map: textures.pcbTraces,
    roughness: 0.46,
    metalness: 0.24,
  });

  const goldMat = new MeshStandardMaterial({
    color: 0xdfb766,
    metalness: 0.96,
    roughness: 0.22,
  });

  const ledMat = new MeshStandardMaterial({
    color: 0xff8547,
    emissive: new Color(0xff6b2b),
    emissiveIntensity: 3.2,
    roughness: 0.2,
    metalness: 0.0,
  });

  const caseFoamMat = new MeshStandardMaterial({
    color: 0x242427,
    roughness: 0.95,
    metalness: 0.0,
  });

  const siliconeMat = new MeshStandardMaterial({
    color: 0x35353a,
    roughness: 0.78,
    metalness: 0.0,
  });

  const blueprintLineMat = new LineBasicMaterial({
    color: 0xe67b50,
    transparent: true,
    opacity: 0.82,
  });

  const blueprintMaskMat = new MeshStandardMaterial({
    colorWrite: false,
    depthWrite: false,
  });

  const legendTexCache: Partial<
    Record<"obsidian" | "silver" | "copper", [CanvasTexture, CanvasTexture, CanvasTexture]>
  > = {};

  function applyFinishTextures(key: "obsidian" | "silver" | "copper") {
    const theme = FINISH_THEMES[key];
    chassisMat.color.setHex(theme.chassisHex);
    chassisMat.roughness = theme.chassisRoughness;
    brassMat.color.setHex(theme.brassHex);

    if (!legendTexCache[key]) {
      legendTexCache[key] = [
        createKeycapLegendTexture(theme.alphaBg, theme.alphaFg, theme.alphaSub),
        createKeycapLegendTexture(theme.modBg, theme.modFg, theme.modSub),
        createKeycapLegendTexture(theme.accentBg, theme.accentFg, theme.accentFg),
      ];
    }
    const [tAlpha, tMod, tAccent] = legendTexCache[key]!;
    alphaMat.map = tAlpha;
    alphaMat.needsUpdate = true;
    modMat.map = tMod;
    modMat.needsUpdate = true;
    accentMat.map = tAccent;
    accentMat.needsUpdate = true;
  }

  applyFinishTextures("obsidian");

  const allMeshes: Mesh[] = [];
  const blueprintLines: LineSegments[] = [];
  let keycapGroupRef: Object3D | null = null;
  let keycapBaseY = 0;

  modelRoot.traverse((obj) => {
    if (obj.name === "Layer_Keycaps") {
      keycapGroupRef = obj;
      keycapBaseY = obj.position.y;
    }

    if (!(obj instanceof Mesh)) return;
    allMeshes.push(obj);

    const n = obj.name;
    if (n.includes("TopFrame_CNC") || n.includes("BottomCase_CNC")) {
      obj.material = chassisMat;
    } else if (n.includes("Brass")) {
      obj.material = brassMat;
    } else if (n.includes("LED")) {
      obj.material = ledMat;
    } else if (n === "Keycaps_Alpha") {
      obj.material = alphaMat;
    } else if (n === "Keycaps_Mod") {
      obj.material = modMat;
    } else if (n === "Keycaps_Accent") {
      obj.material = accentMat;
    } else if (n === "Switches_TopHousing") {
      obj.material = switchTopMat;
    } else if (n === "Switches_BotHousing") {
      obj.material = switchBotMat;
    } else if (n === "Switches_MXStems") {
      obj.material = switchStemMat;
    } else if (n === "Switches_Stabilizers") {
      obj.material = stabMat;
    } else if (n === "PC_Positioning_Plate") {
      obj.material = pcPlateMat;
    } else if (n === "Poron_Plate_Foam") {
      obj.material = poronMat;
    } else if (n === "IXPE_Switch_Pad") {
      obj.material = ixpeMat;
    } else if (n === "PCB_Main") {
      obj.material = pcbMat;
    } else if (n === "PCB_Hotswap_Pads") {
      obj.material = goldMat;
    } else if (n === "Sound_Dampening_Foam") {
      obj.material = caseFoamMat;
    } else if (n.includes("Silicone")) {
      obj.material = siliconeMat;
    }

    if (!n.includes("Hotswap_Pads") && !n.includes("PCB_LED_Emitters")) {
      const edges = new EdgesGeometry(obj.geometry, 26);
      const seg = new LineSegments(edges, blueprintLineMat);
      seg.visible = false;
      obj.add(seg);
      blueprintLines.push(seg);
    }
  });

  const layers: ExplodableLayer[] = [];
  for (const meta of LAYER_META) {
    const node = modelRoot.getObjectByName(meta.nodeName);
    if (!node) continue;
    layers.push({
      id: meta.id,
      labelRo: meta.labelRo,
      labelEn: meta.labelEn,
      spec: meta.spec,
      column: meta.column,
      group: node,
      base: node.position.clone(),
      lift: new Vector3(0, meta.liftY, 0),
      order: meta.order,
    });
  }

  let currentExplode = 0;

  const setExplode = (e: number) => {
    currentExplode = Math.max(0, Math.min(1, e));
    for (const p of layers) {
      const delay = (1 - p.order) * 0.42;
      const t = easeOutCubic((currentExplode - delay) / 0.58);
      p.group.position.copy(p.base).addScaledVector(p.lift, t);
    }
  };

  const setFinish = (finish: FinishId) => {
    const key =
      finish === "silver" || finish === "copper" ? finish : "obsidian";
    applyFinishTextures(key);
  };

  const setSwitchType = (sw: SwitchId) => {
    switchStemMat.color.setHex(SWITCH_STEM_COLORS[sw] ?? SWITCH_STEM_COLORS.linear);
  };

  const setBacklight = (on: boolean) => {
    // 1. Shine-through keycap legends glow warmly from within
    alphaMat.emissiveIntensity = on ? 1.65 : 0;
    modMat.emissiveIntensity = on ? 1.5 : 0;
    accentMat.emissiveIntensity = on ? 1.4 : 0;

    // 2. Status bar LEDs & 67 south-facing PCB SMD chips
    ledMat.emissiveIntensity = on ? 4.8 : 0;
    ledMat.color.setHex(on ? 0xff9457 : 0x3b3b40);

    // 3. Real under-keycap glow visible through the 2 mm gaps between all 67 keys!
    pcPlateMat.emissive = new Color(on ? 0xff5a18 : 0x000000);
    pcPlateMat.emissiveIntensity = on ? 2.1 : 0;
    pcPlateMat.opacity = on ? 0.78 : 0.42;

    switchTopMat.emissive = new Color(on ? 0xff5c1f : 0x000000);
    switchTopMat.emissiveIntensity = on ? 0.85 : 0;

    poronMat.emissive = new Color(on ? 0x612108 : 0x000000);
    poronMat.emissiveIntensity = on ? 0.55 : 0;
  };

  const setBlueprint = (on: boolean) => {
    allMeshes.forEach((m) => {
      if (on) {
        if (!m.userData.prevMat) {
          m.userData.prevMat = m.material;
        }
        m.material = blueprintMaskMat;
      } else if (m.userData.prevMat) {
        m.material = m.userData.prevMat;
        delete m.userData.prevMat;
      }
    });
    blueprintLines.forEach((l) => {
      l.visible = on;
    });
  };

  const setActuation = (amount: number) => {
    const wave = Math.max(0, Math.min(1, amount));
    if (keycapGroupRef) {
      const explodeOffset = layers[0]
        ? layers[0].group.position.y - layers[0].base.y
        : 0;
      const pressDip = wave > 0.01 ? Math.abs(Math.sin(wave * Math.PI * 4)) * 0.036 : 0;
      keycapGroupRef.position.y = keycapBaseY + explodeOffset - pressDip;
    }
  };

  const dispose = () => {
    allMeshes.forEach((m) => m.geometry.dispose());
    blueprintLines.forEach((l) => l.geometry.dispose());
    Object.values(legendTexCache).forEach((tuple) => {
      tuple?.forEach((t) => t.dispose());
    });
    chassisMat.dispose();
    brassMat.dispose();
    alphaMat.dispose();
    modMat.dispose();
    accentMat.dispose();
    switchTopMat.dispose();
    switchBotMat.dispose();
    switchStemMat.dispose();
    stabMat.dispose();
    pcPlateMat.dispose();
    poronMat.dispose();
    ixpeMat.dispose();
    pcbMat.dispose();
    goldMat.dispose();
    ledMat.dispose();
    caseFoamMat.dispose();
    siliconeMat.dispose();
    blueprintLineMat.dispose();
    blueprintMaskMat.dispose();
    emissiveMask.dispose();
    textures.dispose();
  };

  return {
    root,
    layers,
    setExplode,
    setFinish,
    setSwitchType,
    setBlueprint,
    setBacklight,
    setActuation,
    dispose,
  };
}
