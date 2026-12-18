"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { COLLECTIONS } from "@/data/collections";
import { PRODUCTS } from "@/data/products";
import { useLocale } from "@/context/LocaleContext";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import {
  DEFAULT_MAX_PRICE,
  filterAndSortProducts,
  type CatalogFilters,
} from "@/lib/filters";
import { formatRON } from "@/lib/pricing";
import { springs } from "@/lib/motion-tokens";
import type { CategorySlug, FinishId, SortOption, SwitchId } from "@/types/store";
import { ProductCard } from "./ProductCard";
import { SortDropdown } from "@/components/ui/SortDropdown";

const FINISH_OPTIONS: { id: FinishId | "all"; labelRo: string; labelEn: string }[] = [
  { id: "all", labelRo: "Toate", labelEn: "All" },
  { id: "obsidian", labelRo: "Obsidian", labelEn: "Obsidian" },
  { id: "silver", labelRo: "Argintiu Brut", labelEn: "Raw Silver" },
  { id: "copper", labelRo: "Cupru", labelEn: "Copper" },
  { id: "graphite", labelRo: "Grafit", labelEn: "Graphite" },
  { id: "stone", labelRo: "Piatră", labelEn: "Stone" },
];

const SWITCH_OPTIONS: { id: SwitchId | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "linear", label: "Linear" },
  { id: "tactile", label: "Tactile" },
  { id: "silent", label: "Silent" },
];

