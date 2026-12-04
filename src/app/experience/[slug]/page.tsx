import { Suspense } from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getExperiences, getExperienceBySlug, type Experience } from "@/lib/content";
import PageShell from "@/components/home/PageShell";
import PageHero from "@/components/home/PageHero";

import { SITE_URL as siteUrl } from "@/lib/site";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  try {
    return (await getExperiences()).map((exp) => ({ slug: exp.slug }));
  } catch {
    return [];
  }
}

function headline(exp: Experience) {
  return exp.title === exp.company ? exp.company : `${exp.title} at ${exp.company}`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const exp = await getExperienceBySlug(slug);

  if (!exp) {
    return { title: "Experience Not Found" };
  }

  return {
    title: headline(exp),
    description: exp.highlights.join(" "),
    alternates: {
      canonical: `${siteUrl}/experience/${slug}/`,
    },
    openGraph: {
      title: `${headline(exp)} | Moaz Munawar`,
      description: exp.highlights.join(" "),
      url: `${siteUrl}/experience/${slug}/`,
    },
  };
}

function BreadcrumbJsonLd({ exp }: { exp: Experience }) {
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

export default function ExperiencePage({ params }: Props) {
  return (
    <PageShell>
      <Suspense fallback={<div className="min-h-screen" />}>
        <ExperienceDetails params={params} />
      </Suspense>
    </PageShell>
  );
}

async function ExperienceDetails({ params }: Props) {
  const { slug } = await params;
  const experiences = await getExperiences();
  const exp = experiences.find((e) => e.slug === slug);

  if (!exp) {
    notFound();
  }

  const currentIndex = experiences.findIndex((e) => e.slug === slug);
  const prevExp = currentIndex > 0 ? experiences[currentIndex - 1] : null;
  const nextExp = currentIndex < experiences.length - 1 ? experiences[currentIndex + 1] : null;

  const facts = [
    { label: "Company", value: exp.company },
    { label: "Period", value: exp.period },
    { label: "Location", value: exp.location },
    { label: "Status", value: exp.isCurrent ? "Current role" : "Completed" },
  ].filter((f) => f.value);

  return (
    <>
      <BreadcrumbJsonLd exp={exp} />

      <PageHero
        title={exp.title}
        size="lg"
        back={{ href: "/#experience", label: "Experience" }}
        eyebrow={`Role ${String(currentIndex + 1).padStart(2, "0")} / ${String(experiences.length).padStart(2, "0")}`}
      >
        {exp.title !== exp.company && <p className="text-xl text-foreground/75 md:text-2xl">{exp.company}</p>}
      </PageHero>

      <div className="px-5 md:px-8">
        <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-border pt-8 md:mt-24 md:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="label text-muted">{fact.label}</dt>
              <dd className="mt-3 text-lg">{fact.value}</dd>
            </div>
          ))}
        </dl>

        {exp.companyDescription && exp.companyDescription !== exp.highlights[0] && (
          <section className="mt-20 grid gap-4 border-t border-border py-10 md:grid-cols-12 md:py-14">
            <h2 className="label text-muted md:col-span-3">About {exp.company}</h2>
            <div className="md:col-span-9">
              <p className="text-2xl leading-snug md:text-3xl">{exp.companyDescription}</p>
              {exp.companyUrl && (
                <a
                  href={exp.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="label hover-line mt-6 inline-block"
                >
                  Visit website ↗
                </a>
              )}
            </div>
          </section>
        )}

        {exp.highlights.length > 0 && (
          <section className="grid gap-4 border-t border-border py-10 md:grid-cols-12 md:py-14">
            <h2 className="label text-muted md:col-span-3">What I did</h2>
            <ul className="md:col-span-9">
              {exp.highlights.map((item, i) => (
                <li
                  key={i}
                  className="flex gap-6 border-b border-border py-5 text-lg leading-relaxed text-foreground/80 first:pt-0 last:border-0 md:text-xl"
                >
                  <span className="label mt-2 tabular-nums text-muted">{String(i + 1).padStart(2, "0")}</span>
                  {item}
                </li>
              ))}
            </ul>
          </section>
        )}

        {exp.technologies.length > 0 && (
          <section className="grid gap-4 border-t border-border py-10 md:grid-cols-12 md:py-14">
            <h2 className="label text-muted md:col-span-3">Stack</h2>
            <div className="flex flex-wrap gap-2 md:col-span-9">
              {exp.technologies.map((tech) => (
                <span key={tech} className="label inline-flex h-9 items-center rounded-full border border-border px-4">
                  {tech}
                </span>
              ))}
            </div>
          </section>
        )}

        <nav className="mt-10 grid border-t border-border md:grid-cols-2" aria-label="More experience">
          {prevExp ? (
            <Link href={`/experience/${prevExp.slug}`} className="group block py-10 md:border-r md:border-border md:pr-8">
              <span className="label text-muted">← Previous</span>
              <span className="display mt-4 block text-[clamp(2rem,4vw,4rem)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-2">
                {prevExp.company}
              </span>
            </Link>
          ) : (
            <div />
          )}
          {nextExp && (
            <Link href={`/experience/${nextExp.slug}`} className="group block border-t border-border py-10 text-right md:border-t-0 md:pl-8">
              <span className="label text-muted">Next →</span>
              <span className="display mt-4 block text-[clamp(2rem,4vw,4rem)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2">
                {nextExp.company}
              </span>
            </Link>
          )}
        </nav>
      </div>
    </>
  );
}
