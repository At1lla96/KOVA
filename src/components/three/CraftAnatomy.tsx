"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Layers, RotateCcw, Sun, Volume2, VolumeX } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { mechAudio } from "@/three/audio";
import type { ProjectedCallout } from "@/three/engine";

export function CraftAnatomy() {
  const { locale, t } = useLocale();
  const reducedMotion = useReducedMotionSafe();

  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<{
    setBlueprint: (on: boolean) => void;
    setBacklight: (on: boolean) => void;
    setScrollProgress: (p: number) => void;
    setManualExplode: (e: number | null) => void;
    setActuation: (a: number) => void;
    setActive: (a: boolean) => void;
    dispose: () => void;
  } | null>(null);

  const [blueprint, setBlueprint] = useState(false);
  const [backlightOn, setBacklightOn] = useState(true);
  const [explodedManual, setExplodedManual] = useState(false);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [callouts, setCallouts] = useState<ProjectedCallout[]>([]);
  const [holdPct, setHoldPct] = useState(0);
  const [webglFailed, setWebglFailed] = useState(false);

  const holdingRef = useRef(false);
  const holdValueRef = useRef(0);
  const lastTickStepRef = useRef(-1);

  // Boot plain three.js craft engine
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let cancelled = false;

    const init = async () => {
      try {
        const mod = await import("@/three/engine");
        if (cancelled) return;
        const handle = mod.createKeyboardEngine({
          canvas,
          mode: "craft",
          reducedMotion,
          onTapKey: () => {
            mechAudio.playKeystroke("tactile");
          },
          onCallouts: (pts) => {
            if (!cancelled) setCallouts(pts);
          },
        });
        handle.setFinish("obsidian");
        handle.setManualExplode(reducedMotion ? 1 : null);
        engineRef.current = handle;
      } catch {
        if (!cancelled) setWebglFailed(true);
      }
    };

    void init();

    return () => {
      cancelled = true;
      engineRef.current?.dispose();
      engineRef.current = null;
    };
  }, [reducedMotion]);

  // Native scroll-driven camera cue progress (no scroll-jacking!)
  useEffect(() => {
    if (reducedMotion) return;
    const el = sectionRef.current;
    if (!el) return;

    let raf = 0;
    const updateScroll = () => {
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const raw = -rect.top / scrollable;
      const clamped = Math.max(0, Math.min(1, raw));
      setProgress(clamped);
      engineRef.current?.setScrollProgress(clamped);
      engineRef.current?.setActive(
        rect.bottom > -200 && rect.top < window.innerHeight + 200
      );
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reducedMotion]);

  // Hold-to-Actuate animation loop with Web Audio clicks
  useEffect(() => {
    let raf = 0;
    let last = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (holdingRef.current) {
        holdValueRef.current = Math.min(1, holdValueRef.current + dt * 0.9);
        const tickStep = Math.floor(holdValueRef.current * 8);
        if (tickStep !== lastTickStepRef.current) {
          lastTickStepRef.current = tickStep;
          mechAudio.playKeystroke(tickStep % 2 === 0 ? "linear" : "tactile");
          if (tickStep % 2 === 1) mechAudio.playEncoderTick();
        }
      } else {
        holdValueRef.current = Math.max(0, holdValueRef.current - dt * 1.8);
        if (holdValueRef.current === 0) lastTickStepRef.current = -1;
      }

      setHoldPct(holdValueRef.current);
      engineRef.current?.setActuation(holdValueRef.current);
      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  const toggleBlueprint = () => {
    const next = !blueprint;
    setBlueprint(next);
    engineRef.current?.setBlueprint(next);
    mechAudio.playEncoderTick();
  };

  const toggleManualExplode = () => {
    const next = !explodedManual;
    setExplodedManual(next);
    engineRef.current?.setManualExplode(next ? 1 : 0);
    mechAudio.playEncoderTick();
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    mechAudio.muted = next;
  };

  const startHold = useCallback(() => {
    mechAudio.unlock();
    holdingRef.current = true;
  }, []);

  const stopHold = useCallback(() => {
    holdingRef.current = false;
  }, []);

  const showCallouts =
    !webglFailed && (explodedManual || reducedMotion || (progress > 0.42 && progress < 0.9));

  const leftCallouts = callouts.filter((c) => c.column === "left");
  const rightCallouts = callouts.filter((c) => c.column === "right");

  const ringRadius = 20;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - holdPct);

  return (
    <section
      id="craft-3d"
      ref={sectionRef}
      className="relative bg-[#11100F] text-[#FAFAFA] md:min-h-[240vh]"
    >
      <div className="sticky top-0 flex min-h-[100dvh] flex-col justify-between overflow-hidden px-4 py-10 sm:px-6 lg:px-10">
        {/* Background subtle radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 55% at 50% 48%, rgba(200,75,31,0.14) 0%, rgba(17,16,15,0) 70%)",
          }}
        />

        {/* Top header row */}
        <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#E68A67] uppercase">
              {t.craft.eyebrow}
            </p>
            <h2 className="text-balance mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-white sm:text-4xl">
              {t.craft.title}
            </h2>
            <p className="text-pretty mt-2 max-w-xl text-sm text-white/70">
              {t.craft.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-white/60 uppercase">
            <span>
              {blueprint
                ? "WIREFRAME / CAD"
                : progress > 0.42 && progress < 0.9
                ? "EXPLODED / 9 LAYERS · DRAG 360°"
                : progress > 0.18 && progress <= 0.42
                ? "MACRO / ENCODER · DRAG 360°"
                : "ASSEMBLED / 316 MM · DRAG 360°"}
            </span>
          </div>
        </div>

        {/* Center WebGL Stage + Two-Column Projected Callouts */}
        <div className="relative z-10 mx-auto my-4 flex w-full max-w-[1440px] flex-1 items-center justify-center">
          {webglFailed ? (
            <div className="rounded-2xl border border-white/15 bg-white/5 px-6 py-10 text-center text-sm text-white/75">
              {t.craft.webglFallback}
            </div>
          ) : (
            <canvas
              ref={canvasRef}
              aria-label="KOVA-65 exploded 3D engineering model"
              className="h-[380px] w-full sm:h-[460px] lg:h-[540px]"
            />
          )}

          {/* Left Callout Column */}
          <div
            className={`pointer-events-none absolute top-1/2 left-0 hidden -translate-y-1/2 flex-col gap-5 transition-opacity duration-300 lg:flex ${
              showCallouts ? "opacity-100" : "opacity-0"
            }`}
          >
            {leftCallouts.map((c) => (
              <div key={c.id} className="flex items-center gap-3">
                <div className="rounded-lg border border-white/12 bg-[#171614]/88 px-3.5 py-2 backdrop-blur-sm">
                  <p className="text-xs font-medium text-white">
                    {locale === "ro" ? c.labelRo : c.labelEn}
                  </p>
                  <p className="font-mono text-[10px] tracking-[0.08em] text-white/55">
                    {c.spec}
                  </p>
                </div>
                <span className="h-px w-8 bg-[#C84B1F]/70" />
              </div>
            ))}
          </div>

          {/* Right Callout Column */}
          <div
            className={`pointer-events-none absolute top-1/2 right-0 hidden -translate-y-1/2 flex-col items-end gap-5 transition-opacity duration-300 lg:flex ${
              showCallouts ? "opacity-100" : "opacity-0"
            }`}
          >
            {rightCallouts.map((c) => (
              <div key={c.id} className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#C84B1F]/70" />
                <div className="rounded-lg border border-white/12 bg-[#171614]/88 px-3.5 py-2 text-right backdrop-blur-sm">
                  <p className="text-xs font-medium text-white">
                    {locale === "ro" ? c.labelRo : c.labelEn}
                  </p>
                  <p className="font-mono text-[10px] tracking-[0.08em] text-white/55">
                    {c.spec}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Docked Interactive Controls */}
        <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={toggleBlueprint}
              aria-pressed={blueprint}
              className={`btn-tactile inline-flex h-11 items-center gap-2 rounded-full border px-4 font-mono text-[11px] font-medium tracking-[0.08em] uppercase ${
                blueprint
                  ? "border-[#C84B1F] bg-[#C84B1F] text-white"
                  : "border-white/20 bg-white/5 text-white hover:bg-white/15"
              }`}
            >
              <Layers className="h-4 w-4" />
              <span>{blueprint ? t.craft.blueprintOn : t.craft.blueprintOff}</span>
            </button>

            <button
              type="button"
              onClick={toggleManualExplode}
              className="btn-tactile inline-flex h-11 items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 font-mono text-[11px] font-medium tracking-[0.08em] text-white uppercase hover:bg-white/15"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>
                {explodedManual ? t.craft.resetView : t.craft.explodeView}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                const next = !backlightOn;
                setBacklightOn(next);
                engineRef.current?.setBacklight(next);
                mechAudio.playEncoderTick();
              }}
              aria-pressed={backlightOn}
              className={`btn-tactile inline-flex h-11 items-center gap-2 rounded-full border px-4 font-mono text-[11px] font-medium tracking-[0.08em] uppercase ${
                backlightOn
                  ? "border-[#E68A67]/60 bg-[#C84B1F]/25 text-[#FFBC9C]"
                  : "border-white/20 bg-white/5 text-white hover:bg-white/15"
              }`}
            >
              <Sun className="h-3.5 w-3.5" />
              <span>{backlightOn ? "LED ON" : "LED OFF"}</span>
            </button>

            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? t.craft.soundMuted : t.craft.soundOn}
              className="btn-tactile inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white hover:bg-white/15"
            >
              {muted ? (
                <VolumeX className="h-4 w-4 text-white/60" />
              ) : (
                <Volume2 className="h-4 w-4" />
              )}
            </button>
          </div>

          {/* Hold-to-Actuate Progress Ring Button */}
          <div className="flex items-center gap-3">
            <span className="hidden text-xs text-white/55 sm:inline">
              {t.craft.holdHint}
            </span>
            <button
              type="button"
              onPointerDown={startHold}
              onPointerUp={stopHold}
              onPointerLeave={stopHold}
              onPointerCancel={stopHold}
              onKeyDown={(e) => {
                if (e.key === " " || e.key === "Enter") {
                  e.preventDefault();
                  startHold();
                }
              }}
              onKeyUp={(e) => {
                if (e.key === " " || e.key === "Enter") {
                  stopHold();
                }
              }}
              className="btn-tactile relative inline-flex h-14 items-center gap-3 rounded-full border border-white/25 bg-white/10 pr-5 pl-2 text-sm font-medium text-white select-none hover:bg-white/15"
            >
              <span className="relative flex h-10 w-10 items-center justify-center">
                <svg className="h-10 w-10 -rotate-90" viewBox="0 0 48 48">
                  <circle
                    cx="24"
                    cy="24"
                    r={ringRadius}
                    fill="none"
                    stroke="rgba(255,255,255,0.18)"
                    strokeWidth="2.5"
                  />
                  <circle
                    cx="24"
                    cy="24"
                    r={ringRadius}
                    fill="none"
                    stroke="#C84B1F"
                    strokeWidth="2.5"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringOffset}
                    strokeLinecap="round"
                  />
                </svg>
                <span className="absolute h-2.5 w-2.5 rounded-full bg-[#C84B1F]" />
              </span>
              <span className="font-mono text-[11px] tracking-[0.1em] uppercase">
                {t.craft.holdActuate}
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
