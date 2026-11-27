import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { projects, getProjectBySlug, getAllProjectSlugs } from "@/data/projects";
import ProjectGallery from "@/components/ProjectGallery";
import { TechIcon } from "@/components/TechIcon";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://moazmalik.vercel.app";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.description,
    alternates: {
      canonical: `${siteUrl}/projects/${slug}`,
    },
    openGraph: {
      title: `${project.title} | Moaz Munawar`,
      description: project.description,
      url: `${siteUrl}/projects/${slug}`,
      images: project.image ? [{ url: project.image }] : undefined,
    },
  };
}

function ProjectJsonLd({ project }: { project: NonNullable<ReturnType<typeof getProjectBySlug>> }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.title,
    description: project.description,
    applicationCategory: project.category === "other" ? "Application" : "WebApplication",
    ...(project.link && { url: project.link }),
    author: {
      "@type": "Person",
      name: "Moaz Munawar",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

function BreadcrumbJsonLd({ project }: { project: NonNullable<ReturnType<typeof getProjectBySlug>> }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Projects", item: `${siteUrl}/projects` },
      { "@type": "ListItem", position: 3, name: project.title, item: `${siteUrl}/projects/${project.slug}` },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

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

  const categoryLabel = project.category.charAt(0).toUpperCase() + project.category.slice(1);

  return (
    <>
      <ProjectJsonLd project={project} />
      <BreadcrumbJsonLd project={project} />

      <main className="min-h-screen bg-zinc-950 text-white">
        <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-zinc-400 hover:text-white mb-10 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            All Projects
          </Link>

          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">
            <ProjectGallery
              title={project.title}
              images={gallery}
              blurDataURL={project.blurDataURL}
            />

            <aside className="space-y-8">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-3">
                  {project.title}
                </h1>
                {project.subtitle && (
                  <p className="text-xl text-lime-400">{project.subtitle}</p>
                )}
              </div>

              <dl className="space-y-5">
                {project.link && (
                  <div>
                    <dt className="text-sm text-zinc-500 mb-1">Live URL</dt>
                    <dd>
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-lime-400 hover:text-lime-300 break-all underline-offset-4 hover:underline"
                      >
                        {project.link.replace(/^https?:\/\//, "")}
                      </a>
                    </dd>
                  </div>
                )}

                {project.repoLink && (
                  <div>
                    <dt className="text-sm text-zinc-500 mb-1">Repository</dt>
                    <dd>
                      <a
                        href={project.repoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-zinc-200 hover:text-white break-all underline-offset-4 hover:underline"
                      >
                        {project.repoLink.replace(/^https?:\/\//, "")}
                      </a>
                    </dd>
                  </div>
                )}

                {project.role && (
                  <div>
                    <dt className="text-sm text-zinc-500 mb-1">Role</dt>
                    <dd className="font-medium">{project.role}</dd>
                  </div>
                )}

                <div>
                  <dt className="text-sm text-zinc-500 mb-1">Type</dt>
                  <dd className="font-medium">{categoryLabel}</dd>
                </div>

                {project.year && (
                  <div>
                    <dt className="text-sm text-zinc-500 mb-1">Year</dt>
                    <dd className="font-medium">{project.year}</dd>
                  </div>
                )}

                <div>
                  <dt className="text-sm text-zinc-500 mb-3">Stack</dt>
                  <dd className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-2 px-3 py-1 bg-lime-400/10 text-lime-400 rounded-full text-sm"
                      >
                        <TechIcon name={tech} className="w-3.5 h-3.5 shrink-0" />
                        {tech}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </aside>
          </div>

          <div className="mt-16 md:mt-20 pt-10 border-t border-zinc-800 space-y-8">
            <p className="text-lg text-zinc-300 leading-relaxed">{project.description}</p>

            {project.fullDescription && (
              <div className="space-y-8">
                {project.fullDescription.overview && (
                  <section>
                    <h2 className="text-2xl font-semibold mb-4">Overview</h2>
                    <p className="text-zinc-400 leading-relaxed">
                      {project.fullDescription.overview}
                    </p>
                  </section>
                )}

                {project.fullDescription.problem && (
                  <section>
                    <h2 className="text-2xl font-semibold mb-4">The Challenge</h2>
                    <p className="text-zinc-400 leading-relaxed">
                      {project.fullDescription.problem}
                    </p>
                  </section>
                )}

                {project.fullDescription.approach && (
                  <section>
                    <h2 className="text-2xl font-semibold mb-4">Approach</h2>
                    <p className="text-zinc-400 leading-relaxed">
                      {project.fullDescription.approach}
                    </p>
                  </section>
                )}

                {project.fullDescription.features && project.fullDescription.features.length > 0 && (
                  <section>
                    <h2 className="text-2xl font-semibold mb-4">Key Features</h2>
                    <ul className="space-y-3">
                      {project.fullDescription.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3 text-zinc-400">
                          <span className="text-lime-400 mt-1">✓</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {project.fullDescription.results && (
                  <section>
                    <h2 className="text-2xl font-semibold mb-4">Results</h2>
                    <p className="text-zinc-400 leading-relaxed">
                      {project.fullDescription.results}
                    </p>
                  </section>
                )}
              </div>
            )}
          </div>

          <nav className="mt-16 pt-8 border-t border-zinc-800">
            <div className="flex justify-between">
              {prevProject ? (
                <Link
                  href={`/projects/${prevProject.slug}`}
                  className="group flex flex-col items-start"
                >
                  <span className="text-sm text-zinc-500 mb-1">← Previous</span>
                  <span className="font-medium group-hover:text-lime-400 transition-colors">
                    {prevProject.title}
                  </span>
                </Link>
              ) : (
                <div />
              )}
              {nextProject && (
                <Link
                  href={`/projects/${nextProject.slug}`}
                  className="group flex flex-col items-end"
                >
                  <span className="text-sm text-zinc-500 mb-1">Next →</span>
                  <span className="font-medium group-hover:text-lime-400 transition-colors">
                    {nextProject.title}
                  </span>
                </Link>
              )}
            </div>
          </nav>
        </div>
      </main>
    </>
  );
}
