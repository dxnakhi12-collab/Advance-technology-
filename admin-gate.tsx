import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Link, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { LayoutDashboard, LogOut, Package, Plus, Settings } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { verifyPin } from "@/lib/shop/api";
import { clearAdminPin, readAdminPin, writeAdminPin } from "@/lib/shop/admin-session";
import { useI18n } from "@/lib/shop/i18n";
import { cn } from "@/lib/utils";

export function AdminGate() {
  const [pin, setPin] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setPin(readAdminPin());
    setReady(true);
  }, []);

  if (!ready) {
    return (
      <div className="grid min-h-dvh place-items-center bg-bg">
        <div className="h-10 w-40 animate-pulse rounded-md bg-primary-soft" />
      </div>
    );
  }

  if (!pin) {
    return <AdminLogin onSuccess={(value) => setPin(value)} />;
  }

  return (
    <AdminShell
      pin={pin}
      onLogout={() => {
        clearAdminPin();
        setPin(null);
      }}
    >
      <Outlet />
    </AdminShell>
  );
}

function AdminLogin({ onSuccess }: { onSuccess: (pin: string) => void }) {
  const { t } = useI18n();
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setPending(true);
    setError("");
    try {
      await verifyPin({ data: { pin } });
      writeAdminPin(pin);
      onSuccess(pin);
    } catch {
      setError(t.wrongPin);
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="flex min-h-dvh flex-col bg-bg">
      <div className="px-4 py-4">
        <Logo />
      </div>
      <div className="mx-auto flex w-full max-w-md flex-1 items-start px-4 py-8">
        <form
          onSubmit={onSubmit}
          className="w-full space-y-4 rounded-2xl bg-surface p-6 shadow-card"
        >
          <h1 className="text-xl font-semibold tracking-tight">{t.loginTitle}</h1>
          <p className="text-sm leading-relaxed text-muted">{t.loginHint}</p>
          <p className="rounded-lg bg-primary-soft px-3 py-2 text-xs text-primary-dark">
            {t.defaultPinHint}
          </p>
          <div className="space-y-1.5">
            <Label htmlFor="pin">{t.pin}</Label>
            <Input
              id="pin"
              type="password"
              autoComplete="current-password"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder={t.pinPlaceholder}
              required
            />
          </div>
          {error && <p className="text-sm text-danger">{error}</p>}
          <Button type="submit" className="w-full" disabled={pending}>
            {pending ? t.saving : t.enter}
          </Button>
          <Link to="/" className="block text-center text-sm text-muted hover:text-primary">
            {t.back}
          </Link>
        </form>
      </div>
    </div>
  );
}

function AdminShell({
  children,
  onLogout,
}: {
  pin: string;
  children: ReactNode;
  onLogout: () => void;
}) {
  const { t, lang, setLang } = useI18n();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();

  const links = [
    { to: "/admin", label: t.dashboard, icon: LayoutDashboard, exact: true },
    { to: "/admin/products", label: t.products, icon: Package, exact: false },
    { to: "/admin/shop", label: t.shopSettings, icon: Settings, exact: false },
  ] as const;

  return (
    <div className="min-h-dvh bg-bg">
      <header className="sticky top-0 z-30 bg-surface shadow-header">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-3 py-2 sm:px-4">
          <Logo compact />
          <span className="hidden text-sm font-semibold sm:inline">{t.loginTitle}</span>
          <nav className="ml-auto hidden items-center gap-1 md:flex">
            {links.map((l) => {
              const active = l.exact ? pathname === l.to : pathname.startsWith(l.to);
              const Icon = l.icon;
              return (
                <Link
                  key={l.to}
                  to={l.to}
                  className={cn(
                    "inline-flex h-11 items-center gap-2 rounded-md px-3 text-sm font-medium",
                    active ? "bg-primary-soft text-primary-dark" : "text-muted hover:bg-primary-soft",
                  )}
                >
                  <Icon className="size-4" />
                  {l.label}
                </Link>
              );
            })}
          </nav>
          <button
            type="button"
            onClick={() => setLang(lang === "bn" ? "en" : "bn")}
            className="grid size-11 place-items-center text-sm font-semibold"
          >
            {t.language}
          </button>
          <Button size="sm" onClick={() => void navigate({ to: "/admin/new" })}>
            <Plus className="size-4" />
            <span className="hidden sm:inline">{t.addProduct}</span>
          </Button>
          <button
            type="button"
            onClick={onLogout}
            className="grid size-11 place-items-center rounded-md hover:bg-primary-soft"
            aria-label={t.logout}
          >
            <LogOut className="size-4" />
          </button>
        </div>
        <nav className="flex gap-1 overflow-x-auto border-t border-border px-3 md:hidden">
          {links.map((l) => {
            const active = l.exact ? pathname === l.to : pathname.startsWith(l.to);
            return (
              <Link
                key={l.to}
                to={l.to}
                className={cn(
                  "h-11 shrink-0 px-3 text-sm font-medium leading-[44px]",
                  active ? "text-primary" : "text-muted",
                )}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
      </header>
      <div className="mx-auto max-w-6xl px-3 py-5 sm:px-4">{children}</div>
    </div>
  );
}
