"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { ADMIN_BASE, adminPath } from "@/lib/admin-path";

const navItems = [
  { href: adminPath(), label: "Dashboard", icon: "📊" },
  { href: adminPath("analytics"), label: "Analytics", icon: "📈" },
  { href: adminPath("projects"), label: "Projects", icon: "💼" },
  { href: adminPath("services"), label: "Services", icon: "🛠️" },
  { href: adminPath("experiences"), label: "Experience", icon: "🏢" },
  { href: adminPath("blog"), label: "Blog", icon: "📝" },
  { href: adminPath("resume"), label: "Resume", icon: "📄" },
  { href: adminPath("settings"), label: "Settings", icon: "⚙️" },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-zinc-900 border-r border-zinc-800 flex flex-col">
      <div className="p-6 border-b border-zinc-800">
        <Link href={adminPath()} className="text-xl font-bold">
          <span className="text-lime-400">Ops</span> Panel
        </Link>
        <p className="mt-1 text-xs text-zinc-500">/{ADMIN_BASE.slice(1)}</p>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== ADMIN_BASE && pathname.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? "bg-lime-400/10 text-lime-400"
                  : "text-zinc-400 hover:text-white hover:bg-zinc-800"
              }`}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-zinc-800">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-3 px-4 py-3 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors mb-2"
        >
          <span>🌐</span>
          <span>View Site</span>
        </Link>
        <button
          onClick={() => signOut({ callbackUrl: adminPath("login") })}
          className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:text-red-300 hover:bg-zinc-800 rounded-lg transition-colors"
        >
          <span>🚪</span>
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
