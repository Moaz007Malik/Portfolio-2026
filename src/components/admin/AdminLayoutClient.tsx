"use client";

import { useSession } from "next-auth/react";
import AdminSidebar from "./AdminSidebar";

export default function AdminLayoutClient({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="text-zinc-400">Loading...</div>
      </div>
    );
  }

  return (
    <div className="bg-zinc-950 text-white min-h-screen">
      {session ? (
        <div className="flex min-h-screen">
          <AdminSidebar />
          <main className="flex-1 p-8 ml-64">{children}</main>
        </div>
      ) : (
        <main className="min-h-screen">{children}</main>
      )}
    </div>
  );
}
