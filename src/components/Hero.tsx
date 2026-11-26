"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 3.2 });

      tl.from(".hero-line", {
        yPercent: 100,
        duration: 1.2,
        ease: "power4.out",
        stagger: 0.1,
      })
        .from(
          subtitleRef.current,
          {
            opacity: 0,
            y: 30,
            duration: 1,
            ease: "power3.out",
          },
          "-=0.5"
        )
        .from(
          scrollIndicatorRef.current,
          {
            opacity: 0,
            y: 20,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.3"
        );

      gsap.to(titleRef.current, {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(scrollIndicatorRef.current, {
        opacity: 0,
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "20% top",
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex flex-col items-center justify-center px-6 hero-gradient overflow-hidden"
    >
      <div className="max-w-7xl w-full mx-auto text-center">
        <h1
          ref={titleRef}
          className="text-[clamp(3rem,15vw,12rem)] font-bold leading-[0.85] tracking-tighter mb-6"
        >
          <div className="overflow-hidden">
            <span className="hero-line inline-block">Moaz</span>
          </div>
          <div className="overflow-hidden">
            <span className="hero-line inline-block text-accent">Munawar</span>
          </div>
        </h1>

        <div ref={subtitleRef} className="space-y-4 mb-12">
          <p className="text-xl md:text-2xl text-muted tracking-wide">
            Full Stack Software Engineer
          </p>
          <p className="text-base md:text-lg text-muted/60">
            MERN • Next.js • TypeScript • Node.js
          </p>
          <p className="text-sm text-muted/40 tracking-widest uppercase">
            Based in Lahore, Pakistan
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-20">
          <a
            href="#work"
            className="px-8 py-4 bg-accent text-background font-semibold text-sm uppercase tracking-widest hover:bg-accent/90 transition-colors"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            View Work
          </a>
          <a
            href="#contact"
            className="px-8 py-4 border border-foreground/20 text-foreground font-semibold text-sm uppercase tracking-widest hover:border-accent hover:text-accent transition-colors"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Get in Touch
          </a>
        </div>
      </div>

      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="text-xs uppercase tracking-widest text-muted">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-accent to-transparent" />
      </div>

      <div className="absolute top-20 right-10 hidden lg:block">
        <div className="text-xs text-muted/40 tracking-widest uppercase rotate-90 origin-right">
          Available for opportunities
        </div>
      </div>
    </section>
  );
}
