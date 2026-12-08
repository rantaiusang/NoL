import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function ArrowLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors duration-200 ease-standard hover:text-accent-hover",
        className
      )}
    >
      {children}
      <ArrowRight
        className="size-4 transition-transform duration-200 ease-standard group-hover:translate-x-0.5"
        aria-hidden="true"
      />
    </Link>
  );
}
