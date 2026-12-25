"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/lib/content";
import PageHero from "@/components/home/PageHero";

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

  const usedCategories = categories.filter(
    (cat) => cat.value === "all" || projects.some((p) => p.category === cat.value)
  );
  const filteredProjects =
    activeFilter === "all" ? projects : projects.filter((p) => p.category === activeFilter);

  return (
    <>
      <PageHero
        title="All projects"
        back={{ href: "/", label: "Home" }}
        eyebrow={`${String(projects.length).padStart(2, "0")} projects`}
      >
        <p className="max-w-xl text-lg leading-relaxed text-foreground/75 md:text-xl">
          Enterprise systems, government platforms, storefronts and the odd experiment, built end to end.
        </p>
      </PageHero>

      <div className="px-5 md:px-8">
        <div className="mt-16 flex flex-wrap gap-2 border-t border-border pt-6 md:mt-24">
          {usedCategories.map((cat) => (
            <button
              key={cat.value}
              type="button"
              onClick={() => setActiveFilter(cat.value)}
              aria-pressed={activeFilter === cat.value}
              className={`label h-9 rounded-full border px-4 transition-colors duration-500 ${
                activeFilter === cat.value
                  ? "border-foreground bg-foreground text-background"
                  : "border-border hover:border-foreground"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 grid gap-x-8 gap-y-16 md:grid-cols-2 xl:grid-cols-3"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.06, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link href={`/projects/${project.slug}/`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden bg-foreground/[0.05]">
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover object-top grayscale transition-[filter,transform] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] group-hover:grayscale-0"
                        placeholder={project.blurDataURL ? "blur" : "empty"}
                        blurDataURL={project.blurDataURL}
                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="display text-[6rem] text-foreground/15">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="mt-5 flex items-baseline justify-between gap-4">
                    <h2 className="display text-[clamp(1.8rem,2.6vw,2.6rem)] leading-[0.95]">{project.title}</h2>
                    <span className="label shrink-0 tabular-nums text-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="label mt-3 text-muted">
                    {[project.category, project.year].filter(Boolean).join(" · ")}
                  </p>
                  <p className="mt-3 line-clamp-2 text-base leading-relaxed text-foreground/75">
                    {project.subtitle || project.description}
                  </p>
                  <p className="label mt-4 text-muted">{project.technologies.slice(0, 4).join(" / ")}</p>
                  <span className="label hover-line mt-5 inline-block">View case study →</span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filteredProjects.length === 0 && (
          <p className="py-24 text-center text-muted">No projects in this category yet.</p>
        )}
      </div>
    </>
  );
}
