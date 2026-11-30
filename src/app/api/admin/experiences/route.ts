import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { requireDb, experiences } from "@/lib/db";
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
      .from(experiences)
      .orderBy(desc(experiences.current), experiences.sortOrder);
    
    return NextResponse.json(all);
  } catch (error) {
    console.error("Error fetching experiences:", error);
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
    
    const [newItem] = await requireDb().insert(experiences).values({
      slug: data.slug,
      company: data.company,
      role: data.role || null,
      location: data.location || null,
      period: data.period,
      description: data.description || null,
      achievements: data.achievements || [],
      technologies: data.technologies || [],
      companyLogo: data.companyLogo || null,
      companyUrl: data.companyUrl || null,
      current: data.current || false,
      sortOrder: data.sortOrder || 0,
    }).returning();

    revalidateTag(contentTags.experiences, { expire: 0 });

    return NextResponse.json(newItem);
  } catch (error) {
    console.error("Error creating experience:", error);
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
    
    const [updated] = await requireDb()
      .update(experiences)
      .set({
        slug: data.slug,
        company: data.company,
        role: data.role,
        location: data.location,
        period: data.period,
        description: data.description,
        achievements: data.achievements,
        technologies: data.technologies,
        companyLogo: data.companyLogo,
        companyUrl: data.companyUrl,
        current: data.current,
        sortOrder: data.sortOrder,
        updatedAt: new Date(),
      })
      .where(eq(experiences.id, data.id))
      .returning();

    revalidateTag(contentTags.experiences, { expire: 0 });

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

    await requireDb().delete(experiences).where(eq(experiences.id, parseInt(id)));

    revalidateTag(contentTags.experiences, { expire: 0 });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting:", error);
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  }
}
