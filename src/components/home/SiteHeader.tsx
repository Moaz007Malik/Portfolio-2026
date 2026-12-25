"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { MotionToggle } from "@/components/ink/Toggles";
import { lockScroll, scrollToTarget } from "@/components/ink/scroll";

export const navLinks = [
  { label: "Work", href: "/#work" },
  { label: "Hire me", href: "/services/" },
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Resume", href: "/resume/" },
  { label: "Writing", href: "/blog/" },
  { label: "Contact", href: "/#contact" },
];

interface Props {
  name: string;
  email?: string;
  socials?: { label: string; href: string }[];
  /** Skip the full top bar and always show the menu pill. */
  alwaysCompact?: boolean;
}

export default function SiteHeader({
  name,
  email,
  socials = [],
  alwaysCompact = false,
}: Props) {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const compact = alwaysCompact || scrolled;
  const [first, ...rest] = name.split(" ");
  const links = navLinks;

  useEffect(() => {
    if (alwaysCompact) return;
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.55);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [alwaysCompact]);

  const wasOpen = useRef(false);
  useEffect(() => {
    if (open === wasOpen.current) return;
    wasOpen.current = open;
    lockScroll(open);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = useCallback(
    (e: React.MouseEvent, href: string) => {
      e.preventDefault();
      setOpen(false);
      if (href.startsWith("/#") && pathname === "/") {
        window.setTimeout(() => scrollToTarget(href.slice(1)), open ? 450 : 0);
      } else {
        router.push(href);
      }
    },
    [pathname, router, open]
  );

  return (
    <>
      {/* Full top bar (hero state) */}
      {!alwaysCompact && (
      <header
        className={`fixed inset-x-0 top-0 z-[70] flex items-start justify-between px-5 pt-5 text-white mix-blend-difference transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] md:px-8 md:pt-7 ${
          compact ? "pointer-events-none -translate-y-6 opacity-0" : "opacity-100"
        }`}
      >
        <Link href="/" onClick={(e) => go(e, "/#top")} className="label leading-[1.35]">
          <span className="block">{first}</span>
          <span className="block">{rest.join(" ")}</span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={(e) => go(e, link.href)} className="label hover-line">
              {link.label}
            </Link>
          ))}
          <MotionToggle />
        </nav>
      </header>
      )}

      {/* Floating pill */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="site-menu"
        className={`label fixed right-5 top-5 z-[76] flex h-11 items-center gap-3 rounded-full px-5 shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-[opacity,transform,background-color,color] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] md:right-8 ${
          open ? "bg-background text-foreground" : "bg-surface text-foreground"
        } ${compact || open ? "translate-y-0 opacity-100" : "max-md:translate-y-0 max-md:opacity-100 md:pointer-events-none md:-translate-y-4 md:opacity-0"}`}
      >
        <span>{open ? "Close" : "Menu"}</span>
        <span className="relative block h-2.5 w-4">
          <span
            className={`absolute left-0 h-px w-full bg-current transition-transform duration-500 ${
              open ? "top-1/2 rotate-45" : "top-0"
            }`}
          />
          <span
            className={`absolute left-0 h-px w-full bg-current transition-transform duration-500 ${
              open ? "top-1/2 -rotate-45" : "bottom-0"
            }`}
          />
        </span>
      </button>

      {/* Full-screen menu */}
      <div
        id="site-menu"
        data-open={open}
        className="group/menu fixed inset-0 z-[74] flex flex-col justify-between bg-foreground px-5 pb-6 pt-24 text-background [clip-path:circle(0px_at_calc(100%_-_64px)_42px)] [transition:clip-path_0.8s_cubic-bezier(0.87,0,0.13,1),visibility_0s_0.8s] invisible data-[open=true]:visible data-[open=true]:[clip-path:circle(150%_at_calc(100%_-_64px)_42px)] data-[open=true]:[transition:clip-path_1s_cubic-bezier(0.87,0,0.13,1),visibility_0s] md:px-8 md:pb-8"
        aria-hidden={!open}
        data-lenis-prevent
      >
        <nav aria-label="Menu" className="flex flex-col">
          {links.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={(e) => go(e, link.href)}
              tabIndex={open ? 0 : -1}
              className="group flex items-start gap-4 border-b border-background/15 py-1 md:gap-8"
            >
              <span className="label mt-[0.9em] w-8 opacity-0 transition-opacity duration-500 group-data-[open=true]/menu:opacity-60">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="line-mask">
                <span
                  className="display block translate-y-[110%] text-[min(15vw,11vh)] transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-4 group-data-[open=true]/menu:translate-y-0"
                  style={{ transitionDelay: open ? `${450 + i * 60}ms` : "0ms" }}
                >
                  {link.label}
                </span>
              </span>
            </Link>
          ))}
        </nav>

        <div className="flex flex-col gap-4 opacity-0 transition-opacity duration-700 group-data-[open=true]/menu:opacity-100 group-data-[open=true]/menu:delay-700 md:flex-row md:items-end md:justify-between">
          {email && (
            <a href={`mailto:${email}`} tabIndex={open ? 0 : -1} className="label hover-line self-start">
              {email}
            </a>
          )}
          <div className="flex flex-wrap items-center gap-6 pr-20 md:pr-24">
            {socials.map((s) => (
              <a
                key={s.href}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={open ? 0 : -1}
                className="label hover-line"
              >
                {s.label} ↗
              </a>
            ))}
            <MotionToggle />
          </div>
        </div>
      </div>
    </>
  );
}