export function ShopCatalog() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { locale, t } = useLocale();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);

  useFocusTrap(mobileFiltersOpen, drawerRef, () => setMobileFiltersOpen(false));

  const filters: CatalogFilters = useMemo(() => {
    const cat = (searchParams.get("category") ?? "all") as CategorySlug | "all";
    const fin = (searchParams.get("finish") ?? "all") as FinishId | "all";
    const sw = (searchParams.get("switchType") ?? "all") as SwitchId | "all";
    const maxP = Number(searchParams.get("maxPrice")) || DEFAULT_MAX_PRICE;
    const sort = (searchParams.get("sort") ?? "featured") as SortOption;
    return {
      q: searchParams.get("q") ?? "",
      category: cat,
      finish: fin,
      switchType: sw,
      maxPrice: Math.min(DEFAULT_MAX_PRICE, Math.max(150, maxP)),
      inStockOnly: searchParams.get("inStock") === "1",
      sort,
    };
  }, [searchParams]);

  const updateParam = useCallback(
    (updates: Record<string, string | null>) => {
      const next = new URLSearchParams(searchParams.toString());
      Object.entries(updates).forEach(([k, v]) => {
        if (v === null || v === "" || v === "all") {
          next.delete(k);
        } else {
          next.set(k, v);
        }
      });
      const qs = next.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [pathname, router, searchParams]
  );

  const clearAll = useCallback(() => {
    router.replace(pathname, { scroll: false });
  }, [pathname, router]);

  const results = useMemo(
    () => filterAndSortProducts(PRODUCTS, filters, locale),
    [filters, locale]
  );

  const hasActiveFilters =
    filters.q !== "" ||
    filters.category !== "all" ||
    filters.finish !== "all" ||
    filters.switchType !== "all" ||
    filters.maxPrice < DEFAULT_MAX_PRICE ||
    filters.inStockOnly;

  const filterControls = (
    <div className="space-y-6">
      {/* Finish */}
      <div>
        <h3 className="font-mono text-[11px] font-medium tracking-[0.12em] text-[#57534E] uppercase">
          {t.shop.finish}
        </h3>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {FINISH_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => updateParam({ finish: opt.id === "all" ? null : opt.id })}
              className={`btn-tactile rounded-full border px-3 py-1.5 text-xs font-medium ${
                filters.finish === opt.id
                  ? "border-[#141311] bg-[#141311] text-white"
                  : "border-black/12 bg-white text-[#141311] hover:border-black/30"
              }`}
            >
              {locale === "ro" ? opt.labelRo : opt.labelEn}
            </button>
          ))}
        </div>
      </div>

      {/* Switch Type */}
      <div>
        <h3 className="font-mono text-[11px] font-medium tracking-[0.12em] text-[#57534E] uppercase">
          {t.shop.switchType}
        </h3>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {SWITCH_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() =>
                updateParam({ switchType: opt.id === "all" ? null : opt.id })
              }
              className={`btn-tactile rounded-full border px-3 py-1.5 text-xs font-medium ${
                filters.switchType === opt.id
                  ? "border-[#141311] bg-[#141311] text-white"
                  : "border-black/12 bg-white text-[#141311] hover:border-black/30"
              }`}
            >
              {opt.id === "all" ? t.shop.allCategories : opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Max Price */}
      <div>
        <div className="flex items-center justify-between">
          <h3 className="font-mono text-[11px] font-medium tracking-[0.12em] text-[#57534E] uppercase">
            {t.shop.maxPrice}
          </h3>
          <span className="tabular-nums font-mono text-xs font-medium text-[#141311]">
            {formatRON(filters.maxPrice, locale)}
          </span>
        </div>
        <input
          type="range"
          min={200}
          max={DEFAULT_MAX_PRICE}
          step={50}
          value={filters.maxPrice}
          onChange={(e) =>
            updateParam({
              maxPrice:
                Number(e.target.value) >= DEFAULT_MAX_PRICE
                  ? null
                  : e.target.value,
            })
          }
          className="mt-3 w-full accent-[#C84B1F]"
        />
      </div>

      {/* In stock toggle */}
      <label className="flex cursor-pointer items-center gap-2.5 text-sm text-[#141311]">
        <input
          type="checkbox"
          checked={filters.inStockOnly}
          onChange={(e) =>
            updateParam({ inStock: e.target.checked ? "1" : null })
          }
          className="h-4 w-4 rounded accent-[#C84B1F]"
        />
        <span>{t.shop.inStockOnly}</span>
      </label>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={clearAll}
          className="btn-tactile w-full rounded-full border border-black/15 py-2 text-xs font-medium text-[#141311] hover:bg-[#ECEAE4]"
        >
          {t.shop.clearFilters}
        </button>
      )}
    </div>
  );

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      {/* Header */}
      <div className="border-b border-black/10 pb-8">
        <h1 className="font-display text-4xl font-semibold tracking-[-0.03em] text-[#141311] sm:text-5xl">
          {t.shop.title}
        </h1>
        <p className="mt-2 text-sm text-[#57534E] sm:text-base">
          {t.shop.subtitle}
        </p>

        {/* Category Pills */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => updateParam({ category: null })}
            className={`btn-tactile rounded-full px-4 py-2 text-xs font-medium ${
              filters.category === "all"
                ? "bg-[#141311] text-white"
                : "border border-black/12 bg-white text-[#141311] hover:bg-[#ECEAE4]"
            }`}
          >
            {t.shop.allCategories}
          </button>
          {COLLECTIONS.map((c) => (
            <button
              key={c.slug}
              type="button"
              onClick={() => updateParam({ category: c.slug })}
              className={`btn-tactile rounded-full px-4 py-2 text-xs font-medium ${
                filters.category === c.slug
                  ? "bg-[#141311] text-white"
                  : "border border-black/12 bg-white text-[#141311] hover:bg-[#ECEAE4]"
              }`}
            >
              {c.name[locale]}
            </button>
          ))}
        </div>
      </div>

      {/* Toolbar: Search, Sort, Mobile Filter Button, Count */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#78716C]" />
          <input
            type="search"
            value={filters.q}
            onChange={(e) => updateParam({ q: e.target.value })}
            placeholder={t.shop.searchPlaceholder}
            aria-label={t.shop.searchPlaceholder}
            className="h-11 w-full rounded-full border border-black/12 bg-white pr-4 pl-11 text-sm text-[#141311] placeholder:text-[#78716C] focus:border-[#141311] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="tabular-nums font-mono text-xs text-[#57534E]">
            {t.shop.results(results.length, PRODUCTS.length)}
          </span>

          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="btn-tactile inline-flex h-10 items-center gap-2 rounded-full border border-black/15 bg-white px-4 text-xs font-medium text-[#141311] lg:hidden"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>{t.shop.filters}</span>
          </button>

          <SortDropdown<SortOption>
            value={filters.sort}
            label={t.shop.sort}
            onChange={(next) =>
              updateParam({ sort: next === "featured" ? null : next })
            }
            options={[
              { value: "featured", label: t.shop.sortOptions.featured },
              { value: "popular", label: t.shop.sortOptions.popular },
              { value: "newest", label: t.shop.sortOptions.newest },
              { value: "price_asc", label: t.shop.sortOptions.price_asc },
              { value: "price_desc", label: t.shop.sortOptions.price_desc },
            ]}
          />
        </div>
      </div>

      {/* Active filter pills */}
      {hasActiveFilters && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {filters.category !== "all" && (
            <button
              type="button"
              onClick={() => updateParam({ category: null })}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#ECEAE4] px-3 py-1 font-mono text-[11px] text-[#141311]"
            >
              <span>{filters.category}</span>
              <X className="h-3 w-3" />
            </button>
          )}
          {filters.finish !== "all" && (
            <button
              type="button"
              onClick={() => updateParam({ finish: null })}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#ECEAE4] px-3 py-1 font-mono text-[11px] text-[#141311]"
            >
              <span>{filters.finish}</span>
              <X className="h-3 w-3" />
            </button>
          )}
          {filters.switchType !== "all" && (
            <button
              type="button"
              onClick={() => updateParam({ switchType: null })}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#ECEAE4] px-3 py-1 font-mono text-[11px] text-[#141311]"
            >
              <span>{filters.switchType}</span>
              <X className="h-3 w-3" />
            </button>
          )}
          {filters.maxPrice < DEFAULT_MAX_PRICE && (
            <button
              type="button"
              onClick={() => updateParam({ maxPrice: null })}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#ECEAE4] px-3 py-1 font-mono text-[11px] text-[#141311]"
            >
              <span>≤ {formatRON(filters.maxPrice, locale)}</span>
              <X className="h-3 w-3" />
            </button>
          )}
          {filters.inStockOnly && (
            <button
              type="button"
              onClick={() => updateParam({ inStock: null })}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#ECEAE4] px-3 py-1 font-mono text-[11px] text-[#141311]"
            >
              <span>{t.shop.inStockOnly}</span>
              <X className="h-3 w-3" />
            </button>
          )}
          <button
            type="button"
            onClick={clearAll}
            className="text-xs font-medium text-[#A63A14] underline hover:no-underline"
          >
            {t.shop.clearFilters}
          </button>
        </div>
      )}

      {/* Main Grid + Desktop Filter Sidebar */}
      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-24 rounded-2xl border border-black/8 bg-[#F4F2EE] p-6">
            <h2 className="mb-5 font-display text-base font-semibold text-[#141311]">
              {t.shop.filters}
            </h2>
            {filterControls}
          </div>
        </aside>

        <div className="lg:col-span-9">
          {results.length === 0 ? (
            <div className="rounded-2xl border border-black/10 bg-[#F4F2EE] px-6 py-20 text-center">
              <h3 className="font-display text-xl font-semibold text-[#141311]">
                {t.shop.emptyTitle}
              </h3>
              <p className="mt-2 text-sm text-[#57534E]">{t.shop.emptyBody}</p>
              <button
                type="button"
                onClick={clearAll}
                className="btn-tactile mt-6 rounded-full bg-[#141311] px-6 py-3 text-sm font-medium text-white hover:bg-[#2A2825]"
              >
                {t.shop.clearFilters}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="absolute inset-0 bg-black/45 backdrop-blur-[2px]"
            />
            <motion.div
              ref={drawerRef}
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={springs.gentle}
              className="absolute top-0 left-0 flex h-full w-[85%] max-w-xs flex-col bg-[#FAFAFA] p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-black/10 pb-4">
                <h2 className="font-display text-lg font-semibold">{t.shop.filters}</h2>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label={t.nav.close}
                  className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-[#ECEAE4]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-6 flex-1 overflow-y-auto">{filterControls}</div>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="btn-tactile mt-4 h-12 rounded-full bg-[#141311] text-sm font-medium text-white"
              >
                {t.shop.results(results.length, PRODUCTS.length)}
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
