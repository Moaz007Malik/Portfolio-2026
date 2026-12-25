"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import InkImage from "@/components/ink/InkImage";
import { SectionLabel } from "@/components/ink/text";
import { scrollToTarget } from "@/components/ink/scroll";
import type { Project } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

const pad = (n: number) => String(n).padStart(2, "0");
const coverOf = (p: Project) => p.image ?? p.images[0];

export default function WorkSection({ projects }: { projects: Project[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const indexWrapRef = useRef<HTMLDivElement>(null);
  const indexLeftRef = useRef<HTMLDivElement>(null);
  const fillRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);
  const count = projects.length;

  useEffect(() => {
    if (!count) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      const trigger = ScrollTrigger.create({
        trigger: pinRef.current,
        start: "top top",
        end: `+=${count * 85}%`,
        pin: true,
        onUpdate: (self) => {
          const p = self.progress * count;
          setActive(Math.min(count - 1, Math.floor(p)));
          fillRefs.current.forEach((el, i) => {
            if (el) el.style.transform = `scaleX(${Math.min(1, Math.max(0, p - i))})`;
          });
        },
      });
      triggerRef.current = trigger;

      // Keep the “Selected work” intro stuck while the project index scrolls
      const wrap = indexWrapRef.current;
      const left = indexLeftRef.current;
      let indexPin: ScrollTrigger | undefined;
      if (wrap && left) {
        indexPin = ScrollTrigger.create({
          trigger: wrap,
          start: "top top+=7rem",
          end: () => `+=${Math.max(0, wrap.offsetHeight - left.offsetHeight)}`,
          pin: left,
          pinSpacing: false,
          anticipatePin: 1,
        });
      }

      return () => {
        triggerRef.current = null;
        indexPin?.kill();
      };
    });

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".work-card").forEach((card) => {
        gsap.from(card, {
          y: 60,
          autoAlpha: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top 85%" },
        });
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [count]);

  const jumpTo = (i: number) => {
    const st = triggerRef.current;
    if (!st) return;
    scrollToTarget(st.start + ((i + 0.05) / count) * (st.end - st.start));
  };

  if (!count) return null;
  const current = projects[active];

  return (
    <section id="work" ref={sectionRef} aria-label="Selected work">
      {/* Desktop: pinned showcase */}
      <div ref={pinRef} className="hidden h-[100svh] flex-col px-8 pb-7 pt-24 md:flex">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <SectionLabel>Selected work</SectionLabel>
            <span className="label tabular-nums text-muted">
              {pad(active + 1)} / {pad(count)}
            </span>
          </div>
          <Link href="/projects/" className="label hover-line">
            All projects →
          </Link>
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-12 items-center gap-10 py-8">
          <div className="relative col-span-5 h-full">
            {projects.map((project, i) => {
              const isActive = i === active;
              return (
                <article
                  key={project.slug}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 flex flex-col justify-center ${isActive ? "z-10" : "pointer-events-none z-0"}`}
                >
                  {[
                    // Visual title only — semantic <h3> lives in the index / mobile list
                    <p key="t" className="display text-[clamp(2.4rem,4.6vw,5.4rem)] leading-[0.9]">
                      {project.title}
                    </p>,
                    <p key="m" className="label mt-6 text-muted">
                      {[project.role, project.year, project.category].filter(Boolean).join(" · ")}
                    </p>,
                    <p key="d" className="mt-5 max-w-md text-base leading-relaxed text-foreground/75 lg:text-lg">
                      {project.description}
                    </p>,
                    <p key="s" className="label mt-5 max-w-md leading-relaxed text-muted">
                      {project.technologies.slice(0, 5).join(" / ")}
                    </p>,
                    <Link
                      key="l"
                      href={`/projects/${project.slug}/`}
                      tabIndex={isActive ? 0 : -1}
                      className="label hover-line mt-8 inline-flex self-start"
                    >
                      View case study →
                    </Link>,
                  ].map((child, k) => (
                    <div key={k} className="line-mask">
                      <div
                        className="flex flex-col transition-[transform,opacity] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                        style={{
                          transform: isActive ? "translateY(0)" : i < active ? "translateY(-110%)" : "translateY(110%)",
                          opacity: isActive ? 1 : 0,
                          transitionDelay: isActive ? `${120 + k * 60}ms` : "0ms",
                        }}
                      >
                        {child}
                      </div>
                    </div>
                  ))}
                </article>
              );
            })}
          </div>

          <div className="col-span-7 flex h-full flex-col justify-center">
            <Link href={`/projects/${current.slug}/`} aria-label={`Open ${current.title}`} className="block">
              <InkImage
                src={coverOf(current)}
                alt={`${current.title} preview`}
                alignTop
                className="aspect-[16/10] max-h-[58vh] w-full overflow-hidden bg-foreground/[0.04]"
              />
            </Link>
            <div className="mt-4 flex items-center justify-between gap-6">
              <span className="label shrink-0 text-muted">Move over the picture to ripple it</span>
              <span className="label truncate text-muted">{current.subtitle}</span>
            </div>
          </div>
        </div>

        <div className="grid gap-5 pr-24" style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}>
          {projects.map((project, i) => (
            <button
              key={project.slug}
              type="button"
              onClick={() => jumpTo(i)}
              aria-label={`Show ${project.title}`}
              aria-current={i === active ? "true" : undefined}
              className={`group text-left transition-colors duration-500 ${i === active ? "text-foreground" : "text-muted hover:text-foreground"}`}
            >
              <span className="relative block h-px w-full bg-faint">
                <span
                  ref={(el) => {
                    fillRefs.current[i] = el;
                  }}
                  className="absolute inset-0 origin-left bg-foreground"
                  style={{ transform: "scaleX(0)" }}
                />
              </span>
              <span className="label mt-3 flex gap-2" aria-hidden>
                <span className="tabular-nums">{pad(i + 1)}</span>
                <span className="truncate">{project.title}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Mobile: stacked list */}
      <div className="px-5 py-24 md:hidden">
        <SectionLabel>Selected work</SectionLabel>
        <div className="mt-10 flex flex-col gap-16">
          {projects.map((project, i) => (
            <Link key={project.slug} href={`/projects/${project.slug}/`} className="work-card group block">
              <div className="relative aspect-[16/10] overflow-hidden bg-foreground/[0.04]">
                {coverOf(project) && (
                  <Image
                    src={coverOf(project)!}
                    alt={`${project.title} preview`}
                    fill
                    sizes="100vw"
                    className="object-cover object-top grayscale transition-[filter] duration-700 group-active:grayscale-0"
                  />
                )}
              </div>
              <div className="mt-5 flex items-baseline justify-between gap-4">
                <h3 className="display text-[11vw]">{project.title}</h3>
                <span className="label tabular-nums text-muted">{pad(i + 1)}</span>
              </div>
              <p className="label mt-3 text-muted">{[project.role, project.year].filter(Boolean).join(" · ")}</p>
              <p className="mt-3 text-base leading-relaxed text-foreground/75">{project.description}</p>
              <span className="label mt-4 inline-block">View case study →</span>
            </Link>
          ))}
        </div>
        <Link href="/projects/" className="label hover-line mt-14 inline-block">
          All projects →
        </Link>
      </div>

      {/* Desktop chapter: index of selected work */}
      <div className="hidden border-t border-border px-8 py-28 md:block">
        <div ref={indexWrapRef} className="grid grid-cols-12 items-start gap-10">
          <div ref={indexLeftRef} className="col-span-5 self-start pb-10">
            <h2 className="display text-[clamp(2.8rem,5vw,5.5rem)] leading-[0.9]">Selected work</h2>
            <p className="mt-8 max-w-md text-base leading-relaxed text-foreground/75 md:text-lg">
              Enterprise platforms, government systems, e-commerce storefronts, and the side projects I ship for fun —
              all built with modern full-stack tooling.
            </p>
            <Link href="/projects/" className="label hover-line mt-10 inline-block">
              All projects →
            </Link>
          </div>
          <div className="col-span-7">
            {projects.map((project, i) => (
              <article key={project.slug} className="work-card border-t border-border py-8 last:border-b">
                <Link href={`/projects/${project.slug}/`} className="group grid grid-cols-[auto_1fr_auto] items-start gap-6">
                  <span className="label tabular-nums text-muted">{pad(i + 1)}</span>
                  <div>
                    <h3 className="display text-[clamp(1.6rem,2.4vw,2.6rem)] transition-colors duration-500 group-hover:text-muted">
                      {project.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-foreground/70 md:text-base">
                      {project.description}
                    </p>
                  </div>
                  <span className="label text-right text-muted">
                    {[project.role, project.year].filter(Boolean).join(" · ") || project.category}
                  </span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
