import { Section } from "@/components/layout/Section";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Reveal } from "@/components/motion/Reveal";
import { services } from "@/content/services";

export function Direction() {
  return (
    <Section id="direction">
      <SectionHeader
        index="05"
        title="Professional direction"
        description="Capabilities are built in the open before they are offered."
      />
      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Reveal className="rounded-md border border-line bg-surface p-6 md:p-8">
          <StatusBadge status="in-progress" />
          <h3 className="mt-4 text-xl font-semibold tracking-[-0.01em] text-ink">Current direction</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            Full attention is on fundamentals — computer science and secure engineering practice — and on
            this site as the first production build.
          </p>
        </Reveal>
        <Reveal delay={100} className="rounded-md border border-line bg-surface p-6 md:p-8">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-faint">
            Planned services
          </p>
          <ul className="mt-4 space-y-5">
            {services.map((s) => (
              <li key={s.name} className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-base font-medium text-ink">{s.name}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-muted">{s.description}</p>
                </div>
                <StatusBadge status={s.status} />
              </li>
            ))}
          </ul>
          <p className="mt-6 border-t border-line pt-4 font-mono text-xs text-ink-faint">
            Services graduate to “Offering now” only when they can be genuinely delivered.
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
