"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus, ShoppingBag, Tag, Trash2, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useLocale } from "@/context/LocaleContext";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { formatRON } from "@/lib/pricing";
import { assetPath } from "@/lib/assets";
import { springs } from "@/lib/motion-tokens";

export function CartDrawer() {
  const { locale, t } = useLocale();
  const {
    items,
    promoCode,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    applyPromo,
    removePromo,
    totals,
  } = useCart();

  const drawerRef = useRef<HTMLDivElement>(null);
  const [codeInput, setCodeInput] = useState("");
  const [promoFeedback, setPromoFeedback] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);

  useFocusTrap(isDrawerOpen, drawerRef, closeDrawer);

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyPromo(codeInput, locale);
    if (res.ok) {
      setPromoFeedback({ type: "ok", text: res.message });
      setCodeInput("");
    } else {
      setPromoFeedback({ type: "err", text: res.error });
    }
  };

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={t.cart.title}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDrawer}
            className="absolute inset-0 bg-black/45 backdrop-blur-[2px]"
          />

          <motion.aside
            ref={drawerRef}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={springs.gentle}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FAFAFA] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-black/10 px-6 py-4">
              <div className="flex items-center gap-2.5">
                <h2 className="font-display text-lg font-semibold text-[#141311]">
                  {t.cart.title}
                </h2>
                <span className="tabular-nums rounded-full bg-[#ECEAE4] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#141311]">
                  {totals.itemCount}
                </span>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label={t.nav.close}
                className="btn-tactile flex h-10 w-10 items-center justify-center rounded-full text-[#141311] hover:bg-[#ECEAE4]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Free shipping progress */}
            {items.length > 0 && (
              <div className="border-b border-black/8 bg-[#F4F2EE] px-6 py-3">
                <p className="text-xs font-medium text-[#141311]">
                  {totals.qualifiesFreeShipping
                    ? t.cart.freeShippingUnlocked
                    : t.cart.freeShippingRemaining(
                        formatRON(totals.remainingForFreeShipping, locale)
                      )}
                </p>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-black/10">
                  <motion.div
                    initial={false}
                    animate={{ scaleX: totals.freeShippingProgress / 100 }}
                    transition={springs.snappy}
                    className="h-full origin-left rounded-full bg-[#C84B1F]"
                  />
                </div>
              </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#ECEAE4] text-[#57534E]">
                    <ShoppingBag className="h-6 w-6" strokeWidth={1.5} />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-medium text-[#141311]">
                    {t.cart.emptyTitle}
                  </h3>
                  <p className="mt-1 max-w-xs text-sm text-[#57534E]">
                    {t.cart.emptyBody}
                  </p>
                  <Link
                    href="/shop"
                    onClick={closeDrawer}
                    className="btn-tactile mt-6 rounded-full bg-[#141311] px-6 py-3 text-sm font-medium text-[#FAFAFA] hover:bg-[#2A2825]"
                  >
                    {t.cart.browseShop}
                  </Link>
                </div>
              ) : (
                <ul className="space-y-4">
                  <AnimatePresence mode="popLayout">
                    {items.map((item) => (
                      <motion.li
                        key={item.key}
                        layout
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 24 }}
                        transition={springs.snappy}
                        className="flex gap-4 rounded-xl border border-black/8 bg-white p-3"
                      >
                        <Link
                          href={`/product/${item.slug}`}
                          onClick={closeDrawer}
                          className="studio-frame relative h-20 w-24 shrink-0 overflow-hidden rounded-lg bg-[#ECEAE4]"
                        >
                          <Image
                            src={assetPath(item.image)}
                            alt={item.name}
                            fill
                            className="object-cover"
                            sizes="96px"
                          />
                        </Link>
                        <div className="flex min-w-0 flex-1 flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <Link
                                href={`/product/${item.slug}`}
                                onClick={closeDrawer}
                                className="truncate font-display text-sm font-semibold text-[#141311] hover:underline"
                              >
                                {item.name}
                              </Link>
                              <button
                                type="button"
                                onClick={() => removeItem(item.key)}
                                aria-label={`${t.cart.removeItem} ${item.name}`}
                                className="rounded p-1 text-[#78716C] transition-colors hover:text-[#B91C1C]"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            <p className="mt-0.5 truncate text-xs text-[#57534E]">
                              {item.selectedVariants
                                .map((v) => v.optionLabel[locale])
                                .join(" · ")}
                            </p>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="flex items-center rounded-full border border-black/12 bg-[#FAFAFA]">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(item.key, item.quantity - 1)
                                }
                                aria-label="Decrease quantity"
                                className="flex h-8 w-8 items-center justify-center rounded-full text-[#141311] hover:bg-[#ECEAE4]"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="tabular-nums min-w-[24px] text-center font-mono text-xs font-medium">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(item.key, item.quantity + 1)
                                }
                                aria-label="Increase quantity"
                                className="flex h-8 w-8 items-center justify-center rounded-full text-[#141311] hover:bg-[#ECEAE4]"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <span className="tabular-nums font-mono text-sm font-medium text-[#141311]">
                              {formatRON(item.unitPrice * item.quantity, locale)}
                            </span>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {/* Footer / Totals / Promo */}
            {items.length > 0 && (
              <div className="border-t border-black/10 bg-white px-6 py-5">
                <form onSubmit={handlePromoSubmit} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#78716C]" />
                    <input
                      type="text"
                      value={codeInput}
                      onChange={(e) => {
                        setCodeInput(e.target.value);
                        if (promoFeedback) setPromoFeedback(null);
                      }}
                      placeholder={t.cart.promoPlaceholder}
                      className="h-10 w-full rounded-full border border-black/12 bg-[#FAFAFA] pr-3 pl-9 font-mono text-xs text-[#141311] placeholder:text-[#78716C] focus:border-[#141311] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn-tactile h-10 rounded-full border border-black/15 px-4 text-xs font-medium text-[#141311] hover:bg-[#F4F2EE]"
                  >
                    {t.cart.promoApply}
                  </button>
                </form>

                {promoFeedback && (
                  <p
                    className={`mt-2 text-xs font-medium ${
                      promoFeedback.type === "ok"
                        ? "text-[#166534]"
                        : "text-[#B91C1C]"
                    }`}
                  >
                    {promoFeedback.text}
                  </p>
                )}

                {promoCode && totals.appliedPromo && (
                  <div className="mt-2 flex items-center justify-between rounded-lg bg-[#FDF1EC] px-3 py-1.5 text-xs text-[#A63A14]">
                    <span className="font-mono font-medium">
                      {promoCode} (−{totals.appliedPromo.percentOff}%)
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        removePromo();
                        setPromoFeedback(null);
                      }}
                      className="underline hover:no-underline"
                    >
                      {t.cart.promoRemove}
                    </button>
                  </div>
                )}

                <dl className="mt-4 space-y-2 border-t border-black/8 pt-4 text-sm">
                  <div className="flex justify-between text-[#57534E]">
                    <dt>{t.cart.subtotal}</dt>
                    <dd className="tabular-nums font-mono text-[#141311]">
                      {formatRON(totals.subtotal, locale)}
                    </dd>
                  </div>
                  {totals.discount > 0 && (
                    <div className="flex justify-between text-[#A63A14]">
                      <dt>{t.cart.discount}</dt>
                      <dd className="tabular-nums font-mono">
                        −{formatRON(totals.discount, locale)}
                      </dd>
                    </div>
                  )}
                  <div className="flex justify-between text-[#57534E]">
                    <dt>{t.cart.shipping}</dt>
                    <dd className="tabular-nums font-mono text-[#141311]">
                      {totals.shippingFee === 0
                        ? t.cart.shippingFree
                        : formatRON(totals.shippingFee, locale)}
                    </dd>
                  </div>
                  <div className="flex justify-between border-t border-black/8 pt-2 text-base font-semibold text-[#141311]">
                    <dt>{t.cart.total}</dt>
                    <dd className="tabular-nums font-mono">
                      {formatRON(totals.total, locale)}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 flex flex-col gap-2">
                  <Link
                    href="/checkout"
                    onClick={closeDrawer}
                    className="btn-tactile flex h-12 items-center justify-center rounded-full bg-[#141311] text-sm font-medium text-[#FAFAFA] hover:bg-[#2A2825]"
                  >
                    {t.cart.checkout}
                  </Link>
                  <button
                    type="button"
                    onClick={closeDrawer}
                    className="btn-tactile h-10 rounded-full text-xs font-medium text-[#57534E] hover:bg-[#F4F2EE] hover:text-[#141311]"
                  >
                    {t.cart.continueShopping}
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
