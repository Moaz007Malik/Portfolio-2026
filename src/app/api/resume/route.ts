import { NextRequest, NextResponse } from "next/server";
import { getResumePdf } from "@/lib/resume-storage";

export async function GET(request: NextRequest) {
  try {
    const pdf = await getResumePdf();
    if (!pdf) {
      return NextResponse.json({ error: "Resume not available" }, { status: 404 });
    }

    const etag = `"resume-${pdf.updatedAt?.getTime() ?? pdf.buffer.byteLength}"`;
    if (request.headers.get("if-none-match") === etag) {
      return new NextResponse(null, {
        status: 304,
        headers: {
          ETag: etag,
          "Cache-Control": "private, no-cache, must-revalidate",
        },
      });
    }

    return new NextResponse(new Uint8Array(pdf.buffer), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'inline; filename="Moaz-Munawar-Resume.pdf"',
        // Never let browsers/CDN keep a stale PDF after replace
        "Cache-Control": "private, no-cache, must-revalidate",
        ETag: etag,
        Vary: "Accept-Encoding",
      },
    });
  } catch (error) {
    console.error("Resume view error:", error);
    return NextResponse.json({ error: "Failed to load resume" }, { status: 500 });
  }
}
