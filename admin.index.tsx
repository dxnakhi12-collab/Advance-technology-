import { useEffect, useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { listAdminProducts } from "@/lib/shop/api";
import { readAdminPin } from "@/lib/shop/admin-session";
import { formatPrice } from "@/lib/shop/format";
import { useI18n } from "@/lib/shop/i18n";
import type { Product } from "@/lib/shop/types";
import { AdCard } from "@/components/ads/ad-card";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/admin/")({
  component: AdminHome,
});

function AdminHome() {
  const { t, lang } = useI18n();
  const [stats, setStats] = useState({ total: 0, active: 0, sold: 0, stockValue: 0 });
  const [recent, setRecent] = useState<Product[]>([]);

  useEffect(() => {
    const pin = readAdminPin();
    if (!pin) return;
    void listAdminProducts({ data: { pin } }).then((res) => {
      setStats(res.stats);
      setRecent(res.products.slice(0, 4));
    });
  }, []);

  const cards = [
    { label: t.totalAds, value: String(stats.total) },
    { label: t.activeAds, value: String(stats.active) },
    { label: t.soldAds, value: String(stats.sold) },
    { label: t.stockValue, value: formatPrice(stats.stockValue, lang) },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">{t.dashboard}</h1>
          <p className="text-sm text-muted">{t.shopName}</p>
        </div>
        <Button asChild>
          <Link to="/admin/new">{t.addProduct}</Link>
        </Button>
      </div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {cards.map((c) => (
          <div key={c.label} className="rounded-xl bg-surface p-4 shadow-card">
            <p className="text-xs text-muted">{c.label}</p>
            <p className="mt-1 text-xl font-semibold tabular-nums">{c.value}</p>
          </div>
        ))}
      </div>
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold">{t.fresh}</h2>
          <Link to="/admin/products" className="text-sm text-primary">
            {t.seeAll}
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {recent.map((p) => (
            <AdCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
