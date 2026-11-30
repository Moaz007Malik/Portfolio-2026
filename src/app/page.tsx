import HomePageClient from "./HomePageClient";
import { getExperiences, getFeaturedProjects, getPublishedPosts, getSiteSettings } from "@/lib/content";

export default async function Home() {
  const [settings, experiences, featuredProjects, posts] = await Promise.all([
    getSiteSettings(),
    getExperiences(),
    getFeaturedProjects(),
    getPublishedPosts(),
  ]);

  return (
    <HomePageClient
      settings={settings}
      experiences={experiences}
      featuredProjects={featuredProjects}
      posts={posts.slice(0, 3)}
    />
  );
}
