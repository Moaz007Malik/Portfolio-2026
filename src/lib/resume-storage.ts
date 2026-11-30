import { eq } from "drizzle-orm";
import { requireDb, siteSettings } from "@/lib/db";

export const RESUME_PUBLIC_PATH = "/api/resume";
export const RESUME_PDF_KEY = "resumePdf";
export const RESUME_URL_KEY = "resume";
export const RESUME_BLOB_PATH_KEY = "resumeBlobPath"; // legacy cleanup

async function upsertSetting(key: string, value: string) {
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

export async function saveResumePdf(base64: string) {
  await upsertSetting(RESUME_PDF_KEY, base64);
  await upsertSetting(RESUME_URL_KEY, RESUME_PUBLIC_PATH);
  // Clear any old Blob / Cloudinary pointer
  await upsertSetting(RESUME_BLOB_PATH_KEY, "");
}

export async function clearResumePdf() {
  await upsertSetting(RESUME_PDF_KEY, "");
  await upsertSetting(RESUME_URL_KEY, "");
  await upsertSetting(RESUME_BLOB_PATH_KEY, "");
}

export async function getResumePdfBuffer(): Promise<Buffer | null> {
  const db = requireDb();
  const [row] = await db
    .select()
    .from(siteSettings)
    .where(eq(siteSettings.key, RESUME_PDF_KEY))
    .limit(1);

  const value = row?.value;
  if (typeof value !== "string" || !value.trim()) return null;

  return Buffer.from(value, "base64");
}

export async function hasResumePdf(): Promise<boolean> {
  const buf = await getResumePdfBuffer();
  return Boolean(buf && buf.byteLength > 0);
}
