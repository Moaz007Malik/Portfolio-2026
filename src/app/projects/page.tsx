import { Metadata } from "next";
import ProjectsPageClient from "./ProjectsPageClient";
import PageShell from "@/components/home/PageShell";
import { getProjects, projectCategories, type Project } from "@/lib/content";

import { SITE_URL as siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects",
  description: "Explore my portfolio of web development projects including enterprise applications, e-commerce platforms, and custom software solutions built with React, Next.js, Node.js, and more.",
  alternates: {
    canonical: `${siteUrl}/projects`,
  },
  openGraph: {
    title: "Projects | Moaz Munawar",
    description: "Explore my portfolio of web development projects including enterprise applications, e-commerce platforms, and custom software solutions.",
    url: `${siteUrl}/projects`,
  },
};

function ProjectsJsonLd({ projects }: { projects: Project[] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Projects by Moaz Munawar",
    description: "Portfolio of web development projects",
    url: `${siteUrl}/projects`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "SoftwareApplication",
          name: project.title,
          description: project.description,
          applicationCategory: "WebApplication",
          url: project.link || `${siteUrl}/projects/${project.slug}`,
        },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

function BreadcrumbJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Projects",
        item: `${siteUrl}/projects`,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <>
      <ProjectsJsonLd projects={projects} />
      <BreadcrumbJsonLd />
      <PageShell>
        <ProjectsPageClient projects={projects} categories={projectCategories} />
      </PageShell>
    </>
  );
}
