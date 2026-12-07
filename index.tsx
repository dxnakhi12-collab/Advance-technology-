import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Clock, ShieldCheck, Truck } from "lucide-react";
import { AdCard } from "@/components/ads/ad-card";
import { CategoryStrip } from "@/components/ads/category-strip";
import { Button } from "@/components/ui/button";
import { StoreShell } from "@/components/layout/store-shell";
import { getHomeData } from "@/lib/shop/api";
import { useI18n } from "@/lib/shop/i18n";

export const Route = createFileRoute("/")({
  loader: () => getHomeData(),
  component: Home,
});

function Home() {
  const { featured, latest, settings } = Route.useLoaderData();
  const { t, lang } = useI18n();
  const [lead, ...restFeatured] = featured;

  return (
    <StoreShell settings={settings}>
      <section className="overflow-hidden rounded-2xl bg-surface shadow-card">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
          <div className="flex flex-col justify-center px-5 py-6 sm:px-8 sm:py-10">
            <p className="text-xs font-semibold tracking-widest text-primary uppercase">
              ATG · {t.locationFull}
            </p>
            <h1 className="mt-2 max-w-lg text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
              {lang === "bn" ? settings?.tagline_bn : settings?.tagline_en}
            </h1>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted sm:text-base">
              {t.footerBlurb}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Button asChild>
                <Link to="/ads">
                  {t.seeStock}
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild variant="secondary">
                <Link to="/about">{t.about}</Link>
              </Button>
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium text-muted">
              <li>{t.buyUsed}</li>
              <li className="text-border" aria-hidden="true">
                /
              </li>
              <li>{t.delivery}</li>
              <li className="text-border" aria-hidden="true">
                /
              </li>
              <li>{t.warranty}</li>
            </ul>
          </div>
          <div className="relative min-h-56 sm:min-h-72">
            <img
              src="/brand/hero.jpg"
              alt=""
              className="absolute inset-0 size-full object-cover"
            />
          </div>
        </div>
      </section>

      <div className="mt-8">
        <CategoryStrip />
      </div>

      <section className="mt-10">
        <SectionHead title={t.featured} to="/ads" />
        {lead && (
          <div className="mt-4">
            <AdCard product={lead} wide />
          </div>
        )}
        {restFeatured.length > 0 && (
          <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
            {restFeatured.map((p) => (
              <AdCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>

      <section className="mt-10">
        <SectionHead title={t.fresh} to="/ads" />
        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {latest.map((p) => (
            <AdCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-lg font-semibold tracking-tight">{t.whyUs}</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <Why icon={ShieldCheck} title={t.why1Title} body={t.why1} />
          <Why icon={Clock} title={t.why2Title} body={t.why2} />
          <Why icon={Truck} title={t.why3Title} body={t.why3} />
        </div>
      </section>
    </StoreShell>
  );
}

function SectionHead({ title, to }: { title: string; to: "/ads" }) {
  const { t } = useI18n();
  return (
    <div className="flex items-end justify-between gap-3">
      <h2 className="flex items-center gap-2 text-lg font-semibold tracking-tight">
        <span className="h-4 w-1 rounded-full bg-primary" aria-hidden="true" />
        {title}
      </h2>
      <Link to={to} className="text-sm font-medium text-primary hover:underline">
        {t.seeAll}
      </Link>
    </div>
  );
}

function Why({
  icon: Icon,
  title,
  body,
}: {
  icon: typeof ShieldCheck;
  title: string;
  body: string;
}) {
  return (
    <div className="rounded-2xl bg-surface p-5 shadow-card">
      <span className="grid size-10 place-items-center rounded-full bg-primary-soft text-primary">
        <Icon className="size-5" />
      </span>
      <h3 className="mt-4 text-sm font-semibold">{title}</h3>
      <p className="mt-1 text-sm leading-relaxed text-muted">{body}</p>
    </div>
  );
}
