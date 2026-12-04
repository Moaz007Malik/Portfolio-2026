"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { BlogPostSummary } from "@/lib/content";

const PAGE_SIZE = 9;

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    timeZone: "UTC",
  });
}

export default function BlogPostGrid({ posts }: { posts: BlogPostSummary[] }) {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const visible = posts.slice(0, visibleCount);
  const hasMore = visibleCount < posts.length;

  useEffect(() => {
    const node = sentinelRef.current;
    if (!node || !hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisibleCount((count) => Math.min(count + PAGE_SIZE, posts.length));
        }
      },
      { rootMargin: "320px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMore, posts.length, visibleCount]);

  if (posts.length === 0) {
    return (
      <p className="border-t border-border py-24 text-center text-muted">
        No posts yet. Check back soon.
      </p>
    );
  }

  return (
    <div>
      <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((post) => (
          <li key={post.slug}>
            <Link href={`/blog/${post.slug}/`} className="group block">
              <div className="relative aspect-[16/10] overflow-hidden bg-foreground/[0.05]">
                {post.coverImage ? (
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-[transform,filter] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] group-hover:grayscale-0 grayscale"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-end bg-gradient-to-br from-foreground/[0.08] to-foreground/[0.02] p-5">
                    <span className="label text-muted">Article</span>
                  </div>
                )}
              </div>
              <div className="mt-5 flex items-baseline justify-between gap-4">
                <time dateTime={post.date} className="label text-muted">
                  {formatDate(post.date)}
                </time>
                <span className="label text-muted">{post.readingTime} min</span>
              </div>
              <h2 className="mt-3 text-[clamp(1.25rem,2vw,1.65rem)] uppercase leading-[1.05] tracking-[-0.02em] transition-colors duration-500 group-hover:text-muted">
                {post.title}
              </h2>
              {post.excerpt && (
                <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-foreground/70 md:text-base">
                  {post.excerpt}
                </p>
              )}
              {post.tags.length > 0 && (
                <p className="label mt-4 text-muted">{post.tags.slice(0, 3).join(" · ")}</p>
              )}
            </Link>
          </li>
        ))}
      </ul>

      {hasMore ? (
        <div ref={sentinelRef} className="flex justify-center py-16" aria-hidden>
          <span className="label text-muted">Loading more…</span>
        </div>
      ) : (
        <p className="label py-16 text-center text-muted">
          {String(posts.length).padStart(2, "0")} posts
        </p>
      )}
    </div>
  );
}
