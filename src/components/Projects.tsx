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
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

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

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, cardRect: DOMRect) => {
    const x = (e.clientX - cardRect.left) / cardRect.width - 0.5;
    const y = (e.clientY - cardRect.top) / cardRect.height - 0.5;
    setMousePos({ x, y });
  };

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
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                handleMouseMove(e, rect);
              }}
            >
              <div
                className="project-card relative aspect-[4/3] rounded-xl overflow-hidden group cursor-pointer"
                onClick={() => project.link && window.open(project.link, "_blank")}
                style={{
                  transform: hoveredProject === project.id
                    ? `perspective(1000px) rotateY(${mousePos.x * 5}deg) rotateX(${-mousePos.y * 5}deg)`
                    : 'perspective(1000px) rotateY(0deg) rotateX(0deg)',
                  transition: 'transform 0.3s ease-out',
                }}
              >
                {project.image ? (
                  <div 
                    className="absolute inset-0 transition-transform duration-700 ease-out"
                    style={{
                      transform: hoveredProject === project.id 
                        ? `scale(1.1) translate(${mousePos.x * -10}px, ${mousePos.y * -10}px)` 
                        : 'scale(1) translate(0, 0)',
                    }}
                  >
                    <Image
                      src={project.image}
                      alt={`Screenshot of ${project.title} - ${project.subtitle}: ${project.description.slice(0, 100)}...`}
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      priority={project.id <= 2}
                    />
                  </div>
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-background to-background">
                    <div className="absolute inset-0 flex items-center justify-center text-muted/20 text-9xl font-bold">
                      {project.id.toString().padStart(2, "0")}
                    </div>
                  </div>
                )}

                <div 
                  className="absolute inset-0 transition-opacity duration-500"
                  style={{
                    background: hoveredProject === project.id
                      ? 'linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.7) 40%, rgba(0,0,0,0.3) 70%, rgba(0,0,0,0.1) 100%)'
                      : 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 30%, rgba(0,0,0,0.1) 60%, transparent 100%)',
                  }}
                />

                <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end z-10">
                  <div
                    className={`transform transition-all duration-500 ${
                      hoveredProject === project.id
                        ? "translate-y-0 opacity-100"
                        : "translate-y-2 opacity-0"
                    }`}
                  >
                    <span className="text-accent text-xs uppercase tracking-widest font-medium">
                      {project.subtitle}
                    </span>
                  </div>

                  <h3 
                    className="text-2xl md:text-3xl font-bold mt-2 transition-all duration-300"
                    style={{
                      color: hoveredProject === project.id ? '#c8ff00' : '#fafafa',
                    }}
                  >
                    {project.title}
                  </h3>

                  <p
                    className={`text-gray-300 text-sm mt-3 max-w-md transition-all duration-500 leading-relaxed ${
                      hoveredProject === project.id
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-4"
                    }`}
                  >
                    {project.description}
                  </p>

                  <div 
                    className={`flex flex-wrap gap-2 mt-4 transition-all duration-500 ${
                      hoveredProject === project.id
                        ? "opacity-100 translate-y-0"
                        : "opacity-60 translate-y-0"
                    }`}
                  >
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 text-xs text-white/70 bg-white/10 backdrop-blur-sm rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div
                    className={`mt-5 transition-all duration-500 ${
                      hoveredProject === project.id
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-4"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2 text-accent text-sm font-medium border border-accent/30 rounded-full px-4 py-2 bg-accent/10 backdrop-blur-sm">
                      {project.link ? "View Live Site" : "View Project"}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      >
                        <line x1="5" y1="12" x2="19" y2="12" />
                        <polyline points="12 5 19 12 12 19" />
                      </svg>
                    </span>
                  </div>
                </div>

                <div className="absolute top-4 right-4 z-10">
                  <span 
                    className="text-5xl md:text-7xl font-bold transition-all duration-500"
                    style={{
                      color: hoveredProject === project.id ? 'rgba(200, 255, 0, 0.15)' : 'rgba(255, 255, 255, 0.08)',
                    }}
                  >
                    {project.id.toString().padStart(2, "0")}
                  </span>
                </div>

                <div 
                  className={`absolute inset-0 border-2 rounded-xl transition-all duration-500 pointer-events-none ${
                    hoveredProject === project.id ? 'border-accent/30' : 'border-transparent'
                  }`}
                />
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
                  className="p-6 border border-border rounded-lg hover:border-accent/50 transition-all duration-300 group hover:bg-accent/5"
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
