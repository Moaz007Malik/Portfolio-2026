import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db, blogPosts } from "@/lib/db";
import { eq, desc } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export async function GET() {
  try {
    const all = await db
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
    
    const [newPost] = await db.insert(blogPosts).values({
      slug: data.slug,
      title: data.title,
      excerpt: data.excerpt,
      content: data.content,
      coverImage: data.coverImage,
      tags: data.tags || [],
      readingTime,
      author: data.author || "Moaz Munawar",
      published: data.published || false,
      publishedAt: data.published ? new Date() : null,
    }).returning();

    revalidatePath("/blog");
    revalidatePath(`/blog/${newPost.slug}`);
    revalidatePath("/");
    revalidatePath("/rss.xml");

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

    const existing = await db.select().from(blogPosts).where(eq(blogPosts.id, data.id)).limit(1);
    const wasPublished = existing[0]?.published;
    
    const [updated] = await db
      .update(blogPosts)
      .set({
        title: data.title,
        excerpt: data.excerpt,
        content: data.content,
        coverImage: data.coverImage,
        tags: data.tags,
        readingTime,
        author: data.author,
        published: data.published,
        publishedAt: data.published && !wasPublished ? new Date() : existing[0]?.publishedAt,
        updatedAt: new Date(),
      })
      .where(eq(blogPosts.id, data.id))
      .returning();

    revalidatePath("/blog");
    revalidatePath(`/blog/${updated.slug}`);
    revalidatePath("/");
    revalidatePath("/rss.xml");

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

    await db.delete(blogPosts).where(eq(blogPosts.id, parseInt(id)));

    revalidatePath("/blog");
    revalidatePath("/");
    revalidatePath("/rss.xml");

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting:", error);
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  }
}
