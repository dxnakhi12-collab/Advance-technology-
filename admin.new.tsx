import { useState } from "react";
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { ProductForm } from "@/components/admin/product-form";
import { createProduct } from "@/lib/shop/api";
import { readAdminPin } from "@/lib/shop/admin-session";
import { useI18n } from "@/lib/shop/i18n";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/new")({
  component: NewProductPage,
});

function NewProductPage() {
  const { t } = useI18n();
  const navigate = useNavigate();
  const [pending, setPending] = useState(false);

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div>
        <Link to="/admin/products" className="text-sm text-primary">
          ← {t.back}
        </Link>
        <h1 className="mt-2 text-xl font-semibold tracking-tight">{t.addProduct}</h1>
      </div>
      <div className="rounded-2xl bg-surface p-4 shadow-card sm:p-6">
        <ProductForm
          pending={pending}
          onSubmit={async (product) => {
            const pin = readAdminPin();
            if (!pin) return;
            setPending(true);
            try {
              const created = await createProduct({ data: { pin, product } });
              toast.success(t.saved);
              void navigate({ to: "/ad/$slug", params: { slug: created.slug } });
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
