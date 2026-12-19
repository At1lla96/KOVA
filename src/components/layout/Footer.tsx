"use client";

import Link from "next/link";
import { useLocale } from "@/context/LocaleContext";

export function Footer() {
  const { locale, t } = useLocale();

  return (
    <footer className="border-t border-black/10 bg-[#141311] text-[#FAFAFA]">
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="20" height="20" rx="4" fill="#FAFAFA" />
                <rect x="6" y="6" width="5" height="12" rx="1" fill="#141311" />
                <path d="M13.5 12L18 6H15.2L11.5 11V13L15.2 18H18L13.5 12Z" fill="#C84B1F" />
              </svg>
              <span className="font-display text-lg font-bold tracking-[0.14em] uppercase">
                KOVA
              </span>
            </Link>
            <p className="text-pretty mt-4 max-w-sm text-sm leading-relaxed text-[#A8A29E]">
              {t.footer.tagline}
            </p>
            <p
              data-clarity-mask="true"
              className="mt-4 font-mono text-[11px] leading-relaxed text-[#78716C]"
            >
              {t.footer.demoIdentity}
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#A8A29E] uppercase">
              {t.footer.colShop}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E7E5E4]">
              <li>
                <Link href="/shop" className="transition-colors hover:text-white">
                  {t.nav.shop}
                </Link>
              </li>
              <li>
                <Link href="/shop?category=keyboards" className="transition-colors hover:text-white">
                  {locale === "ro" ? "Tastaturi CNC" : "CNC Keyboards"}
                </Link>
              </li>
              <li>
                <Link href="/shop?category=switches-keycaps" className="transition-colors hover:text-white">
                  {locale === "ro" ? "Switch-uri & Taste" : "Switches & Keycaps"}
                </Link>
              </li>
              <li>
                <Link href="/shop?category=bundles" className="transition-colors hover:text-white">
                  {locale === "ro" ? "Seturi Curate" : "Curated Sets"}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#A8A29E] uppercase">
              {t.footer.colInfo}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E7E5E4]">
              <li>
                <Link href="/story" className="transition-colors hover:text-white">
                  {t.nav.story}
                </Link>
              </li>
              <li>
                <Link href="/#craft-3d" className="transition-colors hover:text-white">
                  {t.nav.craft3d}
                </Link>
              </li>
              <li>
                <Link href="/checkout" className="transition-colors hover:text-white">
                  Checkout (Demo)
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#A8A29E] uppercase">
              {t.footer.colLegal}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E7E5E4]">
              <li>
                <Link href="/legal/terms" className="transition-colors hover:text-white">
                  {locale === "ro" ? "Termeni și condiții (T&C)" : "Terms & Conditions"}
                </Link>
              </li>
              <li>
                <Link href="/legal/privacy" className="transition-colors hover:text-white">
                  {locale === "ro" ? "Confidențialitate (GDPR)" : "Privacy Notice (GDPR)"}
                </Link>
              </li>
              <li>
                <Link href="/legal/cookies" className="transition-colors hover:text-white">
                  {locale === "ro" ? "Cookie-uri & Stocare" : "Cookies & Storage"}
                </Link>
              </li>
              <li>
                <Link href="/legal/accessibility" className="transition-colors hover:text-white">
                  {locale === "ro" ? "Accesibilitate (EAA)" : "Accessibility (EAA)"}
                </Link>
              </li>
              <li>
                <a
                  href="https://reclamatiisal.anpc.ro/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  ANPC · SAL
                </a>
              </li>
              <li>
                <a
                  href="https://consumer-redress.ec.europa.eu/dispute-resolution-bodies"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  {locale === "ro" ? "UE · Litigii ADR" : "EU · ADR Bodies"}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-[#A8A29E] sm:flex-row sm:items-center sm:justify-between">
          <p>{t.footer.rights}</p>
          <p className="font-mono text-[11px] text-[#78716C]">{t.footer.noCookies}</p>
        </div>
      </div>
    </footer>
  );
}
