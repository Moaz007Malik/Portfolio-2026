import { Suspense } from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getProjects, getProjectBySlug, type Project } from "@/lib/content";
import ProjectGallery from "@/components/ProjectGallery";
import { TechIcon } from "@/components/TechIcon";
import PageShell from "@/components/home/PageShell";
import PageHero from "@/components/home/PageHero";

import { SITE_URL as siteUrl } from "@/lib/site";
import { absoluteUrl, buildMetadata, DEFAULT_OG_IMAGE, jsonLdScript, seoDescription } from "@/lib/seo";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  try {
    return (await getProjects()).map((project) => ({ slug: project.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found", robots: { index: false, follow: false } };
  }

  return buildMetadata({
    title: project.title,
    description: project.description,
    path: `/projects/${slug}/`,
    image: project.image,
  });
}

function ProjectJsonLd({ project }: { project: Project }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: seoDescription(project.description, "Case study by Moaz Munawar."),
    url: `${siteUrl}/projects/${project.slug}/`,
    image: project.image ? absoluteUrl(project.image) : DEFAULT_OG_IMAGE.url,
    author: {
      "@type": "Person",
      name: "Moaz Munawar",
      url: `${siteUrl}/`,
    },
    ...(project.year && { dateCreated: project.year }),
    ...(project.technologies.length > 0 && { keywords: project.technologies.join(", ") }),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }}
    />
  );
}

function BreadcrumbJsonLd({ project }: { project: Project }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
      { "@type": "ListItem", position: 2, name: "Projects", item: `${siteUrl}/projects/` },
      { "@type": "ListItem", position: 3, name: project.title, item: `${siteUrl}/projects/${project.slug}/` },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }}
    />
  );
}

export default function ProjectPage({ params }: Props) {
  return (
    <PageShell>
      <Suspense fallback={<div className="min-h-screen" />}>
        <ProjectDetails params={params} />
      </Suspense>
    </PageShell>
  );
}

const sections = [
  { key: "overview", label: "Overview" },
  { key: "problem", label: "The challenge" },
  { key: "approach", label: "Approach" },
  { key: "results", label: "Results" },
] as const;

const prettyUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

async function ProjectDetails({ params }: Props) {
  const { slug } = await params;
  const projects = await getProjects();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  const gallery = [
    ...(project.image ? [project.image] : []),
    ...(project.images ?? []).filter((src) => src && src !== project.image),
  ];

  const facts = [
    { label: "Role", value: project.role },
    { label: "Year", value: project.year },
    { label: "Type", value: project.category.charAt(0).toUpperCase() + project.category.slice(1) },
  ].filter((f) => f.value);

  return (
    <>
      <ProjectJsonLd project={project} />
      <BreadcrumbJsonLd project={project} />

      <PageHero
        title={project.title}
        size="lg"
        back={{ href: "/projects/", label: "All projects" }}
        eyebrow={`Case study ${String(currentIndex + 1).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}`}
      >
        {project.subtitle && (
          <p className="max-w-2xl text-xl leading-snug text-foreground/75 md:text-2xl">{project.subtitle}</p>
        )}
      </PageHero>

      <div className="px-5 md:px-8">
        <div className="mt-14 md:mt-20">
          <ProjectGallery title={project.title} images={gallery} blurDataURL={project.blurDataURL} />
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-border pt-8 md:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="label text-muted">{fact.label}</dt>
              <dd className="mt-3 text-lg">{fact.value}</dd>
            </div>
          ))}
          {(project.link || project.repoLink) && (
            <div>
              <dt className="label text-muted">Links</dt>
              <dd className="mt-3 flex flex-col gap-1.5 text-lg">
                {project.link && (
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="hover-line self-start break-all">
                    {prettyUrl(project.link)} ↗
                  </a>
                )}
                {project.repoLink && (
                  <a href={project.repoLink} target="_blank" rel="noopener noreferrer" className="hover-line self-start">
                    Source code ↗
                  </a>
                )}
              </dd>
            </div>
          )}
        </dl>

        <div className="mt-10 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span key={tech} className="label inline-flex h-9 items-center gap-2 rounded-full border border-border px-4">
              <TechIcon name={tech} className="h-3.5 w-3.5 shrink-0" />
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-20 border-t border-border md:mt-28">
          <section className="grid gap-4 py-10 md:grid-cols-12 md:py-14">
            <h2 className="label text-muted md:col-span-3">Summary</h2>
            <p className="text-2xl leading-snug md:col-span-9 md:text-3xl">{project.description}</p>
          </section>

          {sections.map(({ key, label }) => {
            const text = project.fullDescription?.[key];
            if (!text) return null;
            return (
              <section key={key} className="grid gap-4 border-t border-border py-10 md:grid-cols-12 md:py-14">
                <h2 className="label text-muted md:col-span-3">{label}</h2>
                <p className="text-lg leading-relaxed text-foreground/80 md:col-span-9 md:text-xl">{text}</p>
              </section>
            );
          })}

          {project.fullDescription?.features && project.fullDescription.features.length > 0 && (
            <section className="grid gap-4 border-t border-border py-10 md:grid-cols-12 md:py-14">
              <h2 className="label text-muted md:col-span-3">Key features</h2>
              <ul className="md:col-span-9">
                {project.fullDescription.features.map((feature, i) => (
                  <li
                    key={i}
                    className="flex gap-6 border-b border-border py-4 text-lg leading-relaxed text-foreground/80 first:pt-0 last:border-0"
                  >
                    <span className="label mt-1.5 tabular-nums text-muted">{String(i + 1).padStart(2, "0")}</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <aside className="mt-16 border-t border-border py-10 md:py-14">
          <p className="label text-muted">Next step</p>
          <p className="mt-4 max-w-2xl text-2xl leading-snug md:text-3xl">
            Need a similar build?{" "}
            <Link href="/services/" className="hover-line">
              Hire me for Next.js / MERN work
            </Link>
            .
          </p>
        </aside>

        <nav className="mt-4 grid border-t border-border md:grid-cols-2" aria-label="More projects">
          {prevProject ? (
            <Link href={`/projects/${prevProject.slug}/`} className="group block py-10 md:border-r md:border-border md:pr-8">
              <span className="label text-muted">← Previous</span>
              <span className="display mt-4 block text-[clamp(2rem,4vw,4rem)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-2">
                {prevProject.title}
              </span>
            </Link>
          ) : (
            <div />
          )}
          {nextProject && (
            <Link href={`/projects/${nextProject.slug}/`} className="group block border-t border-border py-10 text-right md:border-t-0 md:pl-8">
              <span className="label text-muted">Next →</span>
              <span className="display mt-4 block text-[clamp(2rem,4vw,4rem)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2">
                {nextProject.title}
              </span>
            </Link>
          )}
        </nav>
      </div>
    </>
  );
}
