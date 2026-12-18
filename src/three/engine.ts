import {
  ACESFilmicToneMapping,
  Clock,
  PerspectiveCamera,
  Scene,
  WebGLRenderer,
} from "three";
import type { FinishId, SwitchId } from "@/types/store";
import { HERO_SHOT, sampleCraftCues, type CameraShot } from "./cues";
import { loadBlenderKeyboard, type BuiltKeyboard } from "./keyboard";
import { createStudioRig, type StudioRig } from "./studio";

export type ProjectedCallout = {
  id: string;
  labelRo: string;
  labelEn: string;
  spec: string;
  column: "left" | "right";
};

export type KeyboardEngineOptions = {
  canvas: HTMLCanvasElement;
  mode: "hero" | "craft";
  reducedMotion?: boolean;
  onCallouts?: (callouts: ProjectedCallout[]) => void;
  onTapKey?: () => void;
  onReady?: () => void;
};

export type KeyboardEngineHandle = {
  setFinish: (finish: FinishId) => void;
  setSwitchType: (sw: SwitchId) => void;
  setBlueprint: (on: boolean) => void;
  setBacklight: (on: boolean) => void;
  setScrollProgress: (p: number) => void;
  setManualExplode: (e: number | null) => void;
  setActuation: (amount: number) => void;
  setActive: (active: boolean) => void;
  resetOrbit: () => void;
  dispose: () => void;
};

const FOV = 30;

