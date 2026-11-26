"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    title: "Digital Youth Hub",
    subtitle: "Prime Minister Youth Programme",
    description:
      "Enterprise-scale web application built from scratch for Pakistan's Prime Minister Youth Programme. Features complex user flows, dashboard analytics, and secure authentication.",
    technologies: ["MERN Stack", "TypeScript", "MongoDB", "Node.js"],
    image: "/projects/digital-youth-hub.png",
    link: null,
    featured: true,
  },
  {
    id: 2,
    title: "Dine Market",
    subtitle: "E-commerce Platform",
    description:
      "Full-featured e-commerce platform with product catalog, shopping cart, secure checkout, and order management. Built with modern React patterns and optimized for performance.",
    technologies: ["Next.js", "React", "Tailwind CSS", "API Integration"],
    image: "/projects/dine-market.png",
    link: null,
    featured: true,
  },
  {
    id: 3,
    title: "Maham Fashion Stores",
    subtitle: "E-commerce Platform",
    description:
      "Complete e-commerce solution for a fashion retail brand. Features product filtering, wishlist, responsive design, and seamless user experience.",
    technologies: ["React", "Node.js", "MongoDB", "Express"],
    image: "/projects/maham-fashion.png",
    link: null,
    featured: true,
  },
  {
    id: 4,
    title: "RS Movers",
    subtitle: "Lead Generation Platform",
    description:
      "Professional lead generation website for a moving company. Optimized for conversions with quote request forms, service listings, and contact management.",
    technologies: ["Next.js", "Tailwind CSS", "API Integration"],
    image: "/projects/rs-movers.png",
    link: "https://rsmovers.vercel.app",
    featured: true,
  },
  {
    id: 5,
    title: "PMYB&ALS",
    subtitle: "Government Platform",
    description:
      "Enhanced the Prime Minister Youth Business & Agriculture Loan Scheme platform with new features, REST API integrations, and performance optimizations.",
    technologies: ["MERN Stack", "TypeScript", "MongoDB"],
    link: null,
    featured: false,
  },
  {
    id: 6,
    title: "ERP & CRM Systems",
    subtitle: "Enterprise Software",
    description:
      "Enterprise resource planning and customer relationship management systems with RBAC, authentication, dashboards, and workflow automation.",
    technologies: ["Node.js", "Express", "SQL Server"],
    link: null,
    featured: false,
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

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

  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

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
              key={project.id}
              className="project-card-wrapper"
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <div
                className={`project-card relative aspect-[4/3] rounded-lg overflow-hidden group ${
                  project.link ? "cursor-pointer" : ""
                }`}
                onClick={() => project.link && window.open(project.link, "_blank")}
              >
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover project-card-image"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-background to-background">
                    <div className="absolute inset-0 flex items-center justify-center text-muted/20 text-9xl font-bold">
                      {project.id.toString().padStart(2, "0")}
                    </div>
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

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

                  {project.link && (
                    <div
                      className={`mt-4 transition-all duration-500 ${
                        hoveredProject === project.id
                          ? "opacity-100 translate-y-0"
                          : "opacity-0 translate-y-4"
                      }`}
                    >
                      <span className="text-accent text-sm flex items-center gap-2">
                        View Live Site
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
                  )}
                </div>

                <div className="absolute top-4 right-4 z-10">
                  <span className="text-6xl md:text-8xl font-bold text-white/10">
                    {project.id.toString().padStart(2, "0")}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {otherProjects.length > 0 && (
          <div className="mt-24">
            <h3 className="text-xl font-semibold mb-8 text-muted">Other Projects</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {otherProjects.map((project) => (
                <div
                  key={project.id}
                  className="p-6 border border-border rounded-lg hover:border-accent/50 transition-colors group"
                >
                  <span className="text-accent/40 text-sm font-mono">
                    {project.id.toString().padStart(2, "0")}
                  </span>
                  <h4 className="text-lg font-bold mt-2 group-hover:text-accent transition-colors">
                    {project.title}
                  </h4>
                  <p className="text-muted text-sm mt-1">{project.subtitle}</p>
                  <div className="flex flex-wrap gap-1 mt-3">
                    {project.technologies.slice(0, 3).map((tech, idx) => (
                      <span key={tech} className="text-xs text-muted/40">
                        {tech}
                        {idx < Math.min(project.technologies.length - 1, 2) && " • "}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
