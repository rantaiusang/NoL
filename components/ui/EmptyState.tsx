import type { ReactNode } from "react";

export function EmptyState({ eyebrow, children }: { eyebrow: string; children: ReactNode }) {
  return (
    <div className="rounded-md border border-dashed border-line-strong px-6 py-12 text-center md:py-16">
      <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-faint">{eyebrow}</p>
      <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-muted">{children}</p>
    </div>
  );
}
