"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Github, Menu, X } from "lucide-react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Close on route change
  useEffect(() => setOpen(false), [pathname]);

  // Scroll lock, Esc-to-close, simple focus trap
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    panelRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); buttonRef.current?.focus(); return; }
      if (e.key !== "Tab" || !panelRef.current) return;
      const items = panelRef.current.querySelectorAll<HTMLElement>("a");
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-[1200px] items-center justify-between px-6 md:px-8 lg:h-16">
        <Link href="/" className="text-lg font-semibold tracking-tight text-ink" aria-label="NoL — home">
          NoL<span className="text-accent">.</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-stretch gap-8 lg:flex">
          {site.nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative flex items-center text-sm transition-colors duration-200 ease-standard",
                  active
                    ? "text-ink after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-accent after:content-['']"
                    : "text-ink-muted hover:text-ink"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={site.socials[0].href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="text-ink-muted transition-colors duration-200 hover:text-ink"
          >
            <Github className="size-5" aria-hidden="true" />
          </a>
          <Link
            href="/contact"
            className="inline-flex h-9 items-center rounded-sm border border-line-strong px-3.5 text-sm font-medium text-ink transition-colors duration-200 hover:bg-white/[0.06]"
          >
            Contact
          </Link>
        </div>

        <button
          ref={buttonRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex size-11 items-center justify-center text-ink lg:hidden"
        >
          {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <div id="mobile-nav" ref={panelRef} className="border-t border-line bg-surface shadow-[0_24px_48px_rgba(0,0,0,0.5)] lg:hidden">
          <nav aria-label="Mobile" className="mx-auto max-w-[1200px] px-6 py-4 md:px-8">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className={cn(
                  "flex items-center gap-4 border-b border-line py-3.5 text-base last:border-0",
                  pathname === item.href ? "text-accent" : "text-ink"
                )}
              >
                <span className="font-mono text-xs text-ink-faint">{item.index}</span>
                {item.label}
              </Link>
            ))}
            <a href={`mailto:${site.email}`} className="flex items-center gap-4 py-3.5 text-base text-accent">
              <span className="font-mono text-xs text-ink-faint">@</span>
              Email me
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
