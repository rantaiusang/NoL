import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Reveal } from "@/components/motion/Reveal";
import { ContactCTA } from "@/components/sections/ContactCTA";
import {
  introduction, journeyPhases, philosophy, profile, values, vision,
} from "@/content/about";

export const metadata: Metadata = {
  title: "About",
  description:
    "NoL is an independent technology practice built on fundamentals, honest status labeling, and learning in public.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="A practice built on fundamentals."
        lead="NoL is an independent technology practice. This page covers what it is, how it learns, and where it is going."
      />

      {/* 01 — Personal introduction */}
      <Section id="introduction">
        <SectionHeader
          index="01"
          title="An independent technology practice."
          description="Who builds under the NoL name — and why the practice works the way it does."
        />
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-8">
            <div className="max-w-[68ch] space-y-5 text-base leading-[1.65] text-ink-muted">
              {introduction.paragraphs.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </div>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-4">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-faint">Profile</p>
            <ul className="mt-4 border-t border-line">
              {profile.map((row) => (
                <li key={row.label} className="flex items-baseline justify-between gap-4 border-b border-line py-4">
                  <span className="text-sm font-medium text-ink">{row.label}</span>
                  <span className="font-mono text-xs text-ink-faint">{row.value}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      {/* 02 — Technology journey */}
      <Section id="journey">
        <SectionHeader
          index="02"
          title="Technology journey"
          description="Documented in phases, not dates — milestones are appended here only as they actually happen."
        />
        <ul className="mt-12 border-t border-line">
          {journeyPhases.map((phase) => (
            <li key={phase.index}>
              <Reveal className="grid grid-cols-1 gap-3 border-b border-line py-6 sm:grid-cols-[3.5rem_1fr_auto] sm:items-center sm:gap-6">
                <span className="font-mono text-xs text-ink-faint">{phase.index}</span>
                <div>
                  <h3 className="text-base font-medium text-ink">{phase.title}</h3>
                  <p className="mt-1 max-w-[60ch] text-sm leading-relaxed text-ink-muted">{phase.description}</p>
                </div>
                <StatusBadge status={phase.status} />
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="mt-8 font-mono text-xs text-ink-faint">The timeline stays honest by construction: nothing is backdated.</p>
      </Section>

      {/* 03 — Learning philosophy */}
      <Section id="philosophy">
        <SectionHeader
          index="03"
          title="Learning philosophy"
          description="How the practice studies — the same four rules behind every project and note."
        />
        <Reveal className="mt-12 overflow-hidden rounded-md border border-line bg-line md:grid md:grid-cols-2">
          {philosophy.map((p) => (
            <div key={p.n} className="bg-bg p-6 md:p-8">
              <p className="font-mono text-xs font-medium text-ink-faint">{p.n}</p>
              <h3 className="mt-4 text-xl font-semibold tracking-[-0.01em] text-ink">{p.title}</h3>
              <p className="mt-2 max-w-[55ch] text-sm leading-relaxed text-ink-muted">{p.body}</p>
            </div>
          ))}
        </Reveal>
      </Section>

      {/* 04 — Professional vision */}
      <Section id="vision">
        <SectionHeader
          index="04"
          title="Professional vision"
          description="Where the practice is headed — stated as direction, not as fact."
        />
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-7">
            <div className="max-w-[60ch] space-y-5 text-base leading-[1.65] text-ink-muted">
              {vision.paragraphs.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </div>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-5">
            <div className="rounded-md border border-line bg-surface p-6 md:p-8">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-faint">
                What this means
              </p>
              <ul className="mt-4 space-y-3">
                {vision.points.map((point) => (
                  <li key={point} className="flex gap-3 text-sm leading-relaxed text-ink-muted">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* 05 — Core values */}
      <Section id="values">
        <SectionHeader
          index="05"
          title="Core values"
          description="The non-negotiables — the same on every page of this site."
        />
        <ul className="mt-12 border-t border-line">
          {values.map((value) => (
            <li key={value.n}>
              <Reveal className="grid grid-cols-1 gap-3 border-b border-line py-8 sm:grid-cols-[3.5rem_1fr] sm:gap-8">
                <span className="font-mono text-xs text-ink-faint">{value.n}</span>
                <div>
                  <h3 className="text-lg font-semibold tracking-[-0.01em] text-ink">{value.title}</h3>
                  <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-ink-muted">{value.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <ContactCTA eyebrow="Contact" />
    </>
  );
}
