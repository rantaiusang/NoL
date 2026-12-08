export type CapabilityStage = "learning" | "practicing" | "demonstrated" | "future";

export interface StageEvidence {
  label: string;
  href: string;
}

export interface StageDetail {
  stage: CapabilityStage;
  items: string[];
  /** Required for "demonstrated" — a stage without evidence cannot ship as demonstrated. */
  evidence?: StageEvidence[];
}

export interface Domain {
  code: string;
  name: string;
  description: string;
  stages: StageDetail[];
}

export const stageDefinitions: { stage: CapabilityStage; definition: string }[] = [
  { stage: "learning", definition: "Structured study underway. Not yet applied in real systems." },
  { stage: "practicing", definition: "Applied in real builds today; depth still developing." },
  { stage: "demonstrated", definition: "Verifiable in shipped work, with evidence linked. Nothing reaches this stage by self-assessment." },
  { stage: "future", definition: "A planned deep-focus area. Study has not started in earnest." },
];

/**
 * The capability matrix. TODO(user): tune stages to your reality —
 * add, remove, or reword freely. "Demonstrated" entries must keep evidence links.
 */
export const domains: Domain[] = [
  {
    code: "CS",
    name: "Computer Science",
    description: "The theoretical core everything else stands on.",
    stages: [
      {
        stage: "learning",
        items: [
          "Structured study of algorithms, data structures, and complexity",
          "Computational thinking exercised through regular problem practice",
        ],
      },
      {
        stage: "future",
        items: ["Systems programming and distributed systems, once the fundamentals hold"],
      },
    ],
  },
  {
    code: "WEB",
    name: "Web Development",
    description: "Where study becomes visible, working software.",
    stages: [
      {
        stage: "practicing",
        items: ["TypeScript, React, and Next.js applied in production builds"],
      },
      {
        stage: "demonstrated",
        items: ["This portfolio website — design system, accessible components, and static-first architecture built from scratch"],
              evidence: [{ label: "Case study", href: "/projects/nol-personal-platform" }],
      },
    ],
  },
  {
    code: "SWE",
    name: "Software Engineering",
    description: "The discipline of building systems that last.",
    stages: [
      {
        stage: "practicing",
        items: ["Typed content models and component architecture on real projects"],
      },
      {
        stage: "learning",
        items: ["Automated testing and CI practice, deepening alongside shipping"],
      },
    ],
  },
  {
    code: "SEC",
    name: "Cybersecurity",
    description: "Engineering against how systems actually fail.",
    stages: [
      {
        stage: "learning",
        items: [
          "Threat modeling fundamentals and the OWASP Top 10",
          "Hardened configuration and security-header practice, applied to this site",
        ],
      },
      {
        stage: "future",
        items: ["Security review offered as a professional service"],
      },
    ],
  },
  {
    code: "CRY",
    name: "Cryptography",
    description: "How systems earn — and lose — trust.",
    stages: [
      {
        stage: "learning",
        items: ["Symmetric and asymmetric primitives, hashing, and how protocols compose them"],
      },
      {
        stage: "future",
        items: ["Protocol-level implementation and review"],
      },
    ],
  },
  {
    code: "PQC",
    name: "Post-Quantum Cryptography",
    description: "The migration problem defined by the next computing era.",
    stages: [
      {
        stage: "learning",
        items: [
          "Lattice-based key exchange and signature schemes",
          "Migration paths away from RSA and ECC",
        ],
      },
    ],
  },
  {
    code: "QC",
    name: "Quantum Computing",
    description: "The hardware reality behind the post-quantum deadline.",
    stages: [
      {
        stage: "future",
        items: ["Qubits, gates, and quantum algorithms — begins once cryptography foundations are solid"],
      },
    ],
  },
  {
    code: "AI",
    name: "Artificial Intelligence",
    description: "Capabilities, limits, and the engineering around them.",
    stages: [
      {
        stage: "learning",
        items: ["Model capabilities, limitations, and practical engineering patterns"],
      },
    ],
  },
];
