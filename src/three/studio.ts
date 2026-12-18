import {
  AmbientLight,
  Color,
  DirectionalLight,
  Mesh,
  MeshBasicMaterial,
  PMREMGenerator,
  PlaneGeometry,
  PointLight,
  Scene,
  type Texture,
  type WebGLRenderer,
} from "three";

type PanelSpec = {
  color: number;
  intensity: number;
  position: [number, number, number];
  size: [number, number];
};

/**
 * Bright, crisp architectural photography studio baked via PMREM.
 * High-contrast softboxes + edge strip lights + gentle front fill + toggleable
 * warm keyboard underglow light so anodized chamfers, brass inlays, and
 * dual-legend keycaps read cleanly at every 360° angle.
 */
const PANELS: PanelSpec[] = [
  // Primary warm key softbox off-axis
  { color: 0xfff5e8, intensity: 4.2, position: [-20, 22, 22], size: [26, 18] },
  // Right specular edge strip light (catches CNC chamfers & knurled knob)
  { color: 0xf0f6ff, intensity: 7.5, position: [30, 8, 14], size: [4.2, 36] },
  // Left rear rim strip light
  { color: 0xffe0cc, intensity: 5.0, position: [-28, 10, -16], size: [4.5, 30] },
  // Broad overhead studio diffuser (illuminates keycap legends clearly)
  { color: 0xffffff, intensity: 2.8, position: [0, 30, 4], size: [26, 20] },
  // Front-lower soft bounce (keeps underside brass weight readable on 360° flip)
  { color: 0xd9c7b4, intensity: 1.4, position: [0, -22, 16], size: [28, 16] },
];

export type StudioRig = {
  setEnvironmentRotation: (x: number, y: number) => void;
  setBacklightGlow: (on: boolean) => void;
  dispose: () => void;
};

export function createStudioRig(renderer: WebGLRenderer, scene: Scene): StudioRig {
  const envScene = new Scene();
  envScene.background = new Color(0x232220);

  const geo = new PlaneGeometry(1, 1);
  const mats: MeshBasicMaterial[] = [];

  for (const spec of PANELS) {
    const mat = new MeshBasicMaterial({
      color: new Color(spec.color).multiplyScalar(spec.intensity),
      toneMapped: false,
      side: 2,
    });
    mats.push(mat);
    const panel = new Mesh(geo, mat);
    panel.position.set(...spec.position);
    panel.scale.set(spec.size[0], spec.size[1], 1);
    panel.lookAt(0, 0, 0);
    envScene.add(panel);
  }

  const pmrem = new PMREMGenerator(renderer);
  const target = pmrem.fromScene(envScene, 0.025);
  const envMap: Texture = target.texture;
  scene.environment = envMap;
  scene.environmentIntensity = 1.32;

  // Soft studio ambient fill so matte dark keycaps never crush to pure black
  const ambient = new AmbientLight(0xf6f2ec, 0.55);

  // Main warm key light
  const key = new DirectionalLight(0xfff4e6, 2.5);
  key.position.set(-180, 260, 210);

  // Cool rim light separating edges from the dark backdrop
  const rim = new DirectionalLight(0xdcebff, 1.45);
  rim.position.set(240, 120, -180);

  // Gentle front fill light for keycap legends & side brass inlays
  const fill = new DirectionalLight(0xf5efe6, 0.85);
  fill.position.set(60, 140, 280);

  // Warm amber underglow light with decay=0 so millimeter-scale scenes receive real illumination!
  const ledGlow = new PointLight(0xff6e2b, 1.9, 460, 0);
  ledGlow.position.set(0, 56, 22);

  scene.add(ambient, key, rim, fill, ledGlow);

  return {
    setEnvironmentRotation: (x: number, y: number) => {
      scene.environmentRotation.set(y * 0.4, -x * 0.65, 0);
    },
    setBacklightGlow: (on: boolean) => {
      ledGlow.intensity = on ? 1.9 : 0;
      ambient.intensity = on ? 0.45 : 0.62;
    },
    dispose: () => {
      scene.remove(ambient, key, rim, fill, ledGlow);
      ambient.dispose();
      key.dispose();
      rim.dispose();
      fill.dispose();
      ledGlow.dispose();
      geo.dispose();
      for (const m of mats) m.dispose();
      envScene.clear();
      scene.environment = null;
      target.dispose();
      pmrem.dispose();
    },
  };
}
