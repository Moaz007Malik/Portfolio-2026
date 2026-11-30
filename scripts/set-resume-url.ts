import "./load-env";
import { requireDb, siteSettings } from "../src/lib/db";
import { eq } from "drizzle-orm";

const url = process.argv[2];
if (!url) {
  console.error("Usage: npx tsx scripts/set-resume-url.ts <url>");
  process.exit(1);
}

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
  await upsert("resume", url);
  console.log("Saved resume URL:", url);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
