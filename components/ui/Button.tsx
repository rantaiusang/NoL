import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-sm font-medium transition-colors duration-200 ease-standard disabled:opacity-40";

const variantStyles: Record<Variant, string> = {
  primary: "bg-accent-strong text-white hover:bg-accent-hover active:bg-accent-pressed",
  secondary:
    "border border-line-strong text-ink hover:border-white/20 hover:bg-white/[0.06] active:bg-white/[0.08]",
  ghost: "text-accent hover:text-accent-hover",
};

const sizeStyles: Record<Size, string> = {
  sm: "h-9 px-3.5 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base",
};

interface ButtonProps {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  href?: string;
  external?: boolean;
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
}

export function Button({
  children, variant = "primary", size = "md", href, external, className, type = "button", onClick, disabled,
}: ButtonProps) {
  const classes = cn(baseStyles, variantStyles[variant], sizeStyles[size], className);

  if (href && (external || href.startsWith("mailto:"))) {
    return (
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className={classes}
      >
        {children}
        {external ? <ArrowUpRight className="size-4" aria-hidden="true" /> : null}
      </a>
    );
  }

  if (href) {
    return <Link href={href} className={classes}>{children}</Link>;
  }

  return <button type={type} onClick={onClick} disabled={disabled} className={classes}>{children}</button>;
}
