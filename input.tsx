import * as React from "react";
import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      className={cn(
        "flex h-11 w-full rounded-md bg-surface px-3 text-sm text-fg shadow-card outline-none transition-[box-shadow] duration-150 placeholder:text-muted focus-visible:ring-2 focus-visible:ring-primary/35 disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(
        "flex min-h-28 w-full rounded-lg bg-surface px-3 py-2 text-sm text-fg shadow-card outline-none transition-[box-shadow] duration-150 placeholder:text-muted focus-visible:ring-2 focus-visible:ring-primary/35 disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

function Label({ className, ...props }: React.ComponentProps<"label">) {
  return (
    <label
      className={cn("text-sm font-medium text-fg", className)}
      {...props}
    />
  );
}

function NativeSelect({ className, ...props }: React.ComponentProps<"select">) {
  return (
    <select
      className={cn(
        "flex h-11 w-full rounded-md bg-surface px-3 text-sm text-fg shadow-card outline-none transition-[box-shadow] duration-150 focus-visible:ring-2 focus-visible:ring-primary/35 disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export { Input, Textarea, Label, NativeSelect };
