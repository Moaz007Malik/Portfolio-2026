import type { MetadataRoute } from "next";
import { cacheLife, cacheTag } from "next/cache";
import {
  contentTags,
  getExperiences,
  getProjects,
  getPublishedPosts,
} from "@/lib/content";
import { SITE_URL } from "@/lib/site";

function latestDate(values: Array<string | Date | null | undefined>, fallback: Date) {
  let best = 0;
  for (const value of values) {
    if (!value) continue;
    const t = value instanceof Date ? value.getTime() : new Date(value).getTime();
    if (!Number.isNaN(t) && t > best) best = t;
  }
  return best > 0 ? new Date(best) : fallback;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  // Cache Components replacement for `export const revalidate = 3600`
  cacheLife({ revalidate: 3600 });
  cacheTag(
    contentTags.blog,
    contentTags.projects,
    contentTags.experiences,
    contentTags.services,
    contentTags.settings
  );

  const [projects, experiences, posts] = await Promise.all([
    getProjects(),
    getExperiences(),
    getPublishedPosts(),
  ]);

  const now = new Date();
  const projectsUpdated = latestDate(
    projects.map((p) => p.updatedAt),
    now
  );
  const postsUpdated = latestDate(
    posts.map((p) => p.updatedAt ?? p.date),
    now
  );
  const experiencesUpdated = latestDate(
    experiences.map((e) => e.updatedAt),
    now
  );
  const homeUpdated = latestDate([projectsUpdated, postsUpdated, experiencesUpdated], now);

  const projectEntries = projects.map((project) => ({
    url: `${SITE_URL}/projects/${project.slug}/`,
    lastModified: project.updatedAt ? new Date(project.updatedAt) : projectsUpdated,
  }));

  const experienceEntries = experiences.map((exp) => ({
    url: `${SITE_URL}/experience/${exp.slug}/`,
    lastModified: exp.updatedAt ? new Date(exp.updatedAt) : experiencesUpdated,
  }));

  const postEntries = posts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}/`,
    lastModified: new Date(post.updatedAt ?? post.date),
  }));

  return [
    {
      url: `${SITE_URL}/`,
      lastModified: homeUpdated,
    },
    {
      url: `${SITE_URL}/projects/`,
      lastModified: projectsUpdated,
    },
    {
      url: `${SITE_URL}/blog/`,
      lastModified: postsUpdated,
    },
    {
      url: `${SITE_URL}/services/`,
    },
    {
      url: `${SITE_URL}/resume/`,
    },
    ...projectEntries,
    ...experienceEntries,
    ...postEntries,
  ];
}
