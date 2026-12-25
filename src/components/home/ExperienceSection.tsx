"use client";

import { useRef } from "react";
import { SectionLabel } from "@/components/ink/text";
import { InkRow, SplitHeading, mutedOnRow, useRowReveal } from "./editorial";
import type { Experience } from "@/lib/content";

export default function ExperienceSection({ experiences }: { experiences: Experience[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  useRowReveal(sectionRef);
  if (!experiences.length) return null;

  return (
    <section id="experience" ref={sectionRef} className="overflow-hidden px-5 py-28 md:px-8 md:py-40">
      <div className="flex items-center justify-between">
        <SectionLabel>Experience</SectionLabel>
        <span className="label tabular-nums text-muted">{String(experiences.length).padStart(2, "0")} roles</span>
      </div>

      <div className="mt-10 md:mt-14">
        <SplitHeading lines={["Places I've", "built things"]} />
      </div>

      <div className="mt-16 md:mt-24">
        {experiences.map((exp) => (
          <InkRow key={exp.slug} href={`/experience/${exp.slug}/`} className="grid-cols-[1fr_auto] md:grid-cols-12">
            <span className={`label order-2 col-span-2 md:order-none md:col-span-3 ${mutedOnRow}`}>
              {exp.period}
              {exp.isCurrent && <span className="ml-2 inline-block h-1.5 w-1.5 translate-y-[-2px] rounded-full bg-current" />}
            </span>
            <span className="col-span-1 md:col-span-6">
              <span className="display block text-[clamp(1.8rem,4vw,3.8rem)] leading-[0.95]">{exp.title}</span>
              {exp.title !== exp.company && <span className={`label mt-2 block ${mutedOnRow}`}>{exp.company}</span>}
            </span>
            <span className={`label hidden md:col-span-2 md:block ${mutedOnRow}`}>{exp.location}</span>
            <span className="text-right text-2xl transition-transform duration-500 group-hover:rotate-45 md:col-span-1">↗</span>
          </InkRow>
        ))}
      </div>
    </section>
  );
}
