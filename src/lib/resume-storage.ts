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
  const version = Date.now();
  await upsertSetting(RESUME_PDF_KEY, base64);
  // Version query so browsers/iframes don't keep showing a replaced PDF
  await upsertSetting(RESUME_URL_KEY, `${RESUME_PUBLIC_PATH}?v=${version}`);
  // Clear any old Blob / Cloudinary pointer
  await upsertSetting(RESUME_BLOB_PATH_KEY, "");
  return version;
}

export async function clearResumePdf() {
  await upsertSetting(RESUME_PDF_KEY, "");
  await upsertSetting(RESUME_URL_KEY, "");
  await upsertSetting(RESUME_BLOB_PATH_KEY, "");
}

export type ResumePdfPayload = {
  buffer: Buffer;
  updatedAt: Date | null;
};

function valueToBase64(value: unknown): string | null {
  if (typeof value === "string" && value.trim()) return value;
  // json column may round-trip a string as-is; reject non-strings
  return null;
}

export async function getResumePdf(): Promise<ResumePdfPayload | null> {
  const db = requireDb();
  const [row] = await db
    .select()
    .from(siteSettings)
    .where(eq(siteSettings.key, RESUME_PDF_KEY))
    .limit(1);

  const base64 = valueToBase64(row?.value);
  if (!base64) return null;

  const buffer = Buffer.from(base64, "base64");
  if (!buffer.byteLength) return null;

  return { buffer, updatedAt: row?.updatedAt ?? null };
}

export async function getResumePdfBuffer(): Promise<Buffer | null> {
  const pdf = await getResumePdf();
  return pdf?.buffer ?? null;
}

/** Cache-buster for iframes / links when the PDF is replaced. */
export async function getResumeVersion(): Promise<string | null> {
  const db = requireDb();
  const [row] = await db
    .select({
      value: siteSettings.value,
      updatedAt: siteSettings.updatedAt,
    })
    .from(siteSettings)
    .where(eq(siteSettings.key, RESUME_PDF_KEY))
    .limit(1);

  if (!valueToBase64(row?.value)) return null;
  const t = row?.updatedAt?.getTime();
  return t ? String(t) : String(Date.now());
}

export async function hasResumePdf(): Promise<boolean> {
  const buf = await getResumePdfBuffer();
  return Boolean(buf && buf.byteLength > 0);
}
