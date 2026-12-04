import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { adminPath, isAdminPathname } from "@/lib/admin-path";

function safeAdminCallback(url: string, baseUrl: string) {
  const fallback = `${baseUrl}${adminPath()}`;

  try {
    const resolved = new URL(url, baseUrl);
    const loginPath = adminPath("login");

    if (resolved.origin !== baseUrl) return fallback;
    if (resolved.pathname === loginPath) return fallback;
    if (!isAdminPathname(resolved.pathname)) return fallback;

    return resolved.toString();
  } catch {
    return fallback;
  }
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      name: "Admin Login",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        const adminEmail = process.env.ADMIN_EMAIL;
        const adminPasswordHash = process.env.ADMIN_PASSWORD_HASH;

        if (!adminEmail || !adminPasswordHash) {
          console.error("Admin credentials not configured");
          return null;
        }

        if (credentials.email !== adminEmail) {
          return null;
        }

        const isValid = await bcrypt.compare(
          credentials.password as string,
          adminPasswordHash
        );

        if (!isValid) {
          return null;
        }

        return {
          id: "admin",
          email: adminEmail,
          name: "Admin",
        };
      },
    }),
  ],
  pages: {
    signIn: adminPath("login"),
  },
  callbacks: {
    authorized: async ({ auth, request }) => {
      const pathname = request.nextUrl.pathname;
      const isOps = isAdminPathname(pathname);
      const isLogin = pathname === adminPath("login");

      if (isLogin) return true;
      if (isOps) return !!auth;
      return true;
    },
    redirect: async ({ url, baseUrl }) => safeAdminCallback(url, baseUrl),
  },
  session: {
    strategy: "jwt",
  },
  trustHost: true,
});
