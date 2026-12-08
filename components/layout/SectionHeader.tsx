import { Reveal } from "@/components/motion/Reveal";

interface SectionHeaderProps {
  index: string;
  title: string;
  description?: string;
}

export function SectionHeader({ index, title, description }: SectionHeaderProps) {
  return (
    <div className="border-t border-line pt-8">
      <Reveal className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-faint lg:col-span-2">
          {index}
        </p>
        <h2 className="text-[clamp(1.625rem,3vw,2rem)] font-semibold leading-[1.2] tracking-[-0.01em] text-ink lg:col-span-7">
          {title}
        </h2>
        {description ? (
          <p className="max-w-xs text-sm leading-relaxed text-ink-muted lg:col-span-3 lg:justify-self-end lg:pt-1">
            {description}
          </p>
        ) : null}
      </Reveal>
    </div>
  );
}
