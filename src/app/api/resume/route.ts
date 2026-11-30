import { NextResponse } from "next/server";
import { getResumePdfBuffer } from "@/lib/resume-storage";

export async function GET() {
  try {
    const buffer = await getResumePdfBuffer();
    if (!buffer) {
      return NextResponse.json({ error: "Resume not available" }, { status: 404 });
    }

    return new NextResponse(new Uint8Array(buffer), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'inline; filename="Moaz-Munawar-Resume.pdf"',
        "Cache-Control": "public, max-age=3600",
      },
    });
  } catch (error) {
    console.error("Resume view error:", error);
    return NextResponse.json({ error: "Failed to load resume" }, { status: 500 });
  }
}
