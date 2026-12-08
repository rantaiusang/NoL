export type ProjectStatus =
  | "shipped" | "in-progress" | "learning-experiment" | "planned";

export interface Project {
  slug: string;
  title: string;
  summary: string;
  status: ProjectStatus;
  year: string;
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

/**
 * The homepage and /projects render exclusively from this file.
 * TODO(user): add real projects — even in-progress ones. Nothing fake.
 */
export const projects: Project[] = [];

export const featuredProjects = projects.filter((p) => p.featured);
