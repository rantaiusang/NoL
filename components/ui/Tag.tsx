import type { ReactNode } from "react";

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-[4px] border border-line bg-white/[0.03] px-2 py-1 font-mono text-xs text-ink-muted">
      {children}
    </span>
  );
}
