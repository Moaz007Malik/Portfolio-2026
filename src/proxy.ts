export { auth as proxy } from "@/lib/auth";

// Keep the login page outside auth middleware, otherwise callbackUrl can recursively wrap it.
// Matcher must be static. Keep in sync with NEXT_PUBLIC_ADMIN_BASE_PATH (default mm-ops).
export const config = {
  matcher: [
    "/mm-ops",
    "/mm-ops/",
    "/mm-ops/:path((?!login/?$).*)",
  ],
};
