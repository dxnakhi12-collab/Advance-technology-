import { useEffect, useState } from "react";
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { ProductForm } from "@/components/admin/product-form";
import { getAdminProduct, updateProduct } from "@/lib/shop/api";
import { readAdminPin } from "@/lib/shop/admin-session";
import { useI18n } from "@/lib/shop/i18n";
import type { ProductInput } from "@/lib/shop/types";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/edit/$id")({
  component: EditProductPage,
});

function EditProductPage() {
  const { id } = Route.useParams();
  const { t } = useI18n();
  const navigate = useNavigate();
  const [initial, setInitial] = useState<ProductInput | null>(null);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    const pin = readAdminPin();
    if (!pin) return;
    void getAdminProduct({ data: { pin, id: Number(id) } }).then((p) => {
      setInitial({
        title: p.title,
        title_bn: p.title_bn,
        description: p.description,
        description_bn: p.description_bn,
        price: p.price,
        original_price: p.original_price,
        category: p.category,
        brand: p.brand,
        condition: p.condition,
        ram: p.ram ?? "",
        storage: p.storage ?? "",
        processor: p.processor ?? "",
        display: p.display ?? "",
        gpu: p.gpu ?? "",
        location: p.location,
        featured: p.featured,
        negotiable: p.negotiable,
        status: p.status,
        image_url: p.image_url,
      });
    });
  }, [id]);

  if (!initial) {
    return <div className="h-40 animate-pulse rounded-xl bg-primary-soft" />;
  }

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div>
        <Link to="/admin/products" className="text-sm text-primary">
          ← {t.back}
        </Link>
        <h1 className="mt-2 text-xl font-semibold tracking-tight">{t.editProduct}</h1>
      </div>
      <div className="rounded-2xl bg-surface p-4 shadow-card sm:p-6">
        <ProductForm
          initial={initial}
          pending={pending}
          onSubmit={async (product) => {
            const pin = readAdminPin();
            if (!pin) return;
            setPending(true);
            try {
              const updated = await updateProduct({
                data: { pin, id: Number(id), product },
              });
              toast.success(t.saved);
              void navigate({ to: "/ad/$slug", params: { slug: updated.slug } });
            } catch (err) {
              toast.error(err instanceof Error ? err.message : t.wrongPin);
            } finally {
              setPending(false);
            }
          }}
        />
      </div>
    </div>
  );
}
