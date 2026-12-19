"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  buildCartItemKey,
  calculateTotals,
  calculateUnitPrice,
  getDefaultVariants,
  resolveProductImageIndex,
  resolveSelectedVariantDetails,
  validatePromoCode,
} from "@/lib/pricing";
import type {
  CartItem,
  DemoOrder,
  Locale,
  Product,
  SelectedVariants,
  ShippingMethodId,
} from "@/types/store";

const CART_KEY = "kova-cart-v1";
const ORDERS_KEY = "kova-orders-v1";

type PersistedCart = {
  items: CartItem[];
  promoCode: string | null;
};

type CartContextValue = {
  items: CartItem[];
  promoCode: string | null;
  isDrawerOpen: boolean;
  isHydrated: boolean;
  lastToast: string | null;
  openDrawer: () => void;
  closeDrawer: () => void;
  clearToast: () => void;
  addItem: (
    product: Product,
    selectedVariants?: SelectedVariants,
    quantity?: number,
    options?: { openCart?: boolean; locale?: Locale }
  ) => void;
  updateQuantity: (itemKey: string, nextQty: number) => void;
  removeItem: (itemKey: string) => void;
  clearCart: () => void;
  applyPromo: (
    code: string,
    locale: Locale
  ) => { ok: true; message: string } | { ok: false; error: string };
  removePromo: () => void;
  totals: ReturnType<typeof calculateTotals>;
  getTotalsForShipping: (method: ShippingMethodId) => ReturnType<typeof calculateTotals>;
  saveDemoOrder: (order: DemoOrder) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

function sanitizeHydratedCartItem(raw: unknown): CartItem | null {
  if (!raw || typeof raw !== "object") return null;
  const obj = raw as Record<string, unknown>;
  if (
    typeof obj.key !== "string" ||
    typeof obj.productId !== "string" ||
    typeof obj.slug !== "string" ||
    typeof obj.name !== "string" ||
    typeof obj.image !== "string" ||
    !obj.image.startsWith("/images/") ||
    typeof obj.unitPrice !== "number" ||
    !Number.isFinite(obj.unitPrice) ||
    obj.unitPrice <= 0 ||
    obj.unitPrice > 100000 ||
    typeof obj.quantity !== "number" ||
    !Number.isInteger(obj.quantity)
  ) {
    return null;
  }

  const quantity = Math.min(20, Math.max(1, obj.quantity));
  const selectedVariants = Array.isArray(obj.selectedVariants)
    ? obj.selectedVariants.filter((v): v is CartItem["selectedVariants"][number] => {
        if (!v || typeof v !== "object") return false;
        const vr = v as Record<string, unknown>;
        return (
          typeof vr.groupKey === "string" &&
          typeof vr.optionId === "string" &&
          typeof vr.groupLabel === "object" &&
          vr.groupLabel !== null &&
          typeof vr.optionLabel === "object" &&
          vr.optionLabel !== null
        );
      })
    : [];

  return {
    key: obj.key.slice(0, 160),
    productId: obj.productId.slice(0, 80),
    slug: obj.slug.slice(0, 80),
    name: obj.name.slice(0, 120),
    image: obj.image.slice(0, 200),
    unitPrice: obj.unitPrice,
    quantity,
    selectedVariants,
  };
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [promoCode, setPromoCode] = useState<string | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);
  const [lastToast, setLastToast] = useState<string | null>(null);

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const raw = window.localStorage.getItem(CART_KEY);
        if (raw && raw.length <= 65536) {
          const parsed = JSON.parse(raw) as Partial<PersistedCart>;
          if (Array.isArray(parsed.items)) {
            const safeItems = parsed.items
              .slice(0, 50)
              .map(sanitizeHydratedCartItem)
              .filter((x): x is CartItem => x !== null);
            setItems(safeItems);
          }
          if (
            typeof parsed.promoCode === "string" &&
            /^[A-Z0-9_-]{2,24}$/i.test(parsed.promoCode)
          ) {
            setPromoCode(parsed.promoCode.toUpperCase());
          } else if (parsed.promoCode === null) {
            setPromoCode(null);
          }
        }
      } catch {
        // ignore corrupted storage
      } finally {
        setIsHydrated(true);
      }
    });
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      const payload: PersistedCart = { items, promoCode };
      window.localStorage.setItem(CART_KEY, JSON.stringify(payload));
    } catch {
      // ignore storage quota errors
    }
  }, [items, promoCode, isHydrated]);

  useEffect(() => {
    if (!lastToast) return;
    const id = window.setTimeout(() => setLastToast(null), 2800);
    return () => window.clearTimeout(id);
  }, [lastToast]);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);
  const clearToast = useCallback(() => setLastToast(null), []);

  const addItem = useCallback(
    (
      product: Product,
      selectedVariants?: SelectedVariants,
      quantity = 1,
      options?: { openCart?: boolean; locale?: Locale }
    ) => {
      const resolved = {
        ...getDefaultVariants(product),
        ...(selectedVariants ?? {}),
      };
      const key = buildCartItemKey(product.id, resolved);
      const unitPrice = calculateUnitPrice(product, resolved);
      const imgIdx = resolveProductImageIndex(product, resolved);
      const details = resolveSelectedVariantDetails(product, resolved);

      setItems((prev) => {
        const existing = prev.find((it) => it.key === key);
        if (existing) {
          return prev.map((it) =>
            it.key === key
              ? { ...it, quantity: Math.min(20, it.quantity + quantity) }
              : it
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            slug: product.slug,
            name: product.name,
            image: product.images[imgIdx] ?? product.images[0],
            unitPrice,
            quantity: Math.max(1, Math.min(20, quantity)),
            selectedVariants: details,
          },
        ];
      });

      const msg =
        options?.locale === "en"
          ? `${product.name} added to your bag.`
          : `${product.name} a fost adăugat în coș.`;
      setLastToast(msg);

      if (options?.openCart) {
        setIsDrawerOpen(true);
      }
    },
    []
  );

  const updateQuantity = useCallback((itemKey: string, nextQty: number) => {
    setItems((prev) => {
      if (nextQty <= 0) return prev.filter((it) => it.key !== itemKey);
      return prev.map((it) =>
        it.key === itemKey
          ? { ...it, quantity: Math.min(20, Math.max(1, nextQty)) }
          : it
      );
    });
  }, []);

  const removeItem = useCallback((itemKey: string) => {
    setItems((prev) => prev.filter((it) => it.key !== itemKey));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setPromoCode(null);
  }, []);

  const totals = useMemo(
    () => calculateTotals(items, promoCode, "courier"),
    [items, promoCode]
  );

  const applyPromo = useCallback(
    (code: string, locale: Locale) => {
      const subtotal = items.reduce(
        (acc, it) => acc + it.unitPrice * it.quantity,
        0
      );
      const res = validatePromoCode(code, subtotal, promoCode, locale);
      if (!res.ok) return res;
      setPromoCode(res.rule.code);
      return {
        ok: true as const,
        message:
          locale === "ro"
            ? `Codul ${res.rule.code} aplicat (−${res.rule.percentOff}%).`
            : `Code ${res.rule.code} applied (−${res.rule.percentOff}%).`,
      };
    },
    [items, promoCode]
  );

  const removePromo = useCallback(() => {
    setPromoCode(null);
  }, []);

  const getTotalsForShipping = useCallback(
    (method: ShippingMethodId) => calculateTotals(items, promoCode, method),
    [items, promoCode]
  );

  const saveDemoOrder = useCallback((order: DemoOrder) => {
    try {
      const raw = window.localStorage.getItem(ORDERS_KEY);
      const prev = raw ? (JSON.parse(raw) as DemoOrder[]) : [];
      window.localStorage.setItem(
        ORDERS_KEY,
        JSON.stringify([order, ...prev].slice(0, 10))
      );
    } catch {
      // ignore storage errors
    }
  }, []);

  return (
    <CartContext.Provider
      value={{
        items,
        promoCode,
        isDrawerOpen,
        isHydrated,
        lastToast,
        openDrawer,
        closeDrawer,
        clearToast,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        applyPromo,
        removePromo,
        totals,
        getTotalsForShipping,
        saveDemoOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
