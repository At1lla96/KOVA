"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Move, Plus, RotateCcw, Sun } from "lucide-react";
import { getProductBySlug } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useLocale } from "@/context/LocaleContext";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { calculateUnitPrice, formatRON } from "@/lib/pricing";
import { assetPath } from "@/lib/assets";
import { mechAudio } from "@/three/audio";
import type { FinishId, SwitchId } from "@/types/store";

type HeroFinish = {
  id: Extract<FinishId, "obsidian" | "silver" | "copper">;
  labelRo: string;
  labelEn: string;
  swatchHex: string;
  stageBg: string;
  outerGlow: string;
  fallbackImg: string;
};

const HERO_FINISHES: HeroFinish[] = [
  {
    id: "obsidian",
    labelRo: "Obsidian Anodizat",
    labelEn: "Obsidian Anodized",
    swatchHex: "#1C1B19",
    stageBg: "radial-gradient(120% 100% at 50% 0%, #2A2724 0%, #161513 58%, #0E0D0C 100%)",
    outerGlow: "rgba(28, 25, 23, 0.22)",
    fallbackImg: "/images/products/kova-65-obsidian.webp",
  },
  {
    id: "silver",
    labelRo: "Argintiu Brut",
    labelEn: "Raw Silver",
    swatchHex: "#C5C8CC",
    stageBg: "radial-gradient(120% 100% at 50% 0%, #434952 0%, #282C32 58%, #181A1E 100%)",
    outerGlow: "rgba(52, 56, 63, 0.22)",
    fallbackImg: "/images/products/kova-65-silver.webp",
  },
  {
    id: "copper",
    labelRo: "Cupru Oxidat",
    labelEn: "Signal Copper",
    swatchHex: "#B54D22",
    stageBg: "radial-gradient(120% 100% at 50% 0%, #8A3818 0%, #4E1E0C 58%, #261007 100%)",
    outerGlow: "rgba(155, 62, 24, 0.26)",
    fallbackImg: "/images/products/kova-65-copper.webp",
  },
];

