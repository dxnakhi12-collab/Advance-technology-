import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { MapPin, Plus, Search, UserRound } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/shop/i18n";
import { cn } from "@/lib/utils";

export function Header({
  initialQuery = "",
  solid = true,
}: {
  initialQuery?: string;
  solid?: boolean;
}) {
  const { t, lang, setLang } = useI18n();
  const navigate = useNavigate();
  const [q, setQ] = useState(initialQuery);

  function onSearch(e: FormEvent) {
    e.preventDefault();
    void navigate({ to: "/ads", search: { q: q.trim() || undefined } });
  }

  return (
    <header
      className={cn(
        "sticky top-0 z-40 bg-surface/95 backdrop-blur-sm",
        solid && "shadow-header",
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center gap-2 px-3 py-2 sm:gap-3 sm:px-4">
        <Logo />
        <form
          onSubmit={onSearch}
          className="hidden min-w-0 flex-1 md:flex"
          role="search"
        >
          <label className="sr-only" htmlFor="site-search">
            {t.searchPlaceholder}
          </label>
          <div className="flex h-11 w-full overflow-hidden rounded-full bg-bg shadow-card focus-within:ring-2 focus-within:ring-primary/35">
            <input
              id="site-search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="min-w-0 flex-1 bg-transparent px-3 text-sm outline-none placeholder:text-muted"
            />
            <button
              type="submit"
              className="inline-flex h-11 items-center gap-1.5 bg-primary px-4 text-sm font-semibold text-primary-fg"
              aria-label={t.findIn}
            >
              <Search className="size-4" />
              <span className="hidden lg:inline">{t.findIn}</span>
            </button>
          </div>
        </form>
        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <span className="hidden items-center gap-1 rounded-full bg-primary-soft px-2.5 py-1 text-xs font-medium text-primary-dark lg:inline-flex">
            <MapPin className="size-3.5" />
            {t.location}
          </span>
          <button
            type="button"
            onClick={() => setLang(lang === "bn" ? "en" : "bn")}
            className="grid h-11 min-w-11 place-items-center rounded-md text-sm font-semibold text-fg hover:bg-primary-soft"
            aria-label={t.language}
          >
            {t.language}
          </button>
          <Link
            to="/admin"
            className="grid size-11 place-items-center rounded-md text-fg hover:bg-primary-soft"
            aria-label={t.admin}
          >
            <UserRound className="size-5" />
          </Link>
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link to="/admin/new">
              <Plus className="size-4" />
              {t.postAd}
            </Link>
          </Button>
        </div>
      </div>
      <form
        onSubmit={onSearch}
        className="px-3 pb-2 md:hidden"
        role="search"
      >
        <div className="flex h-11 overflow-hidden rounded-full bg-bg shadow-card focus-within:ring-2 focus-within:ring-primary/35">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="min-w-0 flex-1 bg-transparent px-3 text-sm outline-none placeholder:text-muted"
          />
          <button
            type="submit"
            className="grid h-11 w-11 place-items-center bg-primary text-primary-fg"
            aria-label={t.findIn}
          >
            <Search className="size-4" />
          </button>
        </div>
      </form>
    </header>
  );
}
