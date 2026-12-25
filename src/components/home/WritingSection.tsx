"use client";

import { useRef } from "react";
import Link from "next/link";
import { SectionLabel } from "@/components/ink/text";
import { InkRow, SplitHeading, mutedOnRow, useRowReveal } from "./editorial";
import type { BlogPostSummary } from "@/lib/content";

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric", timeZone: "UTC" });

export default function WritingSection({ posts }: { posts: BlogPostSummary[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  useRowReveal(sectionRef);
  if (!posts.length) return null;

  return (
    <section id="writing" ref={sectionRef} className="overflow-hidden px-5 py-28 md:px-8 md:py-40">
      <div className="flex items-center justify-between">
        <SectionLabel>Writing</SectionLabel>
        <Link href="/blog/" className="label hover-line">
          All posts →
        </Link>
      </div>

      <div className="mt-10 md:mt-14">
        <SplitHeading lines={["Notes from", "the desk"]} />
      </div>

      <div className="mt-16 md:mt-24">
        {posts.map((post) => (
          <InkRow key={post.slug} href={`/blog/${post.slug}/`} className="grid-cols-[1fr_auto] md:grid-cols-12">
            <span className={`label order-2 col-span-2 md:order-none md:col-span-3 ${mutedOnRow}`}>
              {formatDate(post.date)}
            </span>
            <span className="col-span-1 md:col-span-7">
              <span className="block text-[clamp(1.4rem,2.6vw,2.4rem)] uppercase leading-[1.02] tracking-[-0.02em]">
                {post.title}
              </span>
              {post.excerpt && (
                <span className={`mt-3 line-clamp-2 block max-w-2xl text-sm normal-case md:text-base ${mutedOnRow}`}>
                  {post.excerpt}
                </span>
              )}
            </span>
            <span className={`label hidden md:col-span-1 md:block ${mutedOnRow}`}>{post.readingTime} min</span>
            <span className="text-right text-2xl transition-transform duration-500 group-hover:rotate-45 md:col-span-1">↗</span>
          </InkRow>
        ))}
      </div>
    </section>
  );
}
