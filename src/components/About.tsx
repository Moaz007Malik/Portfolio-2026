"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const words = textRef.current?.querySelectorAll(".word");

      if (words) {
        gsap.fromTo(
          words,
          { opacity: 0.15 },
          {
            opacity: 1,
            stagger: 0.03,
            scrollTrigger: {
              trigger: textRef.current,
              start: "top 75%",
              end: "bottom 50%",
              scrub: 1,
            },
          }
        );
      }

      gsap.from(".about-stat", {
        opacity: 0,
        y: 40,
        stagger: 0.1,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-stats",
          start: "top 80%",
        },
      });

      gsap.from(".about-info-card", {
        opacity: 0,
        y: 30,
        stagger: 0.12,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-info-grid",
          start: "top 85%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const aboutText = `I'm a Full Stack Software Engineer passionate about building scalable, high-performance web applications. With expertise in the MERN stack, Next.js, and TypeScript, I transform complex requirements into elegant digital solutions. Currently at Corvit Networks, I've built enterprise systems serving thousands of users, including the Digital Youth Hub for the Prime Minister Youth Programme.`;

  const words = aboutText.split(" ");

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-32 md:py-48 px-6"
    >
      <div className="max-w-6xl mx-auto">
        <header className="mb-16 md:mb-24">
          <span className="section-label">
            01 — About
          </span>
          <h2 className="section-heading mt-6">
            Crafting Digital
            <br />
            <span className="text-gradient">Excellence</span>
          </h2>
        </header>

        <div ref={textRef} className="mb-24">
          <p className="text-xl md:text-3xl lg:text-4xl leading-[1.5] md:leading-[1.6] font-light tracking-tight">
            {words.map((word, i) => (
              <span key={i} className="word inline-block mr-[0.25em]">
                {word}
              </span>
            ))}
          </p>
        </div>

        <div className="about-stats grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 py-12 border-y border-white/10">
          <div className="about-stat">
            <span className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-gradient-accent">2+</span>
            <p className="text-muted text-xs uppercase tracking-[0.15em] mt-3">
              Years Experience
            </p>
          </div>
          <div className="about-stat">
            <span className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-gradient-accent">15+</span>
            <p className="text-muted text-xs uppercase tracking-[0.15em] mt-3">
              Projects Completed
            </p>
          </div>
          <div className="about-stat">
            <span className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-gradient-accent">5+</span>
            <p className="text-muted text-xs uppercase tracking-[0.15em] mt-3">
              Technologies
            </p>
          </div>
          <div className="about-stat">
            <span className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-gradient-accent">∞</span>
            <p className="text-muted text-xs uppercase tracking-[0.15em] mt-3">
              Lines of Code
            </p>
          </div>
        </div>

        <div className="about-info-grid grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          <div className="about-info-card card-elevated p-8">
            <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center mb-6">
              <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
              </svg>
            </div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.1em] text-muted mb-3">Education</h3>
            <p className="text-lg font-medium mb-1">BS Software Engineering</p>
            <p className="text-muted text-sm">Government College University</p>
            <p className="text-muted/60 text-sm">Faisalabad, Pakistan</p>
          </div>

          <div className="about-info-card card-elevated p-8">
            <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center mb-6">
              <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.1em] text-muted mb-3">Location</h3>
            <p className="text-lg font-medium mb-1">Lahore, Pakistan</p>
            <p className="text-muted text-sm">Open to remote work</p>
            <p className="text-accent text-sm mt-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Available for opportunities
            </p>
          </div>

          <div className="about-info-card card-elevated p-8">
            <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center mb-6">
              <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.1em] text-muted mb-3">Focus Areas</h3>
            <p className="text-lg font-medium mb-1">Full Stack Development</p>
            <p className="text-muted text-sm">Enterprise Applications</p>
            <p className="text-muted/60 text-sm">REST APIs & System Design</p>
          </div>
        </div>
      </div>
    </section>
  );
}
