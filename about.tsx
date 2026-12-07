import { createFileRoute } from "@tanstack/react-router";
import { StoreShell } from "@/components/layout/store-shell";
import { Button } from "@/components/ui/button";
import { getSettings } from "@/lib/shop/api";
import { formatPhone, telLink, whatsappLink } from "@/lib/shop/format";
import { useI18n } from "@/lib/shop/i18n";
import { MapPin, Phone, MessageCircle, Clock } from "lucide-react";

export const Route = createFileRoute("/about")({
  loader: () => getSettings(),
  component: AboutPage,
});

function AboutPage() {
  const settings = Route.useLoaderData();
  const { t, lang } = useI18n();
  return (
    <StoreShell settings={settings}>
      <article className="mx-auto max-w-3xl space-y-6">
        <div className="overflow-hidden rounded-2xl bg-surface shadow-card">
          <div className="relative h-52 sm:h-72">
            <img src="/brand/hero.jpg" alt="" className="size-full object-cover" />
          </div>
          <div className="p-6 sm:p-8">
            <p className="text-xs font-semibold tracking-widest text-primary uppercase">ATG</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight">{t.shopName}</h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              {lang === "bn" ? settings?.tagline_bn : settings?.tagline_en}
            </p>
          </div>
        </div>
        <div className="rounded-2xl bg-surface p-5 shadow-card">
          <p className="text-sm leading-relaxed text-fg">{t.footerBlurb}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">{t.why1}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">{t.why3}</p>
        </div>
        {settings && (
          <div className="space-y-3 rounded-2xl bg-surface p-5 shadow-card">
            <p className="flex items-start gap-2 text-sm">
              <MapPin className="mt-0.5 size-4 text-primary" />
              {lang === "bn" ? settings.address_bn : settings.address_en}
            </p>
            <p className="flex items-start gap-2 text-sm">
              <Clock className="mt-0.5 size-4 text-primary" />
              {lang === "bn" ? settings.hours_bn : settings.hours_en}
            </p>
            <p className="flex items-start gap-2 text-sm">
              <Phone className="mt-0.5 size-4 text-primary" />
              {formatPhone(settings.phone)}
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <Button asChild>
                <a href={telLink(settings.phone)}>
                  <Phone className="size-4" />
                  {t.call}
                </a>
              </Button>
              <Button asChild variant="secondary">
                <a
                  href={whatsappLink(settings.whatsapp, "Hello ATG")}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle className="size-4" />
                  {t.whatsapp}
                </a>
              </Button>
            </div>
          </div>
        )}
      </article>
    </StoreShell>
  );
}
