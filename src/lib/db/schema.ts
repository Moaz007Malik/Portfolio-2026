import { pgTable, serial, text, timestamp, boolean, integer, json } from "drizzle-orm/pg-core";

export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  subtitle: text("subtitle"),
  description: text("description").notNull(),
  fullDescription: json("full_description").$type<{
    overview?: string;
    problem?: string;
    approach?: string;
    features?: string[];
    results?: string;
  }>(),
  technologies: json("technologies").$type<string[]>().notNull().default([]),
  category: text("category").notNull().default("other"),
  image: text("image"),
  blurDataURL: text("blur_data_url"),
  images: json("images").$type<string[]>().default([]),
  link: text("link"),
  repoLink: text("repo_link"),
  role: text("role"),
  year: text("year"),
  featured: boolean("featured").default(false),
  sortOrder: integer("sort_order").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const experiences = pgTable("experiences", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  company: text("company").notNull(),
  role: text("role"),
  location: text("location"),
  period: text("period").notNull(),
  description: text("description"),
  achievements: json("achievements").$type<string[]>().notNull().default([]),
  technologies: json("technologies").$type<string[]>().notNull().default([]),
  companyLogo: text("company_logo"),
  companyUrl: text("company_url"),
  current: boolean("current").default(false),
  sortOrder: integer("sort_order").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const blogPosts = pgTable("blog_posts", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  excerpt: text("excerpt"),
  content: text("content").notNull(),
  coverImage: text("cover_image"),
  tags: json("tags").$type<string[]>().default([]),
  faqs: json("faqs").$type<{ question: string; answer: string }[]>().default([]),
  readingTime: integer("reading_time"),
  author: text("author").default("Moaz Munawar"),
  published: boolean("published").default(false),
  publishedAt: timestamp("published_at"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const siteSettings = pgTable("site_settings", {
  id: serial("id").primaryKey(),
  key: text("key").notNull().unique(),
  value: json("value"),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const services = pgTable("services", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  icon: text("icon"),
  features: json("features").$type<string[]>().default([]),
  sortOrder: integer("sort_order").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

/** Lightweight first-party analytics (free Neon storage). */
export const analyticsEvents = pgTable("analytics_events", {
  id: serial("id").primaryKey(),
  sessionId: text("session_id").notNull(),
  visitorId: text("visitor_id").notNull(),
  type: text("type").notNull(), // pageview | click | section_view | scroll_depth | outbound
  path: text("path").notNull(),
  label: text("label"),
  href: text("href"),
  referrer: text("referrer"),
  device: text("device"),
  browser: text("browser"),
  country: text("country"),
  meta: json("meta").$type<Record<string, unknown>>().default({}),
  createdAt: timestamp("created_at").defaultNow(),
});

export type Project = typeof projects.$inferSelect;
export type NewProject = typeof projects.$inferInsert;
export type Experience = typeof experiences.$inferSelect;
export type NewExperience = typeof experiences.$inferInsert;
export type BlogPost = typeof blogPosts.$inferSelect;
export type NewBlogPost = typeof blogPosts.$inferInsert;
export type SiteSetting = typeof siteSettings.$inferSelect;
export type Service = typeof services.$inferSelect;
export type AnalyticsEvent = typeof analyticsEvents.$inferSelect;
