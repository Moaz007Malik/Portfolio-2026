import type { MetadataRoute } from "next";
import { getExperiences, getProjects, getPublishedPosts, getSiteSettings } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, experiences, posts, settings] = await Promise.all([
    getProjects(),
    getExperiences(),
    getPublishedPosts(),
    getSiteSettings(),
  ]);

  const projectEntries = projects.map((project) => ({
    url: `${SITE_URL}/projects/${project.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const experienceEntries = experiences.map((exp) => ({
    url: `${SITE_URL}/experience/${exp.slug}`,
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));

  const postEntries = posts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: post.date,
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  return [
    {
      url: SITE_URL,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/projects`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/blog`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/services`,
      changeFrequency: "monthly",
      priority: 0.95,
    },
    ...(settings.resume
      ? [
          {
            url: `${SITE_URL}/resume`,
            changeFrequency: "monthly" as const,
            priority: 0.85,
          },
        ]
      : []),
    ...projectEntries,
    ...experienceEntries,
    ...postEntries,
  ];
}
