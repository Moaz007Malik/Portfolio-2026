import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db, projects } from "@/lib/db";
import { eq, desc } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export async function GET() {
  try {
    const allProjects = await db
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
    
    const [newProject] = await db.insert(projects).values({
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

    revalidatePath("/");
    revalidatePath("/projects");
    revalidatePath(`/projects/${newProject.slug}`);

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
    
    const [updated] = await db
      .update(projects)
      .set({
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

    revalidatePath("/");
    revalidatePath("/projects");
    revalidatePath(`/projects/${updated.slug}`);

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

    await db.delete(projects).where(eq(projects.id, parseInt(id)));

    revalidatePath("/");
    revalidatePath("/projects");

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting project:", error);
    return NextResponse.json({ error: "Failed to delete project" }, { status: 500 });
  }
}
