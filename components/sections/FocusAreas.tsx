import { Section } from "@/components/layout/Section";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Reveal } from "@/components/motion/Reveal";
import { focusAreas } from "@/content/expertise";

export function FocusAreas() {
  return (
    <Section id="focus">
      <SectionHeader
        index="02"
        title="Technology focus areas"
        description="Eight domains. One honest level for each — applied, actively studied, or planned."
      />
      <Reveal className="mt-12 overflow-hidden rounded-md border border-line bg-line lg:grid lg:grid-cols-2">
        {focusAreas.map((area) => (
          <div key={area.code} className="bg-bg p-6 md:p-8">
            <div className="flex items-center justify-between gap-4">
              <p className="font-mono text-xs font-medium text-ink-faint">{area.code}</p>
              <StatusBadge status={area.level} />
            </div>
            <h3 className="mt-4 text-xl font-semibold tracking-[-0.01em] text-ink">{area.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{area.description}</p>
          </div>
        ))}
      </Reveal>
    </Section>
  );
}
