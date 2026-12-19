"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, Info, Tag } from "lucide-react";
import { ROMANIA_COUNTIES } from "@/data/romania";
import { useCart } from "@/context/CartContext";
import { useLocale } from "@/context/LocaleContext";
import { formatRON, SHIPPING_OPTIONS } from "@/lib/pricing";
import { assetPath } from "@/lib/assets";
import {
  validateCheckoutForm,
  type CheckoutErrors,
  type CheckoutFormValues,
} from "@/lib/validation";
import type { DemoOrder, ShippingMethodId } from "@/types/store";

function generateDemoOrderId(): string {
  const suffix = String(Date.now()).slice(-4);
  return `KOVA-2026-${suffix}`;
}

export function CheckoutClient() {
  const { locale, t } = useLocale();
  const {
    items,
    promoCode,
    applyPromo,
    removePromo,
    getTotalsForShipping,
    clearCart,
    saveDemoOrder,
    isHydrated,
  } = useCart();

  const [shippingMethod, setShippingMethod] = useState<ShippingMethodId>("courier");
  const [promoInput, setPromoInput] = useState("");
  const [promoMsg, setPromoMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [completedOrder, setCompletedOrder] = useState<DemoOrder | null>(null);

  const [values, setValues] = useState<CheckoutFormValues>({
    fullName: "",
    email: "",
    phone: "",
    street: "",
    city: "",
    county: "",
    postalCode: "",
    acceptTerms: false,
    notes: "",
  });
  const [errors, setErrors] = useState<CheckoutErrors>({});

  const totals = getTotalsForShipping(shippingMethod);

  const setField = <K extends keyof CheckoutFormValues>(
    key: K,
    value: CheckoutFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handlePromo = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyPromo(promoInput, locale);
    if (res.ok) {
      setPromoMsg({ type: "ok", text: res.message });
      setPromoInput("");
    } else {
      setPromoMsg({ type: "err", text: res.error });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validateCheckoutForm(values, locale);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const order: DemoOrder = {
      id: generateDemoOrderId(),
      createdAt: new Date().toISOString(),
      customer: {
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        street: values.street.trim(),
        city: values.city.trim(),
        county: values.county,
        postalCode: values.postalCode.trim(),
      },
      shippingMethod,
      items,
      subtotal: totals.subtotal,
      discount: totals.discount,
      promoCode,
      shippingFee: totals.shippingFee,
      total: totals.total,
      notes: values.notes.trim() || undefined,
    };

    saveDemoOrder(order);
    setCompletedOrder(order);
    clearCart();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (completedOrder) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="rounded-2xl border border-black/10 bg-white p-8 sm:p-12">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F0FDF4] text-[#166534]">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <p className="mt-5 font-mono text-[11px] font-medium tracking-[0.14em] text-[#166534] uppercase">
            {t.checkout.successEyebrow}
          </p>
          <h1 className="text-balance mt-2 font-display text-3xl font-semibold text-[#141311]">
            {t.checkout.successTitle}
          </h1>
          <p className="mt-3 text-sm text-[#57534E]">
            {t.checkout.successEmailNote}
          </p>

          <div className="mt-8 rounded-xl border border-black/10 bg-[#F4F2EE] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-3">
              <span className="font-mono text-xs text-[#57534E]">
                {t.checkout.successOrderNo}
              </span>
              <span className="tabular-nums font-mono text-sm font-semibold text-[#141311]">
                {completedOrder.id}
              </span>
            </div>
            <div className="mt-4 space-y-2 text-sm">
              {completedOrder.items.map((item) => (
                <div key={item.key} className="flex justify-between gap-3">
                  <span className="text-[#141311]">
                    {item.name} × {item.quantity}
                  </span>
                  <span className="tabular-nums font-mono text-[#141311]">
                    {formatRON(item.unitPrice * item.quantity, locale)}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex justify-between border-t border-black/10 pt-3 font-semibold text-[#141311]">
              <span>Total (Demo)</span>
              <span className="tabular-nums font-mono">
                {formatRON(completedOrder.total, locale)}
              </span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/shop"
              className="btn-tactile rounded-full bg-[#141311] px-6 py-3 text-sm font-medium text-white hover:bg-[#2A2825]"
            >
              {t.cart.browseShop}
            </Link>
            <Link
              href="/"
              className="btn-tactile rounded-full border border-black/15 px-6 py-3 text-sm font-medium text-[#141311] hover:bg-[#F4F2EE]"
            >
              {t.checkout.backHome}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (isHydrated && items.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="font-display text-2xl font-semibold text-[#141311]">
          {t.checkout.emptyRedirect}
        </h1>
        <Link
          href="/shop"
          className="btn-tactile mt-6 inline-flex h-12 items-center rounded-full bg-[#141311] px-7 text-sm font-medium text-white"
        >
          {t.cart.browseShop}
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
      {/* Explicit Demo Notice Banner */}
      <div className="mb-8 flex items-start gap-3 rounded-xl border border-[#C84B1F]/25 bg-[#FDF1EC] px-4 py-3.5 text-sm text-[#7C2D12]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C84B1F]" />
        <div>
          <p className="font-semibold">{t.checkout.demoBannerTitle}</p>
          <p className="text-xs leading-relaxed opacity-90">
            {t.checkout.demoBannerBody}
          </p>
        </div>
      </div>

      <h1 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#141311] sm:text-4xl">
        {t.checkout.title}
      </h1>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          data-clarity-mask="true"
          className="space-y-8 lg:col-span-7"
        >
          {/* Step 1: Contact */}
          <fieldset className="rounded-2xl border border-black/10 bg-white p-6">
            <legend className="px-1 font-display text-lg font-semibold text-[#141311]">
              {t.checkout.stepContact}
            </legend>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="checkout-fullName" className="mb-1.5 block text-xs font-medium text-[#57534E]">
                  {t.checkout.fullName} *
                </label>
                <input
                  id="checkout-fullName"
                  type="text"
                  value={values.fullName}
                  onChange={(e) => setField("fullName", e.target.value)}
                  aria-invalid={Boolean(errors.fullName)}
                  className="h-11 w-full rounded-lg border border-black/15 bg-[#FAFAFA] px-3.5 text-sm focus:border-[#141311] focus:outline-none"
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-[#B91C1C]">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label htmlFor="checkout-email" className="mb-1.5 block text-xs font-medium text-[#57534E]">
                  {t.checkout.email} *
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  value={values.email}
                  onChange={(e) => setField("email", e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  className="h-11 w-full rounded-lg border border-black/15 bg-[#FAFAFA] px-3.5 text-sm focus:border-[#141311] focus:outline-none"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-[#B91C1C]">{errors.email}</p>
                )}
              </div>

              <div>
                <label htmlFor="checkout-phone" className="mb-1.5 block text-xs font-medium text-[#57534E]">
                  {t.checkout.phone} *
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  placeholder="+40 722 000 000"
                  value={values.phone}
                  onChange={(e) => setField("phone", e.target.value)}
                  aria-invalid={Boolean(errors.phone)}
                  className="h-11 w-full rounded-lg border border-black/15 bg-[#FAFAFA] px-3.5 text-sm focus:border-[#141311] focus:outline-none"
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-[#B91C1C]">{errors.phone}</p>
                )}
              </div>
            </div>
          </fieldset>

          {/* Step 2: Address */}
          <fieldset className="rounded-2xl border border-black/10 bg-white p-6">
            <legend className="px-1 font-display text-lg font-semibold text-[#141311]">
              {t.checkout.stepAddress}
            </legend>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="checkout-street" className="mb-1.5 block text-xs font-medium text-[#57534E]">
                  {t.checkout.street} *
                </label>
                <input
                  id="checkout-street"
                  type="text"
                  value={values.street}
                  onChange={(e) => setField("street", e.target.value)}
                  aria-invalid={Boolean(errors.street)}
                  className="h-11 w-full rounded-lg border border-black/15 bg-[#FAFAFA] px-3.5 text-sm focus:border-[#141311] focus:outline-none"
                />
                {errors.street && (
                  <p className="mt-1 text-xs text-[#B91C1C]">{errors.street}</p>
                )}
              </div>

              <div>
                <label htmlFor="checkout-city" className="mb-1.5 block text-xs font-medium text-[#57534E]">
                  {t.checkout.city} *
                </label>
                <input
                  id="checkout-city"
                  type="text"
                  value={values.city}
                  onChange={(e) => setField("city", e.target.value)}
                  aria-invalid={Boolean(errors.city)}
                  className="h-11 w-full rounded-lg border border-black/15 bg-[#FAFAFA] px-3.5 text-sm focus:border-[#141311] focus:outline-none"
                />
                {errors.city && (
                  <p className="mt-1 text-xs text-[#B91C1C]">{errors.city}</p>
                )}
              </div>

              <div>
                <label htmlFor="checkout-county" className="mb-1.5 block text-xs font-medium text-[#57534E]">
                  {t.checkout.county} *
                </label>
                <select
                  id="checkout-county"
                  value={values.county}
                  onChange={(e) => setField("county", e.target.value)}
                  aria-invalid={Boolean(errors.county)}
                  className="h-11 w-full rounded-lg border border-black/15 bg-[#FAFAFA] px-3 text-sm focus:border-[#141311] focus:outline-none"
                >
                  <option value="">{t.checkout.selectCounty}</option>
                  {ROMANIA_COUNTIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                {errors.county && (
                  <p className="mt-1 text-xs text-[#B91C1C]">{errors.county}</p>
                )}
              </div>

              <div>
                <label htmlFor="checkout-postalCode" className="mb-1.5 block text-xs font-medium text-[#57534E]">
                  {t.checkout.postalCode} *
                </label>
                <input
                  id="checkout-postalCode"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="300001"
                  value={values.postalCode}
                  onChange={(e) => setField("postalCode", e.target.value)}
                  aria-invalid={Boolean(errors.postalCode)}
                  className="tabular-nums h-11 w-full rounded-lg border border-black/15 bg-[#FAFAFA] px-3.5 font-mono text-sm focus:border-[#141311] focus:outline-none"
                />
                {errors.postalCode && (
                  <p className="mt-1 text-xs text-[#B91C1C]">
                    {errors.postalCode}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="checkout-notes" className="mb-1.5 block text-xs font-medium text-[#57534E]">
                  {t.checkout.notes}
                </label>
                <input
                  id="checkout-notes"
                  type="text"
                  value={values.notes}
                  onChange={(e) => setField("notes", e.target.value)}
                  className="h-11 w-full rounded-lg border border-black/15 bg-[#FAFAFA] px-3.5 text-sm focus:border-[#141311] focus:outline-none"
                />
              </div>
            </div>
          </fieldset>

          {/* Step 3: Shipping Method */}
          <fieldset className="rounded-2xl border border-black/10 bg-white p-6">
            <legend className="px-1 font-display text-lg font-semibold text-[#141311]">
              {t.checkout.stepShipping}
            </legend>
            <div className="mt-4 space-y-3">
              {SHIPPING_OPTIONS.map((opt) => {
                const selected = shippingMethod === opt.id;
                const price = totals.qualifiesFreeShipping ? 0 : opt.price;
                return (
                  <label
                    key={opt.id}
                    className={`flex cursor-pointer items-center justify-between gap-4 rounded-xl border p-4 transition-colors ${
                      selected
                        ? "border-[#141311] bg-[#F4F2EE]"
                        : "border-black/12 hover:border-black/30"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="shipping"
                        checked={selected}
                        onChange={() => setShippingMethod(opt.id)}
                        className="accent-[#C84B1F]"
                      />
                      <div>
                        <p className="text-sm font-medium text-[#141311]">
                          {opt.name[locale]}
                        </p>
                        <p className="text-xs text-[#57534E]">
                          {opt.eta[locale]}
                        </p>
                      </div>
                    </div>
                    <span className="tabular-nums font-mono text-xs font-semibold text-[#141311]">
                      {price === 0
                        ? t.cart.shippingFree
                        : formatRON(price, locale)}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          {/* Step 4: Terms & Submit */}
          <div className="rounded-2xl border border-black/10 bg-white p-6">
            <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-[#141311]">
              <input
                type="checkbox"
                checked={values.acceptTerms}
                onChange={(e) => setField("acceptTerms", e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-[#C84B1F]"
              />
              <span>
                {t.checkout.termsLabel}{" "}
                <Link
                  href="/legal/terms"
                  className="underline underline-offset-2 hover:text-[#C84B1F]"
                >
                  {locale === "ro" ? "Termeni" : "Terms"}
                </Link>
                {" · "}
                <Link
                  href="/legal/privacy"
                  className="underline underline-offset-2 hover:text-[#C84B1F]"
                >
                  {locale === "ro" ? "Confidențialitate" : "Privacy"}
                </Link>
              </span>
            </label>
            {errors.acceptTerms && (
              <p className="mt-2 text-xs text-[#B91C1C]">{errors.acceptTerms}</p>
            )}

            <button
              type="submit"
              className="btn-tactile mt-6 h-12 w-full rounded-full bg-[#141311] text-sm font-semibold text-[#FAFAFA] hover:bg-[#2A2825]"
            >
              {t.checkout.placeOrder} · {formatRON(totals.total, locale)}
            </button>
            <p className="mt-3 text-center font-mono text-[11px] text-[#57534E]">
              {locale === "ro"
                ? "Plată unică (simulare demo) — fără abonament, fără reînnoire automată."
                : "One-time order (demo simulation) — no subscription or automatic renewal."}
            </p>
          </div>
        </form>

        {/* Right: Sticky Summary */}
        <aside className="lg:col-span-5">
          <div className="sticky top-24 rounded-2xl border border-black/10 bg-[#F4F2EE] p-6">
            <h2 className="font-display text-lg font-semibold text-[#141311]">
              {t.checkout.summaryTitle}
            </h2>

            <ul className="mt-5 space-y-3 border-b border-black/10 pb-5">
              {items.map((item) => (
                <li key={item.key} className="flex items-center gap-3">
                  <div className="studio-frame relative h-14 w-16 shrink-0 overflow-hidden rounded-lg bg-[#ECEAE4]">
                    <Image
                      src={assetPath(item.image)}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-[#141311]">
                      {item.name}
                    </p>
                    <p className="truncate text-xs text-[#57534E]">
                      × {item.quantity} ·{" "}
                      {item.selectedVariants
                        .map((v) => v.optionLabel[locale])
                        .join(" / ")}
                    </p>
                  </div>
                  <span className="tabular-nums font-mono text-xs font-medium text-[#141311]">
                    {formatRON(item.unitPrice * item.quantity, locale)}
                  </span>
                </li>
              ))}
            </ul>

            <form onSubmit={handlePromo} className="mt-5 flex gap-2">
              <div className="relative flex-1">
                <Tag className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#78716C]" />
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => {
                    setPromoInput(e.target.value);
                    if (promoMsg) setPromoMsg(null);
                  }}
                  placeholder={t.cart.promoPlaceholder}
                  className="h-10 w-full rounded-full border border-black/12 bg-white pr-3 pl-9 font-mono text-xs focus:border-[#141311] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="btn-tactile h-10 rounded-full border border-black/15 bg-white px-4 text-xs font-medium hover:bg-[#ECEAE4]"
              >
                {t.cart.promoApply}
              </button>
            </form>

            {promoMsg && (
              <p
                className={`mt-2 text-xs font-medium ${
                  promoMsg.type === "ok" ? "text-[#166534]" : "text-[#B91C1C]"
                }`}
              >
                {promoMsg.text}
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
                    setPromoMsg(null);
                  }}
                  className="underline"
                >
                  {t.cart.promoRemove}
                </button>
              </div>
            )}

            <dl className="mt-5 space-y-2 border-t border-black/10 pt-4 text-sm">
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
              <div className="flex justify-between border-t border-black/10 pt-3 text-base font-semibold text-[#141311]">
                <dt>{t.cart.total}</dt>
                <dd className="tabular-nums font-mono">
                  {formatRON(totals.total, locale)}
                </dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </div>
  );
}
