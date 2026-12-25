"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import InkFluid from "@/components/ink/InkFluid";
import { SectionLabel, SplitChars } from "@/components/ink/text";
import { scrollToTarget } from "@/components/ink/scroll";
import { useLetterLift } from "@/components/ink/useLetterLift";
import type { SiteSettings } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

const prettyUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export default function ConnectSection({ settings }: { settings: SiteSettings }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  useLetterLift(sectionRef);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".connect-word .split-char", {
        yPercent: 115,
        duration: 1.4,
        ease: "expo.out",
        stagger: 0.04,
        scrollTrigger: { trigger: sectionRef.current, start: "top 60%" },
        onComplete: () => {
          gsap.set(".connect-word", { overflow: "visible" });
        },
      });
      gsap.from(".connect-row", {
        autoAlpha: 0,
        y: 24,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: ".connect-rows", start: "top 90%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(settings.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${settings.email}`;
    }
  };

  const links = [
    { label: "LinkedIn", href: settings.linkedIn },
    { label: "GitHub", href: settings.github },
    { label: "X", href: settings.twitter },
  ].filter((l) => l.href);

  const pill =
    "label inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-full border border-white/50 px-4 transition-colors duration-500 hover:bg-white hover:text-black";

  return (
    <footer id="contact" ref={sectionRef} className="relative isolate overflow-hidden bg-background">
      <InkFluid
        className="absolute inset-0"
        ambient={false}
        strength={0.7}
        seeds={[
          [0.22, 0.7, 0.5, 0.002, -0.002],
          [0.8, 0.3, 0.45, -0.002, 0.001],
        ]}
      />

      <div className="relative z-10 flex min-h-[100svh] flex-col px-5 pb-6 pt-24 text-white mix-blend-difference md:px-8 md:pb-8">
        <div className="flex items-center justify-between gap-4">
          <SectionLabel>Contact</SectionLabel>
          <div className="flex items-center gap-6">
            <span className="label hidden sm:inline">Open to new work</span>
            <button type="button" onClick={() => scrollToTarget("#top")} className="label hover-line">
              Back to top ↑
            </button>
          </div>
        </div>

        <h2 className="display my-auto py-16 text-[23vw] md:text-[17vw]">
          <span className="sr-only">Let&apos;s connect</span>
          <span className="connect-word line-mask block">
            <SplitChars text="Let's" accessible={false} />
          </span>
          <span className="connect-word line-mask block text-right">
            <SplitChars text="Connect!" accessible={false} />
          </span>
        </h2>

        <div className="connect-rows">
          <div className="connect-row grid grid-cols-[1fr_auto] items-center gap-4 border-t border-white/30 py-4 md:grid-cols-[180px_1fr_auto]">
            <span className="label hidden md:block">Email</span>
            <a href={`mailto:${settings.email}`} className="hover-line justify-self-start truncate text-lg md:text-2xl">
              {settings.email}
            </a>
            <button type="button" onClick={copyEmail} className={pill} aria-live="polite">
              {copied ? "Copied ✓" : "Copy"}
            </button>
          </div>
          {links.map((link) => (
            <div
              key={link.label}
              className="connect-row grid grid-cols-[1fr_auto] items-center gap-4 border-t border-white/30 py-4 md:grid-cols-[180px_1fr_auto]"
            >
              <span className="label hidden md:block">{link.label}</span>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover-line justify-self-start truncate text-lg md:text-2xl"
              >
                {prettyUrl(link.href)}
              </a>
              <a href={link.href} target="_blank" rel="noopener noreferrer" className={pill}>
                Open ↗
              </a>
            </div>
          ))}
          {settings.resume && (
            <div className="connect-row grid grid-cols-[1fr_auto] items-center gap-4 border-t border-white/30 py-4 md:grid-cols-[180px_1fr_auto]">
              <span className="label hidden md:block">Resume</span>
              <a href="/resume/" className="hover-line justify-self-start truncate text-lg md:text-2xl">
                View / download PDF
              </a>
              <a href="/api/resume/download" className={pill}>
                Download ↓
              </a>
            </div>
          )}
        </div>

        <div className="label mt-10 grid grid-cols-2 items-end gap-4 border-t border-white/30 pt-5 md:grid-cols-3">
          <span>{settings.location}</span>
          <span className="hidden text-center normal-case tracking-normal md:block md:text-sm">
            One more swirl before you go?
          </span>
          <span className="pr-20 text-right md:pr-24">{settings.footerText}</span>
        </div>
      </div>
    </footer>
  );
}
