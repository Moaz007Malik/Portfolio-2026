import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { experiences, getExperienceBySlug, getAllExperienceSlugs } from "@/data/experience";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://moazmalik.vercel.app";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllExperienceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const exp = getExperienceBySlug(slug);

  if (!exp) {
    return { title: "Experience Not Found" };
  }

  return {
    title: `${exp.title} at ${exp.company}`,
    description: exp.description.join(" "),
    alternates: {
      canonical: `${siteUrl}/experience/${slug}`,
    },
    openGraph: {
      title: `${exp.title} at ${exp.company} | Moaz Munawar`,
      description: exp.description.join(" "),
      url: `${siteUrl}/experience/${slug}`,
    },
  };
}

function ExperienceJsonLd({ exp }: { exp: NonNullable<ReturnType<typeof getExperienceBySlug>> }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WorkExperience",
    name: exp.title,
    description: exp.description.join(" "),
    startDate: exp.startDate,
    ...(exp.endDate && { endDate: exp.endDate }),
    location: exp.location,
    organization: {
      "@type": "Organization",
      name: exp.company,
      ...(exp.link && { url: exp.link }),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

function BreadcrumbJsonLd({ exp }: { exp: NonNullable<ReturnType<typeof getExperienceBySlug>> }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Experience", item: `${siteUrl}/#experience` },
      { "@type": "ListItem", position: 3, name: exp.company, item: `${siteUrl}/experience/${exp.slug}` },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export default async function ExperiencePage({ params }: Props) {
  const { slug } = await params;
  const exp = getExperienceBySlug(slug);

  if (!exp) {
    notFound();
  }

  const currentIndex = experiences.findIndex((e) => e.slug === slug);
  const prevExp = currentIndex > 0 ? experiences[currentIndex - 1] : null;
  const nextExp = currentIndex < experiences.length - 1 ? experiences[currentIndex + 1] : null;

  return (
    <>
      <ExperienceJsonLd exp={exp} />
      <BreadcrumbJsonLd exp={exp} />

      <main className="min-h-screen bg-zinc-950 text-white">
        <div className="max-w-4xl mx-auto px-6 py-24 md:py-32">
          <Link
            href="/#experience"
            className="inline-flex items-center gap-2 text-zinc-400 hover:text-white mb-8 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Experience
          </Link>

          <div className="mb-8">
            <div className="flex items-center gap-4 mb-4">
              {exp.isCurrent && (
                <span className="px-3 py-1 bg-lime-400/10 text-lime-400 text-sm rounded-full">
                  Current
                </span>
              )}
              <span className="text-zinc-500">{exp.period}</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-2">
              {exp.title}
            </h1>
            <p className="text-2xl text-lime-400">{exp.company}</p>
            {exp.location && (
              <p className="text-zinc-400 mt-2">{exp.location}</p>
            )}
          </div>

          {exp.companyDescription && (
            <div className="mb-8 p-6 bg-zinc-900 rounded-xl border border-zinc-800">
              <h2 className="text-lg font-semibold mb-2">About {exp.company}</h2>
              <p className="text-zinc-400">{exp.companyDescription}</p>
              {exp.link && (
                <a
                  href={exp.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-4 text-lime-400 hover:text-lime-300 transition-colors"
                >
                  Visit Website
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              )}
            </div>
          )}

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-6">What I Did</h2>
            <ul className="space-y-4">
              {exp.description.map((item, i) => (
                <li key={i} className="flex items-start gap-4 text-zinc-300">
                  <span className="text-lime-400 mt-1 shrink-0">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-6">Technologies Used</h2>
            <div className="flex flex-wrap gap-3">
              {exp.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 bg-zinc-800 text-zinc-300 rounded-full text-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          <nav className="mt-16 pt-8 border-t border-zinc-800">
            <div className="flex justify-between">
              {prevExp ? (
                <Link
                  href={`/experience/${prevExp.slug}`}
                  className="group flex flex-col items-start"
                >
                  <span className="text-sm text-zinc-500 mb-1">← Previous</span>
                  <span className="font-medium group-hover:text-lime-400 transition-colors">
                    {prevExp.company}
                  </span>
                </Link>
              ) : (
                <div />
              )}
              {nextExp && (
                <Link
                  href={`/experience/${nextExp.slug}`}
                  className="group flex flex-col items-end"
                >
                  <span className="text-sm text-zinc-500 mb-1">Next →</span>
                  <span className="font-medium group-hover:text-lime-400 transition-colors">
                    {nextExp.company}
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
