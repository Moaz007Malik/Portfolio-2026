"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Two huge lines, first pinned left and second right, drifting into place on scroll. */
export function SplitHeading({ lines, as: Tag = "h2" }: { lines: [string, string]; as?: "h2" | "h3" }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const scrub = { trigger: el, start: "top bottom", end: "bottom 40%", scrub: true };
      gsap.fromTo(".sh-0", { xPercent: -18 }, { xPercent: 0, ease: "none", scrollTrigger: scrub });
      gsap.fromTo(".sh-1", { xPercent: 18 }, { xPercent: 0, ease: "none", scrollTrigger: scrub });
    }, el);
    return () => ctx.revert();
  }, []);

  const plain = lines.join(" ");
  return (
    <Tag ref={ref} className="display text-[16vw] md:text-[11vw]">
      <span className="sr-only">{plain}</span>
      <span aria-hidden className="sh-0 block whitespace-nowrap">
        {lines[0]}
      </span>
      <span aria-hidden className="sh-1 block whitespace-nowrap text-right">
        {lines[1]}
      </span>
    </Tag>
  );
}

/** Fades rows in as they enter the viewport. */
export function useRowReveal(scope: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(".ink-row", { autoAlpha: 0, y: 40 });
      ScrollTrigger.batch(".ink-row", {
        start: "top 92%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.08, overwrite: true }),
      });
    }, scope);
    return () => ctx.revert();
  }, [scope]);
}

export function InkRow({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className="ink-row group relative block overflow-hidden border-t border-border last:border-b">
      <span
        aria-hidden
        className="absolute inset-0 origin-bottom scale-y-0 bg-foreground transition-transform duration-[650ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
      />
      <div
        className={`relative z-10 grid items-baseline gap-x-6 gap-y-2 px-1 py-6 transition-[color,padding] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:px-4 group-hover:text-background md:py-8 ${className}`}
      >
        {children}
      </div>
    </Link>
  );
}

/** Muted text that stays legible on the inverted hover fill. */
export const mutedOnRow = "text-muted transition-colors duration-500 group-hover:text-background/60";
