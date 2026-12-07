import type { ListFilter, SortId } from "./types";

export type AdsSearch = {
  q?: string;
  category?: string;
  brand?: string;
  condition?: string;
  sort?: SortId;
};

export function parseAdsSearch(s: Record<string, unknown>): AdsSearch {
  const sort =
    s.sort === "price_asc" || s.sort === "price_desc" || s.sort === "new"
      ? s.sort
      : undefined;
  return {
    q: typeof s.q === "string" && s.q ? s.q : undefined,
    category: typeof s.category === "string" && s.category ? s.category : undefined,
    brand: typeof s.brand === "string" && s.brand ? s.brand : undefined,
    condition: typeof s.condition === "string" && s.condition ? s.condition : undefined,
    sort,
  };
}

export function toListFilter(search: AdsSearch): ListFilter {
  return {
    q: search.q,
    category: search.category,
    brand: search.brand,
    condition: search.condition,
    sort: search.sort ?? "new",
  };
}
