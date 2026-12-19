"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useLocale } from "@/context/LocaleContext";
import { formatRON } from "@/lib/pricing";
import { assetPath } from "@/lib/assets";
import { mechAudio } from "@/three/audio";
import type { Product } from "@/types/store";

const FINISH_DOTS: Record<string, string> = {
  obsidian: "#1C1B19",
  silver: "#C5C8CC",
  copper: "#A84A24",
  graphite: "#3D3F42",
  stone: "#DCD7CE",
};

export function ProductCard({ product }: { product: Product }) {
  const { locale, t } = useLocale();
  const { addItem } = useCart();

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    mechAudio.playKeystroke("linear");
    addItem(product, undefined, 1, { openCart: true, locale });
  };

  return (
    <article className="group flex flex-col">
      <Link
        href={`/product/${product.slug}`}
        className="studio-frame relative block aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#ECEAE4]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetPath(product.images[0])}
          alt={product.name}
          width={1152}
          height={864}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />

        {product.badge && (
          <span className="absolute top-3 left-3 rounded-full bg-[#141311]/90 px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.08em] text-[#FAFAFA] uppercase">
            {product.badge[locale]}
          </span>
        )}

        <button
          type="button"
          onClick={handleQuickAdd}
          aria-label={`${t.common.quickAdd} ${product.name}`}
          className="btn-tactile absolute right-3 bottom-3 inline-flex h-10 items-center gap-1.5 rounded-full border border-black/10 bg-[#FFFFFF]/95 px-3.5 text-xs font-medium text-[#141311] shadow-sm backdrop-blur-sm hover:bg-[#141311] hover:text-white"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>{t.common.quickAdd}</span>
        </button>
      </Link>

      <div className="mt-3.5 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <Link
            href={`/product/${product.slug}`}
            className="font-display text-base font-semibold text-[#141311] hover:underline"
          >
            {product.name}
          </Link>
          <p className="mt-0.5 truncate text-xs text-[#57534E]">
            {product.tagline[locale]}
          </p>
        </div>

        <div className="shrink-0 text-right">
          <p className="tabular-nums font-mono text-sm font-medium text-[#141311]">
            {formatRON(product.basePrice, locale)}
          </p>
          {product.compareAtPrice && (
            <p className="tabular-nums font-mono text-[11px] text-[#78716C] line-through">
              {formatRON(product.compareAtPrice, locale)}
            </p>
          )}
        </div>
      </div>

      <div className="mt-2.5 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          {product.finishes.map((fin) => (
            <span
              key={fin}
              title={fin}
              className="h-3 w-3 rounded-full border border-black/15"
              style={{ backgroundColor: FINISH_DOTS[fin] ?? "#1C1B19" }}
            />
          ))}
        </div>

        <span
          className={`font-mono text-[10px] tracking-[0.06em] uppercase ${
            product.stock === "low_stock"
              ? "text-[#9A3412]"
              : "text-[#57534E]"
          }`}
        >
          {product.stock === "low_stock"
            ? locale === "ro"
              ? "Stoc limitat"
              : "Low stock"
            : locale === "ro"
            ? "În stoc"
            : "In stock"}
        </span>
      </div>
    </article>
  );
}
