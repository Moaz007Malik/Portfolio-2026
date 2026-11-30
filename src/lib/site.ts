/** Canonical production site — never fall back to vercel.app for SEO. */
export const SITE_URL = "https://moazmalik.com";

export function getSiteUrl() {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "");
  if (!fromEnv) return SITE_URL;
  if (/vercel\.app/i.test(fromEnv) || /localhost|127\.0\.0\.1/i.test(fromEnv)) {
    return SITE_URL;
  }
  return fromEnv;
}
