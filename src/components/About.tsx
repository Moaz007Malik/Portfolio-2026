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
          { opacity: 0.1 },
          {
            opacity: 1,
            stagger: 0.05,
            scrollTrigger: {
              trigger: textRef.current,
              start: "top 80%",
              end: "bottom 40%",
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const aboutText = `I'm a Full Stack Software Engineer passionate about building scalable, high-performance web applications. With expertise in the MERN stack, Next.js, and TypeScript, I transform complex requirements into elegant digital solutions. Currently at Corvit Networks, I've built enterprise systems serving thousands of users, including the Digital Youth Hub for the Prime Minister Youth Programme.`;

  const words = aboutText.split(" ");

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-32 md:py-48 px-6 relative"
    >
      <div className="max-w-6xl mx-auto">
        <header className="mb-20">
          <span className="text-accent text-sm uppercase tracking-widest">
            01 — About
          </span>
          <h2 className="sr-only">About Moaz Munawar</h2>
        </header>

        <div ref={textRef} className="mb-20">
          <p className="text-2xl md:text-4xl lg:text-5xl leading-relaxed font-light">
            {words.map((word, i) => (
              <span key={i} className="word inline-block mr-[0.3em]">
                {word}
              </span>
            ))}
          </p>
        </div>

        <div className="about-stats grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 pt-12 border-t border-border">
          <div className="about-stat">
            <span className="text-5xl md:text-6xl font-bold text-accent">2+</span>
            <p className="text-muted text-sm uppercase tracking-widest mt-2">
              Years Experience
            </p>
          </div>
          <div className="about-stat">
            <span className="text-5xl md:text-6xl font-bold text-accent">15+</span>
            <p className="text-muted text-sm uppercase tracking-widest mt-2">
              Projects Completed
            </p>
          </div>
          <div className="about-stat">
            <span className="text-5xl md:text-6xl font-bold text-accent">5+</span>
            <p className="text-muted text-sm uppercase tracking-widest mt-2">
              Technologies
            </p>
          </div>
          <div className="about-stat">
            <span className="text-5xl md:text-6xl font-bold text-accent">∞</span>
            <p className="text-muted text-sm uppercase tracking-widest mt-2">
              Lines of Code
            </p>
          </div>
        </div>

        <div className="mt-20 flex flex-col md:flex-row gap-8 md:gap-16">
          <div className="flex-1">
            <h3 className="text-lg font-semibold mb-4">Education</h3>
            <p className="text-muted">
              Bachelor of Science in Software Engineering
              <br />
              <span className="text-foreground">Government College University</span>
              <br />
              Faisalabad, Pakistan
            </p>
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold mb-4">Location</h3>
            <p className="text-muted">
              Currently based in
              <br />
              <span className="text-foreground">Lahore, Pakistan</span>
              <br />
              Open to remote opportunities
            </p>
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold mb-4">Focus Areas</h3>
            <p className="text-muted">
              Full Stack Development
              <br />
              <span className="text-foreground">Enterprise Applications</span>
              <br />
              REST APIs & System Design
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
