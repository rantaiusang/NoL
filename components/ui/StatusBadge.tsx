import { cn } from "@/lib/utils";

export type Status =
  | "shipped" | "offering-now" | "applied" | "demonstrated"
  | "in-progress" | "practicing" | "research-active"
  | "learning-experiment" | "actively-studying"
  | "planned" | "future-specialization" | "in-development";

const styles: Record<Status, { label: string; className: string; dot?: string }> = {
  /* Live / verified — solid accent */
  shipped:               { label: "Shipped",                  className: "border-accent-border bg-accent-dim text-accent", dot: "bg-accent" },
  "offering-now":        { label: "Offering now",             className: "border-accent-border bg-accent-dim text-accent", dot: "bg-accent" },
  applied:               { label: "Applied",                  className: "border-accent-border bg-accent-dim text-accent", dot: "bg-accent" },
  demonstrated:          { label: "Demonstrated capability",  className: "border-accent-border bg-accent-dim text-accent", dot: "bg-accent" },

  /* Happening now — pulsing accent */
  "in-progress":         { label: "In progress",              className: "border-line bg-white/[0.04] text-ink",           dot: "bg-accent animate-pulse-ring" },
  practicing:            { label: "Practicing",               className: "border-line bg-white/[0.04] text-ink",           dot: "bg-accent animate-pulse-ring" },
  "research-active":     { label: "Research — active",        className: "border-accent-border bg-accent-dim text-accent", dot: "border border-accent" },

  /* Study — neutral */
  "learning-experiment": { label: "Learning experiment",      className: "border-line bg-white/[0.03] text-ink-muted",     dot: "bg-ink-faint" },
  "actively-studying":   { label: "Currently learning",       className: "border-line bg-white/[0.03] text-ink-muted",     dot: "bg-ink-faint" },

  /* Future — dashed, quiet */
  planned:               { label: "Planned",                  className: "border-dashed border-line-strong text-ink-faint" },
  "future-specialization": { label: "Future specialization",  className: "border-dashed border-line-strong text-ink-faint" },
  "in-development":      { label: "In development",           className: "border-dashed border-line-strong text-ink-faint" },
};

export function StatusBadge({ status, className }: { status: Status; className?: string }) {
  const s = styles[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-2.5 py-1 font-mono text-xs leading-none",
        s.className,
        className
      )}
    >
      {s.dot ? <span className={cn("size-1.5 shrink-0 rounded-full", s.dot)} aria-hidden="true" /> : null}
      {s.label}
    </span>
  );
}
