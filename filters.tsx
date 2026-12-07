import { useState, type ReactNode } from "react";
import { useNavigate } from "@tanstack/react-router";
import { SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NativeSelect } from "@/components/ui/input";
import { catLabel, condLabel, useI18n } from "@/lib/shop/i18n";
import { BRANDS, CATEGORIES, CONDITIONS } from "@/lib/shop/types";
import type { AdsSearch } from "@/lib/shop/search";

export function FilterPanel({
  search,
  brands,
}: {
  search: AdsSearch;
  brands: readonly string[];
}) {
  const { t } = useI18n();
  const navigate = useNavigate();
  const brandOptions = brands.length ? brands : BRANDS;

  function update(patch: Partial<AdsSearch>) {
    void navigate({
      to: "/ads",
      search: { ...search, ...patch },
    });
  }

  return (
    <aside className="space-y-4 rounded-xl bg-surface p-4 shadow-card">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold">{t.filters}</h2>
        <button
          type="button"
          className="text-xs font-medium text-primary"
          onClick={() => void navigate({ to: "/ads", search: {} })}
        >
          {t.reset}
        </button>
      </div>
      <Field label={t.category}>
        <NativeSelect
          value={search.category ?? ""}
          onChange={(e) => update({ category: e.target.value || undefined })}
        >
          <option value="">{t.all}</option>
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {catLabel(t, c.id)}
            </option>
          ))}
        </NativeSelect>
      </Field>
      <Field label={t.brand}>
        <NativeSelect
          value={search.brand ?? ""}
          onChange={(e) => update({ brand: e.target.value || undefined })}
        >
          <option value="">{t.all}</option>
          {brandOptions.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </NativeSelect>
      </Field>
      <Field label={t.condition}>
        <NativeSelect
          value={search.condition ?? ""}
          onChange={(e) => update({ condition: e.target.value || undefined })}
        >
          <option value="">{t.all}</option>
          {CONDITIONS.map((c) => (
            <option key={c} value={c}>
              {condLabel(t, c)}
            </option>
          ))}
        </NativeSelect>
      </Field>
      <Field label={t.sort}>
        <NativeSelect
          value={search.sort ?? "new"}
          onChange={(e) =>
            update({
              sort: e.target.value as AdsSearch["sort"],
            })
          }
        >
          <option value="new">{t.sortNew}</option>
          <option value="price_asc">{t.sortPriceAsc}</option>
          <option value="price_desc">{t.sortPriceDesc}</option>
        </NativeSelect>
      </Field>
    </aside>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block space-y-1.5">
      <span className="text-xs font-medium text-muted">{label}</span>
      {children}
    </label>
  );
}

export function MobileFilters({
  search,
  brands,
}: {
  search: AdsSearch;
  brands: readonly string[];
}) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  return (
    <div className="lg:hidden">
      <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
        <SlidersHorizontal className="size-4" />
        {t.filters}
      </Button>
      {open && (
        <div className="fixed inset-0 z-50 bg-fg/40" onClick={() => setOpen(false)}>
          <div
            className="absolute inset-x-0 bottom-0 max-h-[85dvh] overflow-y-auto rounded-t-2xl bg-bg p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-semibold">{t.filters}</h2>
              <button
                type="button"
                className="grid size-11 place-items-center"
                onClick={() => setOpen(false)}
                aria-label={t.reset}
              >
                <X className="size-5" />
              </button>
            </div>
            <FilterPanel search={search} brands={brands} />
            <Button className="mt-4 w-full" onClick={() => setOpen(false)}>
              {t.apply}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
