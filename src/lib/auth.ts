import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { ADMIN_BASE, adminPath, isAdminPathname } from "@/lib/admin-path";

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
      // Cover both public rewrite URL (/mm-ops) and internal /admin
      const isOps =
        isAdminPathname(pathname) ||
        pathname === "/admin" ||
        pathname.startsWith("/admin/");
      const isLogin =
        pathname === adminPath("login") ||
        pathname === "/admin/login" ||
        pathname === `${ADMIN_BASE}/login`;

      if (isLogin) return true;
      if (isOps) return !!auth;
      return true;
    },
  },
  session: {
    strategy: "jwt",
  },
  trustHost: true,
});
