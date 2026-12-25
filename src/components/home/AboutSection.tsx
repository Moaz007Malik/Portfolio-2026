"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import InkFluid from "@/components/ink/InkFluid";
import { SectionLabel } from "@/components/ink/text";
import { usePrefs } from "@/components/ink/prefs";
import type { Experience, SiteSettings } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

interface Props {
  settings: SiteSettings;
  current?: Experience;
}

export default function AboutSection({ settings, current }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const { motion } = usePrefs();
  const firstName = settings.heroTitle.trim().split(/\s+/)[0] ?? "";
  const paragraphs = settings.aboutText
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);
  const portraitSrc = settings.portrait
    ? `${settings.portrait}${settings.portrait.includes("?") ? "&" : "?"}v=7`
    : "";

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!motion) return;
      const scrub = { trigger: ".about-stage", start: "top bottom", end: "center center", scrub: true };
      gsap.fromTo(".about-hi", { x: "-16vw" }, { x: 0, ease: "none", scrollTrigger: scrub });
      gsap.fromTo(".about-name", { x: "16vw" }, { x: 0, ease: "none", scrollTrigger: scrub });
      gsap.from(".about-detail, .about-bio", {
        autoAlpha: 0,
        y: 30,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: ".about-copy", start: "top 85%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [motion]);

  const details = [
    {
      title: "Education",
      lines: ["BS Computer Science", "Government College University, Faisalabad"],
    },
    { title: "Based in", lines: [settings.location, "Open to remote work"] },
    { title: "Focus", lines: ["Full stack development", "Enterprise apps · REST APIs · System design"] },
    current
      ? { title: "Currently", lines: [current.title, current.title !== current.company ? current.company : ""] }
      : { title: "Stack", lines: [settings.heroDescription] },
  ];

  return (
    <section id="about" ref={sectionRef} className="overflow-hidden px-5 py-28 md:px-8 md:py-40">
      <SectionLabel>About</SectionLabel>

      <div className="about-stage relative mt-10 flex items-end justify-center md:mt-16">
        <h2 className="pointer-events-none absolute inset-0 z-20 m-0 text-[clamp(3.5rem,11.5vw,13.125rem)] leading-[0.86] tracking-[-0.02em] text-white mix-blend-difference">
          <span className="sr-only">{`Hi, I'm ${firstName}.`}</span>
          <span aria-hidden className="about-hi display absolute left-0 top-[10%] block whitespace-nowrap">
            Hi, I&apos;m
          </span>
          <span aria-hidden className="about-name display absolute right-[-4vw] top-[52%] block whitespace-nowrap md:right-[-2vw]">
            {firstName}.
          </span>
        </h2>

        <figure className="relative z-10 m-0 flex w-[min(100%,clamp(250px,68vw,320px))] flex-col items-center md:w-[min(42vw,460px)]">
          <div className="about-frame relative aspect-[4/5] w-full overflow-hidden bg-transparent">
            {portraitSrc ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={portraitSrc}
                  alt={`Portrait of ${settings.heroTitle}`}
                  draggable={false}
                  className="absolute inset-0 h-full w-full object-contain object-bottom grayscale contrast-[1.05] select-none"
                />
                <InkFluid
                  tone="white"
                  active={false}
                  ambient={false}
                  strength={0.7}
                  className="absolute inset-0"
                  options={{ flow: 0.3, decay: 0.98, radius: 1.35, push: 0.9 }}
                />
              </>
            ) : (
              <InkFluid
                className="absolute inset-0"
                ambientDelay={0.6}
                strength={0.95}
                options={{ flow: 0.45, decay: 1, radius: 2.4, push: 1.6 }}
              />
            )}
          </div>
        </figure>
      </div>

      <div className="about-copy mt-20 grid gap-12 border-t border-border pt-10 md:mt-28 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:gap-16">
        <div className="space-y-6">
          {paragraphs.map((p) => (
            <p key={p.slice(0, 40)} className="about-bio max-w-2xl text-lg leading-relaxed text-foreground/80 md:text-xl">
              {p}
            </p>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2">
          {details.map((d) => (
            <div key={d.title} className="about-detail">
              <p className="label text-muted">{d.title}</p>
              {d.lines.filter(Boolean).map((line) => (
                <p key={line} className="mt-3 text-lg leading-snug md:text-xl">
                  {line}
                </p>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-14 flex flex-wrap gap-3">
        <a
          href="/services/"
          className="label inline-flex h-11 items-center gap-3 rounded-full bg-foreground px-6 text-background transition-opacity duration-500 hover:opacity-90"
        >
          Hire me →
        </a>
        {settings.resume && (
          <a
            href="/resume/"
            className="label inline-flex h-11 items-center gap-3 rounded-full border border-foreground px-6 transition-colors duration-500 hover:bg-foreground hover:text-background"
          >
            View résumé →
          </a>
        )}
      </div>
    </section>
  );
}
