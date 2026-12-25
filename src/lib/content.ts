import { cacheLife, cacheTag } from "next/cache";
import { asc, desc, eq, ne } from "drizzle-orm";
import { remark } from "remark";
import html from "remark-html";
import { db, projects, experiences, blogPosts, siteSettings, services } from "@/lib/db";
import { extractFaqsFromMarkdown, type FaqItem } from "@/lib/faq";
import { rewriteInternalHrefs } from "@/lib/seo";

export const contentTags = {
  projects: "projects",
  experiences: "experiences",
  blog: "blog",
  settings: "settings",
  services: "services",
} as const;

export interface SiteSettings {
  heroTitle: string;
  heroSubtitle: string;
  heroDescription: string;
  introText: string;
  aboutText: string;
  email: string;
  linkedIn: string;
  github: string;
  twitter: string;
  location: string;
  resume: string;
  portrait: string;
  footerText: string;
}

const defaultSettings: SiteSettings = {
  heroTitle: "Moaz Munawar",
  heroSubtitle: "Full Stack Software Engineer",
  heroDescription: "MERN • Next.js • TypeScript • Node.js",
  introText:
    "I build products after doing the research, and I use modern tools to ship faster without letting the quality slip. Right now I'm crafting full-stack experiences with the MERN stack, Next.js, and TypeScript — from government platforms and enterprise dashboards to the side projects I ship for fun. I care about clean architecture, fast interfaces, and systems that still feel good to use months later.",
  aboutText:
    "I'm Moaz Munawar (Muhammad Moaz Munawar), a Full Stack Software Engineer based in Lahore, Pakistan, also known as Moaz Malik. With expertise in the MERN stack, Next.js, and TypeScript, I transform complex requirements into elegant digital solutions. Currently at Stackerra, I've built enterprise systems serving thousands of users, including the Digital Youth Hub for the Prime Minister Youth Programme (built at Corvit Networks).\n\nWhen I'm not working, I'm usually reading, sketching ideas, or experimenting with new frameworks and side projects.",
  email: "moaz007malik@gmail.com",
  linkedIn: "https://www.linkedin.com/in/moaz-munawar/",
  github: "https://github.com/Moaz007Malik",
  twitter: "https://x.com/MoazMalik12",
  location: "Lahore, Pakistan",
  resume: "",
  portrait: "/portrait.webp",
  footerText: "",
};

export interface Project {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  fullDescription?: {
    overview?: string;
    problem?: string;
    approach?: string;
    features?: string[];
    results?: string;
  };
  technologies: string[];
  category: string;
  image?: string;
  blurDataURL?: string;
  images: string[];
  link: string | null;
  repoLink: string | null;
  role?: string;
  year?: string;
  featured: boolean;
  updatedAt?: string;
}

export interface Experience {
  id: number;
  slug: string;
  title: string;
  company: string;
  companyDescription?: string;
  companyUrl?: string;
  period: string;
  location?: string;
  highlights: string[];
  technologies: string[];
  isCurrent: boolean;
  updatedAt?: string;
}

export interface ServiceItem {
  id: number;
  slug: string;
  title: string;
  description: string;
  icon?: string;
  features: string[];
  sortOrder: number;
}

export interface BlogPostSummary {
  slug: string;
  title: string;
  date: string;
  updatedAt?: string;
  excerpt: string;
  coverImage?: string;
  tags: string[];
  readingTime: number;
  author: string;
}

const defaultServices: Omit<ServiceItem, "id">[] = [
  {
    slug: "full-stack-web-apps",
    title: "Full-stack web apps",
    description:
      "End-to-end product builds — auth, dashboards, APIs, and UIs that stay maintainable after launch. Suitable for startups, internal tools, and public platforms.",
    features: [],
    sortOrder: 0,
  },
  {
    slug: "nextjs-mern-builds",
    title: "Next.js & MERN builds",
    description:
      "Production Next.js frontends and MERN backends with TypeScript, clean architecture, and performance habits that help SEO and Core Web Vitals.",
    features: [],
    sortOrder: 1,
  },
  {
    slug: "enterprise-government",
    title: "Enterprise & government systems",
    description:
      "Role-based access, reporting, and high-trust workflows. Prior work includes national programme platforms serving real users at scale.",
    features: [],
    sortOrder: 2,
  },
  {
    slug: "apis-integrations",
    title: "APIs, integrations & hardening",
    description:
      "REST APIs, third-party integrations, bug fixes, and performance passes on existing codebases when you need a reliable engineer, not a rewrite for its own sake.",
    features: [],
    sortOrder: 3,
  },
];

