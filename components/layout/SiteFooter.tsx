import Link from "next/link";
import { Github, Mail } from "lucide-react";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-[1200px] px-6 py-16 md:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-lg font-semibold tracking-tight text-ink">
              NoL<span className="text-accent">.</span>
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-muted">{site.tagline}</p>
            <p className="mt-6 flex items-center gap-2.5 font-mono text-xs text-ink-faint">
              <span className="size-1.5 rounded-full bg-accent animate-pulse-ring" aria-hidden="true" />
              {site.statusLine}
            </p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-faint">Sitemap</p>
            <ul className="mt-4 space-y-2.5">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-ink-muted transition-colors duration-200 hover:text-ink">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-faint">Connect</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 text-sm text-ink-muted transition-colors duration-200 hover:text-ink">
                  <Mail className="size-4" aria-hidden="true" /> {site.email}
                </a>
              </li>
              <li>
                <a href={site.socials[0].href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-ink-muted transition-colors duration-200 hover:text-ink">
                  <Github className="size-4" aria-hidden="true" /> GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-ink-faint">© {new Date().getFullYear()} NoL</p>
          <p className="font-mono text-xs text-ink-faint">Built with Next.js · Deployed on Vercel</p>
        </div>
      </div>
    </footer>
  );
}
