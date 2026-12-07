import { Link, createFileRoute } from "@tanstack/react-router";
import { Check, MapPin, MessageCircle, Phone, Shield } from "lucide-react";
import { AdCard } from "@/components/ads/ad-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StoreShell } from "@/components/layout/store-shell";
import { getProduct } from "@/lib/shop/api";
import { catLabel, condLabel, useI18n } from "@/lib/shop/i18n";
import {
  formatPhone,
  formatPrice,
  productDesc,
  productTitle,
  telLink,
  timeAgo,
  whatsappLink,
} from "@/lib/shop/format";

export const Route = createFileRoute("/ad/$slug")({
  loader: ({ params }) => getProduct({ data: { slug: params.slug } }),
  component: AdPage,
  notFoundComponent: AdNotFound,
});

function AdNotFound() {
  const { t } = useI18n();
  return (
    <StoreShell settings={null}>
      <div className="rounded-xl bg-surface p-8 text-center shadow-card">
        <p className="font-semibold">{t.notFound}</p>
        <Link to="/ads" className="mt-3 inline-block text-sm text-primary">
          {t.allAds}
        </Link>
      </div>
    </StoreShell>
  );
}

function AdPage() {
  const { product, similar, settings } = Route.useLoaderData();
  const { t, lang } = useI18n();
  const sold = product.status === "sold";
  const title = productTitle(product, lang);
  const waText =
    lang === "bn"
      ? `হ্যালো ATG, আমি এই বিজ্ঞাপনটা নিয়ে কথা বলতে চাই: ${title}`
      : `Hi ATG, I’m interested in: ${title}`;

  const specs = [
    product.processor && [t.processor, product.processor],
    product.ram && [t.ram, product.ram],
    product.storage && [t.storage, product.storage],
    product.display && [t.display, product.display],
    product.gpu && [t.gpu, product.gpu],
  ].filter(Boolean) as [string, string][];

  return (
    <StoreShell settings={settings}>
      <nav className="mb-4 text-sm text-muted">
        <Link to="/" className="hover:text-primary">
          {t.home}
        </Link>
        <span className="px-1.5">/</span>
        <Link to="/ads" search={{ category: product.category }} className="hover:text-primary">
          {catLabel(t, product.category)}
        </Link>
      </nav>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.25fr)_340px]">
        <div className="space-y-4">
          <div className="overflow-hidden rounded-2xl bg-surface shadow-card">
            <div className="relative aspect-[4/3] bg-primary-soft sm:aspect-[16/10]">
              <img
                src={product.image_url}
                alt={title}
                className={`absolute inset-0 size-full object-cover ${sold ? "grayscale" : ""}`}
              />
              {product.featured && !sold && (
                <Badge className="absolute top-3 left-3">{t.featuredBadge}</Badge>
              )}
              {sold && (
                <Badge tone="sold" className="absolute top-3 left-3">
                  {t.sold}
                </Badge>
              )}
            </div>
            <div className="p-5 sm:p-6">
              <p className="text-3xl font-bold tracking-tight tabular-nums">
                {formatPrice(product.price, lang)}
              </p>
              {product.original_price && product.original_price > product.price && (
                <p className="text-sm text-muted line-through tabular-nums">
                  {formatPrice(product.original_price, lang)}
                </p>
              )}
              {product.negotiable && (
                <p className="mt-1 text-sm font-medium text-primary">{t.negotiable}</p>
              )}
              <h1 className="mt-3 text-xl font-semibold tracking-tight sm:text-2xl">{title}</h1>
              <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="size-3.5" />
                  {lang === "bn" ? t.locationFull : product.location}
                </span>
                <span>
                  {t.posted} {timeAgo(product.created_at, lang)}
                </span>
                <Badge tone="soft">{condLabel(t, product.condition)}</Badge>
              </p>
            </div>
          </div>

          {specs.length > 0 && (
            <section className="rounded-2xl bg-surface p-5 shadow-card sm:p-6">
              <h2 className="text-sm font-semibold">{t.specs}</h2>
              <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                {specs.map(([k, v]) => (
                  <div key={k} className="rounded-xl bg-bg px-3 py-3">
                    <dt className="text-xs text-muted">{k}</dt>
                    <dd className="mt-1 text-sm font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          <section className="rounded-2xl bg-surface p-4 shadow-card sm:p-5">
            <h2 className="text-sm font-semibold">{t.description}</h2>
            <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-fg">
              {productDesc(product, lang)}
            </p>
          </section>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl bg-surface p-5 shadow-card">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-xl bg-primary text-sm font-extrabold text-primary-fg">
                ATG
              </span>
              <div>
                <p className="text-xs font-medium text-muted">{t.fromOwner}</p>
                <p className="text-base font-semibold">{t.member}</p>
                <p className="text-xs text-muted">{t.memberSince}</p>
              </div>
            </div>
            {settings && (
              <div className="mt-4 grid gap-2">
                <Button asChild className="w-full" disabled={sold}>
                  <a href={telLink(settings.phone)}>
                    <Phone className="size-4" />
                    {t.call} · {formatPhone(settings.phone)}
                  </a>
                </Button>
                <Button asChild variant="secondary" className="w-full" disabled={sold}>
                  <a href={whatsappLink(settings.whatsapp, waText)} target="_blank" rel="noreferrer">
                    <MessageCircle className="size-4" />
                    {t.whatsapp}
                  </a>
                </Button>
              </div>
            )}
          </div>
          <div className="rounded-2xl bg-surface p-4 shadow-card">
            <p className="inline-flex items-center gap-2 text-sm font-semibold">
              <Shield className="size-4 text-primary" />
              {t.safetyTitle}
            </p>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              {[t.safety1, t.safety2, t.safety3].map((item) => (
                <li key={item} className="flex gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      {similar.length > 0 && (
        <section className="mt-8">
          <h2 className="text-base font-semibold">{t.similar}</h2>
          <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">
            {similar.map((p) => (
              <AdCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {settings && !sold && (
        <div className="sticky bottom-3 z-20 mt-6 grid grid-cols-2 gap-2 rounded-2xl bg-surface/95 p-2 shadow-pop backdrop-blur-sm lg:hidden">
          <Button asChild>
            <a href={telLink(settings.phone)}>
              <Phone className="size-4" />
              {t.call}
            </a>
          </Button>
          <Button asChild variant="secondary">
            <a href={whatsappLink(settings.whatsapp, waText)} target="_blank" rel="noreferrer">
              <MessageCircle className="size-4" />
              {t.whatsapp}
            </a>
          </Button>
        </div>
      )}
    </StoreShell>
  );
}
