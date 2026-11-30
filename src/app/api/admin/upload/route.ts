import { NextRequest, NextResponse } from "next/server";
import sharp from "sharp";
import { auth } from "@/lib/auth";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const MAX_EDGE = 1600;
const WEBP_QUALITY = 75;

async function optimizeImage(buffer: Buffer) {
  const image = sharp(buffer, { failOn: "none" }).rotate();
  const meta = await image.metadata();

  let pipeline = image.resize({
    width: MAX_EDGE,
    height: MAX_EDGE,
    fit: "inside",
    withoutEnlargement: true,
  });

  // Keep alpha when present (logos / cutouts)
  if (meta.hasAlpha) {
    pipeline = pipeline.webp({ quality: WEBP_QUALITY, alphaQuality: 90 });
  } else {
    pipeline = pipeline.webp({ quality: WEBP_QUALITY });
  }

  const optimized = await pipeline.toBuffer({ resolveWithObject: true });
  return {
    buffer: optimized.data,
    width: optimized.info.width,
    height: optimized.info.height,
    bytes: optimized.data.byteLength,
  };
}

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

    const original = Buffer.from(await file.arrayBuffer());
    const optimized = await optimizeImage(original);
    const dataUri = `data:image/webp;base64,${optimized.buffer.toString("base64")}`;

    const result = await cloudinary.uploader.upload(dataUri, {
      folder: "portfolio",
      format: "webp",
      resource_type: "image",
      // Already compressed locally; keep Cloudinary from inflating
      quality: "auto:eco",
      fetch_format: "webp",
      transformation: [{ width: MAX_EDGE, crop: "limit", quality: "auto:eco" }],
    });

    const blurResult = await cloudinary.uploader.upload(dataUri, {
      folder: "portfolio/blur",
      format: "webp",
      transformation: [
        { width: 16, height: 16, crop: "fill" },
        { quality: 20, effect: "blur:200" },
      ],
    });

    const blurResponse = await fetch(blurResult.secure_url);
    const blurBuffer = Buffer.from(await blurResponse.arrayBuffer());
    const blurDataURL = `data:image/webp;base64,${blurBuffer.toString("base64")}`;

    await cloudinary.uploader.destroy(blurResult.public_id);

    return NextResponse.json({
      url: result.secure_url,
      publicId: result.public_id,
      blurDataURL,
      width: result.width ?? optimized.width,
      height: result.height ?? optimized.height,
      originalBytes: original.byteLength,
      optimizedBytes: optimized.bytes,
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
    const publicId = new URL(request.url).searchParams.get("publicId");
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
