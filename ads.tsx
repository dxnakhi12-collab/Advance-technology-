import { createFileRoute } from "@tanstack/react-router";
import { AdCard } from "@/components/ads/ad-card";
import { FilterPanel, MobileFilters } from "@/components/ads/filters";
import { StoreShell } from "@/components/layout/store-shell";
import { getHomeData, listProducts } from "@/lib/shop/api";
import { catLabel, useI18n } from "@/lib/shop/i18n";
import { parseAdsSearch, toListFilter, type AdsSearch } from "@/lib/shop/search";

export const Route = createFileRoute("/ads")({
  validateSearch: (s: Record<string, unknown>): AdsSearch => parseAdsSearch(s),
  loaderDeps: ({ search }) => search,
  loader: async ({ deps }) => {
    const [products, home] = await Promise.all([
      listProducts({ data: toListFilter(deps) }),
      getHomeData(),
    ]);
    return { products, brands: home.brands, settings: home.settings };
  },
  component: AdsPage,
});

function AdsPage() {
  const { products, brands, settings } = Route.useLoaderData();
  const search = Route.useSearch();
  const { t } = useI18n();
  const heading = search.category ? catLabel(t, search.category) : t.adsInGazipur;

  return (
    <StoreShell settings={settings} query={search.q}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">{heading}</h1>
          <p className="mt-1 text-sm text-muted">
            {products.length} {t.results}
            {search.q ? ` · “${search.q}”` : ""}
          </p>
        </div>
        <MobileFilters search={search} brands={brands} />
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-[240px_minmax(0,1fr)]">
        <div className="hidden lg:sticky lg:top-24 lg:block lg:self-start">
          <FilterPanel search={search} brands={brands} />
        </div>
        {products.length === 0 ? (
          <div className="rounded-xl bg-surface p-8 text-center shadow-card">
            <p className="font-semibold">{t.empty}</p>
            <p className="mt-1 text-sm text-muted">{t.emptyHint}</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
            {products.map((p) => (
              <AdCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </StoreShell>
  );
}