export function createKeyboardEngine({
  canvas,
  mode,
  reducedMotion = false,
  onCallouts,
  onTapKey,
  onReady,
}: KeyboardEngineOptions): KeyboardEngineHandle {
  const renderer = new WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });

  const isSmall = window.innerWidth < 768;
  const maxDpr = isSmall ? 1.75 : 2;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.28;
  renderer.setClearAlpha(0);

  const scene = new Scene();
  const camera = new PerspectiveCamera(FOV, 1, 1, 3000);
  const studio: StudioRig = createStudioRig(renderer, scene);

  let keyboard: BuiltKeyboard | null = null;
  let pendingFinish: FinishId = "obsidian";
  let pendingSwitch: SwitchId = "linear";
  let pendingBlueprint = false;
  let pendingBacklight = true;

  let width = 1;
  let height = 1;
  let active = true;
  let disposed = false;
  let rafId = 0;
  let lastElapsed = 0;
  let simTime = 0;

  let scrollProgress = 0;
  let manualExplode: number | null = null;
  let actuation = 0;

  // Interactive 360° user drag-orbit state (radians) with smooth inertia
  const orbit = {
    yaw: 0,
    pitch: 0,
    targetYaw: 0,
    targetPitch: 0,
    dragging: false,
    movedPx: 0,
    lastX: 0,
    lastY: 0,
    pointerId: -1,
  };

  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const currentShot: CameraShot = {
    ...(mode === "hero" ? HERO_SHOT : sampleCraftCues(0)),
  };

  const resize = () => {
    const rect = canvas.parentElement?.getBoundingClientRect();
    width = Math.max(1, Math.floor(rect?.width ?? window.innerWidth));
    height = Math.max(1, Math.floor(rect?.height ?? window.innerHeight));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };

  const applyCamera = (shot: CameraShot) => {
    const fovRad = (FOV * Math.PI) / 180;
    const aspect = width / height;
    const horizFactor = Math.max(0.55, Math.min(1, aspect / 1.32));
    const effectiveMm = shot.frameMm / horizFactor;
    const distance = effectiveMm / (2 * Math.tan(fovRad / 2) * 1.48);

    // Clamp pitch so the user can inspect underside brass weight & top keycaps freely
    const basePolar = (shot.polarDeg * Math.PI) / 180;
    const polar = Math.max(
      -Math.PI * 0.44,
      Math.min(Math.PI * 0.47, basePolar + orbit.pitch)
    );
    const azim =
      (shot.azimuthDeg * Math.PI) / 180 +
      orbit.yaw +
      (reducedMotion || orbit.dragging ? 0 : Math.sin(simTime * 0.4) * 0.045);

    const camX = distance * Math.sin(azim) * Math.cos(polar);
    const camY = distance * Math.sin(polar);
    const camZ = distance * Math.cos(azim) * Math.cos(polar);

    camera.position.set(camX, camY, camZ);
    camera.lookAt(shot.offsetX * effectiveMm, shot.offsetY * effectiveMm, 0);
  };

  const clock = new Clock();

  const renderOnce = () => {
    if (!keyboard) return;
    applyCamera(currentShot);
    renderer.render(scene, camera);
  };

  const tick = () => {
    rafId = requestAnimationFrame(tick);
    if (disposed || !active || !keyboard) return;

    const elapsed = clock.getElapsedTime();
    const dt = Math.min(0.1, Math.max(0.001, elapsed - lastElapsed || 0.016));
    lastElapsed = elapsed;

    const targetShot =
      mode === "hero" ? HERO_SHOT : sampleCraftCues(scrollProgress);
    const targetExplode =
      manualExplode !== null ? manualExplode : targetShot.explode;

    const damp = 1 - Math.exp(-dt * 7.5);
    currentShot.frameMm += (targetShot.frameMm - currentShot.frameMm) * damp;
    currentShot.polarDeg += (targetShot.polarDeg - currentShot.polarDeg) * damp;
    currentShot.azimuthDeg += (targetShot.azimuthDeg - currentShot.azimuthDeg) * damp;
    currentShot.offsetX += (targetShot.offsetX - currentShot.offsetX) * damp;
    currentShot.offsetY += (targetShot.offsetY - currentShot.offsetY) * damp;
    currentShot.explode += (targetExplode - currentShot.explode) * damp;
    currentShot.timeScale += (targetShot.timeScale - currentShot.timeScale) * damp;

    // Smooth inertia on drag orbit
    const orbitDamp = 1 - Math.exp(-dt * 11);
    orbit.yaw += (orbit.targetYaw - orbit.yaw) * orbitDamp;
    orbit.pitch += (orbit.targetPitch - orbit.pitch) * orbitDamp;

    pointer.x += (pointer.tx - pointer.x) * damp;
    pointer.y += (pointer.ty - pointer.y) * damp;
    studio.setEnvironmentRotation(pointer.x + orbit.yaw * 0.25, pointer.y);

    simTime += dt * currentShot.timeScale;

    keyboard.setExplode(currentShot.explode);
    keyboard.setActuation(actuation);

    renderOnce();
  };

  // Drag-to-orbit pointer controls directly on the canvas
  const onPointerDown = (e: PointerEvent) => {
    orbit.dragging = true;
    orbit.movedPx = 0;
    orbit.lastX = e.clientX;
    orbit.lastY = e.clientY;
    orbit.pointerId = e.pointerId;
    canvas.style.cursor = "grabbing";
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch {
      // ignore if unsupported
    }
  };

  const onCanvasPointerMove = (e: PointerEvent) => {
    if (!orbit.dragging || e.pointerId !== orbit.pointerId) return;
    const dx = e.clientX - orbit.lastX;
    const dy = e.clientY - orbit.lastY;
    orbit.lastX = e.clientX;
    orbit.lastY = e.clientY;
    orbit.movedPx += Math.hypot(dx, dy);

    orbit.targetYaw -= dx * 0.0085;
    orbit.targetPitch = Math.max(
      -1.25,
      Math.min(1.05, orbit.targetPitch + dy * 0.0065)
    );
    if (reducedMotion) {
      orbit.yaw = orbit.targetYaw;
      orbit.pitch = orbit.targetPitch;
      renderOnce();
    }
  };

  const endDrag = (e: PointerEvent) => {
    if (!orbit.dragging) return;
    const wasTap = orbit.movedPx < 6;
    orbit.dragging = false;
    canvas.style.cursor = "grab";
    try {
      if (canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
    } catch {
      // ignore
    }
    if (wasTap) {
      onTapKey?.();
    }
  };

  const onWindowPointerMove = (e: PointerEvent) => {
    if (e.pointerType === "touch") return;
    pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
  };

  const onDoubleClick = () => {
    orbit.targetYaw = 0;
    orbit.targetPitch = 0;
  };

  const onResize = () => {
    resize();
    if (reducedMotion) renderOnce();
  };

  const onContextLost = (e: Event) => {
    e.preventDefault();
    cancelAnimationFrame(rafId);
  };

  resize();
  canvas.style.cursor = "grab";
  canvas.style.touchAction = "pan-y";
  canvas.addEventListener("pointerdown", onPointerDown);
  canvas.addEventListener("pointermove", onCanvasPointerMove);
  canvas.addEventListener("pointerup", endDrag);
  canvas.addEventListener("pointercancel", endDrag);
  canvas.addEventListener("dblclick", onDoubleClick);
  window.addEventListener("resize", onResize, { passive: true });
  window.addEventListener("pointermove", onWindowPointerMove, { passive: true });
  canvas.addEventListener("webglcontextlost", onContextLost);

  const boot = async () => {
    try {
      const built = await loadBlenderKeyboard();
      if (disposed) {
        built.dispose();
        return;
      }
      keyboard = built;
      keyboard.setFinish(pendingFinish);
      keyboard.setSwitchType(pendingSwitch);
      keyboard.setBacklight(pendingBacklight);
      studio.setBacklightGlow(pendingBacklight);
      if (pendingBlueprint) keyboard.setBlueprint(true);
      if (manualExplode !== null) keyboard.setExplode(manualExplode);
      scene.add(keyboard.root);

      onCallouts?.(
        keyboard.layers.map((l) => ({
          id: l.id,
          labelRo: l.labelRo,
          labelEn: l.labelEn,
          spec: l.spec,
          column: l.column,
        }))
      );

      applyCamera(currentShot);
      try {
        await renderer.compileAsync(scene, camera);
      } catch {
        // fallback if compileAsync unavailable
      }
      if (disposed) return;
      renderOnce();
      onReady?.();
      if (!reducedMotion) {
        rafId = requestAnimationFrame(tick);
      }
    } catch (err) {
      console.error("Failed to load KOVA-65 GLB:", err);
    }
  };

  void boot();

  return {
    setFinish: (finish) => {
      pendingFinish = finish;
      keyboard?.setFinish(finish);
      if (reducedMotion) renderOnce();
    },
    setSwitchType: (sw) => {
      pendingSwitch = sw;
      keyboard?.setSwitchType(sw);
      if (reducedMotion) renderOnce();
    },
    setBlueprint: (on) => {
      pendingBlueprint = on;
      keyboard?.setBlueprint(on);
      if (reducedMotion) renderOnce();
    },
    setBacklight: (on) => {
      pendingBacklight = on;
      keyboard?.setBacklight(on);
      studio.setBacklightGlow(on);
      if (reducedMotion) renderOnce();
    },
    setScrollProgress: (p) => {
      scrollProgress = Math.max(0, Math.min(1, p));
    },
    setManualExplode: (e) => {
      manualExplode = e;
      if (reducedMotion && e !== null) {
        currentShot.explode = e;
        keyboard?.setExplode(e);
        renderOnce();
      }
    },
    setActuation: (amount) => {
      actuation = amount;
      if (reducedMotion) {
        keyboard?.setActuation(amount);
        renderOnce();
      }
    },
    setActive: (next) => {
      active = next;
      if (next) clock.getDelta();
    },
    resetOrbit: () => {
      orbit.targetYaw = 0;
      orbit.targetPitch = 0;
    },
    dispose: () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onCanvasPointerMove);
      canvas.removeEventListener("pointerup", endDrag);
      canvas.removeEventListener("pointercancel", endDrag);
      canvas.removeEventListener("dblclick", onDoubleClick);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onWindowPointerMove);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      if (keyboard) {
        scene.remove(keyboard.root);
        keyboard.dispose();
      }
      studio.dispose();
      renderer.dispose();
    },
  };
}
