"use client";

import { usePathname } from "next/navigation";
import { adminPath } from "@/lib/admin-path";
import AdminSidebar from "./AdminSidebar";

export default function AdminLayoutClient({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  if (pathname === adminPath("login") || pathname === "/admin/login") {
    return <div className="bg-zinc-950 text-white min-h-screen">{children}</div>;
  }

  return (
    <div className="bg-zinc-950 text-white min-h-screen">
      <div className="flex min-h-screen">
        <AdminSidebar />
        <main className="flex-1 p-8 ml-64">{children}</main>
      </div>
    </div>
  );
}
