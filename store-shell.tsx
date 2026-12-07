import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { Header } from "./header";
import { Footer } from "./footer";
import { useI18n } from "@/lib/shop/i18n";
import type { ShopSettings } from "@/lib/shop/types";

export function StoreShell({
  children,
  settings,
  query,
}: {
  children: ReactNode;
  settings: ShopSettings | null;
  query?: string;
}) {
  const { t } = useI18n();
  return (
    <div className="flex min-h-dvh flex-col bg-bg">
      <Header initialQuery={query} />
      <main className="mx-auto w-full max-w-6xl flex-1 px-3 py-5 sm:px-4 sm:py-8">{children}</main>
      <Footer settings={settings} />
      <Link
        to="/admin/new"
        className="fixed right-4 bottom-4 z-30 inline-flex h-12 items-center gap-1.5 rounded-full bg-primary px-4 text-sm font-semibold text-primary-fg shadow-pop sm:hidden"
      >
        <Plus className="size-4" />
        {t.postAd}
      </Link>
    </div>
  );
}
