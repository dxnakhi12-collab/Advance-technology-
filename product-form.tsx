import { useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Input, Label, NativeSelect, Textarea } from "@/components/ui/input";
import { useI18n, catLabel, condLabel, statusLabel } from "@/lib/shop/i18n";
import {
  BRANDS,
  CATEGORIES,
  CONDITIONS,
  PRODUCT_IMAGES,
  STATUSES,
  type ProductInput,
} from "@/lib/shop/types";
import { cn } from "@/lib/utils";

const empty: ProductInput = {
  title: "",
  title_bn: "",
  description: "",
  description_bn: "",
  price: 0,
  original_price: null,
  category: "used",
  brand: "HP",
  condition: "used",
  ram: "",
  storage: "",
  processor: "",
  display: "",
  gpu: "",
  location: "Joydebpur, Gazipur",
  featured: false,
  negotiable: true,
  status: "active",
  image_url: PRODUCT_IMAGES[0],
};

export function ProductForm({
  initial,
  onSubmit,
  pending,
}: {
  initial?: Partial<ProductInput>;
  onSubmit: (data: ProductInput) => Promise<void> | void;
  pending?: boolean;
}) {
  const { t } = useI18n();
  const [form, setForm] = useState<ProductInput>({ ...empty, ...initial });
  const [error, setError] = useState("");

  function set<K extends keyof ProductInput>(key: K, value: ProductInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handle(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (!form.title.trim() || !form.title_bn.trim()) {
      setError(t.required);
      return;
    }
    if (!form.price || form.price <= 0) {
      setError(t.required);
      return;
    }
    await onSubmit({
      ...form,
      title: form.title.trim(),
      title_bn: form.title_bn.trim(),
      description: form.description.trim(),
      description_bn: form.description_bn.trim(),
      original_price: form.original_price && form.original_price > 0 ? form.original_price : null,
    });
  }

  return (
    <form onSubmit={handle} className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t.titleEn}>
          <Input value={form.title} onChange={(e) => set("title", e.target.value)} required />
        </Field>
        <Field label={t.titleBn}>
          <Input value={form.title_bn} onChange={(e) => set("title_bn", e.target.value)} required />
        </Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t.descEn}>
          <Textarea value={form.description} onChange={(e) => set("description", e.target.value)} required />
        </Field>
        <Field label={t.descBn}>
          <Textarea value={form.description_bn} onChange={(e) => set("description_bn", e.target.value)} required />
        </Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={`${t.price} (৳)`}>
          <Input
            type="number"
            min={1}
            value={form.price || ""}
            onChange={(e) => set("price", Number(e.target.value))}
            required
          />
        </Field>
        <Field label={`${t.price} (৳) — original`}>
          <Input
            type="number"
            min={0}
            value={form.original_price ?? ""}
            onChange={(e) =>
              set("original_price", e.target.value ? Number(e.target.value) : null)
            }
          />
        </Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <Field label={t.category}>
          <NativeSelect value={form.category} onChange={(e) => set("category", e.target.value)}>
            {CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {catLabel(t, c.id)}
              </option>
            ))}
          </NativeSelect>
        </Field>
        <Field label={t.brand}>
          <NativeSelect value={form.brand} onChange={(e) => set("brand", e.target.value)}>
            {BRANDS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </NativeSelect>
        </Field>
        <Field label={t.condition}>
          <NativeSelect value={form.condition} onChange={(e) => set("condition", e.target.value)}>
            {CONDITIONS.map((c) => (
              <option key={c} value={c}>
                {condLabel(t, c)}
              </option>
            ))}
          </NativeSelect>
        </Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Field label={t.processor}>
          <Input value={form.processor} onChange={(e) => set("processor", e.target.value)} />
        </Field>
        <Field label={t.ram}>
          <Input value={form.ram} onChange={(e) => set("ram", e.target.value)} />
        </Field>
        <Field label={t.storage}>
          <Input value={form.storage} onChange={(e) => set("storage", e.target.value)} />
        </Field>
        <Field label={t.display}>
          <Input value={form.display} onChange={(e) => set("display", e.target.value)} />
        </Field>
        <Field label={t.gpu}>
          <Input value={form.gpu} onChange={(e) => set("gpu", e.target.value)} />
        </Field>
        <Field label={t.address}>
          <Input value={form.location} onChange={(e) => set("location", e.target.value)} />
        </Field>
      </div>
      <div>
        <p className="mb-2 text-sm font-medium">{t.pickImage}</p>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
          {PRODUCT_IMAGES.map((src) => (
            <button
              key={src}
              type="button"
              onClick={() => set("image_url", src)}
              className={cn(
                "overflow-hidden rounded-lg bg-primary-soft",
                form.image_url === src && "ring-2 ring-primary ring-offset-2 ring-offset-bg",
              )}
            >
              <img src={src} alt="" className="aspect-[4/3] w-full object-cover" />
            </button>
          ))}
        </div>
        <Field label={t.orUrl} className="mt-3">
          <Input value={form.image_url} onChange={(e) => set("image_url", e.target.value)} />
        </Field>
      </div>
      <div className="flex flex-wrap gap-4">
        <label className="inline-flex h-11 items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={form.featured}
            onChange={(e) => set("featured", e.target.checked)}
            className="size-4 accent-primary"
          />
          {t.featuredBadge}
        </label>
        <label className="inline-flex h-11 items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={form.negotiable}
            onChange={(e) => set("negotiable", e.target.checked)}
            className="size-4 accent-primary"
          />
          {t.negotiable}
        </label>
        <Field label={t.forSale}>
          <NativeSelect value={form.status} onChange={(e) => set("status", e.target.value)}>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {statusLabel(t, s)}
              </option>
            ))}
          </NativeSelect>
        </Field>
      </div>
      {error && <p className="text-sm text-danger">{error}</p>}
      <Button type="submit" disabled={pending}>
        {pending ? t.saving : t.save}
      </Button>
    </form>
  );
}

function Field({
  label,
  children,
  className,
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label className={cn("block space-y-1.5", className)}>
      <Label>{label}</Label>
      {children}
    </label>
  );
}
