import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function EmptyState({
  eyebrow,
  children,
  compact = false,
}: {
  eyebrow: string;
  children: ReactNode;
  compact?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-md border border-dashed border-line-strong px-6 text-center",
        compact ? "py-8" : "py-12 md:py-16"
      )}
    >
      <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-faint">{eyebrow}</p>
      <p className={cn("mx-auto max-w-md text-sm leading-relaxed text-ink-muted", compact ? "mt-2" : "mt-3")}>
        {children}
      </p>
    </div>
  );
}
