import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { requireDb, projects } from "@/lib/db";
import { eq, desc } from "drizzle-orm";
import { revalidateTag } from "next/cache";
import { contentTags } from "@/lib/content";

export async function GET() {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const allProjects = await requireDb()
      .select()
      .from(projects)
      .orderBy(desc(projects.featured), projects.sortOrder);
    
    return NextResponse.json(allProjects);
  } catch (error) {
    console.error("Error fetching projects:", error);
    return NextResponse.json({ error: "Failed to fetch projects" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const data = await request.json();
    
    const [newProject] = await requireDb().insert(projects).values({
      slug: data.slug,
      title: data.title,
      subtitle: data.subtitle,
      description: data.description,
      fullDescription: data.fullDescription,
      technologies: data.technologies || [],
      category: data.category || "other",
      image: data.image,
      blurDataURL: data.blurDataURL,
      images: data.images || [],
      link: data.link,
      repoLink: data.repoLink,
      role: data.role,
      year: data.year,
      featured: data.featured || false,
      sortOrder: data.sortOrder || 0,
    }).returning();

    revalidateTag(contentTags.projects, { expire: 0 });

    return NextResponse.json(newProject);
  } catch (error) {
    console.error("Error creating project:", error);
    return NextResponse.json({ error: "Failed to create project" }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const data = await request.json();
    
    const [updated] = await requireDb()
      .update(projects)
      .set({
        slug: data.slug,
        title: data.title,
        subtitle: data.subtitle,
        description: data.description,
        fullDescription: data.fullDescription,
        technologies: data.technologies,
        category: data.category,
        image: data.image,
        blurDataURL: data.blurDataURL,
        images: data.images,
        link: data.link,
        repoLink: data.repoLink,
        role: data.role,
        year: data.year,
        featured: data.featured,
        sortOrder: data.sortOrder,
        updatedAt: new Date(),
      })
      .where(eq(projects.id, data.id))
      .returning();

    revalidateTag(contentTags.projects, { expire: 0 });

    return NextResponse.json(updated);
  } catch (error) {
    console.error("Error updating project:", error);
    return NextResponse.json({ error: "Failed to update project" }, { status: 500 });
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

    await requireDb().delete(projects).where(eq(projects.id, parseInt(id)));

    revalidateTag(contentTags.projects, { expire: 0 });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting project:", error);
    return NextResponse.json({ error: "Failed to delete project" }, { status: 500 });
  }
}
