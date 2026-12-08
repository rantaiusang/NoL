import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Tag } from "@/components/ui/Tag";
import { EmptyState } from "@/components/ui/EmptyState";
import { projects, type ProjectPhase } from "@/content/projects";
import { cn } from "@/lib/utils";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return { title: project.title, description: project.tagline };
}

/* ---------- local render helpers ---------- */

function CaseBlock({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="border-t border-line pt-8">
      <h2 className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-faint">
        {label}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function ListOrPending({ items, note }: { items?: string[]; note: string }) {
  if (!items || items.length === 0) {
    return <EmptyState compact eyebrow="In progress">{note}</EmptyState>;
  }
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-base leading-[1.65] text-ink-muted">
          <span className="mt-2.5 size-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function PhaseMark({ state }: { state: NonNullable<ProjectPhase["state"]> }) {
  if (state === "planned") {
    return <span className="font-mono text-xs text-ink-faint">planned</span>;
  }
  return (
    <span
      className={cn("size-1.5 rounded-full", state === "done" ? "bg-accent" : "bg-accent animate-pulse-ring")}
      role="img"
      aria-label={state === "done" ? "Phase complete" : "Phase in progress"}
    />
  );
}

function RailRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-faint">{label}</dt>
      <dd className="mt-2">{children}</dd>
    </div>
  );
}

/* ---------- page ---------- */

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <>
      <div className="mx-auto max-w-[1200px] px-6 pt-12 md:px-8 md:pt-16">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 font-mono text-xs text-ink-faint transition-colors duration-200 hover:text-ink"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          All projects
        </Link>
      </div>

      <header className="border-b border-line">
        <div className="mx-auto max-w-[1200px] px-6 py-12 md:px-8 md:py-16">
          <div className="flex flex-wrap items-center gap-4">
            <StatusBadge status={project.status} />
            <span className="font-mono text-xs text-ink-faint">{project.period ?? project.year}</span>
          </div>
          <h1 className="mt-6 max-w-3xl text-balance text-[clamp(2rem,4vw,2.75rem)] font-semibold leading-[1.15] tracking-[-0.015em] text-ink">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-[1.7] text-ink-muted">{project.tagline}</p>
        </div>
      </header>

      <div className="mx-auto max-w-[1200px] px-6 py-16 md:px-8 md:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Main column */}
          <div className="space-y-12 lg:col-span-8">
            <p className="max-w-[65ch] text-lg leading-[1.7] text-ink-muted">{project.overview}</p>

            <CaseBlock label="Problem statement">
              {project.problem ? (
                <p className="max-w-[65ch] text-base leading-[1.65] text-ink-muted">{project.problem}</p>
              ) : (
                <EmptyState compact eyebrow="In progress">
                  Documented with the next development milestone.
                </EmptyState>
              )}
            </CaseBlock>

            <CaseBlock label="Objectives">
              <ListOrPending
                items={project.objectives}
                note="Objectives are written down as they are set — not retrofitted."
              />
            </CaseBlock>

            <CaseBlock label="Implementation process">
              {project.process.length > 0 ? (
                <ol className="border-t border-line">
                  {project.process.map((phase, i) => (
                    <li key={phase.title} className="flex gap-5 border-b border-line py-5">
                      <span className="pt-1 font-mono text-xs text-ink-faint">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <h3 className="text-base font-medium text-ink">{phase.title}</h3>
                          {phase.state && <PhaseMark state={phase.state} />}
                        </div>
                        <p className="mt-1.5 max-w-[60ch] text-sm leading-relaxed text-ink-muted">
                          {phase.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              ) : (
                <EmptyState compact eyebrow="In progress">
                  Phases are documented as the work is sequenced.
                </EmptyState>
              )}
            </CaseBlock>

            <CaseBlock label="Screenshots & diagrams">
              {project.media && project.media.length > 0 ? (
                <div className="space-y-6">
                  {project.media.map((m) => (
                    <figure key={m.src}>
                      <Image
                        src={m.src}
                        alt={m.alt}
                        width={m.width}
                        height={m.height}
                        className="rounded-md border border-line"
                      />
                      {m.caption && (
                        <figcaption className="mt-2 font-mono text-xs text-ink-faint">{m.caption}</figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              ) : (
                <EmptyState compact eyebrow="Coming with milestones">
                  Diagrams and screenshots are added as the work produces them — no stock imagery.
                </EmptyState>
              )}
            </CaseBlock>

            <CaseBlock label="Results">
              <ListOrPending
                items={project.results}
                note="Outcomes are recorded when the project reaches its next verifiable milestone — never before."
              />
            </CaseBlock>

            <CaseBlock label="Lessons learned">
              <ListOrPending
                items={project.lessons}
                note="Captured at the project's close; interim reflections are published as research notes."
              />
            </CaseBlock>
          </div>

          {/* Meta rail */}
          <aside className="lg:col-span-4">
            <div className="rounded-md border border-line bg-surface p-6 lg:sticky lg:top-24">
              <dl className="space-y-6">
                <RailRow label="Status">
                  <StatusBadge status={project.status} />
                </RailRow>
                <RailRow label="Period">
                  <p className="font-mono text-sm text-ink">{project.period ?? project.year}</p>
                </RailRow>
                <RailRow label="Role">
                  {project.role ? (
                    <p className="text-sm text-ink">{project.role}</p>
                  ) : (
                    <p className="font-mono text-xs text-ink-faint">To be documented</p>
                  )}
                </RailRow>
                <RailRow label="Stack">
                  {project.stack.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((s) => <Tag key={s}>{s}</Tag>)}
                    </div>
                  ) : (
                    <p className="font-mono text-xs text-ink-faint">To be documented</p>
                  )}
                </RailRow>
                {(project.repoUrl || project.liveUrl) && (
                  <RailRow label="Links">
                    <div className="flex flex-col gap-2">
                      {project.repoUrl && (
                        <a href={project.repoUrl} target="_blank" rel="noopener noreferrer"
                           className="inline-flex items-center gap-1.5 text-sm text-accent transition-colors hover:text-accent-hover">
                          Source <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                           className="inline-flex items-center gap-1.5 text-sm text-accent transition-colors hover:text-accent-hover">
                          Live <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </RailRow>
                )}
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
