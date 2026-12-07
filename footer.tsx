import { Link } from "@tanstack/react-router";
import { Logo } from "@/components/brand/logo";
import { useI18n } from "@/lib/shop/i18n";
import type { ShopSettings } from "@/lib/shop/types";
import { formatPhone } from "@/lib/shop/format";

export function Footer({ settings }: { settings: ShopSettings | null }) {
  const { t, lang } = useI18n();
  return (
    <footer className="mt-16 bg-ink text-ink-fg">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3">
        <div className="space-y-4">
          <Logo tone="light" />
          <p className="max-w-xs text-sm leading-relaxed text-ink-muted">{t.footerBlurb}</p>
        </div>
        <div>
          <h2 className="text-sm font-semibold">{t.about}</h2>
          <ul className="mt-3 space-y-2 text-sm text-ink-muted">
            <li>
              <Link to="/about" className="hover:text-ink-fg">
                {t.shopName}
              </Link>
            </li>
            <li>
              <Link to="/ads" className="hover:text-ink-fg">
                {t.allAds}
              </Link>
            </li>
            <li>
              <Link to="/admin" className="hover:text-ink-fg">
                {t.admin}
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold">{t.contact}</h2>
          <ul className="mt-3 space-y-2 text-sm text-ink-muted">
            {settings && (
              <>
                <li>{lang === "bn" ? settings.address_bn : settings.address_en}</li>
                <li>{formatPhone(settings.phone)}</li>
                <li>{lang === "bn" ? settings.hours_bn : settings.hours_en}</li>
              </>
            )}
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-fg/10 py-4 text-center text-xs text-ink-muted">
        © {new Date().getFullYear()} Advance Technology Gazipur
      </div>
    </footer>
  );
}
