"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const blurDataURLs: Record<string, string> = {
  "digital-youth-hub": "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAADQAQCdASoKAAoAAUAmJYgCdAEO/hOMAAD++O9PvtGcov/LPDP/1fNv/if/xP89/+9ov/we/83/dfbP/6f/h/7IAA==",
  "dine-market": "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAADQAQCdASoKAAoAAUAmJYgCdAEO/hOcAAD++PBQ4P8q/8C8//7P2r/5P/z3/pP/t/85/8X/bf/N/+P/4f+6AA==",
  "maham-fashion": "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAADQAQCdASoKAAoAAUAmJYgCdAEO/hN8AAD++PCw4X/K38C//7Pyr/4//y//pf/s/8x/8H/bf/L/+H/4f+2AA==",
  "rs-movers": "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAADQAQCdASoKAAoAAUAmJYgCdAEO/hN0AAD++O/w/v9K/8S8/97P2v/5X/03/pf/u/85/8X/bP/N/+P/4f+6AA==",
  "gumaan-design-studio": "data:image/webp;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAIAAAACUFjqAAAACXBIWXMAAAsSAAALEgHS3X78AAABQUlEQVQYlQE2Acn+APv7+fz8+vv7+fn59vf38/n59/n59/r6+Pr69vn59gDk5OHl5OLp6efo5+Xv7+3m5ePm5uPw7+z8+/j6+fYAlJSRcHBtiouIf4B9kpKPf399bGxqv7+8////8/LvANPSz9va2NHQzdjY1cvLyKSkoZOTkLm5tsjIxb+/vAD///719PLw7+3x8e/z8vHd3dvZ2dfMy8nFxcLIyMUAwsLAxsXEwcHAvb28vL261tXTv769enp5p6emqqqpAE5OT25uboeHh0tLS0tLS62src3My5KSko6OjpKSkgBbW1tQUFBYWFheXl5bW1yfnp7Pz86WlpaCgoJzc3MAMjIyREREQUFBODg4MjIyV1dXqaindHR0YWFhNDQ0ACAgIFVVVXR0dGpqamVlZX18fK2sq3h4eF1dXTw8PLKfxC2s96C4AAAAAElFTkSuQmCC",
};

interface Project {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  image?: string;
  blurDataURL?: string;
  link: string | null;
  featured: boolean;
}

