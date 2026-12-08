import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { DomainCard } from "@/components/expertise/DomainCard";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Reveal } from "@/components/motion/Reveal";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { domains, stageDefinitions } from "@/content/expertise";
import { stageProgression, stageToStatus } from "@/lib/capability";

export const metadata: Metadata = {
  title: "Expertise",
  description:
    "Eight technology domains across four honest capability stages — currently learning, practicing, demonstrated, and future specialization. No claimed certifications.",
};

export default function ExpertisePage() {
  const legend = [...stageProgression].map((stage) =>
    stageDefinitions.find((s) => s.stage === stage)!
  );

  return (
    <>
      <PageHeader
        eyebrow="Expertise"
        title="Capability, stated honestly."
        lead="Eight domains, four stages. Every statement maps to real work or is labeled as study — nothing is claimed ahead of evidence."
      />

      {/* Stage legend — explains the taxonomy before any claim is read */}
      <Section id="stages">
        <Reveal className="rounded-md border border-line bg-surface p-6 md:p-8">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-faint">
            The four stages
          </p>
          <dl className="mt-6 grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2 xl:grid-cols-4">
            {legend.map(({ stage, definition }) => (
              <div key={stage}>
                <dt><StatusBadge status={stageToStatus[stage]} /></dt>
                <dd className="mt-3 text-sm leading-relaxed text-ink-muted">{definition}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Section>

      {/* Domain matrix */}
      <Section id="domains" className="pt-0">
        <div className="space-y-6">
          {domains.map((domain, i) => (
            <Reveal key={domain.code} delay={Math.min(i * 40, 160)}>
              <DomainCard domain={domain} />
            </Reveal>
          ))}
        </div>
        <p className="mt-10 font-mono text-xs text-ink-faint">
          Maintained in <span className="text-ink-muted">content/expertise.ts</span> — capabilities move
          between stages only as evidence appears.
        </p>
      </Section>

      <ContactCTA eyebrow="Contact" />
    </>
  );
}
