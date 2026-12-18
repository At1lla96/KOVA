export type Locale = "ro" | "en";

export type LocalizedText = {
  ro: string;
  en: string;
};

export type CategorySlug =
  | "keyboards"
  | "switches-keycaps"
  | "desk-instruments"
  | "bundles";

export type FinishId = "obsidian" | "silver" | "copper" | "graphite" | "stone";

export type SwitchId = "linear" | "tactile" | "silent" | "none";

export type StockStatus = "in_stock" | "low_stock" | "made_to_order";

export type ProductVariantOption = {
  id: string;
  label: LocalizedText;
  priceDelta: number; // RON delta added to base price
  swatchHex?: string;
  finishId?: FinishId;
  switchId?: SwitchId;
  imageIndex?: number;
};

export type ProductVariantGroup = {
  key: "finish" | "switch" | "build" | "plate" | "pack" | "size" | "detent";
  label: LocalizedText;
  options: ProductVariantOption[];
};

export type ProductSpec = {
  label: LocalizedText;
  value: LocalizedText;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  category: CategorySlug;
  basePrice: number; // RON
  compareAtPrice?: number; // RON (for bundles / savings)
  stock: StockStatus;
  featured: boolean;
  bestseller: boolean;
  popularity: number;
  releasedAt: string; // ISO date
  finishes: FinishId[];
  switchTypes: SwitchId[];
  tagline: LocalizedText;
  shortDescription: LocalizedText;
  description: LocalizedText;
  images: string[];
  badge?: LocalizedText;
  variants: ProductVariantGroup[];
  specs: ProductSpec[];
  recommendedSlugs: string[];
  boxIncludes: LocalizedText[];
};

export type CollectionItem = {
  slug: CategorySlug;
  name: LocalizedText;
  description: LocalizedText;
  image: string;
  countLabel: LocalizedText;
};

export type SelectedVariants = Record<string, string>;

export type CartItem = {
  key: string; // deterministic productId + sorted variant key
  productId: string;
  slug: string;
  name: string;
  image: string;
  unitPrice: number;
  quantity: number;
  selectedVariants: {
    groupKey: string;
    groupLabel: LocalizedText;
    optionId: string;
    optionLabel: LocalizedText;
    swatchHex?: string;
  }[];
};

export type PromoRule = {
  code: string;
  percentOff: number;
  minSubtotal: number;
  description: LocalizedText;
};

export type ShippingMethodId = "courier" | "easybox";

export type ShippingOption = {
  id: ShippingMethodId;
  name: LocalizedText;
  eta: LocalizedText;
  price: number; // RON
};

export type DemoOrder = {
  id: string;
  createdAt: string;
  customer: {
    fullName: string;
    email: string;
    phone: string;
    street: string;
    city: string;
    county: string;
    postalCode: string;
  };
  shippingMethod: ShippingMethodId;
  items: CartItem[];
  subtotal: number;
  discount: number;
  promoCode: string | null;
  shippingFee: number;
  total: number;
  notes?: string;
};

export type SortOption =
  | "featured"
  | "popular"
  | "newest"
  | "price_asc"
  | "price_desc";
