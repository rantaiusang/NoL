export const site = {
  name: "NoL",
  tagline: "Building digital systems for the next computing era.",
  description:
    "NoL is an independent technology practice exploring computer science, secure software engineering, and emerging technologies — post-quantum cryptography, quantum computing, and AI.",
  // TODO(user): real domain before deploy
  url: "https://nol.dev",
  // TODO(user): real email
  email: "hello@nol.dev",
  // TODO(user): confirm this reflects your actual current focus — it appears in hero + footer
  statusLine: "Currently studying applied cryptography and building this portfolio",
  nav: [
    { index: "01", label: "About", href: "/about" },
    { index: "02", label: "Expertise", href: "/expertise" },
    { index: "03", label: "Projects", href: "/projects" },
    { index: "04", label: "Research", href: "/research" },
    { index: "05", label: "Services", href: "/services" },
    { index: "06", label: "Contact", href: "/contact" },
  ],
  // TODO(user): real profile URL, or delete the entry
  socials: [{ label: "GitHub", href: "https://github.com/nol" }],
} as const;
