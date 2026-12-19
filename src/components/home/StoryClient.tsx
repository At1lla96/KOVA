"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { assetPath } from "@/lib/assets";

const CONTENT = {
  ro: {
    eyebrow: "KOVA STUDIO · TIMIȘOARA",
    title: "Instrumente pentru liniște și concentrare.",
    lead: "Majoritatea perifericelor sunt gândite să fie înlocuite la doi ani. Am construit KOVA plecând de la premisa opusă: frezezi carcasa o singură dată, calibrezi acustica onest și faci fiecare strat intern reparabil cu o singură cheie.",
    milestones: [
      {
        year: "01",
        title: "Sinceritatea materialului · Aluminiu 6063-T6",
        body: "Fiecare carcasă începe dintr-un bloc masiv extrudat, prelucrat CNC cu toleranță ±0,05 mm. Fără carcase din plastic vopsite să pară metal.",
      },
      {
        year: "02",
        title: "Inginerie acustică · Izolație Poron",
        body: "Montajul gasket pe 6 puncte decuplează vibrațiile de tastare de baza metalică, eliminând ecoul gol fără a îneca tastatura în spumă ieftină.",
      },
      {
        year: "03",
        title: "Longevitate · Arhitectură modulară",
        body: "Fiecare șurub este Torx T6 standard. Switch-urile sunt hot-swap, firmware-ul este open-source QMK/VIA, iar piesele de schimb rămân disponibile.",
      },
    ],
    ctaTitle: "Explorează ediția curentă.",
    ctaBody: "Configurează KOVA-65 în Obsidian, Argintiu Brut sau Cupru Oxidat.",
    ctaButton: "Vezi catalogul",
  },
  en: {
    eyebrow: "KOVA STUDIO · TIMIȘOARA",
    title: "Instruments for quiet focus.",
    lead: "Most peripherals are designed to be replaced every two years. We built KOVA around the opposite premise: mill the shell once, tune the sound honestly, and make every inner component serviceable with one tool.",
    milestones: [
      {
        year: "01",
        title: "Material honesty · 6063-T6 Aluminum",
        body: "Every chassis begins as a solid extruded billet milled to ±0.05 mm tolerance. No painted plastic shells disguised as metal.",
      },
      {
        year: "02",
        title: "Acoustic engineering · Poron Isolation",
        body: "Six-point gasket isolation decouples typing vibrations from the base frame, removing hollow ping without stuffing the case with cheap foam.",
      },
      {
        year: "03",
        title: "Longevity · Modular architecture",
        body: "Every fastener is a standard Torx T6 screw. Switches are hot-swappable, firmware is open-source QMK/VIA, and spare parts stay stocked.",
      },
    ],
    ctaTitle: "Explore the current edition.",
    ctaBody: "Configure your KOVA-65 in Obsidian, Raw Silver, or Signal Copper.",
    ctaButton: "Shop catalog",
  },
} as const;

export function StoryClient() {
  const { locale } = useLocale();
  const c = CONTENT[locale];

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
      <div className="max-w-3xl">
        <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#A63A14] uppercase">
          {c.eyebrow}
        </p>
        <h1 className="text-balance mt-3 font-display text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-[#141311] sm:text-6xl">
          {c.title}
        </h1>
        <p className="text-pretty mt-5 text-base leading-relaxed text-[#57534E] sm:text-lg">
          {c.lead}
        </p>
      </div>

      <div className="studio-frame relative mt-12 aspect-[16/9] overflow-hidden rounded-2xl bg-[#ECEAE4]">
        <Image
          src={assetPath("/images/editorial/cnc-craft.webp")}
          alt="CNC machined aluminum billet and brass rotary encoder"
          fill
          priority
          className="object-cover"
          sizes="(max-width: 1440px) 100vw, 1360px"
        />
      </div>

      <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
        {c.milestones.map((m) => (
          <div
            key={m.year}
            className="rounded-2xl border border-black/10 bg-white p-7"
          >
            <span className="font-mono text-xs font-medium tracking-[0.12em] text-[#A63A14]">
              {m.year}
            </span>
            <h2 className="mt-3 font-display text-xl font-semibold text-[#141311]">
              {m.title}
            </h2>
            <p className="text-pretty mt-3 text-sm leading-relaxed text-[#57534E]">
              {m.body}
            </p>
          </div>
        ))}
      </div>

      <div className="kova-keep-dark mt-16 flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/10 bg-[#141311] p-8 text-[#FAFAFA] sm:flex-row sm:items-center sm:p-12">
        <div>
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">
            {c.ctaTitle}
          </h2>
          <p className="mt-1 text-sm text-white/70">{c.ctaBody}</p>
        </div>
        <Link
          href="/shop"
          className="btn-tactile inline-flex h-12 items-center gap-2 rounded-full bg-[#FAFAFA] px-6 text-sm font-semibold text-[#141311] hover:bg-[#ECEAE4]"
        >
          <span>{c.ctaButton}</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
