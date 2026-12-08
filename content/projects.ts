export type ProjectStatus = "shipped" | "in-progress" | "learning-experiment" | "planned";

export type PhaseState = "done" | "active" | "planned";

export interface ProjectMedia {
  src: string;        // /public path
  alt: string;
  caption?: string;
  width: number;
  height: number;
}

export interface ProjectPhase {
  title: string;
  description: string;
  /** Progress marker — only set from real observation, never aspiration. */
  state?: PhaseState;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;            // one line — cards + meta description
  status: ProjectStatus;
  year: string;
  period?: string;
  featured?: boolean;
  role?: string;              // absent → "to be documented" state
  stack: string[];            // empty → "to be documented" state
  overview: string;           // required — the one honest paragraph every entry has
  problem?: string;           // absent → honest pending block
  objectives: string[];
  process: ProjectPhase[];
  results: string[];          // empty → pending (outcomes are never invented)
  lessons: string[];          // empty → pending (captured at close)
  media?: ProjectMedia[];
  repoUrl?: string;
  liveUrl?: string;
}

/**
 * STATUS POLICY — enforced by review:
 *  - "shipped" requires a working public artifact (live or repo).
 *  - Labs / study tools → "learning-experiment".
 *  - Everything not verified → "in-progress" or "planned".
 *  - results[] stays empty until outcomes actually exist.
 */
export const projects: Project[] = [
  {
    slug: "nol-personal-platform",
    title: "NoL Personal Platform",
    tagline: "This website — the design-system-driven platform behind the NoL practice.",
    status: "in-progress",
    year: "2025",
    period: "2025 — present",
    featured: true,
    role: "Designer & engineer (solo)",
    stack: ["Next.js 15", "TypeScript", "Tailwind CSS v4", "Lucide", "Vercel"],
    overview:
      "NoL Personal Platform is the production website and content system for the NoL practice: portfolio, capability matrix, research notes, and — eventually — professional services. It is being built in public, stage by stage, and every claim published on it is governed by a status system that forbids unevidenced statements.",
    problem:
      "An independent builder at the start of a career faces a credibility trap: conventional portfolios overstate, and audiences know it. The platform needed to earn trust through verifiable honesty instead — publishing only what is real, with its actual status attached, and making that honesty part of the interface rather than a disclaimer.",
    objectives: [
      "Publish a professional web presence without a single fabricated claim",
      "Make project, research, and service status a first-class element of the interface",
      "Hold a 95+ Lighthouse baseline for performance and accessibility",
      "Keep all content maintainable through typed data structures",
    ],
    process: [
      { title: "Architecture & design system", description: "Requirements analysis, sitemap, and design tokens defined before any UI existed.", state: "done" },
      { title: "Foundation", description: "Next.js scaffold, token layer, typography, and an accessible header/footer shell.", state: "done" },
      { title: "Design system", description: "Reusable primitives — buttons, badges, cards — built against the token layer.", state: "done" },
      { title: "Pages", description: "Homepage, About, and Expertise composed from shared sections; content authored as typed data.", state: "done" },
      { title: "Portfolio & research", description: "Project case studies and the MDX research pipeline.", state: "active" },
      { title: "Hardening & launch", description: "SEO metadata, security headers, and deployment to production.", state: "planned" },
    ],
    results: [],
    lessons: [],
    media: [],
  },

  {
    // TODO(user): verify status, year, period, role, stack, and add problem/objectives.
    slug: "pi-network-dapp-gateway",
    title: "Pi Network dApp Gateway",
    tagline: "A gateway for building and interacting with dApps on the Pi Network.",
    status: "in-progress",
    year: "2025",
    overview:
      "A gateway application for the Pi Network ecosystem, enabling structured interaction between dApp frontends and network APIs. The project is in active development — this case study fills in section by section as milestones land.",
    objectives: [],
    process: [],
    results: [],
    lessons: [],
    media: [],
  },

  {
    // TODO(user): verify status, year, period, role, stack, and add problem/objectives.
    slug: "radar-investor-publishing-platform",
    title: "Radar Investor Digital Publishing Platform",
    tagline: "A digital publishing platform for investment research content.",
    status: "in-progress",
    year: "2025",
    overview:
      "A publishing platform for investment-focused content, designed to present research and analysis in a clean, readable format. In active development — case study sections are completed as milestones are reached.",
    objectives: [],
    process: [],
    results: [],
    lessons: [],
    media: [],
  },

  {
    slug: "pqc-research-lab",
    title: "PQC Research Lab",
    tagline: "A structured lab for post-quantum cryptography study — and the engine behind this site's PQC notes.",
    status: "learning-experiment",
    year: "2025",
    period: "2025 — ongoing",
    role: "Sole researcher",
    stack: ["MDX notes", "Typed content model"],
    overview:
      "A structured study lab for post-quantum cryptography: cataloging scheme families, tracking standardization and migration guidance, and publishing notes in public as understanding develops. It feeds the PQC entries in the research section of this site.",
    problem:
      "Post-quantum migration knowledge is scattered across standards drafts, papers, and blog posts of wildly varying depth. A structured lab turns scattered reading into an organized record — and forces the distinction between 'understood' and 'read once'.",
    objectives: [
      "Build a working-level catalog of the main PQC scheme families — lattice-based, hash-based, code-based",
      "Track NIST-standardized algorithms and migration guidance as they evolve",
      "Publish notes that separate settled understanding from open questions",
    ],
    process: [
      { title: "Survey", description: "Map the landscape of schemes, standards, and migration guidance.", state: "active" },
      { title: "Deep dives", description: "One scheme family at a time, each closed with a written summary.", state: "planned" },
      { title: "Publish", description: "Notes graduate to the research section as they stabilize.", state: "planned" },
    ],
    results: [],
    lessons: [],
    media: [],
  },

  {
    slug: "cybersecurity-learning-lab",
    title: "Cybersecurity Learning Lab",
    tagline: "Hands-on security practice — threat models, hardened builds, and plain-language write-ups.",
    status: "learning-experiment",
    year: "2025",
    period: "2025 — ongoing",
    role: "Sole practitioner",
    stack: ["Threat modeling", "Hardened configuration", "Write-ups (MDX)"],
    overview:
      "A hands-on lab where security study becomes practice: structured threat modeling, hardened configuration applied to real builds, and documented findings. Its first subject is this website itself.",
    problem:
      "Security knowledge that stays theoretical fails exactly when it matters. The lab exists to practice against real configurations and real attack surfaces — starting with this site's own hardening stage.",
    objectives: [
      "Practice structured threat modeling on real projects",
      "Apply hardened configuration — security headers, CSP, least privilege — to this site",
      "Document findings in plain language as public write-ups",
    ],
    process: [
      { title: "Baseline", description: "Assess the current security posture of practice builds.", state: "planned" },
      { title: "Harden", description: "Apply and document concrete improvements.", state: "planned" },
      { title: "Review", description: "Re-check posture and publish findings.", state: "planned" },
    ],
    results: [],
    lessons: [],
    media: [],
  },
];
