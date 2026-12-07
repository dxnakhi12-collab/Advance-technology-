import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function Logo({
  compact = false,
  tone = "default",
  className,
}: {
  compact?: boolean;
  tone?: "default" | "light";
  className?: string;
}) {
  const light = tone === "light";
  return (
    <Link
      to="/"
      className={cn("flex min-h-11 items-center gap-2.5", className)}
      aria-label="Advance Technology Gazipur"
    >
      <span
        className={cn(
          "grid size-10 shrink-0 place-items-center rounded-xl text-sm font-extrabold tracking-tight",
          light ? "bg-ink-fg text-ink" : "bg-primary text-primary-fg",
        )}
      >
        ATG
      </span>
      {!compact && (
        <span className="hidden min-[420px]:flex flex-col leading-none">
          <span className={cn("text-sm font-bold tracking-tight", light ? "text-ink-fg" : "text-fg")}>
            Advance Technology
          </span>
          <span className={cn("mt-1 text-xs font-medium", light ? "text-ink-muted" : "text-muted")}>
            Gazipur
          </span>
        </span>
      )}
    </Link>
  );
}
