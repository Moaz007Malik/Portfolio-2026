import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getAllPosts } from "@/data/blog";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://moazmalik.vercel.app";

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

function BlogJsonLd({ posts }: { posts: ReturnType<typeof getAllPosts> }) {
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
    month: "long",
    day: "numeric",
  });
}

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <BlogJsonLd posts={posts} />
      <BreadcrumbJsonLd />

      <main className="min-h-screen bg-zinc-950 text-white">
        <div className="max-w-4xl mx-auto px-6 py-24 md:py-32">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-zinc-400 hover:text-white mb-8 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Home
          </Link>

          <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">Blog</h1>
          <p className="text-xl text-zinc-400 mb-16">
            Thoughts on web development, software engineering, and building great products.
          </p>

          {posts.length === 0 ? (
            <div className="text-center py-24 text-zinc-400">
              <p>No posts yet. Check back soon!</p>
            </div>
          ) : (
            <div className="space-y-12">
              {posts.map((post) => (
                <article key={post.slug} className="group">
                  <Link href={`/blog/${post.slug}`} className="block">
                    <div className="flex flex-col md:flex-row gap-6">
                      {post.coverImage && (
                        <div className="md:w-48 md:shrink-0">
                          <div className="relative aspect-video md:aspect-square rounded-lg overflow-hidden">
                            <Image
                              src={post.coverImage}
                              alt={post.title}
                              fill
                              className="object-cover transition-transform duration-300 group-hover:scale-105"
                              sizes="(max-width: 768px) 100vw, 192px"
                            />
                          </div>
                        </div>
                      )}
                      <div className="flex-1">
                        <div className="flex items-center gap-4 text-sm text-zinc-500 mb-2">
                          <time dateTime={post.date}>{formatDate(post.date)}</time>
                          {post.readingTime && (
                            <>
                              <span>•</span>
                              <span>{post.readingTime} min read</span>
                            </>
                          )}
                        </div>
                        <h2 className="text-2xl font-semibold mb-3 group-hover:text-lime-400 transition-colors">
                          {post.title}
                        </h2>
                        <p className="text-zinc-400 mb-4 line-clamp-2">
                          {post.excerpt}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {post.tags?.slice(0, 4).map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-1 text-xs bg-zinc-800 text-zinc-400 rounded"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}
