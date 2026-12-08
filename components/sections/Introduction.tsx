import { Section } from "@/components/layout/Section";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";

const principles = [
  { n: "01", label: "Fundamentals first" },
  { n: "02", label: "Build in public" },
  { n: "03", label: "Document everything" },
  { n: "04", label: "Security by default" },
];

export function Introduction() {
  return (
    <Section id="introduction">
      <SectionHeader
        index="01"
        title="A builder working in public."
        description="What NoL is, and the standard every claim on this site is held to."
      />
      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-8">
          <div className="max-w-[68ch] space-y-5 text-base leading-[1.65] text-ink-muted">
            <p>
              NoL is an independent technology practice focused on computer science and secure software
              engineering. The method is deliberately unglamorous: learn the fundamentals deeply, build real
              systems with them, and document what was learned along the way.
            </p>
            <p>
              Everything published here carries its actual status. Projects are labeled shipped, in progress,
              or learning experiments. Research notes are active or planned. Services are listed only when
              they can genuinely be delivered. If something on this site is not yet real, it says so.
            </p>
          </div>
        </Reveal>
        <Reveal delay={100} className="lg:col-span-4">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-faint">
            Working principles
          </p>
          <ul className="mt-4 border-t border-line">
            {principles.map((p) => (
              <li key={p.n} className="flex items-baseline justify-between gap-4 border-b border-line py-4">
                <span className="text-sm font-medium text-ink">{p.label}</span>
                <span className="font-mono text-xs text-ink-faint">{p.n}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
