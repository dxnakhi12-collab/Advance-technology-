import { useEffect, useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { Pencil, Trash2 } from "lucide-react";
import { deleteProduct, listAdminProducts, setProductStatus } from "@/lib/shop/api";
import { readAdminPin } from "@/lib/shop/admin-session";
import { formatPrice, productTitle } from "@/lib/shop/format";
import { statusLabel, useI18n } from "@/lib/shop/i18n";
import type { Product } from "@/lib/shop/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/products")({
  component: AdminProducts,
});

function AdminProducts() {
  const { t, lang } = useI18n();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  async function reload() {
    const pin = readAdminPin();
    if (!pin) return;
    const res = await listAdminProducts({ data: { pin } });
    setProducts(res.products);
    setLoading(false);
  }

  useEffect(() => {
    void reload();
  }, []);

  async function onStatus(id: number, status: "active" | "sold" | "hidden") {
    const pin = readAdminPin();
    if (!pin) return;
    await setProductStatus({ data: { pin, id, status } });
    toast.success(t.saved);
    await reload();
  }

  async function onDelete(id: number) {
    if (!window.confirm(t.confirmDelete)) return;
    const pin = readAdminPin();
    if (!pin) return;
    await deleteProduct({ data: { pin, id } });
    toast.success(t.saved);
    await reload();
  }

  return (
    <div className="space-y-4">
      <div className="flex items-end justify-between">
        <h1 className="text-xl font-semibold tracking-tight">{t.products}</h1>
        <Button asChild size="sm">
          <Link to="/admin/new">{t.addProduct}</Link>
        </Button>
      </div>
      {loading ? (
        <div className="h-40 animate-pulse rounded-xl bg-primary-soft" />
      ) : (
        <div className="overflow-hidden rounded-xl bg-surface shadow-card">
          <ul className="divide-y divide-border">
            {products.map((p) => (
              <li key={p.id} className="flex flex-col gap-3 p-3 sm:flex-row sm:items-center">
                <img
                  src={p.image_url}
                  alt=""
                  className="h-16 w-20 rounded-md object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{productTitle(p, lang)}</p>
                  <p className="text-sm tabular-nums text-muted">
                    {formatPrice(p.price, lang)} · {p.brand}
                  </p>
                  <Badge tone={p.status === "sold" ? "sold" : p.featured ? "primary" : "soft"}>
                    {statusLabel(t, p.status)}
                  </Badge>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button asChild size="sm" variant="outline">
                    <Link to="/admin/edit/$id" params={{ id: String(p.id) }}>
                      <Pencil className="size-4" />
                      {t.editProduct}
                    </Link>
                  </Button>
                  {p.status === "sold" ? (
                    <Button size="sm" variant="secondary" onClick={() => void onStatus(p.id, "active")}>
                      {t.markActive}
                    </Button>
                  ) : (
                    <Button size="sm" variant="secondary" onClick={() => void onStatus(p.id, "sold")}>
                      {t.markSold}
                    </Button>
                  )}
                  <Button size="sm" variant="ghost" onClick={() => void onDelete(p.id)}>
                    <Trash2 className="size-4" />
                    {t.delete}
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
