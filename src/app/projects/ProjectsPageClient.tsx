"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/data/projects";
import { TechIcon } from "@/components/TechIcon";

interface Category {
  value: string;
  label: string;
}

interface Props {
  projects: Project[];
  categories: Category[];
}

export default function ProjectsPageClient({ projects, categories }: Props) {
  const [activeFilter, setActiveFilter] = useState("all");
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (headerRef.current) {
      gsap.fromTo(
        headerRef.current.children,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.1,
          ease: "power3.out",
        }
      );
    }
  }, []);

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <div className="max-w-7xl mx-auto px-6 py-24 md:py-32">
        <div ref={headerRef} className="mb-16">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-zinc-400 hover:text-white mb-8 transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to Home
          </Link>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            All Projects
          </h1>
          <p className="text-xl text-zinc-400 max-w-2xl">
            A collection of my work spanning enterprise applications,
            e-commerce platforms, and custom software solutions.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveFilter(cat.value)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeFilter === cat.value
                  ? "bg-lime-400 text-zinc-900"
                  : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  href={`/projects/${project.slug}`}
                  className="group block"
                >
                  <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-4 bg-zinc-800">
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover object-top grayscale saturate-50 brightness-75 transition-[filter,transform] duration-500 ease-out group-hover:grayscale-0 group-hover:saturate-100 group-hover:brightness-100 group-hover:scale-105"
                        placeholder={project.blurDataURL ? "blur" : "empty"}
                        blurDataURL={project.blurDataURL}
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-lime-400/20 to-emerald-500/20 flex items-center justify-center">
                        <span className="text-6xl font-bold text-lime-400/30">
                          {project.id.toString().padStart(2, "0")}
                        </span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-[#0a0a0a]/35 group-hover:bg-[#0a0a0a]/10 transition-colors duration-500" />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-zinc-500">
                      <span className="capitalize">{project.category}</span>
                      {project.year && (
                        <>
                          <span>•</span>
                          <span>{project.year}</span>
                        </>
                      )}
                    </div>
                    <h3 className="text-xl font-semibold group-hover:text-lime-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-zinc-400 text-sm line-clamp-2">
                      {project.subtitle || project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center gap-1.5 px-2 py-1 text-xs bg-zinc-800 text-zinc-400 rounded"
                        >
                          <TechIcon name={tech} className="w-3 h-3 shrink-0" />
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="px-2 py-1 text-xs bg-zinc-800 text-zinc-500 rounded">
                          +{project.technologies.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filteredProjects.length === 0 && (
          <div className="text-center py-24 text-zinc-400">
            <p>No projects in this category yet.</p>
          </div>
        )}
      </div>
    </main>
  );
}
