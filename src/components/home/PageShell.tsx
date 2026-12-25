import type { ReactNode } from "react";
import Link from "next/link";
import SmoothScroll from "@/components/SmoothScroll";
import SiteHeader from "./SiteHeader";
import { getSiteSettings } from "@/lib/content";

/** Chrome for pages other than home: menu pill, smooth scroll and a compact contact footer. */
export default async function PageShell({ children }: { children: ReactNode }) {
  const settings = await getSiteSettings();
  const socials = [
    { label: "LinkedIn", href: settings.linkedIn },
    { label: "GitHub", href: settings.github },
    { label: "X", href: settings.twitter },
  ].filter((s) => s.href);

  return (
    <SmoothScroll>
      <SiteHeader name={settings.heroTitle} email={settings.email} socials={socials} alwaysCompact />
      <main className="min-h-screen">{children}</main>

      <footer className="mt-32 border-t border-border px-5 pb-8 pt-16 md:mt-44 md:px-8">
        <Link href="/#contact" className="group block">
          <span className="label text-muted">Have something in mind?</span>
          <span className="display mt-5 block text-[14vw] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-4 md:text-[9vw]">
            Let&apos;s connect →
          </span>
        </Link>
        <div className="label mt-14 grid grid-cols-1 gap-4 border-t border-border pt-6 sm:grid-cols-2 md:grid-cols-4">
          <span>{settings.location}</span>
          <a href={`mailto:${settings.email}`} className="hover-line justify-self-start">
            {settings.email}
          </a>
          <span className="flex flex-wrap gap-5">
            {socials.map((s) => (
              <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="hover-line">
                {s.label} ↗
              </a>
            ))}
            {settings.resume && (
              <Link href="/resume/" className="hover-line">
                Resume ↓
              </Link>
            )}
          </span>
          <span className="md:pr-24 md:text-right">{settings.footerText}</span>
        </div>
      </footer>
    </SmoothScroll>
  );
}