export interface BlogPost extends BlogPostSummary {
  contentHtml: string;
  faqs: FaqItem[];
}

export const projectCategories = [
  { value: "all", label: "All Projects" },
  { value: "enterprise", label: "Enterprise" },
  { value: "ecommerce", label: "E-commerce" },
  { value: "portfolio", label: "Portfolio" },
  { value: "government", label: "Government" },
  { value: "saas", label: "SaaS" },
  { value: "other", label: "Other" },
];

export async function getSiteSettings(): Promise<SiteSettings> {
  "use cache";
  cacheLife("max");
  cacheTag(contentTags.settings);

  const settings = { ...defaultSettings };
  if (!db) return withFooter(settings);

  try {
    // Skip resumePdf blob so cached settings stay small
    const rows = await db.select().from(siteSettings).where(ne(siteSettings.key, "resumePdf"));
    for (const row of rows) {
      if (row.key in settings && typeof row.value === "string" && row.value.trim()) {
        settings[row.key as keyof SiteSettings] = row.value;
      }
    }
    // Only treat our free API path as a published resume (ignore legacy Cloudinary/Blob URLs)
    settings.resume =
      typeof settings.resume === "string" &&
      (settings.resume === "/api/resume" || settings.resume.startsWith("/api/resume?"))
        ? settings.resume
        : "";
  } catch (error) {
    console.error("getSiteSettings failed; using defaults", error);
  }
  return withFooter(settings);
}

function withFooter(settings: SiteSettings): SiteSettings {
  if (!settings.footerText) {
    settings.footerText = `© ${new Date().getFullYear()} ${settings.heroTitle}. All rights reserved.`;
  }
  return settings;
}

export async function getProjects(): Promise<Project[]> {
  "use cache";
  cacheLife("max");
  cacheTag(contentTags.projects);

  if (!db) return [];

  try {
    const rows = await db.select().from(projects).orderBy(asc(projects.sortOrder), asc(projects.id));
    return rows.map((row) => ({
      id: row.id,
      slug: row.slug,
      title: row.title,
      subtitle: row.subtitle ?? "",
      description: row.description,
      fullDescription: row.fullDescription ?? undefined,
      technologies: row.technologies ?? [],
      category: row.category,
      image: row.image || undefined,
      blurDataURL: row.blurDataURL || undefined,
      images: (row.images ?? []).filter(Boolean),
      link: row.link || null,
      repoLink: row.repoLink || null,
      role: row.role || undefined,
      year: row.year || undefined,
      featured: row.featured ?? false,
      updatedAt: (row.updatedAt ?? row.createdAt)?.toISOString(),
    }));
  } catch (error) {
    console.error("getProjects failed", error);
    return [];
  }
}

export async function getFeaturedProjects(): Promise<Project[]> {
  return (await getProjects()).filter((p) => p.featured);
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  return (await getProjects()).find((p) => p.slug === slug);
}

export async function getExperiences(): Promise<Experience[]> {
  "use cache";
  cacheLife("max");
  cacheTag(contentTags.experiences);

  if (!db) return [];

  try {
    const rows = await db
      .select()
      .from(experiences)
      .orderBy(asc(experiences.sortOrder), asc(experiences.id));
    return rows.map((row) => {
      const achievements = (row.achievements ?? []).filter(Boolean);
      return {
        id: row.id,
        slug: row.slug,
        title: row.role || row.company,
        company: row.company,
        companyDescription: row.description || undefined,
        companyUrl: row.companyUrl || undefined,
        period: row.period,
        location: row.location || undefined,
        highlights: achievements.length > 0 ? achievements : row.description ? [row.description] : [],
        technologies: row.technologies ?? [],
        isCurrent: row.current ?? false,
        updatedAt: (row.updatedAt ?? row.createdAt)?.toISOString(),
      };
    });
  } catch (error) {
    console.error("getExperiences failed", error);
    return [];
  }
}