const projects: Project[] = [
  {
    id: 1,
    title: "Digital Youth Hub",
    subtitle: "Prime Minister Youth Programme",
    description:
      "Enterprise-scale web application built from scratch for Pakistan's Prime Minister Youth Programme. Features complex user flows, dashboard analytics, and secure authentication serving thousands of users.",
    technologies: ["MERN Stack", "TypeScript", "MongoDB", "Node.js"],
    image: "/projects/digital-youth-hub.webp",
    blurDataURL: blurDataURLs["digital-youth-hub"],
    link: null,
    featured: true,
  },
  {
    id: 2,
    title: "Gumaan Design Studio",
    subtitle: "Architecture & Design Portfolio",
    description:
      "Elegant portfolio website for an interdisciplinary architecture and interior design practice. Features a monochrome aesthetic with sophisticated typography and immersive project galleries showcasing residential villas in Lahore.",
    technologies: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
    image: "/projects/gumaan-design-studio.webp",
    blurDataURL: blurDataURLs["gumaan-design-studio"],
    link: "https://gumaan-design-studio.vercel.app/",
    featured: true,
  },
  {
    id: 3,
    title: "Dine Market",
    subtitle: "E-commerce Platform",
    description:
      "Full-featured e-commerce platform with product catalog, shopping cart, secure checkout, and order management. Built with modern React patterns and optimized for performance.",
    technologies: ["Next.js", "React", "Tailwind CSS", "API Integration"],
    image: "/projects/dine-market.webp",
    blurDataURL: blurDataURLs["dine-market"],
    link: null,
    featured: true,
  },
  {
    id: 4,
    title: "Maham Fashion Stores",
    subtitle: "E-commerce Platform",
    description:
      "Complete e-commerce solution for a fashion retail brand. Features product filtering, wishlist, responsive design, and seamless user experience across all devices.",
    technologies: ["React", "Node.js", "MongoDB", "Express"],
    image: "/projects/maham-fashion.webp",
    blurDataURL: blurDataURLs["maham-fashion"],
    link: null,
    featured: true,
  },
  {
    id: 5,
    title: "RS Movers",
    subtitle: "Lead Generation Platform",
    description:
      "Professional lead generation website for a moving company. Optimized for conversions with quote request forms, service listings, and contact management.",
    technologies: ["Next.js", "Tailwind CSS", "API Integration"],
    image: "/projects/rs-movers.webp",
    blurDataURL: blurDataURLs["rs-movers"],
    link: "https://rsmovers.vercel.app",
    featured: true,
  },
  {
    id: 6,
    title: "PMYB&ALS",
    subtitle: "Government Platform",
    description:
      "Enhanced the Prime Minister Youth Business & Agriculture Loan Scheme platform with new features, REST API integrations, and performance optimizations.",
    technologies: ["MERN Stack", "TypeScript", "MongoDB"],
    link: null,
    featured: false,
  },
  {
    id: 7,
    title: "ERP & CRM Systems",
    subtitle: "Enterprise Software",
    description:
      "Enterprise resource planning and customer relationship management systems with RBAC, authentication, dashboards, and workflow automation.",
    technologies: ["Node.js", "Express", "SQL Server"],
    link: null,
    featured: false,
  },
  {
    id: 8,
    title: "University Management System",
    subtitle: "NETSOL Technologies",
    description:
      "Comprehensive university management solution developed during internship, featuring student records, course management, and administrative dashboards.",
    technologies: ["Angular", ".NET Core", "SQL Server", "REST APIs"],
    link: null,
    featured: false,
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [hoveredOtherProject, setHoveredOtherProject] = useState<number | null>(null);
  const [otherMousePos, setOtherMousePos] = useState({ x: 0, y: 0 });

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

      gsap.from(".other-project-item", {
        opacity: 0,
        x: -30,
        stagger: 0.08,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".other-projects-list",
          start: "top 80%",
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
      className="relative py-32 md:py-48 px-6"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 md:mb-28">
          <span className="section-label">
            03 — Selected Work
          </span>
          <h2 className="section-heading mt-6">
            Featured
            <br />
            <span className="text-gradient">Projects</span>
          </h2>
        </div>

        <div className="projects-grid grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {featuredProjects.map((project, index) => (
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
                className="project-card relative aspect-[4/3] rounded-2xl overflow-hidden group cursor-pointer"
                onClick={() => project.link && window.open(project.link, "_blank")}
                style={{
                  transform: hoveredProject === project.id
                    ? `perspective(1000px) rotateY(${mousePos.x * 4}deg) rotateX(${-mousePos.y * 4}deg)`
                    : 'perspective(1000px) rotateY(0deg) rotateX(0deg)',
                  transition: 'transform 0.3s ease-out',
                }}
              >
                {project.image ? (
                  <div 
                    className="absolute inset-0 transition-all duration-700 ease-out"
                    style={{
                      transform: hoveredProject === project.id 
                        ? `scale(1.08) translate(${mousePos.x * -8}px, ${mousePos.y * -8}px)` 
                        : 'scale(1.02) translate(0, 0)',
                      filter: hoveredProject === project.id 
                        ? 'brightness(0.85) saturate(1.1)' 
                        : 'brightness(0.4) saturate(0.6)',
                    }}
                  >
                    <Image
                      src={project.image}
                      alt={`Screenshot of ${project.title} - ${project.subtitle}: ${project.description.slice(0, 100)}...`}
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      priority={index < 2}
                      loading={index < 2 ? "eager" : "lazy"}
                      placeholder="blur"
                      blurDataURL={project.blurDataURL}
                    />
                  </div>
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-background to-background" />
                )}

                <div 
                  className="absolute inset-0 transition-opacity duration-500"
                  style={{
                    background: hoveredProject === project.id
                      ? 'linear-gradient(to top, rgba(5,5,5,0.98) 0%, rgba(5,5,5,0.9) 30%, rgba(5,5,5,0.5) 55%, rgba(5,5,5,0.15) 100%)'
                      : 'linear-gradient(to top, rgba(5,5,5,0.98) 0%, rgba(5,5,5,0.92) 35%, rgba(5,5,5,0.7) 60%, rgba(5,5,5,0.5) 100%)',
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
                    <span className="text-accent text-xs uppercase tracking-[0.2em] font-medium">
                      {project.subtitle}
                    </span>
                  </div>

                  <h3 
                    className="text-2xl md:text-3xl font-display font-bold mt-2 tracking-tight transition-all duration-300"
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

                  <div className="flex flex-wrap gap-2 mt-4">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 text-xs font-medium text-white bg-black/80 border border-white/10 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div
                    className={`mt-6 transition-all duration-500 ${
                      hoveredProject === project.id
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-4"
                    }`}
                  >
                    <span className="magnetic-btn inline-flex items-center gap-2 text-background text-sm font-semibold rounded-full px-5 py-2.5 bg-accent">
                      {project.link ? "View Live Site" : "View Project"}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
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

                <div 
                  className={`absolute inset-0 border-2 rounded-2xl transition-all duration-500 pointer-events-none ${
                    hoveredProject === project.id ? 'border-accent/40' : 'border-white/5'
                  }`}
                />
              </div>
            </div>
          ))}
        </div>

        {otherProjects.length > 0 && (
          <div className="mt-28 md:mt-36">
            <div className="flex items-center gap-6 mb-12">
              <h3 className="text-sm uppercase tracking-[0.2em] text-muted">Other Projects</h3>
              <div className="flex-1 h-px bg-white/10" />
            </div>
            
            <div className="other-projects-list relative">
              {otherProjects.map((project) => (
                <div
                  key={project.id}
                  className="other-project-item group py-8 border-b border-white/5 first:border-t cursor-pointer"
                  onMouseEnter={() => setHoveredOtherProject(project.id)}
                  onMouseLeave={() => setHoveredOtherProject(null)}
                  onMouseMove={(e) => {
                    setOtherMousePos({ x: e.clientX, y: e.clientY });
                  }}
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-baseline gap-4">
                        <span className="text-accent/40 text-xs font-mono">
                          {project.id.toString().padStart(2, "0")}
                        </span>
                        <h4 className="text-xl md:text-2xl font-display font-bold tracking-tight group-hover:text-accent transition-colors duration-300">
                          {project.title}
                        </h4>
                      </div>
                      <p className="text-muted text-sm mt-2 md:ml-10">{project.subtitle}</p>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 md:ml-auto">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span key={tech} className="text-xs text-muted/60 px-3 py-1 bg-white/5 rounded-full">
                          {tech}
                        </span>
                      ))}
                    </div>
                    
                    <div className="hidden md:flex items-center gap-2 text-muted group-hover:text-accent transition-colors">
                      <span className="text-sm">Details</span>
                      <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                  
                  <p className="text-muted/60 text-sm mt-4 md:ml-10 max-w-2xl leading-relaxed opacity-0 max-h-0 group-hover:opacity-100 group-hover:max-h-20 transition-all duration-300 overflow-hidden">
                    {project.description}
                  </p>
                </div>
              ))}
              
              {hoveredOtherProject && (
                <div 
                  className="fixed pointer-events-none z-50 hidden lg:block"
                  style={{
                    left: otherMousePos.x + 20,
                    top: otherMousePos.y - 60,
                  }}
                >
                  <div className="w-64 h-40 rounded-lg overflow-hidden border border-white/10 bg-background shadow-2xl">
                    <div className="w-full h-full bg-gradient-to-br from-accent/20 via-background to-background flex items-center justify-center">
                      <span className="text-4xl font-display font-bold text-accent/20">
                        {hoveredOtherProject.toString().padStart(2, "0")}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
