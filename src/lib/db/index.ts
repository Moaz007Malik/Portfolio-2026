import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import type { NeonHttpDatabase } from "drizzle-orm/neon-http";
import * as schema from "./schema";

function isValidDatabaseUrl(url: string | undefined): url is string {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return (
      (parsed.protocol === "postgres:" || parsed.protocol === "postgresql:") &&
      Boolean(parsed.hostname) &&
      Boolean(parsed.pathname && parsed.pathname !== "/")
    );
  } catch {
    return false;
  }
}

export const hasDatabase = isValidDatabaseUrl(process.env.DATABASE_URL);

/** Null when DATABASE_URL is missing/invalid (e.g. Vercel build without env). */
export const db: NeonHttpDatabase<typeof schema> | null = hasDatabase
  ? drizzle(neon(process.env.DATABASE_URL!), { schema })
  : null;

export function requireDb(): NeonHttpDatabase<typeof schema> {
  if (!db) {
    throw new Error("Database not configured. Set DATABASE_URL in the environment.");
  }
  return db;
}

export * from "./schema";
