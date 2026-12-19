"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, Check, Minus, Plus, ShieldCheck, Truck } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useLocale } from "@/context/LocaleContext";
import {
  calculateUnitPrice,
  formatRON,
  getDefaultVariants,
  resolveProductImageIndex,
} from "@/lib/pricing";
import { mechAudio } from "@/three/audio";
import { assetPath } from "@/lib/assets";
import type { Product, SelectedVariants } from "@/types/store";
import { ProductCard } from "./ProductCard";

export function ProductDetailClient({ product }: { product: Product }) {
  const { locale, t } = useLocale();
  const { addItem } = useCart();

  const [selected, setSelected] = useState<SelectedVariants>(() =>
    getDefaultVariants(product)
  );
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [qty, setQty] = useState(1);

  const unitPrice = useMemo(
    () => calculateUnitPrice(product, selected),
    [product, selected]
  );

  const recommended = useMemo(
    () =>
      product.recommendedSlugs
        .map((s) => PRODUCTS.find((p) => p.slug === s))
        .filter((p): p is Product => Boolean(p)),
    [product.recommendedSlugs]
  );

  const related = useMemo(
    () =>
      PRODUCTS.filter(
        (p) => p.id !== product.id && p.category === product.category
      ).slice(0, 3),
    [product]
  );

  const handleSelectVariant = (
    groupKey: string,
    optionId: string,
    imageIndex?: number,
    switchId?: string
  ) => {
    const next = { ...selected, [groupKey]: optionId };
    setSelected(next);
    if (typeof imageIndex === "number" && product.images[imageIndex]) {
      setActiveImgIdx(imageIndex);
    } else {
      setActiveImgIdx(resolveProductImageIndex(product, next));
    }
    if (switchId === "linear" || switchId === "tactile" || switchId === "silent") {
      mechAudio.playKeystroke(switchId);
    } else {
      mechAudio.playEncoderTick();
    }
  };

  const handleAddToCart = () => {
    mechAudio.playKeystroke("linear");
    addItem(product, selected, qty, { openCart: true, locale });
  };

  const stockLabel =
    product.stock === "in_stock"
      ? t.pdp.inStock
      : product.stock === "low_stock"
      ? t.pdp.lowStock
      : t.pdp.madeToOrder;

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
      <Link
        href="/shop"
        className="btn-tactile inline-flex items-center gap-2 font-mono text-xs tracking-[0.08em] text-[#57534E] uppercase hover:text-[#141311]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>{t.pdp.backToShop}</span>
      </Link>

      {/* Main Split */}
      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left: Gallery */}
        <div className="lg:col-span-7">
          <div className="studio-frame relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#ECEAE4]">
            <Image
              src={assetPath(product.images[activeImgIdx] ?? product.images[0])}
              alt={product.name}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
          </div>

          {product.images.length > 1 && (
            <div className="mt-3 grid grid-cols-4 gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setActiveImgIdx(idx)}
                  aria-label={`View image ${idx + 1}`}
                  className={`studio-frame relative aspect-[4/3] overflow-hidden rounded-xl bg-[#ECEAE4] transition-opacity ${
                    activeImgIdx === idx
                      ? "ring-2 ring-[#141311] ring-offset-2"
                      : "opacity-70 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={assetPath(img)}
                    alt={`${product.name} angle ${idx + 1}`}
                    fill
                    className="object-cover"
                    sizes="160px"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Configurator & Buy Box */}
        <div className="flex flex-col lg:col-span-5">
          {product.badge && (
            <span className="w-fit rounded-full bg-[#FDF1EC] px-3 py-1 font-mono text-[10px] font-medium tracking-[0.1em] text-[#A63A14] uppercase">
              {product.badge[locale]}
            </span>
          )}

          <h1 className="mt-3 font-display text-3xl font-semibold tracking-[-0.025em] text-[#141311] sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-1.5 text-sm text-[#57534E]">
            {product.tagline[locale]}
          </p>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="tabular-nums font-display text-3xl font-semibold text-[#141311]">
              {formatRON(unitPrice, locale)}
            </span>
            {product.compareAtPrice && (
              <span className="tabular-nums font-mono text-sm text-[#78716C] line-through">
                {formatRON(product.compareAtPrice, locale)}
              </span>
            )}
          </div>

          <p className="mt-2 inline-flex items-center gap-2 font-mono text-xs text-[#166534]">
            <span className="h-2 w-2 rounded-full bg-[#166534]" />
            <span>{stockLabel}</span>
          </p>

          <p className="text-pretty mt-5 text-[15px] leading-relaxed text-[#57534E]">
            {product.shortDescription[locale]}
          </p>

          {/* Variant Groups */}
          <div className="mt-7 space-y-6 border-y border-black/10 py-6">
            {product.variants.map((group) => (
              <div key={group.key}>
                <div className="flex items-center justify-between">
                  <h2 className="font-mono text-[11px] font-medium tracking-[0.12em] text-[#57534E] uppercase">
                    {group.label[locale]}
                  </h2>
                  <span className="text-xs font-medium text-[#141311]">
                    {
                      group.options.find((o) => o.id === selected[group.key])
                        ?.label[locale]
                    }
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {group.options.map((opt) => {
                    const isSelected = selected[group.key] === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          handleSelectVariant(
                            group.key,
                            opt.id,
                            opt.imageIndex,
                            opt.switchId
                          )
                        }
                        aria-pressed={isSelected}
                        className={`btn-tactile inline-flex h-11 items-center gap-2 rounded-full border px-4 text-xs font-medium ${
                          isSelected
                            ? "border-[#141311] bg-[#141311] text-white"
                            : "border-black/12 bg-white text-[#141311] hover:border-black/35"
                        }`}
                      >
                        {opt.swatchHex && (
                          <span
                            className="h-3.5 w-3.5 rounded-full border border-black/20"
                            style={{ backgroundColor: opt.swatchHex }}
                          />
                        )}
                        <span>{opt.label[locale]}</span>
                        {opt.priceDelta !== 0 && (
                          <span className="tabular-nums font-mono text-[10px] opacity-75">
                            {opt.priceDelta > 0
                              ? `+${formatRON(opt.priceDelta, locale)}`
                              : `−${formatRON(Math.abs(opt.priceDelta), locale)}`}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Quantity + Add to Cart */}
          <div className="mt-6 flex items-center gap-3">
            <div className="flex h-12 items-center rounded-full border border-black/15 bg-white">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="flex h-12 w-11 items-center justify-center rounded-full text-[#141311] hover:bg-[#F4F2EE]"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="tabular-nums min-w-[28px] text-center font-mono text-sm font-medium">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(10, q + 1))}
                aria-label="Increase quantity"
                className="flex h-12 w-11 items-center justify-center rounded-full text-[#141311] hover:bg-[#F4F2EE]"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              className="btn-tactile flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#141311] px-6 text-sm font-medium text-[#FAFAFA] hover:bg-[#2A2825]"
            >
              <span>{t.pdp.addToCart}</span>
              <span className="tabular-nums font-mono text-xs opacity-80">
                · {formatRON(unitPrice * qty, locale)}
              </span>
            </button>
          </div>

          {/* Trust & Delivery */}
          <div className="mt-6 space-y-2.5 rounded-xl border border-black/8 bg-[#F4F2EE] p-4 text-xs text-[#57534E]">
            <div className="flex items-center gap-2.5">
              <Truck className="h-4 w-4 shrink-0 text-[#141311]" />
              <span>{t.pdp.shippingInfo}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#141311]" />
              <span>
                {locale === "ro"
                  ? "Piese de schimb modulare și suport direct din atelier."
                  : "Modular replacement parts and direct studio support."}
              </span>
            </div>
          </div>

          {/* In the box */}
          <div className="mt-6">
            <h3 className="font-mono text-[11px] font-medium tracking-[0.12em] text-[#57534E] uppercase">
              {t.pdp.boxTitle}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#141311]">
              {product.boxIncludes.map((item, i) => (
                <li key={i} className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#C84B1F]" />
                  <span>{item[locale]}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Full Description & Specs */}
      <div className="mt-20 grid grid-cols-1 gap-10 border-t border-black/10 pt-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 className="font-display text-2xl font-semibold text-[#141311]">
            {locale === "ro" ? "Detalii produs" : "About this instrument"}
          </h2>
          <p className="text-pretty mt-4 max-w-xl text-[15px] leading-relaxed text-[#57534E]">
            {product.description[locale]}
          </p>
        </div>
        <div className="lg:col-span-6">
          <h2 className="font-display text-2xl font-semibold text-[#141311]">
            {t.pdp.specsTitle}
          </h2>
          <dl className="mt-4 divide-y divide-black/10 rounded-xl border border-black/10 bg-white">
            {product.specs.map((spec, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between gap-4 px-5 py-3 text-sm"
              >
                <dt className="text-[#57534E]">{spec.label[locale]}</dt>
                <dd className="tabular-nums text-right font-mono text-xs font-medium text-[#141311]">
                  {spec.value[locale]}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Recommended Pairings */}
      {recommended.length > 0 && (
        <section className="mt-20 border-t border-black/10 pt-14">
          <h2 className="font-display text-2xl font-semibold text-[#141311]">
            {t.pdp.recommendedTitle}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recommended.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-20 border-t border-black/10 pt-14">
          <h2 className="font-display text-2xl font-semibold text-[#141311]">
            {t.pdp.relatedTitle}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
