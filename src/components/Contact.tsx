"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".contact-title span", {
        yPercent: 100,
        stagger: 0.08,
        duration: 1.2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".contact-title",
          start: "top 80%",
        },
      });

      gsap.from(".contact-content", {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".contact-content",
          start: "top 80%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <section
        id="contact"
        ref={sectionRef}
        className="relative py-32 md:py-48 px-6"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/[0.02] to-transparent pointer-events-none" />
        
        <div className="max-w-6xl mx-auto relative">
          <div className="mb-10">
            <span className="section-label">
              05 — Contact
            </span>
          </div>

          <div className="contact-title mb-16">
            <h2 className="section-heading">
              <div className="overflow-hidden">
                <span className="inline-block">Let&apos;s create</span>
              </div>
              <div className="overflow-hidden">
                <span className="inline-block text-gradient-accent">something</span>
              </div>
              <div className="overflow-hidden">
                <span className="inline-block">exceptional.</span>
              </div>
            </h2>
          </div>

          <div className="contact-content grid md:grid-cols-2 gap-12 lg:gap-20">
            <div>
              <p className="text-muted text-lg leading-relaxed mb-10 max-w-md">
                I&apos;m always interested in hearing about new projects and opportunities.
                Whether you have a question or just want to say hello, my inbox is always open.
              </p>

              <a
                href="mailto:moaz007malik@gmail.com"
                className="group inline-flex items-center gap-4"
              >
                <span className="text-xl md:text-2xl lg:text-3xl font-display font-bold tracking-tight group-hover:text-accent transition-colors">
                  moaz007malik@gmail.com
                </span>
                <span className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:border-accent group-hover:bg-accent group-hover:text-background transition-all">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  >
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </span>
              </a>
            </div>

            <div className="flex flex-col gap-10">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted mb-5">
                  Connect
                </h3>
                <div className="flex gap-4">
                  <a
                    href="https://www.linkedin.com/in/moaz-munawar/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="magnetic-btn w-12 h-12 flex items-center justify-center border border-white/10 rounded-full hover:border-accent hover:text-accent transition-all"
                    aria-label="LinkedIn"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                    </svg>
                  </a>
                  <a
                    href="mailto:moaz007malik@gmail.com"
                    className="magnetic-btn w-12 h-12 flex items-center justify-center border border-white/10 rounded-full hover:border-accent hover:text-accent transition-all"
                    aria-label="Email"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <rect width="20" height="16" x="2" y="4" rx="2" strokeWidth="1.5" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" strokeWidth="1.5" />
                    </svg>
                  </a>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted mb-3">
                  Location
                </h3>
                <p className="text-foreground font-medium">Lahore, Pakistan</p>
                <p className="text-muted text-sm mt-1">Available for remote opportunities</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="relative px-6 py-10 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <span className="text-xl font-display font-bold tracking-tighter">Moaz</span>
              <span className="text-accent text-xl font-display font-bold">.</span>
            </div>
            
            <p className="text-muted/60 text-sm text-center">
              Designed & Built by Moaz Munawar
            </p>
            
            <p className="text-muted/40 text-xs">
              © {new Date().getFullYear()} All rights reserved
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
