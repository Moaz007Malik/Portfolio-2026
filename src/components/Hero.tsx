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
        duration: 1.4,
        ease: "power4.out",
        stagger: 0.08,
      })
        .from(
          ".hero-role-line",
          {
            yPercent: 100,
            duration: 1,
            ease: "power3.out",
          },
          "-=0.8"
        )
        .from(
          ".hero-detail",
          {
            opacity: 0,
            y: 20,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.1,
          },
          "-=0.4"
        )
        .from(
          ".hero-cta",
          {
            opacity: 0,
            y: 30,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.1,
          },
          "-=0.4"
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
        yPercent: 25,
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
          end: "15% top",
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
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[30%] -left-[10%] w-[60%] h-[60%] rounded-full bg-accent/[0.03] blur-[120px]" />
        <div className="absolute -bottom-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-accent/[0.02] blur-[100px]" />
      </div>

      <div className="max-w-7xl w-full mx-auto">
        <div className="mb-8 overflow-hidden">
          <p className="hero-role-line text-accent text-sm md:text-base font-medium tracking-[0.3em] uppercase">
            Full Stack Software Engineer
          </p>
        </div>

        <h1
          ref={titleRef}
          className="font-display text-[clamp(3.5rem,14vw,11rem)] font-extrabold leading-[0.85] tracking-[-0.04em] mb-10"
        >
          <div className="overflow-hidden">
            <span className="hero-line inline-block">Building</span>
          </div>
          <div className="overflow-hidden">
            <span className="hero-line inline-block">Digital</span>
          </div>
          <div className="overflow-hidden">
            <span className="hero-line inline-block text-gradient-accent">Experiences</span>
          </div>
        </h1>

        <div ref={subtitleRef} className="max-w-xl mb-14">
          <p className="hero-detail text-lg md:text-xl text-muted leading-relaxed">
            I craft scalable web applications and enterprise platforms with modern technologies.
            Specializing in <span className="text-foreground">MERN Stack</span>, <span className="text-foreground">Next.js</span>, and <span className="text-foreground">TypeScript</span>.
          </p>
          <p className="hero-detail text-sm text-muted/60 mt-4 tracking-wide">
            Based in Lahore, Pakistan
          </p>
        </div>

        <div className="flex flex-wrap gap-4">
          <a
            href="#work"
            className="hero-cta magnetic-btn px-8 py-4 bg-accent text-background font-semibold text-sm tracking-wide rounded-full"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            View Selected Work
          </a>
          <a
            href="#contact"
            className="hero-cta magnetic-btn px-8 py-4 border border-white/20 text-foreground font-medium text-sm tracking-wide rounded-full hover:border-accent/50 hover:bg-accent/5 transition-all duration-300"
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
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-xs font-medium tracking-[0.2em] text-muted/60 uppercase">Scroll to explore</span>
        <div className="relative w-6 h-10 rounded-full border border-white/20 flex justify-center pt-2">
          <div className="w-1 h-2 bg-accent rounded-full animate-bounce" />
        </div>
      </div>

      <div className="absolute top-1/2 -translate-y-1/2 right-8 hidden xl:flex flex-col items-center gap-6">
        <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-white/20 to-transparent" />
        <div className="flex flex-col items-center gap-4">
          <a 
            href="https://www.linkedin.com/in/moaz-munawar/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted/60 hover:text-accent transition-colors"
            aria-label="LinkedIn"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
            </svg>
          </a>
          <a 
            href="mailto:moaz007malik@gmail.com"
            className="text-muted/60 hover:text-accent transition-colors"
            aria-label="Email"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </a>
        </div>
        <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-white/20 to-transparent" />
      </div>
    </section>
  );
}
