import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { projects, getProjectBySlug, getAllProjectSlugs } from "@/data/projects";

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
    applicationCategory: "WebApplication",
    operatingSystem: "Web Browser",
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

  return (
    <>
      <ProjectJsonLd project={project} />
      <BreadcrumbJsonLd project={project} />

      <main className="min-h-screen bg-zinc-950 text-white">
        <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-zinc-400 hover:text-white mb-8 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            All Projects
          </Link>

          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              {project.image && (
                <div className="relative aspect-video rounded-2xl overflow-hidden mb-8">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                    placeholder={project.blurDataURL ? "blur" : "empty"}
                    blurDataURL={project.blurDataURL}
                    priority
                    sizes="(max-width: 1024px) 100vw, 66vw"
                  />
                </div>
              )}

              <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
                {project.title}
              </h1>
              <p className="text-xl text-lime-400 mb-6">{project.subtitle}</p>
              <p className="text-lg text-zinc-300 mb-8">{project.description}</p>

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

            <aside className="lg:col-span-1">
              <div className="sticky top-24 space-y-8">
                <div className="bg-zinc-900 rounded-xl p-6 border border-zinc-800">
                  <h3 className="text-lg font-semibold mb-4">Project Details</h3>
                  <dl className="space-y-4">
                    {project.role && (
                      <div>
                        <dt className="text-sm text-zinc-500 mb-1">Role</dt>
                        <dd className="font-medium">{project.role}</dd>
                      </div>
                    )}
                    {project.year && (
                      <div>
                        <dt className="text-sm text-zinc-500 mb-1">Year</dt>
                        <dd className="font-medium">{project.year}</dd>
                      </div>
                    )}
                    <div>
                      <dt className="text-sm text-zinc-500 mb-1">Category</dt>
                      <dd className="font-medium capitalize">{project.category}</dd>
                    </div>
                  </dl>
                </div>

                <div className="bg-zinc-900 rounded-xl p-6 border border-zinc-800">
                  <h3 className="text-lg font-semibold mb-4">Technologies</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-lime-400/10 text-lime-400 rounded-full text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {(project.link || project.repoLink) && (
                  <div className="space-y-3">
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 w-full px-6 py-3 bg-lime-400 text-zinc-900 font-semibold rounded-lg hover:bg-lime-300 transition-colors"
                      >
                        View Live Site
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </a>
                    )}
                    {project.repoLink && (
                      <a
                        href={project.repoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 w-full px-6 py-3 bg-zinc-800 text-white font-medium rounded-lg hover:bg-zinc-700 transition-colors"
                      >
                        View Source
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                        </svg>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </aside>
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
