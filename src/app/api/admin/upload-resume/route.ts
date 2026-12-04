import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { revalidateTag } from "next/cache";
import { contentTags } from "@/lib/content";
import {
  clearResumePdf,
  getResumeVersion,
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
    const version = await saveResumePdf(buffer.toString("base64"));
    revalidateTag(contentTags.settings, { expire: 0 });

    return NextResponse.json({
      url: `${RESUME_PUBLIC_PATH}?v=${version}`,
      bytes: buffer.byteLength,
      version,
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
    const version = present ? await getResumeVersion() : null;
    return NextResponse.json({
      url: present
        ? version
          ? `${RESUME_PUBLIC_PATH}?v=${version}`
          : RESUME_PUBLIC_PATH
        : "",
      hasResume: present,
      version,
    });
  } catch (error) {
    console.error("Resume status error:", error);
    return NextResponse.json({ error: "Failed to load" }, { status: 500 });
  }
}
