import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { requireDb, services } from "@/lib/db";
import { eq, asc } from "drizzle-orm";
import { revalidateTag } from "next/cache";
import { contentTags } from "@/lib/content";

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export async function GET() {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const rows = await requireDb().select().from(services).orderBy(asc(services.sortOrder), asc(services.id));
    return NextResponse.json(rows);
  } catch (error) {
    console.error("Error fetching services:", error);
    return NextResponse.json({ error: "Failed to fetch services" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const data = await request.json();
    const title = String(data.title || "").trim();
    if (!title || !data.description) {
      return NextResponse.json({ error: "Title and description are required" }, { status: 400 });
    }

    const [created] = await requireDb()
      .insert(services)
      .values({
        slug: data.slug?.trim() || slugify(title),
        title,
        description: String(data.description).trim(),
        icon: data.icon || null,
        features: Array.isArray(data.features) ? data.features : [],
        sortOrder: Number(data.sortOrder) || 0,
      })
      .returning();

    revalidateTag(contentTags.services, { expire: 0 });
    return NextResponse.json(created);
  } catch (error) {
    console.error("Error creating service:", error);
    return NextResponse.json({ error: "Failed to create service" }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const data = await request.json();
    if (!data.id) {
      return NextResponse.json({ error: "ID required" }, { status: 400 });
    }

    const title = String(data.title || "").trim();
    const [updated] = await requireDb()
      .update(services)
      .set({
        slug: data.slug?.trim() || slugify(title),
        title,
        description: String(data.description || "").trim(),
        icon: data.icon || null,
        features: Array.isArray(data.features) ? data.features : [],
        sortOrder: Number(data.sortOrder) || 0,
        updatedAt: new Date(),
      })
      .where(eq(services.id, data.id))
      .returning();

    revalidateTag(contentTags.services, { expire: 0 });
    return NextResponse.json(updated);
  } catch (error) {
    console.error("Error updating service:", error);
    return NextResponse.json({ error: "Failed to update service" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const id = new URL(request.url).searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "ID required" }, { status: 400 });
    }

    await requireDb().delete(services).where(eq(services.id, parseInt(id, 10)));
    revalidateTag(contentTags.services, { expire: 0 });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting service:", error);
    return NextResponse.json({ error: "Failed to delete service" }, { status: 500 });
  }
}
