import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Tag } from "@/components/ui/Tag";
import type { Project } from "@/content/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative flex h-full flex-col rounded-md border border-line bg-surface p-6 transition-[border-color,transform] duration-200 ease-standard hover:-translate-y-0.5 hover:border-accent-border">
      <div className="flex items-center justify-between gap-4">
        <StatusBadge status={project.status} />
        <span className="font-mono text-xs text-ink-faint">{project.year}</span>
      </div>

      <h3 className="mt-4 text-xl font-semibold tracking-[-0.01em] text-ink">
        {/* Stretched link — the whole card is one target; footer links sit above it */}
        <Link
          href={`/projects/${project.slug}`}
          className="after:absolute after:inset-0 after:content-['']"
        >
          {project.title}
        </Link>
      </h3>

      <p className="mt-2 text-sm leading-relaxed text-ink-muted">{project.tagline}</p>

      {project.stack.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {project.stack.slice(0, 4).map((s) => <Tag key={s}>{s}</Tag>)}
          {project.stack.length > 4 && <Tag>+{project.stack.length - 4}</Tag>}
        </div>
      )}

      <div className="relative z-10 mt-auto flex items-center justify-between gap-4 pt-5">
        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-accent">
          Read case study
          <ArrowRight
            className="size-4 transition-transform duration-200 ease-standard group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm text-ink-muted transition-colors duration-200 hover:text-ink"
          >
            Live <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}
