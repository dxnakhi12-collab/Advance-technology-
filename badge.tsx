import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Badge({
  className,
  tone = "primary",
  children,
}: {
  className?: string;
  tone?: "primary" | "soft" | "sold" | "warn";
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold tracking-wide",
        tone === "primary" && "bg-primary text-primary-fg",
        tone === "soft" && "bg-primary-soft text-primary-dark",
        tone === "sold" && "bg-fg/80 text-primary-fg",
        tone === "warn" && "bg-warn/15 text-warn",
        className,
      )}
    >
      {children}
    </span>
  );
}
