"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import InkFluid from "@/components/ink/InkFluid";
import { FitText, SplitChars } from "@/components/ink/text";
import { scrollToTarget } from "@/components/ink/scroll";
import { usePrefs } from "@/components/ink/prefs";
import { useLetterLift } from "@/components/ink/useLetterLift";
import type { SiteSettings } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

/** Splits words into two lines with the most even character count. */
function balance(text: string): string[] {
  const words = text.trim().toUpperCase().split(/\s+/);
  if (words.length < 2) return words;
  let best = 1;
  let bestScore = Infinity;
  for (let i = 1; i < words.length; i++) {
    const score = Math.max(words.slice(0, i).join(" ").length, words.slice(i).join(" ").length);
    if (score < bestScore) {
      bestScore = score;
      best = i;
    }
  }
  return [words.slice(0, best).join(" "), words.slice(best).join(" ")];
}

interface Props {
  settings: SiteSettings;
  ready: boolean;
}

export default function HeroSection({ settings, ready }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const { motion } = usePrefs();
  const lines = balance(settings.heroSubtitle);
  useLetterLift(sectionRef);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(".hero-line .split-char", { yPercent: 115 });
      gsap.set(".hero-meta", { autoAlpha: 0, y: 16 });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!ready) return;
    const ctx = gsap.context(() => {
      gsap.to(".hero-line .split-char", {
        yPercent: 0,
        duration: motion ? 1.5 : 0.01,
        ease: "expo.out",
        stagger: motion ? 0.035 : 0,
        delay: motion ? 0.1 : 0,
        onComplete: () => {
          // Free letters so cursor-lift isn't clipped by the reveal mask
          gsap.set(".hero-line", { overflow: "visible" });
        },
      });
      gsap.to(".hero-meta", {
        autoAlpha: 1,
        y: 0,
        duration: motion ? 1 : 0.01,
        ease: "power3.out",
        stagger: motion ? 0.08 : 0,
        delay: motion ? 0.7 : 0,
      });

      if (!motion) return;

      const scrub = { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: true };
      gsap.to(".hero-line-0", { xPercent: -14, ease: "none", scrollTrigger: scrub });
      gsap.to(".hero-line-1", { xPercent: 14, ease: "none", scrollTrigger: scrub });
      gsap.to(".hero-bottom", {
        autoAlpha: 0,
        y: -40,
        ease: "none",
        scrollTrigger: { ...scrub, end: "40% top" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [ready, motion]);

  return (
    <section id="top" ref={sectionRef} className="relative isolate h-[100svh] min-h-[560px] overflow-hidden bg-background">
      <InkFluid
        className="absolute inset-0"
        active={ready}
        ambient={false}
        strength={0.72}
        seeds={[
          [0.36, 0.6, 0.55, 0.003, -0.001],
          [0.66, 0.4, 0.4, -0.002, 0.002],
        ]}
      />

      <div className="pointer-events-none relative z-10 flex h-full flex-col px-5 pb-5 pt-24 text-white mix-blend-difference md:px-8 md:pb-7">
        <h1 className="sr-only">
          {settings.heroTitle} — {settings.heroSubtitle}
        </h1>

        <div className="flex flex-1 items-center">
          <FitText className="display w-full tracking-[-0.045em]" max={420} fill={0.98}>
            {lines.map((line, i) => (
              <div key={i} className={`hero-line-${i} ${i === 1 ? "text-right" : "text-left"}`}>
                <span data-fit-line className="hero-line line-mask inline-block whitespace-nowrap">
                  <SplitChars text={line} />
                </span>
              </div>
            ))}
          </FitText>
        </div>

        <div className="hero-bottom grid grid-cols-2 items-end gap-4">
          <div className="hero-meta label leading-[1.5]">
            <p>{settings.heroDescription}</p>
            <p>{settings.location}</p>
          </div>
          <div className="hero-meta pointer-events-auto mr-20 flex flex-col items-end gap-3 justify-self-end md:mr-24">
            <a
              href="/services/"
              className="label inline-flex h-10 items-center rounded-full border border-white/60 px-5 transition-colors hover:bg-white hover:text-black"
            >
              Hire me →
            </a>
            <button
              type="button"
              onClick={() => scrollToTarget("#intro")}
              className="label flex items-center gap-2"
            >
              Scroll
              <svg viewBox="0 0 14 14" className="h-3.5 w-3.5" aria-hidden>
                <path d="M7 1v12M2 8l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
