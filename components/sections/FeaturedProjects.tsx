import { Section } from "@/components/layout/Section";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { Reveal } from "@/components/motion/Reveal";
import { featuredProjects } from "@/content/projects";

export function FeaturedProjects() {
  return (
    <Section id="projects">
      <SectionHeader
        index="03"
        title="Featured projects"
        description="Selected builds. Every entry carries a verified status and a source link."
      />
      <div className="mt-12">
        {featuredProjects.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project, i) => (
              <Reveal key={project.slug} delay={i * 80}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal>
            <EmptyState eyebrow="In progress">
              No public projects have shipped yet. The first builds are in development — each appears here
              with its source and an honest status label as soon as it reaches a verifiable state.
            </EmptyState>
          </Reveal>
        )}
      </div>
    </Section>
  );
}
