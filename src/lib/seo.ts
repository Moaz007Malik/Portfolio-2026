import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

export const BRAND_NAME = "Moaz Munawar";
export const TITLE_MAX = 70;
export const DESCRIPTION_MAX = 155;
export const DESCRIPTION_MIN = 70;

export const DEFAULT_OG_IMAGE = {
  url: `${SITE_URL}/og.png`,
  width: 1200,
  height: 630,
  alt: "Moaz Munawar, Full Stack Software Engineer",
} as const;

export function absoluteUrl(pathOrUrl: string) {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const path = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return `${SITE_URL}${path}`;
}

export function canonicalPath(path: string) {
  if (path === "/" || path === "") return `${SITE_URL}/`;
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${clean.endsWith("/") ? clean : `${clean}/`}`;
}

function clipAtWord(text: string, max: number) {
  const value = text.replace(/\s+/g, " ").trim();
  if (value.length <= max) return value;
  const cut = value.slice(0, Math.max(1, max - 1));
  const lastSpace = cut.lastIndexOf(" ");
  const base = (lastSpace >= Math.floor(max * 0.55) ? cut.slice(0, lastSpace) : cut).trim();
  return `${base}…`;
}

export function seoTitle(pageTitle: string): Metadata["title"] {
  const suffix = ` | ${BRAND_NAME}`;
  const full = `${pageTitle}${suffix}`;
  if (full.length <= TITLE_MAX) return pageTitle;
  const clipped = clipAtWord(pageTitle, TITLE_MAX - suffix.length);
  return { absolute: `${clipped}${suffix}` };
}

export function seoDescription(text: string, fallback: string) {
  const cleaned = text.replace(/\s+/g, " ").trim();
  const source =
    cleaned.length >= DESCRIPTION_MIN
      ? cleaned
      : `${cleaned} ${fallback}`.replace(/\s+/g, " ").trim() || fallback;
  return clipAtWord(source, DESCRIPTION_MAX);
}

export function ogImages(image?: string | null, alt?: string) {
  if (!image) return [DEFAULT_OG_IMAGE];
  return [
    {
      url: absoluteUrl(image),
      width: 1200,
      height: 630,
      alt: alt || DEFAULT_OG_IMAGE.alt,
    },
  ];
}

export function buildMetadata({
  title,
  description,
  path,
  image,
  type = "website",
  publishedTime,
  authors,
}: {
  title: string;
  description: string;
  path: string;
  image?: string | null;
  type?: "website" | "article";
  publishedTime?: string;
  authors?: string[];
}): Metadata {
  const resolvedTitle = seoTitle(title);
  const resolvedDescription = seoDescription(
    description,
    "Full stack software engineer in Lahore building Next.js and MERN apps."
  );
  const socialTitle =
    typeof resolvedTitle === "string"
      ? `${resolvedTitle} | ${BRAND_NAME}`
      : resolvedTitle && typeof resolvedTitle === "object" && "absolute" in resolvedTitle && resolvedTitle.absolute
        ? resolvedTitle.absolute
        : `${title} | ${BRAND_NAME}`;
  const images = ogImages(image, title);
  const url = canonicalPath(path);

  return {
    title: resolvedTitle,
    description: resolvedDescription,
    alternates: { canonical: url },
    openGraph: {
      title: socialTitle,
      description: resolvedDescription,
      url,
      type,
      ...(publishedTime ? { publishedTime } : {}),
      ...(authors ? { authors } : {}),
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: resolvedDescription,
      images: images.map((item) => item.url),
    },
  };
}

export function jsonLdScript(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function withTrailingSlashHref(href: string) {
  if (!href.startsWith("/") || href.startsWith("/#") || href.startsWith("/api/")) return href;
  const hashIndex = href.indexOf("#");
  const queryIndex = href.indexOf("?");
  const cut = [hashIndex, queryIndex].filter((n) => n >= 0).sort((a, b) => a - b)[0];
  const path = cut === undefined ? href : href.slice(0, cut);
  const rest = cut === undefined ? "" : href.slice(cut);
  if (path === "/" || path.endsWith("/") || /\.[a-z0-9]+$/i.test(path)) return href;
  return `${path}/${rest}`;
}

function rewriteHref(href: string) {
  const siteHosts = ["https://moazmalik.com", "http://moazmalik.com", "https://www.moazmalik.com", "http://www.moazmalik.com"];
  const matchedHost = siteHosts.find((host) => href === host || href.startsWith(`${host}/`) || href.startsWith(`${host}?`) || href.startsWith(`${host}#`));
  if (matchedHost) {
    const path = href.slice(matchedHost.length) || "/";
    const normalized = path.startsWith("/") ? path : `/${path}`;
    return `https://moazmalik.com${withTrailingSlashHref(normalized)}`;
  }
  return withTrailingSlashHref(href);
}

export function rewriteInternalHrefs(html: string) {
  return html
    .replace(/href="([^"]*)"/g, (_match, href: string) => `href="${rewriteHref(href)}"`)
    .replace(/href='([^']*)'/g, (_match, href: string) => `href='${rewriteHref(href)}'`);
}
