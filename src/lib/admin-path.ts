/** Public URL segment for the ops panel (not /admin). Keep this non-obvious. */
export const ADMIN_BASE_PATH =
  (process.env.NEXT_PUBLIC_ADMIN_BASE_PATH || "mm-ops").replace(/^\/+|\/+$/g, "");

export const ADMIN_BASE = `/${ADMIN_BASE_PATH}`;

export function adminPath(subpath = ""): string {
  const clean = subpath.replace(/^\/+/, "");
  return clean ? `${ADMIN_BASE}/${clean}` : ADMIN_BASE;
}

export function isAdminPathname(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  return pathname === ADMIN_BASE || pathname.startsWith(`${ADMIN_BASE}/`);
}
