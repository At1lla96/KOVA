"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Search, X } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { useLocale } from "@/context/LocaleContext";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { formatRON } from "@/lib/pricing";
import { assetPath } from "@/lib/assets";
import { springs } from "@/lib/motion-tokens";

export function SearchModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { locale, t } = useLocale();
  const [query, setQuery] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);

  useFocusTrap(open, panelRef, onClose);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter((p) => {
      const text = `${p.name} ${p.tagline[locale]} ${p.shortDescription[locale]} ${p.finishes.join(" ")}`.toLowerCase();
      return text.includes(q);
    });
  }, [query, locale]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-20 sm:pt-28"
          role="dialog"
          aria-modal="true"
          aria-label={t.nav.search}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/45 backdrop-blur-[2px]"
          />
          <motion.div
            ref={panelRef}
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={springs.snappy}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-black/10 bg-[#FFFFFF] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-black/10 px-4 py-3.5">
              <Search className="h-4 w-4 text-[#78716C]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.shop.searchPlaceholder}
                className="flex-1 bg-transparent text-sm text-[#141311] placeholder:text-[#78716C] focus:outline-none"
                autoFocus
              />
              <button
                type="button"
                onClick={onClose}
                aria-label={t.nav.close}
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#57534E] hover:bg-[#F4F2EE]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2">
              {results.length === 0 ? (
                <p className="px-4 py-8 text-center text-sm text-[#57534E]">
                  {t.shop.emptyTitle}
                </p>
              ) : (
                <ul className="space-y-1">
                  {results.map((product) => (
                    <li key={product.id}>
                      <Link
                        href={`/product/${product.slug}`}
                        onClick={onClose}
                        className="flex items-center gap-3.5 rounded-xl p-2 transition-colors hover:bg-[#F4F2EE]"
                      >
                        <div className="relative h-14 w-16 shrink-0 overflow-hidden rounded-lg bg-[#ECEAE4]">
                          <Image
                            src={assetPath(product.images[0])}
                            alt={product.name}
                            fill
                            className="object-cover"
                            sizes="64px"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-medium text-[#141311]">
                            {product.name}
                          </p>
                          <p className="truncate text-xs text-[#57534E]">
                            {product.tagline[locale]}
                          </p>
                        </div>
                        <span className="tabular-nums font-mono text-xs font-medium text-[#141311]">
                          {formatRON(product.basePrice, locale)}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#78716C]" />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
