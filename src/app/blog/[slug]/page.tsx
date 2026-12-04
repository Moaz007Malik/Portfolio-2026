import { Suspense } from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getPublishedPost, getPublishedPosts, type BlogPost } from "@/lib/content";
import PageShell from "@/components/home/PageShell";
import PageHero from "@/components/home/PageHero";
import { faqPageJsonLd } from "@/lib/faq";
import { SITE_URL as siteUrl } from "@/lib/site";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  try {
    return (await getPublishedPosts()).map((post) => ({ slug: post.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPost(slug);

  if (!post) {
    return { title: "Post Not Found" };
  }

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `${siteUrl}/blog/${slug}/`,
    },
    openGraph: {
      title: `${post.title} | Moaz Munawar`,
      description: post.excerpt,
      url: `${siteUrl}/blog/${slug}/`,
      type: "article",
      publishedTime: post.date,
      authors: ["Moaz Munawar"],
      images: post.coverImage ? [{ url: post.coverImage }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
    },
  };
}

function ArticleJsonLd({ post }: { post: BlogPost }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    url: `${siteUrl}/blog/${post.slug}`,
    author: {
      "@type": "Person",
      name: "Moaz Munawar",
      url: siteUrl,
    },
    publisher: {
      "@type": "Person",
      name: "Moaz Munawar",
    },
    ...(post.coverImage && {
      image: {
        "@type": "ImageObject",
        url: post.coverImage,
      },
    }),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteUrl}/blog/${post.slug}`,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

function BreadcrumbJsonLd({ post }: { post: BlogPost }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${siteUrl}/blog` },
      { "@type": "ListItem", position: 3, name: post.title, item: `${siteUrl}/blog/${post.slug}` },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

function FaqJsonLd({ post }: { post: BlogPost }) {
  if (!post.faqs.length) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd(post.faqs)) }}
    />
  );
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default function BlogPostPage({ params }: Props) {
  return (
    <PageShell>
      <Suspense fallback={<div className="min-h-screen" />}>
        <BlogPostDetails params={params} />
      </Suspense>
    </PageShell>
  );
}

async function BlogPostDetails({ params }: Props) {
  const { slug } = await params;
  const [post, allPosts] = await Promise.all([getPublishedPost(slug), getPublishedPosts()]);

  if (!post) {
    notFound();
  }

  const currentIndex = allPosts.findIndex((p) => p.slug === slug);
  const prevPost = currentIndex < allPosts.length - 1 ? allPosts[currentIndex + 1] : null;
  const nextPost = currentIndex > 0 ? allPosts[currentIndex - 1] : null;

  return (
    <>
      <ArticleJsonLd post={post} />
      <BreadcrumbJsonLd post={post} />
      <FaqJsonLd post={post} />

      <article>
        <PageHero
          title={post.title}
          size="lg"
          back={{ href: "/blog", label: "All posts" }}
          eyebrow={`${formatDate(post.date)} · ${post.readingTime} min read`}
        >
          {post.excerpt && (
            <p className="max-w-2xl text-xl leading-snug text-foreground/75 md:text-2xl">{post.excerpt}</p>
          )}
          {post.tags.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span key={tag} className="label inline-flex h-8 items-center rounded-full border border-border px-3">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </PageHero>

        <div className="px-5 md:px-8">
          {post.coverImage && (
            <div className="relative mt-14 aspect-[21/9] overflow-hidden bg-foreground/[0.05] md:mt-20">
              <Image src={post.coverImage} alt={post.title} fill className="object-cover" priority sizes="100vw" />
            </div>
          )}

          <div className="mt-14 grid border-t border-border pt-12 md:mt-20 md:grid-cols-12">
            <aside className="mb-10 md:col-span-3 md:mb-0">
              <p className="label text-muted">Written by</p>
              <p className="mt-3 text-lg">{post.author}</p>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-foreground/70">
                Moaz Munawar, also known as Moaz Malik, is a full stack software engineer in Lahore building
                government and enterprise apps with Next.js, MERN and TypeScript.
              </p>
            </aside>
            <div className="md:col-span-9">
              <div
                className="prose prose-lg max-w-[72ch] dark:prose-invert
                  prose-headings:font-normal prose-headings:uppercase prose-headings:tracking-[-0.02em]
                  prose-h2:mt-14 prose-h2:mb-5 prose-h2:text-3xl
                  prose-h3:mt-10 prose-h3:mb-4 prose-h3:text-2xl
                  prose-p:leading-relaxed prose-p:text-foreground/80
                  prose-a:text-foreground prose-a:underline-offset-4
                  prose-strong:font-semibold prose-strong:text-foreground
                  prose-code:rounded prose-code:bg-foreground/[0.07] prose-code:px-1.5 prose-code:py-0.5 prose-code:text-foreground prose-code:before:content-none prose-code:after:content-none
                  prose-pre:rounded-none prose-pre:bg-[#141414]
                  prose-blockquote:border-foreground prose-blockquote:text-foreground/70
                  prose-li:text-foreground/80 prose-img:rounded-none"
                dangerouslySetInnerHTML={{ __html: post.contentHtml }}
              />

              {post.faqs.length > 0 && (
                <section className="mt-16 max-w-[72ch] border-t border-border pt-12" aria-labelledby="post-faq">
                  <p className="label text-muted">FAQ</p>
                  <h2 id="post-faq" className="mt-4 text-3xl uppercase tracking-[-0.02em]">
                    Frequently asked questions
                  </h2>
                  <dl className="mt-10 space-y-0">
                    {post.faqs.map((faq) => (
                      <div key={faq.question} className="border-t border-border py-7 last:border-b">
                        <dt className="text-xl">{faq.question}</dt>
                        <dd className="mt-3 text-lg leading-relaxed text-foreground/75">{faq.answer}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              )}

              {post.slug === "hire-full-stack-developer-pakistan" && (
                <aside className="mt-16 max-w-[72ch] border-t border-border pt-12">
                  <p className="label text-muted">Ready to hire</p>
                  <p className="mt-4 text-2xl leading-snug">
                    If you&apos;re looking for a full stack developer in Lahore or remotely, see how I work on the{" "}
                    <Link href="/services/" className="underline underline-offset-4">
                      services page
                    </Link>
                    .
                  </p>
                </aside>
              )}
            </div>
          </div>

          <nav className="mt-20 grid border-t border-border md:grid-cols-2" aria-label="More posts">
            {prevPost ? (
              <Link href={`/blog/${prevPost.slug}`} className="group block py-10 md:border-r md:border-border md:pr-8">
                <span className="label text-muted">← Older</span>
                <span className="mt-4 block text-[clamp(1.4rem,2.4vw,2.2rem)] uppercase leading-[1.05] tracking-[-0.02em] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-2">
                  {prevPost.title}
                </span>
              </Link>
            ) : (
              <div />
            )}
            {nextPost && (
              <Link href={`/blog/${nextPost.slug}`} className="group block border-t border-border py-10 text-right md:border-t-0 md:pl-8">
                <span className="label text-muted">Newer →</span>
                <span className="mt-4 block text-[clamp(1.4rem,2.4vw,2.2rem)] uppercase leading-[1.05] tracking-[-0.02em] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2">
                  {nextPost.title}
                </span>
              </Link>
            )}
          </nav>
        </div>
      </article>
    </>
  );
}
