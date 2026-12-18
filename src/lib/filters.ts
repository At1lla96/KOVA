import type {
  CategorySlug,
  FinishId,
  Locale,
  Product,
  SortOption,
  SwitchId,
} from "@/types/store";

export type CatalogFilters = {
  q: string;
  category: CategorySlug | "all";
  finish: FinishId | "all";
  switchType: SwitchId | "all";
  maxPrice: number;
  inStockOnly: boolean;
  sort: SortOption;
};

export const DEFAULT_MAX_PRICE = 1800;

export function filterAndSortProducts(
  products: Product[],
  filters: CatalogFilters,
  locale: Locale
): Product[] {
  const query = filters.q.trim().toLowerCase();

  const filtered = products.filter((p) => {
    if (filters.category !== "all" && p.category !== filters.category) {
      return false;
    }
    if (filters.finish !== "all" && !p.finishes.includes(filters.finish)) {
      return false;
    }
    if (
      filters.switchType !== "all" &&
      !p.switchTypes.includes(filters.switchType)
    ) {
      return false;
    }
    if (p.basePrice > filters.maxPrice) {
      return false;
    }
    if (filters.inStockOnly && p.stock === "made_to_order") {
      return false;
    }
    if (query) {
      const haystack = [
        p.name,
        p.shortName,
        p.tagline[locale],
        p.shortDescription[locale],
        p.category,
        ...p.finishes,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(query);
    }
    return true;
  });

  const sorted = [...filtered];
  switch (filters.sort) {
    case "price_asc":
      sorted.sort((a, b) => a.basePrice - b.basePrice);
      break;
    case "price_desc":
      sorted.sort((a, b) => b.basePrice - a.basePrice);
      break;
    case "popular":
      sorted.sort((a, b) => b.popularity - a.popularity);
      break;
    case "newest":
      sorted.sort((a, b) => b.releasedAt.localeCompare(a.releasedAt));
      break;
    case "featured":
    default:
      sorted.sort((a, b) => {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        return b.popularity - a.popularity;
      });
      break;
  }

  return sorted;
}
