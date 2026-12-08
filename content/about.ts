export interface ProfileRow {
  label: string;
  value: string;
}

export interface JourneyPhase {
  index: string;
  title: string;
  description: string;
  status: "in-progress" | "planned";
}

export interface Principle {
  n: string;
  title: string;
  body: string;
}

export interface Value {
  n: string;
  title: string;
  body: string;
}

export const introduction = {
  paragraphs: [
    "NoL is the personal technology practice of an independent builder working across computer science, software engineering, and security. The practice is young — deliberately so. Rather than performing expertise ahead of the evidence, it is being earned: fundamentals studied properly, systems built for real, and the entire process documented in public.",
    "This website is the practice's first production system. Its design system, content model, and honesty rules were built before a single claim was made on it — including the rule that nothing is published here without a status that reflects reality.",
  ],
};

/** TODO(user): personalize freely — add a real name or location only if you want them public. */
export const profile: ProfileRow[] = [
  { label: "Practice", value: "Independent" },
  { label: "Focus", value: "CS · Security · Web" },
  { label: "Method", value: "Learn → build → document" },
  { label: "Status", value: "Building in public" },
];

/** Phases, not dates. Append real milestones (with real dates) as they happen. */
export const journeyPhases: JourneyPhase[] = [
  {
    index: "01",
    title: "Foundations",
    description:
      "Core computer science — algorithms, data structures, complexity — studied deliberately before being leaned on.",
    status: "in-progress",
  },
  {
    index: "02",
    title: "First systems",
    description:
      "Applying fundamentals to real builds. This website is the first: designed, engineered, and documented in the open.",
    status: "in-progress",
  },
  {
    index: "03",
    title: "Security and cryptography depth",
    description:
      "Structured study tracks in applied cryptography and post-quantum migration.",
    status: "planned",
  },
  {
    index: "04",
    title: "Independent services",
    description:
      "Professional offerings introduced only once the underlying capability is demonstrated in public work.",
    status: "planned",
  },
];

export const philosophy: Principle[] = [
  {
    n: "01",
    title: "Fundamentals first",
    body: "Frameworks change; foundations compound. Study the permanent parts of computer science before the fashionable ones.",
  },
  {
    n: "02",
    title: "Build in public",
    body: "Every concept is tested against a real build. Understanding that cannot survive contact with production is not understanding yet.",
  },
  {
    n: "03",
    title: "Document everything",
    body: "Notes, decisions, and dead ends are published. The record is the curriculum — and the proof.",
  },
  {
    n: "04",
    title: "Security by default",
    body: "Threat modeling, least privilege, and hardened configuration are habits, not add-ons.",
  },
];

export const vision = {
  paragraphs: [
    "NoL is being built toward a small, deliberate professional practice: careful engineering for people who need systems that are honest about their limits.",
    "That future is earned, not announced. Services will be offered when the work behind them is verifiable — until then, the priority is depth in security and cryptography, and the judgment that only comes from shipping real systems.",
  ],
  points: [
    "Projects ship before they are claimed",
    "Notes are published as the record of study",
    "Services launch only when genuinely deliverable",
    "The portfolio grows by evidence, not adjectives",
  ],
};

export const values: Value[] = [
  {
    n: "01",
    title: "Honesty over impression",
    body: "Statuses say what things actually are. No invented metrics, borrowed credibility, or claims ahead of evidence.",
  },
  {
    n: "02",
    title: "Depth over breadth",
    body: "Fewer things, understood properly — especially in security and cryptography, where shallow confidence is dangerous.",
  },
  {
    n: "03",
    title: "Privacy as a default",
    body: "This site runs without ads and without tracking cookies. Systems should respect the people using them.",
  },
  {
    n: "04",
    title: "Independence and ownership",
    body: "Own the tools, the infrastructure, and the mistakes. Outsourced understanding is not understanding.",
  },
];
