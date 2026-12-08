import { Section } from "@/components/layout/Section";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Reveal } from "@/components/motion/Reveal";
import { publishedNotes, researchAreas } from "@/content/research";

export function ResearchPreview() {
  return (
    <Section id="research">
      <SectionHeader
        index="04"
        title="Research and learning"
        description="Open notes from active study areas. Published writing follows as the research section grows."
      />
      <ul className="mt-12 border-t border-line">
        {researchAreas.map((area) => (
          <li key={area.code}>
            <Reveal className="grid grid-cols-1 gap-3 border-b border-line py-6 sm:grid-cols-[3.5rem_1fr_auto] sm:items-center sm:gap-6">
              <span className="font-mono text-xs text-ink-faint">{area.code}</span>
              <div>
                <h3 className="text-base font-medium text-ink">{area.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-muted">{area.description}</p>
              </div>
              <StatusBadge status={area.status === "active" ? "research-active" : "planned"} />
            </Reveal>
          </li>
        ))}
      </ul>
      <div className="mt-8">
        {publishedNotes.length > 0 ? (
          <ArrowLink href="/research">Read all research notes</ArrowLink>
        ) : (
          <p className="font-mono text-xs text-ink-faint">Published notes — first entries in drafting</p>
        )}
      </div>
    </Section>
  );
}
