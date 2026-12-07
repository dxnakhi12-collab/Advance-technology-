import { Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { catLabel, condLabel, useI18n } from "@/lib/shop/i18n";
import { formatPrice, productTitle, timeAgo } from "@/lib/shop/format";
import type { Product } from "@/lib/shop/types";
import { cn } from "@/lib/utils";

function discount(product: Product) {
  if (!product.original_price || product.original_price <= product.price) return 0;
  return Math.round((1 - product.price / product.original_price) * 100);
}

export function AdCard({
  product,
  wide = false,
  className,
}: {
  product: Product;
  wide?: boolean;
  className?: string;
}) {
  const { lang, t } = useI18n();
  const sold = product.status === "sold";
  const off = discount(product);

  return (
    <Link
      to="/ad/$slug"
      params={{ slug: product.slug }}
      className={cn(
        "group flex overflow-hidden rounded-xl bg-surface shadow-card transition-[box-shadow,transform] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-card-hover",
        wide ? "flex-col sm:flex-row" : "flex-col",
        className,
      )}
    >
      <div
        className={cn(
          "relative aspect-[4/3] overflow-hidden bg-primary-soft",
          wide && "sm:aspect-auto sm:min-h-72 sm:w-[46%] sm:shrink-0",
        )}
      >
        <img
          src={product.image_url}
          alt=""
          className={cn(
            "absolute inset-0 size-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]",
            sold && "grayscale",
          )}
        />
        {product.featured && !sold && (
          <Badge className="absolute top-2.5 left-2.5">{t.featuredBadge}</Badge>
        )}
        {sold && (
          <Badge tone="sold" className="absolute top-2.5 left-2.5">
            {t.sold}
          </Badge>
        )}
        {off > 0 && !sold && (
          <Badge tone="soft" className="absolute top-2.5 right-2.5">
            {off}% {t.off}
          </Badge>
        )}
        <Badge tone="soft" className="absolute right-2.5 bottom-2.5">
          {condLabel(t, product.condition)}
        </Badge>
      </div>
      <div className={cn("flex flex-1 flex-col gap-1 p-3", wide && "justify-center sm:p-6")}>
        <p className="text-xs font-medium text-muted">{catLabel(t, product.category)}</p>
        <div className="flex flex-wrap items-baseline gap-2">
          <p
            className={cn(
              "font-bold tracking-tight text-fg tabular-nums",
              wide ? "text-2xl" : "text-base",
            )}
          >
            {formatPrice(product.price, lang)}
          </p>
          {off > 0 && (
            <p className="text-xs text-muted line-through tabular-nums">
              {formatPrice(product.original_price!, lang)}
            </p>
          )}
        </div>
        <h3
          className={cn(
            "line-clamp-2 font-medium leading-snug text-fg",
            wide ? "text-lg" : "min-h-10 text-sm",
          )}
        >
          {productTitle(product, lang)}
        </h3>
        <p className="mt-auto flex items-center gap-1 pt-1 text-xs text-muted">
          <MapPin className="size-3.5 shrink-0" />
          <span className="truncate">{lang === "bn" ? t.locationFull : product.location}</span>
          <span aria-hidden="true">·</span>
          <span className="shrink-0">{timeAgo(product.created_at, lang)}</span>
        </p>
      </div>
    </Link>
  );
}

export function AdCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-xl bg-surface shadow-card">
      <div className="aspect-[4/3] animate-pulse bg-primary-soft" />
      <div className="space-y-2 p-3">
        <div className="h-5 w-24 animate-pulse rounded-md bg-primary-soft" />
        <div className="h-4 w-full animate-pulse rounded-md bg-primary-soft" />
        <div className="h-3 w-2/3 animate-pulse rounded-md bg-primary-soft" />
      </div>
    </div>
  );
}
