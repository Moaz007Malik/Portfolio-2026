"use client";

import { Fragment, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefs } from "@/components/ink/prefs";

gsap.registerPlugin(ScrollTrigger);

const rows = [
  {
    items: ["React", "Next.js", "TypeScript", "Node.js", "MongoDB", "Express", "Tailwind CSS", "SQL Server", "Angular", ".NET"],
    className: "text-[15vw] md:text-[9.5vw]",
    speed: 28,
  },
  {
    items: ["Full stack development", "Enterprise applications", "REST APIs", "System design", "Government platforms", "E-commerce"],
    className: "text-[7vw] md:text-[3.6vw] text-muted",
    speed: -20,
  },
];

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRefs = useRef<(HTMLDivElement | null)[]>([]);
  const { motion } = usePrefs();
  const motionRef = useRef(motion);

  useEffect(() => {
    motionRef.current = motion;
  }, [motion]);

  useEffect(() => {
    const offsets = rows.map(() => 0);
    let boost = 0;
    let direction = 1;
    let visible = false;

    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top bottom",
      end: "bottom top",
      onToggle: (self) => (visible = self.isActive),
      onUpdate: (self) => {
        direction = self.direction;
        boost = Math.min(Math.abs(self.getVelocity()) / 120, 14);
      },
    });

    const tick = (_time: number, deltaMs: number) => {
      if (!visible || !motionRef.current) return;
      const dt = deltaMs / 1000;
      boost *= 0.92;
      rows.forEach((row, i) => {
        const track = trackRefs.current[i];
        if (!track) return;
        const half = track.scrollWidth / 2;
        offsets[i] -= row.speed * (1 + boost) * direction * dt;
        if (offsets[i] <= -half) offsets[i] += half;
        if (offsets[i] > 0) offsets[i] -= half;
        track.style.transform = `translate3d(${offsets[i]}px, 0, 0)`;
      });
    };
    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      trigger.kill();
    };
  }, []);

  return (
    <section ref={sectionRef} aria-label="Skills" className="overflow-hidden border-y border-border py-8 md:py-12">
      {rows.map((row, r) => (
        <div
          key={r}
          ref={(el) => {
            trackRefs.current[r] = el;
          }}
          className={`flex w-max whitespace-nowrap will-change-transform ${r > 0 ? "mt-4 md:mt-6" : ""}`}
        >
          {[0, 1].map((copy) => (
            <div key={copy} aria-hidden={copy === 1} className={`display flex shrink-0 items-center ${row.className}`}>
              {row.items.map((item) => (
                <Fragment key={item}>
                  <span>{item}</span>
                  <span className="mx-[0.35em] inline-block h-[0.14em] w-[0.14em] rounded-full bg-current" />
                </Fragment>
              ))}
            </div>
          ))}
        </div>
      ))}
    </section>
  );
}
