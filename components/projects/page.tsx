import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { ProjectsExplorer } from "@/components/projects/ProjectsExplorer";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Portfolio of NoL builds, labs, and research tools — every entry carries its verified status, and case studies are completed only as milestones land.",
};

export default function ProjectsPage() {
  const count = (status: string) => projects.filter((p) => p.status === status).length;

  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="Built, being built, and planned."
        lead="Every entry carries its real status. Case studies are completed as milestones land — never ahead of the work."
      />

      <Section id="projects">
        <p className="font-mono text-xs text-ink-faint">
          {String(projects.length).padStart(2, "0")} entries · {count("shipped")} shipped ·{" "}
          {count("in-progress")} in progress · {count("learning-experiment")} learning experiments ·{" "}
          {count("planned")} planned
        </p>

        <div className="mt-6">
          <ProjectsExplorer projects={projects} />
        </div>

        <p className="mt-14 font-mono text-xs text-ink-faint">
          Statuses maintained in <span className="text-ink-muted">content/projects.ts</span> — the
          homepage featured grid reads from the same file.
        </p>
      </Section>
    </>
  );
}
