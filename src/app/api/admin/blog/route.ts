import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { requireDb, blogPosts } from "@/lib/db";
import { eq, desc } from "drizzle-orm";
import { revalidateTag } from "next/cache";
import { contentTags } from "@/lib/content";

export async function GET() {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const all = await requireDb()
      .select()
      .from(blogPosts)
      .orderBy(desc(blogPosts.publishedAt), desc(blogPosts.createdAt));
    
    return NextResponse.json(all);
  } catch (error) {
    console.error("Error fetching posts:", error);
    return NextResponse.json({ error: "Failed to fetch" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const data = await request.json();
    
    const wordCount = data.content?.split(/\s+/).length || 0;
    const readingTime = Math.ceil(wordCount / 200);
    
    const faqs = Array.isArray(data.faqs)
      ? data.faqs
          .map((item: { question?: string; answer?: string }) => ({
            question: String(item.question || "").trim(),
            answer: String(item.answer || "").trim(),
          }))
          .filter((item: { question: string; answer: string }) => item.question && item.answer)
      : [];

    const publishedAt = data.published
      ? data.publishedAt
        ? new Date(data.publishedAt)
        : new Date()
      : null;

    const [newPost] = await requireDb().insert(blogPosts).values({
      slug: data.slug,
      title: data.title,
      excerpt: data.excerpt,
      content: data.content,
      coverImage: data.coverImage,
      tags: data.tags || [],
      faqs,
      readingTime,
      author: data.author || "Moaz Munawar",
      published: data.published || false,
      publishedAt,
    }).returning();

    revalidateTag(contentTags.blog, { expire: 0 });

    return NextResponse.json(newPost);
  } catch (error) {
    console.error("Error creating post:", error);
    return NextResponse.json({ error: "Failed to create" }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const data = await request.json();
    
    const wordCount = data.content?.split(/\s+/).length || 0;
    const readingTime = Math.ceil(wordCount / 200);

    const existing = await requireDb().select().from(blogPosts).where(eq(blogPosts.id, data.id)).limit(1);

    const faqs = Array.isArray(data.faqs)
      ? data.faqs
          .map((item: { question?: string; answer?: string }) => ({
            question: String(item.question || "").trim(),
            answer: String(item.answer || "").trim(),
          }))
          .filter((item: { question: string; answer: string }) => item.question && item.answer)
      : [];

    let publishedAt: Date | null = null;
    if (data.published) {
      publishedAt = data.publishedAt
        ? new Date(data.publishedAt)
        : existing[0]?.publishedAt ?? new Date();
    }

    const [updated] = await requireDb()
      .update(blogPosts)
      .set({
        slug: data.slug,
        title: data.title,
        excerpt: data.excerpt,
        content: data.content,
        coverImage: data.coverImage,
        tags: data.tags,
        faqs,
        readingTime,
        author: data.author,
        published: data.published,
        publishedAt,
        updatedAt: new Date(),
      })
      .where(eq(blogPosts.id, data.id))
      .returning();

    revalidateTag(contentTags.blog, { expire: 0 });

    return NextResponse.json(updated);
  } catch (error) {
    console.error("Error updating:", error);
    return NextResponse.json({ error: "Failed to update" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    
    if (!id) {
      return NextResponse.json({ error: "ID required" }, { status: 400 });
    }

    await requireDb().delete(blogPosts).where(eq(blogPosts.id, parseInt(id)));

    revalidateTag(contentTags.blog, { expire: 0 });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting:", error);
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  }
}
