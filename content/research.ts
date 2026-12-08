export interface ResearchArea {
  code: string;
  title: string;
  description: string;
  status: "active" | "planned";
}

export const researchAreas: ResearchArea[] = [
  { code: "PQC", title: "Post-quantum migration",        description: "Studying lattice-based key exchange and how existing protocols transition.", status: "active" },
  { code: "QC",  title: "Quantum computing foundations", description: "Working through qubits, gates, and the limits of near-term hardware.",        status: "active" },
  { code: "SEC", title: "Web security practice",         description: "Applying threat modeling and hardened defaults to real builds.",             status: "active" },
];

/** MDX notes arrive in Stage 6 — honest empty state until then. */
export const publishedNotes: { slug: string; title: string }[] = [];
