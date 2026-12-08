import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { CopyEmailButton } from "@/components/contact/CopyEmailButton";
import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/lib/site";

export function ContactCTA() {
  return (
    <section id="contact" className="py-16 md:py-24 xl:py-32">
      <Container>
        <Reveal className="relative overflow-hidden rounded-lg border border-line bg-surface px-6 py-16 text-center md:py-24">
          <div className="bg-grid-dots absolute inset-0 opacity-60" aria-hidden="true" />
          <div className="relative">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-faint">
              06 · Contact
            </p>
            <h2 className="mx-auto mt-6 max-w-lg text-balance text-[clamp(1.75rem,4vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.01em] text-ink">
              Have a project in mind, or a problem worth studying?
            </h2>
            <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-ink-muted">
              Email is the fastest way to reach NoL. Expect a direct, technical reply.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button href={`mailto:${site.email}`} size="lg">{site.email}</Button>
              <CopyEmailButton email={site.email} />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
