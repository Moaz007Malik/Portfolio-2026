export { auth as proxy } from "@/lib/auth";

// Matcher must be static for Next.js. Keep in sync with NEXT_PUBLIC_ADMIN_BASE_PATH (default mm-ops).
export const config = {
  matcher: ["/mm-ops/:path*", "/admin/:path*"],
};
