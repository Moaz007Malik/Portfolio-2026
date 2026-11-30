import { Metadata } from "next";
import { getPublishedPosts, type BlogPostSummary } from "@/lib/content";
import PageShell from "@/components/home/PageShell";
import PageHero from "@/components/home/PageHero";
import { InkRow, mutedOnRow } from "@/components/home/editorial";

import { SITE_URL as siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog",
  description: "Technical articles and insights on web development, software engineering, and building modern applications with React, Next.js, Node.js, and more.",
  alternates: {
    canonical: `${siteUrl}/blog`,
  },
  openGraph: {
    title: "Blog | Moaz Munawar",
    description: "Technical articles and insights on web development and software engineering.",
    url: `${siteUrl}/blog`,
  },
};

function BlogJsonLd({ posts }: { posts: BlogPostSummary[] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Moaz Munawar's Blog",
    description: "Technical articles on web development and software engineering",
    url: `${siteUrl}/blog`,
    author: {
      "@type": "Person",
      name: "Moaz Munawar",
    },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      datePublished: post.date,
      url: `${siteUrl}/blog/${post.slug}`,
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
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${siteUrl}/blog` },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    timeZone: "UTC",
  });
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

        <div className="mt-16 px-5 md:mt-24 md:px-8">
          {posts.length === 0 ? (
            <p className="border-t border-border py-24 text-center text-muted">No posts yet. Check back soon.</p>
          ) : (
            posts.map((post) => (
              <InkRow key={post.slug} href={`/blog/${post.slug}`} className="grid-cols-[1fr_auto] md:grid-cols-12">
                <span className={`label order-2 col-span-2 md:order-none md:col-span-3 ${mutedOnRow}`}>
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                  <span className="mt-2 block">{post.tags.slice(0, 3).join(" · ")}</span>
                </span>
                <span className="col-span-1 md:col-span-7">
                  <span className="block text-[clamp(1.5rem,2.8vw,2.6rem)] uppercase leading-[1.02] tracking-[-0.02em]">
                    {post.title}
                  </span>
                  {post.excerpt && (
                    <span className={`mt-3 line-clamp-2 block max-w-2xl text-sm md:text-base ${mutedOnRow}`}>
                      {post.excerpt}
                    </span>
                  )}
                </span>
                <span className={`label hidden md:col-span-1 md:block ${mutedOnRow}`}>{post.readingTime} min</span>
                <span className="text-right text-2xl transition-transform duration-500 group-hover:rotate-45 md:col-span-1">
                  ↗
                </span>
              </InkRow>
            ))
          )}
        </div>
      </PageShell>
    </>
  );
}
