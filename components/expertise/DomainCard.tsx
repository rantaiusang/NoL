import { ArrowUpRight } from "lucide-react";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { stageToStatus } from "@/lib/capability";
import type { Domain } from "@/content/expertise";

export function DomainCard({ domain }: { domain: Domain }) {
  return (
    <article className="rounded-md border border-line bg-surface p-6 md:p-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <header className="lg:col-span-4">
          <p className="font-mono text-xs font-medium text-ink-faint">{domain.code}</p>
          <h2 className="mt-3 text-xl font-semibold tracking-[-0.01em] text-ink">{domain.name}</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">{domain.description}</p>
        </header>

        <div className="lg:col-span-8">
          {domain.stages.map((detail, i) => (
            <div key={detail.stage} className={i > 0 ? "mt-5 border-t border-line pt-5" : undefined}>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <StatusBadge status={stageToStatus[detail.stage]} />
                {detail.evidence?.map((ev) => (
                  <a
                    key={ev.href}
                    href={ev.href}
                    className="inline-flex items-center gap-1 font-mono text-xs text-accent transition-colors duration-200 hover:text-accent-hover"
                  >
                    {ev.label}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
              <ul className="mt-3 space-y-1.5">
                {detail.items.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-ink-muted">
                    <span className="mt-[7px] size-1 shrink-0 rounded-full bg-ink-faint" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}
