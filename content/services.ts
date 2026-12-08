export type ServiceStatus = "offering-now" | "in-development";

export interface Service {
  name: string;
  description: string;
  status: ServiceStatus;
}

/** TODO(user): flip to "offering-now" only when genuinely deliverable. */
export const services: Service[] = [
  {
    name: "Web application development",
    description: "Accessible, performant sites and apps on Next.js and TypeScript.",
    status: "in-development",
  },
  {
    name: "Web security review",
    description: "Structured review of common web vulnerabilities and hardened configuration.",
    status: "in-development",
  },
];