export async function getExperienceBySlug(slug: string): Promise<Experience | undefined> {
  return (await getExperiences()).find((e) => e.slug === slug);
}

export async function getServices(): Promise<ServiceItem[]> {
  "use cache";
  cacheLife("max");
  cacheTag(contentTags.services);

  if (!db) {
    return defaultServices.map((item, index) => ({ ...item, id: index + 1 }));
  }

  try {
    const rows = await db.select().from(services).orderBy(asc(services.sortOrder), asc(services.id));
    if (rows.length === 0) {
      return defaultServices.map((item, index) => ({ ...item, id: index + 1 }));
    }
    return rows.map((row) => ({
      id: row.id,
      slug: row.slug,
      title: row.title,
      description: row.description,
      icon: row.icon || undefined,
      features: (row.features ?? []).filter(Boolean),
      sortOrder: row.sortOrder ?? 0,
    }));
  } catch (error) {
    console.error("getServices failed", error);
    return defaultServices.map((item, index) => ({ ...item, id: index + 1 }));
  }
}

export async function getPublishedPosts(): Promise<BlogPostSummary[]> {
  "use cache";
  cacheLife("max");
  cacheTag(contentTags.blog);

  if (!db) return [];

  try {
    const rows = await db
      .select()
      .from(blogPosts)
      .where(eq(blogPosts.published, true))
      .orderBy(desc(blogPosts.publishedAt), desc(blogPosts.createdAt));
    return rows.map(toPostSummary);
  } catch (error) {
    console.error("getPublishedPosts failed", error);
    return [];
  }
}

export async function getPublishedPost(slug: string): Promise<BlogPost | undefined> {
  "use cache";
  cacheLife("max");
  cacheTag(contentTags.blog);

  if (!db) return undefined;

  try {
    const [row] = await db.select().from(blogPosts).where(eq(blogPosts.slug, slug)).limit(1);
    if (!row || !row.published) {
      return undefined;
    }

    const markdown = stripLeadingTitle(row.content, row.title);
    const storedFaqs = Array.isArray(row.faqs)
      ? row.faqs.filter(
          (item): item is FaqItem =>
            Boolean(item && typeof item.question === "string" && typeof item.answer === "string" && item.question.trim() && item.answer.trim())
        )
      : [];
    // Prefer structured admin FAQs; fall back to markdown FAQ block if present
    const faqs = storedFaqs.length > 0 ? storedFaqs : extractFaqsFromMarkdown(markdown);
    const contentHtml = rewriteInternalHrefs((await remark().use(html).process(markdown)).toString());
    return { ...toPostSummary(row), contentHtml, faqs };
  } catch (error) {
    console.error("getPublishedPost failed", error);
    return undefined;
  }
}

function toPostSummary(row: typeof blogPosts.$inferSelect): BlogPostSummary {
  return {
    slug: row.slug,
    title: row.title,
    date: (row.publishedAt ?? row.createdAt ?? new Date(0)).toISOString(),
    updatedAt: (row.updatedAt ?? row.publishedAt ?? row.createdAt ?? new Date(0)).toISOString(),
    excerpt: row.excerpt ?? "",
    coverImage: row.coverImage || undefined,
    tags: row.tags ?? [],
    readingTime: row.readingTime ?? Math.max(1, Math.ceil(row.content.split(/\s+/).length / 200)),
    author: row.author ?? "Moaz Munawar",
  };
}

// The page already renders the title as <h1>, so drop a matching "# Title" line at the top.
function stripLeadingTitle(markdown: string, title: string) {
  const match = markdown.match(/^\s*#\s+(.+)\r?\n/);
  if (match && match[1].trim() === title.trim()) {
    return markdown.slice(match[0].length);
  }
  return markdown;
}
