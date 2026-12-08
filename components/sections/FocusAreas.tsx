import { Section } from "@/components/layout/Section";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Reveal } from "@/components/motion/Reveal";
import { domains } from "@/content/expertise";
import { peakStage, stageToStatus } from "@/lib/capability";

export function FocusAreas() {
  return (
    <Section id="focus">
      <SectionHeader
        index="02"
        title="Technology focus areas"
        description="Eight domains, one honest peak stage each. The full breakdown lives in Expertise."
      />
      <Reveal className="mt-12 overflow-hidden rounded-md border border-line bg-line lg:grid lg:grid-cols-2">
        {domains.map((domain) => (
          <div key={domain.code} className="bg-bg p-6 md:p-8">
            <div className="flex items-center justify-between gap-4">
              <p className="font-mono text-xs font-medium text-ink-faint">{domain.code}</p>
              <StatusBadge status={stageToStatus[peakStage(domain)]} />
            </div>
            <h3 className="mt-4 text-xl font-semibold tracking-[-0.01em] text-ink">{domain.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{domain.description}</p>
          </div>
        ))}
      </Reveal>
      <div className="mt-8">
        <ArrowLink href="/expertise">Full capability breakdown</ArrowLink>
      </div>
    </Section>
  );
}
