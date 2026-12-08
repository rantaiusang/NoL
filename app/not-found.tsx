import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-faint">404</p>
        <h1 className="mt-6 max-w-xl text-4xl font-semibold tracking-[-0.015em] text-ink md:text-5xl">
          This page has not shipped yet.
        </h1>
        <p className="mt-4 max-w-md text-base leading-relaxed text-ink-muted">
          The address you requested does not exist — or belongs to a section still under construction.
        </p>
        <div className="mt-10">
          <Button href="/">Back to home</Button>
        </div>
      </div>
    </section>
  );
}
