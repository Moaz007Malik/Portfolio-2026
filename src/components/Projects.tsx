"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import Image from "next/image";
import { getFeaturedProjects } from "@/data/projects";

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const featuredProjects = getFeaturedProjects();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".project-card-wrapper", {
        opacity: 0,
        y: 60,
        stagger: 0.15,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".projects-grid",
          start: "top 70%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="py-32 md:py-48 px-6 bg-[#050505]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <span className="text-accent text-sm uppercase tracking-widest">
            03 — Selected Work
          </span>
          <h2 className="text-4xl md:text-6xl font-bold mt-4 tracking-tight">
            Featured
            <br />
            <span className="text-gradient">Projects</span>
          </h2>
        </div>

        <div className="projects-grid grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {featuredProjects.map((project) => (
            <div
              key={project.slug}
              className="project-card-wrapper"
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <Link
                href={`/projects/${project.slug}`}
                className="project-card relative aspect-[4/3] rounded-lg overflow-hidden group cursor-pointer block"
              >
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover object-top grayscale saturate-50 brightness-75 transition-[filter,transform] duration-500 ease-out group-hover:grayscale-0 group-hover:saturate-100 group-hover:brightness-100 group-hover:scale-105"
                    placeholder={project.blurDataURL ? "blur" : "empty"}
                    blurDataURL={project.blurDataURL}
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-background to-background">
                    <div className="absolute inset-0 flex items-center justify-center text-muted/20 text-9xl font-bold">
                      {project.id.toString().padStart(2, "0")}
                    </div>
                  </div>
                )}

                <div className="absolute inset-0 bg-[#0a0a0a]/45 group-hover:bg-[#0a0a0a]/20 transition-colors duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />

                <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end z-10">
                  <div
                    className={`transform transition-all duration-500 ${
                      hoveredProject === project.id
                        ? "translate-y-0 opacity-100"
                        : "translate-y-4 opacity-0"
                    }`}
                  >
                    <span className="text-accent text-xs uppercase tracking-widest">
                      {project.subtitle}
                    </span>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-bold mt-2 group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>

                  <p
                    className={`text-muted text-sm mt-3 max-w-md transition-all duration-500 ${
                      hoveredProject === project.id
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-4"
                    }`}
                  >
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-4">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 text-xs text-muted/60 border border-border rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div
                    className={`mt-4 transition-all duration-500 ${
                      hoveredProject === project.id
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-4"
                    }`}
                  >
                    <span className="text-accent text-sm flex items-center gap-2">
                      View Project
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
                      >
                        <line x1="7" y1="17" x2="17" y2="7" />
                        <polyline points="7 7 17 7 17 17" />
                      </svg>
                    </span>
                  </div>
                </div>

                <div className="absolute top-4 right-4 z-10">
                  <span className="text-6xl md:text-8xl font-bold text-foreground/10">
                    {project.id.toString().padStart(2, "0")}
                  </span>
                </div>
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-8 py-4 border border-foreground/20 text-foreground font-semibold text-sm uppercase tracking-widest hover:border-accent hover:text-accent transition-colors"
          >
            See All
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
            >
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
