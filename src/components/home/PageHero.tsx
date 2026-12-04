"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { SplitChars } from "@/components/ink/text";
import { usePrefs } from "@/components/ink/prefs";

interface Props {
  title: string;
  back: { href: string; label: string };
  eyebrow?: string;
  size?: "xl" | "lg";
  children?: ReactNode;
}

export default function PageHero({ title, back, eyebrow, size = "xl", children }: Props) {
  const ref = useRef<HTMLElement>(null);
  const { motion } = usePrefs();

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (!motion) return;
      gsap.from("h1 .split-char", { yPercent: 115, duration: 1.1, ease: "expo.out", stagger: 0.02, delay: 0.05 });
      gsap.from(".ph-fade", { autoAlpha: 0, y: 16, duration: 0.8, ease: "power3.out", stagger: 0.06, delay: 0.35 });
    }, ref);
    return () => ctx.revert();
  }, [motion]);

  return (
    <header ref={ref} className="px-5 pt-28 md:px-8 md:pt-32">
      <div className="ph-fade flex items-center justify-between gap-6 pr-28">
        <Link href={back.href} className="label hover-line">
          ← {back.label}
        </Link>
        {eyebrow && <span className="label text-muted">{eyebrow}</span>}
      </div>
      <h1
        className={`display mt-10 md:mt-14 ${
          size === "xl" ? "text-[clamp(3.2rem,12vw,13rem)]" : "text-[clamp(2.6rem,8.5vw,9rem)]"
        }`}
      >
        <SplitChars
          text={title}
          wordClassName="overflow-hidden pb-[0.06em] -mb-[0.06em] mr-[0.04em]"
        />
      </h1>
      {children && <div className="ph-fade mt-8 md:mt-10">{children}</div>}
    </header>
  );
}
