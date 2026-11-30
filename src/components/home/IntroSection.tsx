"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefs } from "@/components/ink/prefs";

gsap.registerPlugin(ScrollTrigger);

export default function IntroSection({ text }: { text: string }) {
  const sectionRef = useRef<HTMLElement>(null);
  const { motion } = usePrefs();
  const words = text.trim().split(/\s+/);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!motion) {
        gsap.set(".intro-word", { opacity: 1 });
        gsap.set(".intro-progress", { scaleX: 1 });
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=150%",
          pin: true,
          scrub: 0.6,
        },
      });
      tl.fromTo(".intro-word", { opacity: 0.16 }, { opacity: 1, ease: "none", stagger: 0.1, duration: 0.5 }, 0).fromTo(
        ".intro-progress",
        { scaleX: 0 },
        { scaleX: 1, ease: "none", duration: tl.duration() || words.length * 0.1 },
        0
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [words.length, motion]);

  return (
    <section
      id="intro"
      ref={sectionRef}
      aria-label="Introduction"
      className="relative flex h-[100svh] items-center justify-center overflow-hidden px-5 md:px-8"
    >
      <div className="mx-auto max-w-[1180px] text-center">
        <p className="text-[clamp(1.35rem,2.6vw,2.75rem)] leading-[1.18] tracking-[-0.02em] text-foreground/90">
          {words.map((word, i) => (
            <span key={i} className="intro-word inline">
              {word}
              {i < words.length - 1 ? " " : ""}
            </span>
          ))}
        </p>
        <div className="mx-auto mt-12 h-px w-40 bg-faint">
          <div className="intro-progress h-full origin-left bg-foreground" style={{ transform: "scaleX(0)" }} />
        </div>
      </div>
    </section>
  );
}