export function HeroShowcase() {
  const { locale, t } = useLocale();
  const { addItem } = useCart();
  const reducedMotion = useReducedMotionSafe();

  const [finishIdx, setFinishIdx] = useState(0);
  const [switchType, setSwitchType] = useState<SwitchId>("linear");
  const [backlightOn, setBacklightOn] = useState(true);
  const [webglReady, setWebglReady] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<{
    setFinish: (f: FinishId) => void;
    setSwitchType: (s: SwitchId) => void;
    setBacklight: (on: boolean) => void;
    setActive: (a: boolean) => void;
    resetOrbit: () => void;
    dispose: () => void;
  } | null>(null);
  const switchTypeRef = useRef<SwitchId>("linear");

  const product = useMemo(() => getProductBySlug("kova-65")!, []);
  const currentFinish = HERO_FINISHES[finishIdx];
  const nextFinish = HERO_FINISHES[(finishIdx + 1) % HERO_FINISHES.length];

  const livePrice = useMemo(
    () =>
      calculateUnitPrice(product, {
        finish: currentFinish.id,
        switch: switchType,
        build: "prebuilt",
      }),
    [product, currentFinish.id, switchType]
  );

  // Boot plain three.js hero engine dynamically on client only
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
          mode: "hero",
          reducedMotion,
          onTapKey: () => {
            const s = switchTypeRef.current;
            mechAudio.playKeystroke(
              s === "tactile" || s === "silent" ? s : "linear"
            );
          },
          onReady: () => {
            if (!cancelled) setWebglReady(true);
          },
        });
        handle.setFinish(currentFinish.id);
        handle.setSwitchType(switchType);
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion]);

  // Sync finish & switch updates into live 3D engine
  useEffect(() => {
    engineRef.current?.setFinish(currentFinish.id);
  }, [currentFinish.id]);

  useEffect(() => {
    switchTypeRef.current = switchType;
    engineRef.current?.setSwitchType(switchType);
  }, [switchType]);

  // Pause rendering when hero scrolls out of view
  useEffect(() => {
    const el = canvasRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        engineRef.current?.setActive(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const cycleFinish = (delta: number) => {
    setFinishIdx(
      (prev) => (prev + delta + HERO_FINISHES.length) % HERO_FINISHES.length
    );
    mechAudio.playEncoderTick();
  };

  const handleQuickAdd = () => {
    mechAudio.playKeystroke(
      switchType === "tactile" || switchType === "silent" ? switchType : "linear"
    );
    addItem(
      product,
      {
        finish: currentFinish.id,
        switch: switchType,
        build: "prebuilt",
      },
      1,
      { openCart: true, locale }
    );
  };

  return (
    <section className="mx-auto max-w-[1440px] px-4 pt-5 pb-12 sm:px-6 lg:px-10 lg:pt-7 lg:pb-16">
      <div
        className="kova-keep-dark kova-stage relative overflow-hidden rounded-[22px] border border-white/10 text-[#FAFAFA] transition-[background,box-shadow] duration-500 ease-out"
        style={{
          background: currentFinish.stageBg,
          boxShadow: `0 24px 60px -20px ${currentFinish.outerGlow}`,
        }}
      >
        {/* Subtle studio grain */}
        <div className="stage-grain pointer-events-none absolute inset-0 opacity-[0.06]" />

        <div className="relative z-10 grid min-h-[540px] grid-cols-1 gap-8 p-6 sm:p-8 lg:min-h-[600px] lg:grid-cols-12 lg:items-center lg:gap-4 lg:p-12">
          {/* LEFT COLUMN: Controls, Headline, Copy, CTA */}
          <div className="order-2 flex flex-col justify-between gap-6 lg:order-1 lg:col-span-4 lg:gap-8">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => cycleFinish(-1)}
                  aria-label="Previous finish"
                  className="btn-tactile flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white hover:bg-white/15"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => cycleFinish(1)}
                  aria-label="Next finish"
                  className="btn-tactile flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white hover:bg-white/15"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              <span className="font-mono text-[11px] tracking-[0.14em] text-white/65 uppercase">
                0{finishIdx + 1} / 0{HERO_FINISHES.length}
              </span>
            </div>

            <div>
              <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#E68A67] uppercase">
                {t.hero.eyebrow}
              </p>
              <h1 className="text-balance mt-3 font-display text-4xl font-semibold leading-[1.03] tracking-[-0.03em] text-white sm:text-5xl lg:text-[54px]">
                {t.hero.headline}
              </h1>
              <p className="text-pretty mt-4 max-w-sm text-sm leading-relaxed text-white/75 sm:text-[15px]">
                {t.hero.subcopy}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/product/kova-65"
                className="btn-tactile inline-flex h-12 items-center gap-2 rounded-full bg-[#FAFAFA] px-6 text-sm font-semibold text-[#141311] hover:bg-[#ECEAE4]"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#craft-3d"
                className="btn-tactile inline-flex h-12 items-center rounded-full border border-white/25 px-5 text-sm font-medium text-white hover:bg-white/10"
              >
                {t.hero.ctaSecondary}
              </a>
            </div>
          </div>

          {/* CENTER COLUMN: Live Procedural 3D KOVA-65 + Nano Banana Fallback */}
          <div className="relative order-1 flex min-h-[280px] flex-col items-center justify-center sm:min-h-[360px] lg:order-2 lg:col-span-5 lg:min-h-[460px]">
            {/* Instant static fallback while WebGL compiles or if WebGL fails */}
            <div
              className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-500 ${
                webglReady && !webglFailed ? "opacity-0" : "opacity-100"
              }`}
            >
              <div className="relative aspect-[4/3] w-full max-w-[440px] overflow-hidden rounded-2xl shadow-2xl">
                <Image
                  src={assetPath(currentFinish.fallbackImg)}
                  alt={`KOVA-65 ${currentFinish.labelEn}`}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 90vw, 440px"
                />
              </div>
            </div>

            {/* Live Three.js WebGL Canvas */}
            {!webglFailed && (
              <canvas
                ref={canvasRef}
                aria-label="Interactive 3D KOVA-65 mechanical keyboard"
                className={`relative z-10 h-[280px] w-full cursor-grab sm:h-[360px] lg:h-[460px] ${
                  webglReady ? "opacity-100" : "opacity-0"
                } transition-opacity duration-500`}
              />
            )}

            <div className="relative z-10 mt-2 flex flex-wrap items-center justify-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/30 px-3 py-1 font-mono text-[10px] tracking-[0.1em] text-white/80 uppercase backdrop-blur-sm">
                <Move className="h-3 w-3 text-[#E68A67]" />
                <span>
                  {locale === "ro"
                    ? "Trage 360° · Click pentru sunet"
                    : "Drag 360° · Click for sound"}
                </span>
              </span>
              <button
                type="button"
                onClick={() => {
                  const next = !backlightOn;
                  setBacklightOn(next);
                  engineRef.current?.setBacklight(next);
                  mechAudio.playEncoderTick();
                }}
                aria-pressed={backlightOn}
                className={`btn-tactile inline-flex h-7 items-center gap-1.5 rounded-full border px-2.5 font-mono text-[10px] tracking-[0.08em] uppercase ${
                  backlightOn
                    ? "border-[#E68A67]/60 bg-[#C84B1F]/25 text-[#FFBC9C]"
                    : "border-white/15 bg-black/30 text-white/65 hover:text-white"
                }`}
              >
                <Sun className="h-3 w-3" />
                <span>{backlightOn ? "LED ON" : "LED OFF"}</span>
              </button>
              <button
                type="button"
                onClick={() => engineRef.current?.resetOrbit()}
                aria-label="Reset 3D angle"
                className="btn-tactile flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-black/30 text-white/75 hover:bg-white/15 hover:text-white"
              >
                <RotateCcw className="h-3 w-3" />
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: Price, Finish Swatches, Switch Feel, Next Preview */}
          <div className="order-3 flex flex-col justify-between gap-6 border-t border-white/12 pt-6 lg:col-span-3 lg:items-end lg:border-t-0 lg:pt-0 lg:text-right">
            <div>
              <p className="font-mono text-[11px] tracking-[0.12em] text-white/65 uppercase">
                {t.hero.inStock}
              </p>
              <p className="tabular-nums mt-1 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                {formatRON(livePrice, locale)}
              </p>
            </div>

            {/* Finish Swatches */}
            <div className="lg:flex lg:flex-col lg:items-end">
              <p className="font-mono text-[11px] tracking-[0.12em] text-white/65 uppercase">
                {t.hero.finishLabel} —{" "}
                <span className="text-white">
                  {locale === "ro" ? currentFinish.labelRo : currentFinish.labelEn}
                </span>
              </p>
              <div className="mt-2.5 flex items-center gap-2.5">
                {HERO_FINISHES.map((fin, idx) => (
                  <button
                    key={fin.id}
                    type="button"
                    onClick={() => {
                      setFinishIdx(idx);
                      mechAudio.playEncoderTick();
                    }}
                    aria-label={locale === "ro" ? fin.labelRo : fin.labelEn}
                    aria-pressed={idx === finishIdx}
                    className={`btn-tactile flex h-10 w-10 items-center justify-center rounded-full border ${
                      idx === finishIdx
                        ? "border-white ring-2 ring-white/30"
                        : "border-white/25 hover:border-white/70"
                    }`}
                  >
                    <span
                      className="h-6 w-6 rounded-full"
                      style={{ backgroundColor: fin.swatchHex }}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Switch Feel Selector */}
            <div className="lg:flex lg:flex-col lg:items-end">
              <p className="font-mono text-[11px] tracking-[0.12em] text-white/65 uppercase">
                {t.hero.switchLabel}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5 lg:justify-end">
                {(["linear", "tactile", "silent"] as const).map((sw) => (
                  <button
                    key={sw}
                    type="button"
                    onClick={() => {
                      setSwitchType(sw);
                      mechAudio.playKeystroke(sw);
                    }}
                    className={`btn-tactile rounded-full border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] ${
                      switchType === sw
                        ? "border-white bg-white text-[#141311]"
                        : "border-white/20 bg-white/5 text-white/80 hover:bg-white/15"
                    }`}
                  >
                    {sw}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Add + Next Finish Preview Card */}
            <div className="flex w-full items-center justify-between gap-3 lg:flex-col lg:items-end">
              <button
                type="button"
                onClick={handleQuickAdd}
                className="btn-tactile inline-flex h-11 items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 text-sm font-medium text-white backdrop-blur-sm hover:bg-white hover:text-[#141311]"
              >
                <Plus className="h-4 w-4" />
                <span>{t.hero.quickAdd}</span>
              </button>

              <button
                type="button"
                onClick={() => cycleFinish(1)}
                className="btn-tactile group flex items-center gap-2.5 rounded-xl border border-white/12 bg-black/25 p-1.5 pr-3 text-left hover:bg-black/40"
              >
                <div className="relative h-10 w-12 overflow-hidden rounded-lg bg-[#ECEAE4]">
                  <Image
                    src={assetPath(nextFinish.fallbackImg)}
                    alt={nextFinish.labelEn}
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
                <div>
                  <p className="font-mono text-[9px] tracking-[0.12em] text-white/55 uppercase">
                    {t.hero.nextFinish}
                  </p>
                  <p className="text-xs font-medium text-white">
                    {locale === "ro" ? nextFinish.labelRo : nextFinish.labelEn}
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
