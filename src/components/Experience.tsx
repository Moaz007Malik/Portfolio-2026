"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    title: "Full Stack Software Engineer",
    company: "Corvit Networks",
    period: "Oct 2025 - Present",
    description: [
      "Built the Digital Youth Hub (Prime Minister Youth Programme) from scratch using the MERN Stack.",
      "Enhanced PMYB&ALS by implementing new features, integrating REST APIs, resolving production issues, and optimizing application performance.",
      "Developed enterprise ERP and CRM systems featuring RBAC, authentication, dashboards, reporting modules, and workflow automation.",
      "Collaborated with cross-functional teams using Agile methodologies to deliver scalable and secure software solutions.",
    ],
    technologies: ["Node.js", "Express", "TypeScript", "MongoDB", "SQL Server"],
  },
  {
    title: "Software Engineering Intern",
    company: "NETSOL Technologies",
    period: "May 2025 - Jul 2025",
    description: [
      "Worked in the NETSOL Financial Suite department on enterprise software development.",
      "Developed a University Management System using Angular, .NET Core, SQL Server, and REST APIs.",
      "Designed responsive user interfaces and collaborated with senior engineers on production-grade applications.",
      "Applied Agile methodologies, Git version control, and software engineering best practices.",
    ],
    technologies: ["Angular", ".NET Core", "SQL Server", "REST APIs"],
  },
  {
    title: "Web Development Instructor",
    company: "MetaDiligence",
    period: "Feb 2025 - Jun 2025",
    description: [
      "Delivered hands-on training in HTML, CSS, JavaScript, React.js, Node.js, and MongoDB.",
      "Mentored students through full-stack MERN projects and modern web development practices.",
      "Conducted code reviews, debugging sessions, and career guidance for aspiring developers.",
      "Designed practical assignments focused on real-world software engineering concepts.",
    ],
    technologies: ["React", "Node.js", "MongoDB", "JavaScript"],
  },
  {
    title: "Web Developer",
    company: "Asplotech",
    period: "Oct 2024 - Dec 2024",
    description: [
      "Developed responsive web applications using modern JavaScript frameworks.",
      "Built reusable UI components and integrated REST APIs into production applications.",
      "Worked closely with designers and developers to deliver high-quality user experiences.",
      "Fixed bugs, improved performance, and contributed to multiple client projects.",
    ],
    technologies: ["JavaScript", "React", "REST APIs", "CSS"],
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".exp-item", {
        opacity: 0,
        x: -50,
        stagger: 0.2,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".exp-timeline",
          start: "top 70%",
        },
      });

      gsap.from(".timeline-line-animated", {
        scaleY: 0,
        transformOrigin: "top",
        duration: 1.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".exp-timeline",
          start: "top 70%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-32 md:py-48 px-6 bg-background relative"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-20">
          <span className="text-accent text-sm uppercase tracking-widest">
            02 — Experience
          </span>
          <h2 className="text-4xl md:text-6xl font-bold mt-4 tracking-tight">
            Where I&apos;ve
            <br />
            <span className="text-gradient">Worked</span>
          </h2>
        </div>

        <div className="exp-timeline relative">
          <div className="timeline-line-animated absolute left-0 md:left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-accent via-accent/50 to-transparent" />

          <div className="space-y-16 md:space-y-24">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`exp-item relative pl-8 md:pl-0 ${
                  index % 2 === 0 ? "md:pr-[55%]" : "md:pl-[55%]"
                }`}
              >
                <div
                  className={`absolute left-0 md:left-1/2 top-2 w-3 h-3 rounded-full bg-accent -translate-x-1/2 pulse-glow`}
                />

                <div className="group">
                  <span className="text-accent text-sm font-mono">{exp.period}</span>
                  <h3 className="text-2xl md:text-3xl font-bold mt-2 group-hover:text-accent transition-colors">
                    {exp.title}
                  </h3>
                  <p className="text-muted text-lg mt-1">{exp.company}</p>

                  <ul className="mt-4 space-y-2">
                    {exp.description.map((item, i) => (
                      <li key={i} className="text-muted/80 text-sm leading-relaxed flex gap-2">
                        <span className="text-accent mt-1">→</span>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 mt-6">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs uppercase tracking-wider bg-accent/10 text-accent border border-accent/20 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
