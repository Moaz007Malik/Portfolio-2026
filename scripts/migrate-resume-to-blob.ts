import "./load-env";
import { put } from "@vercel/blob";
import { requireDb, siteSettings } from "../src/lib/db";
import { eq } from "drizzle-orm";

const SOURCE =
  process.argv[2] ||
  "https://res.cloudinary.com/dckux72rz/raw/upload/v1796070929/portfolio/resume/moaz-munawar-resume.pdf";
const PATHNAME = "resume/moaz-munawar-resume.pdf";

async function upsert(key: string, value: string) {
  const db = requireDb();
  const existing = await db.select().from(siteSettings).where(eq(siteSettings.key, key)).limit(1);
  if (existing.length > 0) {
    await db
      .update(siteSettings)
      .set({ value, updatedAt: new Date() })
      .where(eq(siteSettings.key, key));
  } else {
    await db.insert(siteSettings).values({ key, value });
  }
}

async function main() {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    throw new Error("BLOB_READ_WRITE_TOKEN missing");
  }

  const res = await fetch(SOURCE);
  if (!res.ok) {
    throw new Error(`Failed to fetch source PDF: ${res.status} ${res.statusText}`);
  }
  const bytes = Buffer.from(await res.arrayBuffer());
  if (bytes.byteLength < 100) {
    throw new Error(`Source file looks empty (${bytes.byteLength} bytes)`);
  }

  const blob = await put(PATHNAME, bytes, {
    access: "public",
    contentType: "application/pdf",
    addRandomSuffix: false,
    allowOverwrite: true,
    token: process.env.BLOB_READ_WRITE_TOKEN,
  });

  await upsert("resume", blob.url);
  await upsert("resumeBlobPath", blob.pathname);
  console.log("Migrated to Blob:", blob.url);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
