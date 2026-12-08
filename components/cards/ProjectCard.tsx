import { ArrowUpRight } from "lucide-react";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Tag } from "@/components/ui/Tag";
import type { Project } from "@/content/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex h-full flex-col rounded-md border border-line bg-surface p-6 transition-[border-color,transform] duration-200 ease-standard hover:-translate-y-0.5 hover:border-accent-border">
      <div className="flex items-center justify-between gap-4">
        <StatusBadge status={project.status} />
        <span className="font-mono text-xs text-ink-faint">{project.year}</span>
      </div>
      <h3 className="mt-4 text-xl font-semibold tracking-[-0.01em] text-ink">{project.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-muted">{project.summary}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.stack.slice(0, 4).map((s) => <Tag key={s}>{s}</Tag>)}
        {project.stack.length > 4 && <Tag>+{project.stack.length - 4}</Tag>}
      </div>
      {(project.repoUrl || project.liveUrl) && (
        <div className="mt-auto flex items-center gap-5 pt-5">
          {project.repoUrl && (
            <a href={project.repoUrl} target="_blank" rel="noopener noreferrer"
               className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-hover">
              Source <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          )}
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
               className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-hover">
              Live <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          )}
        </div>
      )}
    </article>
  );
}
