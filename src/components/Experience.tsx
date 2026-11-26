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
        y: 60,
        stagger: 0.15,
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
      className="relative py-32 md:py-48 px-6"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 md:mb-24">
          <span className="section-label">
            02 — Experience
          </span>
          <h2 className="section-heading mt-6">
            Professional
            <br />
            <span className="text-gradient">Journey</span>
          </h2>
        </div>

        <div className="exp-timeline relative">
          <div className="timeline-line-animated absolute left-4 md:left-0 top-0 bottom-0 w-px bg-gradient-to-b from-accent via-accent/30 to-transparent" />

          <div className="space-y-12 md:space-y-16">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="exp-item relative pl-12 md:pl-16"
              >
                <div className="absolute left-0 top-3 w-9 h-9 rounded-full bg-background border-2 border-accent/50 flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-accent pulse-glow" />
                </div>

                <div className="card-elevated p-6 md:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-xl md:text-2xl font-display font-bold tracking-tight">
                        {exp.title}
                      </h3>
                      <p className="text-accent font-medium mt-1">{exp.company}</p>
                    </div>
                    <span className="text-sm text-muted font-mono tracking-wide px-3 py-1 bg-white/5 rounded-full">
                      {exp.period}
                    </span>
                  </div>

                  <ul className="space-y-3 mb-6">
                    {exp.description.map((item, i) => (
                      <li key={i} className="text-muted text-sm leading-relaxed flex gap-3">
                        <span className="text-accent/60 mt-0.5 flex-shrink-0">▹</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 text-xs font-medium text-accent/80 bg-accent/10 rounded-full"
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
