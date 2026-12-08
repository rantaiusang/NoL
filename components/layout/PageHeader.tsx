import { Reveal } from "@/components/motion/Reveal";
import { Container } from "./Container";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  lead: string;
}

export function PageHeader({ eyebrow, title, lead }: PageHeaderProps) {
  return (
    <header className="border-b border-line">
      <Container>
        <div className="py-16 md:py-24">
          <Reveal>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-faint">
              {eyebrow}
            </p>
            <h1 className="mt-6 max-w-2xl text-balance text-[clamp(2rem,4vw,2.75rem)] font-semibold leading-[1.15] tracking-[-0.015em] text-ink">
              {title}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-[1.7] text-ink-muted">{lead}</p>
          </Reveal>
        </div>
      </Container>
    </header>
  );
}
