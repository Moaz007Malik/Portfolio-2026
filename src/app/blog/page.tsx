import { Metadata } from "next";
import { getPublishedPosts, type BlogPostSummary } from "@/lib/content";
import PageShell from "@/components/home/PageShell";
import PageHero from "@/components/home/PageHero";
import BlogPostGrid from "@/components/blog/BlogPostGrid";
import { SITE_URL as siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Notes on web development and software engineering — React, Next.js, Node.js, and shipping modern apps.",
  alternates: {
    canonical: `${siteUrl}/blog/`,
  },
  openGraph: {
    title: "Blog | Moaz Munawar",
    description: "Notes on web development, React, Next.js, and shipping modern apps.",
    url: `${siteUrl}/blog/`,
  },
};

function BlogJsonLd({ posts }: { posts: BlogPostSummary[] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Moaz Munawar's Blog",
    description: "Technical articles on web development and software engineering",
    url: `${siteUrl}/blog/`,
    author: {
      "@type": "Person",
      name: "Moaz Munawar",
    },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      datePublished: post.date,
      url: `${siteUrl}/blog/${post.slug}/`,
      author: {
        "@type": "Person",
        name: "Moaz Munawar",
      },
    })),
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
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${siteUrl}/blog/` },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export default async function BlogPage() {
  const posts = await getPublishedPosts();

  return (
    <>
      <BlogJsonLd posts={posts} />
      <BreadcrumbJsonLd />

      <PageShell>
        <PageHero
          title="Writing"
          back={{ href: "/", label: "Home" }}
          eyebrow={`${String(posts.length).padStart(2, "0")} posts`}
        >
          <p className="max-w-xl text-lg leading-relaxed text-foreground/75 md:text-xl">
            Notes on web development, software engineering and building products that hold up in production.
          </p>
        </PageHero>

        <div className="mt-16 px-5 pb-8 md:mt-24 md:px-8">
          <BlogPostGrid posts={posts} />
        </div>
      </PageShell>
    </>
  );
}
