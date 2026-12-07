import { Link } from "@tanstack/react-router";
import { Cpu, Gamepad2, History, Laptop, Mouse } from "lucide-react";
import { catLabel, useI18n } from "@/lib/shop/i18n";
import { CATEGORIES } from "@/lib/shop/types";
import { cn } from "@/lib/utils";

const ICONS = {
  laptop: Laptop,
  used: History,
  gaming: Gamepad2,
  accessory: Mouse,
  parts: Cpu,
} as const;

export function CategoryStrip() {
  const { t } = useI18n();
  return (
    <section>
      <div className="mb-3 flex items-end justify-between">
        <h2 className="flex items-center gap-2 text-lg font-semibold tracking-tight">
          <span className="h-4 w-1 rounded-full bg-primary" aria-hidden="true" />
          {t.categories}
        </h2>
        <Link to="/ads" className="text-sm font-medium text-primary hover:underline">
          {t.seeAll}
        </Link>
      </div>
      <div className="-mx-3 flex gap-2 overflow-x-auto px-3 pb-1 sm:mx-0 sm:grid sm:grid-cols-5 sm:overflow-visible sm:px-0">
        {CATEGORIES.map((cat) => {
          const Icon = ICONS[cat.id];
          return (
            <Link
              key={cat.id}
              to="/ads"
              search={{ category: cat.id }}
              className={cn(
                "flex min-w-28 flex-col items-center gap-2.5 rounded-2xl bg-surface px-3 py-5 shadow-card transition-[box-shadow,transform] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-card-hover sm:min-w-0",
              )}
            >
              <span className="grid size-12 place-items-center rounded-full bg-primary-soft text-primary">
                <Icon className="size-5" />
              </span>
              <span className="text-center text-xs font-medium">{catLabel(t, cat.id)}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
