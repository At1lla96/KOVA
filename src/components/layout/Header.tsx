"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Moon, Search, ShoppingBag, Sun, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useLocale } from "@/context/LocaleContext";
import { useTheme } from "@/context/ThemeContext";
import { springs } from "@/lib/motion-tokens";
import { SearchModal } from "./SearchModal";

export function Header() {
  const pathname = usePathname();
  const { locale, toggleLocale, t } = useLocale();
  const { theme, toggleTheme } = useTheme();
  const { totals, openDrawer, isHydrated } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const navLinks = [
    { href: "/shop", label: t.nav.shop, active: pathname.startsWith("/shop") || pathname.startsWith("/product") },
    { href: "/#collections", label: t.nav.collections, active: false },
    { href: "/#craft-3d", label: t.nav.craft3d, active: false },
    { href: "/story", label: t.nav.story, active: pathname === "/story" },
  ];

  const badgeCount = isHydrated ? totals.itemCount : 0;

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-black/8 bg-[#FAFAFA]/88 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
          {/* Left: Brand Lockup */}
          <Link
            href="/"
            className="btn-tactile flex items-center gap-2.5 text-[#141311]"
            aria-label="KOVA Home"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect x="2" y="2" width="20" height="20" rx="4" fill="#141311" />
              <rect x="6" y="6" width="5" height="12" rx="1" fill="#FAFAFA" />
              <path d="M13.5 12L18 6H15.2L11.5 11V13L15.2 18H18L13.5 12Z" fill="#C84B1F" />
            </svg>
            <span className="font-display text-lg font-bold tracking-[0.14em] uppercase">
              KOVA
            </span>
          </Link>

          {/* Center: Floating Frosted Pill Capsule (Pinterest-inspired) */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 rounded-full border border-black/10 bg-[#FFFFFF]/90 p-1 shadow-[0_2px_10px_rgba(20,19,17,0.05)] md:flex"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`btn-tactile rounded-full px-4 py-1.5 font-mono text-[11px] font-medium tracking-[0.1em] uppercase ${
                  link.active
                    ? "bg-[#141311] text-[#FAFAFA]"
                    : "text-[#57534E] hover:bg-[#F4F2EE] hover:text-[#141311]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right: Utilities */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label={t.nav.search}
              className="btn-tactile flex h-10 w-10 items-center justify-center rounded-full text-[#141311] hover:bg-[#ECEAE4]"
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={1.75} />
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "dark"
                  ? locale === "ro"
                    ? "Comută la tema deschisă"
                    : "Switch to light theme"
                  : locale === "ro"
                  ? "Comută la tema întunecată"
                  : "Switch to dark theme"
              }
              aria-pressed={theme === "dark"}
              className="btn-tactile flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white text-[#141311] hover:bg-[#ECEAE4]"
            >
              {theme === "dark" ? (
                <Sun className="h-[17px] w-[17px]" strokeWidth={1.75} />
              ) : (
                <Moon className="h-[17px] w-[17px]" strokeWidth={1.75} />
              )}
            </button>

            <button
              type="button"
              onClick={toggleLocale}
              aria-label="Switch language"
              className="btn-tactile flex h-10 min-w-[44px] items-center justify-center rounded-full border border-black/10 bg-white px-2.5 font-mono text-[11px] font-medium tracking-[0.08em] text-[#141311] uppercase hover:bg-[#F4F2EE]"
            >
              {locale === "ro" ? "RO" : "EN"}
            </button>

            <button
              type="button"
              onClick={openDrawer}
              aria-label={`${t.nav.cart} (${badgeCount})`}
              className="btn-tactile relative flex h-10 items-center gap-2 rounded-full bg-[#141311] px-3.5 text-sm font-medium text-[#FAFAFA] hover:bg-[#2A2825]"
            >
              <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
              <span className="tabular-nums font-mono text-xs">{badgeCount}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={t.nav.menu}
              aria-expanded={mobileOpen}
              className="btn-tactile flex h-10 w-10 items-center justify-center rounded-full text-[#141311] hover:bg-[#ECEAE4] md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={springs.gentle}
              className="absolute top-0 right-0 flex h-full w-[82%] max-w-xs flex-col bg-[#FAFAFA] p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-black/10 pb-4">
                <span className="font-display text-base font-bold tracking-[0.14em] uppercase">
                  KOVA
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label={t.nav.close}
                  className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-[#ECEAE4]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="mt-6 flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-3 py-3 font-display text-xl font-medium text-[#141311] transition-colors hover:bg-[#ECEAE4]"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-auto space-y-2 border-t border-black/10 pt-4">
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-black/15 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.12em]"
                >
                  {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                  <span>{theme === "dark" ? "Light Theme" : "Dark Theme"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    toggleLocale();
                    setMobileOpen(false);
                  }}
                  className="w-full rounded-full border border-black/15 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.12em]"
                >
                  {locale === "ro" ? "Switch to English (EN)" : "Comută în Română (RO)"}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
