"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TechIcon, marqueeTechnologies } from "./TechIcon";

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
  {
    title: "Frontend",
    skills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Angular",
      "Redux",
      "Framer Motion",
    ],
  },
  {
    title: "Backend",
    skills: [
      "Node.js",
      "Express.js",
      ".NET Core",
      "REST APIs",
      "GraphQL",
      "Authentication",
      "RBAC",
      "WebSockets",
    ],
  },
  {
    title: "Database",
    skills: [
      "MongoDB",
      "SQL Server",
      "PostgreSQL",
      "MySQL",
      "Mongoose",
      "Prisma",
    ],
  },
  {
    title: "Tools & Others",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Postman",
      "Figma",
      "Agile/Scrum",
      "Docker",
      "Vercel",
      "Linux",
    ],
  },
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".skill-category", {
        opacity: 0,
        y: 40,
        stagger: 0.15,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".skills-grid",
          start: "top 70%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const marqueeItems = [...marqueeTechnologies, ...marqueeTechnologies];

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-32 md:py-48 px-6 bg-background relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="mb-20">
          <span className="text-accent text-sm uppercase tracking-widest">
            04 — Skills & Technologies
          </span>
          <h2 className="text-4xl md:text-6xl font-bold mt-4 tracking-tight">
            Tech
            <br />
            <span className="text-gradient">Stack</span>
          </h2>
        </div>

        <div className="skills-grid grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {skillCategories.map((category, index) => (
            <div key={category.title} className="skill-category">
              <h3 className="text-lg font-semibold mb-6 flex items-center gap-3">
                <span className="text-accent font-mono text-sm">
                  0{index + 1}
                </span>
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="skill-tag inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm"
                  >
                    <TechIcon name={skill} className="w-4 h-4 shrink-0" />
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-32 -mx-6 overflow-hidden">
          <div className="relative">
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />

            <div className="marquee flex items-center whitespace-nowrap" aria-hidden={false}>
              {marqueeItems.map((skill, index) => (
                <span
                  key={`${skill}-${index}`}
                  className="marquee-logo mx-8 md:mx-12 inline-flex items-center justify-center text-foreground/15 hover:text-foreground/80 transition-colors duration-300"
                  title={skill}
                  aria-label={skill}
                >
                  <TechIcon name={skill} className="w-16 h-16 md:w-24 md:h-24" />
                  <span className="sr-only">{skill}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
