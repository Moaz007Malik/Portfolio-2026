import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;
    
    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const base64 = buffer.toString("base64");
    const dataUri = `data:${file.type};base64,${base64}`;

    const result = await cloudinary.uploader.upload(dataUri, {
      folder: "portfolio",
      format: "webp",
      quality: "auto:good",
      fetch_format: "auto",
      transformation: [
        { width: 1600, crop: "limit" },
        { quality: "auto:good" },
      ],
    });

    const blurResult = await cloudinary.uploader.upload(dataUri, {
      folder: "portfolio/blur",
      format: "webp",
      transformation: [
        { width: 10, height: 10, crop: "fill" },
        { quality: 30 },
      ],
    });

    const blurResponse = await fetch(blurResult.secure_url);
    const blurBuffer = await blurResponse.arrayBuffer();
    const blurBase64 = Buffer.from(blurBuffer).toString("base64");
    const blurDataURL = `data:image/webp;base64,${blurBase64}`;

    await cloudinary.uploader.destroy(blurResult.public_id);

    return NextResponse.json({
      url: result.secure_url,
      publicId: result.public_id,
      blurDataURL,
      width: result.width,
      height: result.height,
    });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const publicId = searchParams.get("publicId");
    
    if (!publicId) {
      return NextResponse.json({ error: "Public ID required" }, { status: 400 });
    }

    await cloudinary.uploader.destroy(publicId);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete error:", error);
    return NextResponse.json({ error: "Delete failed" }, { status: 500 });
  }
}
