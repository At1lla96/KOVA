import type {
  CartItem,
  Locale,
  Product,
  PromoRule,
  SelectedVariants,
  ShippingMethodId,
  ShippingOption,
} from "@/types/store";

export const FREE_SHIPPING_THRESHOLD = 800; // RON
export const RON_PER_USD = 4.6;

export const PROMO_RULES: PromoRule[] = [
  {
    code: "WELCOME10",
    percentOff: 10,
    minSubtotal: 0,
    description: {
      ro: "10% reducere la prima comandă (cod demo).",
      en: "10% off your first order (demo code).",
    },
  },
  {
    code: "DESK15",
    percentOff: 15,
    minSubtotal: 500,
    description: {
      ro: "15% reducere pentru comenzi de minimum 500 lei (cod demo).",
      en: "15% off orders over $109 (demo code).",
    },
  },
];

export const SHIPPING_OPTIONS: ShippingOption[] = [
  {
    id: "courier",
    name: {
      ro: "Curier Rapid (FAN / Sameday)",
      en: "Express Courier (24–48h)",
    },
    eta: {
      ro: "Livrare în 1–2 zile lucrătoare",
      en: "Delivery in 1–2 business days",
    },
    price: 25,
  },
  {
    id: "easybox",
    name: {
      ro: "Locker easyBox",
      en: "easyBox Locker",
    },
    eta: {
      ro: "Ridicare 24/7 în 1–2 zile lucrătoare",
      en: "24/7 pickup in 1–2 business days",
    },
    price: 15,
  },
];

export function formatRON(amount: number, locale: Locale = "ro"): string {
  if (locale === "en") {
    const usd = Math.round(amount / RON_PER_USD);
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(usd);
  }
  const safe = Math.round(amount);
  const formatted = new Intl.NumberFormat("ro-RO", {
    maximumFractionDigits: 0,
  }).format(safe);
  return `${formatted} lei`;
}

export function getDefaultVariants(product: Product): SelectedVariants {
  const defaults: SelectedVariants = {};
  for (const group of product.variants) {
    if (group.options.length > 0) {
      defaults[group.key] = group.options[0].id;
    }
  }
  return defaults;
}

export function calculateUnitPrice(
  product: Product,
  selected: SelectedVariants
): number {
  let price = product.basePrice;
  for (const group of product.variants) {
    const optId = selected[group.key] ?? group.options[0]?.id;
    const option = group.options.find((o) => o.id === optId);
    if (option) {
      price += option.priceDelta;
    }
  }
  return Math.max(0, price);
}

export function buildCartItemKey(
  productId: string,
  selected: SelectedVariants
): string {
  const entries = Object.keys(selected)
    .sort()
    .map((k) => `${k}:${selected[k]}`);
  return `${productId}__${entries.join("|")}`;
}

export function resolveSelectedVariantDetails(
  product: Product,
  selected: SelectedVariants
): CartItem["selectedVariants"] {
  return product.variants.map((group) => {
    const optId = selected[group.key] ?? group.options[0]?.id;
    const option =
      group.options.find((o) => o.id === optId) ?? group.options[0];
    return {
      groupKey: group.key,
      groupLabel: group.label,
      optionId: option.id,
      optionLabel: option.label,
      swatchHex: option.swatchHex,
    };
  });
}

export function resolveProductImageIndex(
  product: Product,
  selected: SelectedVariants
): number {
  for (const group of product.variants) {
    const optId = selected[group.key];
    const option = group.options.find((o) => o.id === optId);
    if (option && typeof option.imageIndex === "number") {
      return Math.min(option.imageIndex, Math.max(0, product.images.length - 1));
    }
  }
  return 0;
}

export function validatePromoCode(
  rawCode: string,
  subtotal: number,
  currentCode: string | null,
  locale: Locale
): { ok: true; rule: PromoRule } | { ok: false; error: string } {
  const normalized = rawCode.trim().toUpperCase();
  if (!normalized) {
    return {
      ok: false,
      error:
        locale === "ro"
          ? "Introdu un cod promoțional."
          : "Enter a promo code.",
    };
  }
  if (currentCode && currentCode.toUpperCase() === normalized) {
    return {
      ok: false,
      error:
        locale === "ro"
          ? `Codul ${normalized} este deja aplicat.`
          : `Code ${normalized} is already applied.`,
    };
  }
  const rule = PROMO_RULES.find((r) => r.code === normalized);
  if (!rule) {
    return {
      ok: false,
      error:
        locale === "ro"
          ? "Cod invalid. Încearcă WELCOME10 sau DESK15."
          : "Invalid code. Try WELCOME10 or DESK15.",
    };
  }
  if (subtotal < rule.minSubtotal) {
    return {
      ok: false,
      error:
        locale === "ro"
          ? `Codul ${rule.code} necesită o comandă de minimum ${formatRON(rule.minSubtotal, "ro")}.`
          : `Code ${rule.code} requires a minimum order of ${formatRON(rule.minSubtotal, "en")}.`,
    };
  }
  return { ok: true, rule };
}

export function calculateTotals(
  items: CartItem[],
  promoCode: string | null,
  shippingMethod: ShippingMethodId = "courier"
) {
  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = items.reduce(
    (acc, item) => acc + item.unitPrice * item.quantity,
    0
  );

  const activeRule = promoCode
    ? PROMO_RULES.find(
        (r) =>
          r.code.toUpperCase() === promoCode.toUpperCase() &&
          subtotal >= r.minSubtotal
      ) ?? null
    : null;

  const discount = activeRule
    ? Math.round((subtotal * activeRule.percentOff) / 100)
    : 0;

  const afterDiscount = Math.max(0, subtotal - discount);
  const qualifiesFreeShipping =
    subtotal >= FREE_SHIPPING_THRESHOLD || items.length === 0;
  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - subtotal
  );

  const option =
    SHIPPING_OPTIONS.find((s) => s.id === shippingMethod) ??
    SHIPPING_OPTIONS[0];
  const shippingFee = qualifiesFreeShipping ? 0 : option.price;
  const total = afterDiscount + shippingFee;

  return {
    itemCount,
    subtotal,
    discount,
    appliedPromo: activeRule,
    shippingFee,
    qualifiesFreeShipping,
    remainingForFreeShipping,
    freeShippingProgress: Math.min(
      100,
      Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100)
    ),
    total,
  };
}
