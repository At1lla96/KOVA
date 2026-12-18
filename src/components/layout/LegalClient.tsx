"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import type { LocalizedText } from "@/types/store";

export type LegalPageData = {
  title: LocalizedText;
  updated: string;
  sections: {
    heading: LocalizedText;
    body: LocalizedText;
  }[];
};

export function LegalClient({ page }: { page: LegalPageData }) {
  const { locale } = useLocale();

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:py-20">
      <Link
        href="/"
        className="btn-tactile inline-flex items-center gap-2 font-mono text-xs tracking-[0.08em] text-[#57534E] uppercase hover:text-[#141311]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>{locale === "ro" ? "Înapoi acasă" : "Back home"}</span>
      </Link>

      <h1 className="mt-6 font-display text-3xl font-semibold tracking-[-0.025em] text-[#141311] sm:text-4xl">
        {page.title[locale]}
      </h1>
      <p className="mt-2 font-mono text-xs text-[#78716C]">
        {locale === "ro" ? "Actualizat" : "Updated"}: {page.updated}
      </p>

      <div className="mt-10 space-y-8 border-t border-black/10 pt-8">
        {page.sections.map((s) => (
          <section key={s.heading.en}>
            <h2 className="font-display text-xl font-semibold text-[#141311]">
              {s.heading[locale]}
            </h2>
            <p className="text-pretty mt-2 text-sm leading-relaxed text-[#57534E]">
              {s.body[locale]}
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}
