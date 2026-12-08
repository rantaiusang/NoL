import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="bg-grid-dots absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1200px] px-6 pb-16 pt-16 md:px-8 md:pb-24 md:pt-24 xl:pb-32 xl:pt-32">
        <Reveal>
          <p className="flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-faint">
            <span className="size-1.5 bg-accent" aria-hidden="true" />
            Independent Technology Builder
          </p>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="mt-8 max-w-3xl text-balance text-[clamp(2.5rem,5.5vw,4rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink">
            Building Digital Systems for the Next Computing Era.
          </h1>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-6 max-w-xl text-lg leading-[1.7] text-ink-muted">
            Exploring computer science, engineering secure systems, and studying emerging technologies.
          </p>
        </Reveal>
        <Reveal delay={240}>
          <p className="mt-8 flex items-center gap-2.5 font-mono text-xs text-ink-faint">
            <span className="size-1.5 shrink-0 rounded-full bg-accent animate-pulse-ring" aria-hidden="true" />
            {site.statusLine}
          </p>
        </Reveal>
        <Reveal delay={320}>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button href="/projects" size="lg">View projects</Button>
            <Button href="/contact" size="lg" variant="secondary">Get in touch</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
