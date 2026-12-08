"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { EmptyState } from "@/components/ui/EmptyState";
import type { Project, ProjectStatus } from "@/content/projects";
import { cn } from "@/lib/utils";

type Filter = ProjectStatus | "all";

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "in-progress", label: "In progress" },
  { id: "learning-experiment", label: "Learning experiment" },
  { id: "planned", label: "Planned" },
  { id: "shipped", label: "Shipped" },
];

export function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<Filter>("all");
  const visible = active === "all" ? projects : projects.filter((p) => p.status === active);

  return (
    <div>
      <div role="group" aria-label="Filter projects by status" className="flex flex-wrap gap-2">
        {filters.map((filter) => {
          const count =
            filter.id === "all"
              ? projects.length
              : projects.filter((p) => p.status === filter.id).length;
          const pressed = active === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              aria-pressed={pressed}
              onClick={() => setActive(filter.id)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors duration-200 ease-standard",
                pressed
                  ? "border-accent-border bg-accent-dim text-accent"
                  : "border-line bg-white/[0.03] text-ink-muted hover:border-line-strong hover:text-ink"
              )}
            >
              {filter.label}
              <span className={pressed ? "text-accent/70" : "text-ink-faint"}>{count}</span>
            </button>
          );
        })}
      </div>

      {/* Announces filter results to screen readers */}
      <div aria-live="polite">
        {visible.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        ) : (
          <div className="mt-10">
            <EmptyState eyebrow="Nothing here — yet">
              No projects carry this status right now. When one reaches this stage, it appears here
              automatically.
            </EmptyState>
          </div>
        )}
      </div>
    </div>
  );
}
