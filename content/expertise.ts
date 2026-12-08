export type CapabilityLevel = "applied" | "actively-studying" | "planned";

export interface FocusArea {
  code: string;
  name: string;
  level: CapabilityLevel;
  description: string;
}

/** Domain descriptions describe the field — never claim skill.
 *  TODO(user): set "applied" only where used in real projects. */
export const focusAreas: FocusArea[] = [
  { code: "CS",  name: "Computer Science",             level: "actively-studying", description: "Algorithms, data structures, and the theoretical foundations of computation." },
  { code: "SWE", name: "Software Engineering",         level: "actively-studying", description: "Architecture, testing, and the discipline of maintaining systems over time." },
  { code: "WEB", name: "Web Development",              level: "actively-studying", description: "TypeScript, React, and Next.js — this site is built on them." },
  { code: "SEC", name: "Cybersecurity",                level: "actively-studying", description: "Threat models, secure defaults, and reducing attack surface." },
  { code: "CRY", name: "Applied Cryptography",         level: "actively-studying", description: "Primitives, protocols, and how systems earn — and lose — trust." },
  { code: "PQC", name: "Post-Quantum Cryptography",    level: "actively-studying", description: "Lattice-based schemes and the migration path away from RSA and ECC." },
  { code: "QC",  name: "Quantum Computing",            level: "planned",           description: "Qubits, superposition, and what quantum hardware means for security." },
  { code: "AI",  name: "Artificial Intelligence",      level: "actively-studying", description: "Model capabilities, limits, and the engineering around them." },
];
