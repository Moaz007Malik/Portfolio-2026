import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { revalidateTag } from "next/cache";
import { contentTags } from "@/lib/content";
import {
  clearResumePdf,
  hasResumePdf,
  RESUME_PUBLIC_PATH,
  saveResumePdf,
} from "@/lib/resume-storage";

const MAX_BYTES = 8 * 1024 * 1024; // 8MB — kept lean for free Neon storage

export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const isPdf =
      file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
    if (!isPdf) {
      return NextResponse.json({ error: "Only PDF files are allowed" }, { status: 400 });
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json({ error: "PDF must be under 8MB" }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    await saveResumePdf(buffer.toString("base64"));
    revalidateTag(contentTags.settings, { expire: 0 });

    return NextResponse.json({
      url: RESUME_PUBLIC_PATH,
      bytes: buffer.byteLength,
    });
  } catch (error) {
    console.error("Resume upload error:", error);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}

export async function DELETE() {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await clearResumePdf();
    revalidateTag(contentTags.settings, { expire: 0 });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Resume delete error:", error);
    return NextResponse.json({ error: "Delete failed" }, { status: 500 });
  }
}

export async function GET() {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const present = await hasResumePdf();
    return NextResponse.json({
      url: present ? RESUME_PUBLIC_PATH : "",
      hasResume: present,
    });
  } catch (error) {
    console.error("Resume status error:", error);
    return NextResponse.json({ error: "Failed to load" }, { status: 500 });
  }
}
