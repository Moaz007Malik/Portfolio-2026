import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { requireDb, siteSettings } from "@/lib/db";
import { eq } from "drizzle-orm";
import { revalidateTag } from "next/cache";
import { contentTags } from "@/lib/content";

export async function GET() {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const all = await requireDb().select().from(siteSettings);
    const skip = new Set(["resumePdf", "resumeBlobPath"]);

    const settings: Record<string, unknown> = {};
    all.forEach((s) => {
      if (skip.has(s.key)) return;
      settings[s.key] = s.value;
    });

    return NextResponse.json(settings);
  } catch (error) {
    console.error("Error fetching settings:", error);
    return NextResponse.json({ error: "Failed to fetch" }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const data = await request.json();
    
    for (const [key, value] of Object.entries(data)) {
      // PDF bytes live only via /api/admin/upload-resume
      if (key === "resumePdf" || key === "resumeBlobPath") continue;

      const existing = await requireDb()
        .select()
        .from(siteSettings)
        .where(eq(siteSettings.key, key))
        .limit(1);

      if (existing.length > 0) {
        await requireDb()
          .update(siteSettings)
          .set({ value: value as object, updatedAt: new Date() })
          .where(eq(siteSettings.key, key));
      } else {
        await requireDb().insert(siteSettings).values({
          key,
          value: value as object,
        });
      }
    }

    revalidateTag(contentTags.settings, { expire: 0 });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error updating settings:", error);
    return NextResponse.json({ error: "Failed to update" }, { status: 500 });
  }
}
