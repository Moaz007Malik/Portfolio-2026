import { Suspense } from "react";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { hasDatabase, requireDb, projects, experiences, blogPosts } from "@/lib/db";
import { count, eq } from "drizzle-orm";
import Link from "next/link";

async function DashboardStats() {
  const session = await auth();

  if (!session) {
    redirect("/admin/login");
  }

  let projectCount = 0;
  let experienceCount = 0;
  let postCount = 0;
  let publishedPostCount = 0;

  try {
    if (hasDatabase) {
      const db = requireDb();
      const [pc] = await db.select({ count: count() }).from(projects);
      const [ec] = await db.select({ count: count() }).from(experiences);
      const [bc] = await db.select({ count: count() }).from(blogPosts);
      const [ppc] = await db.select({ count: count() }).from(blogPosts).where(eq(blogPosts.published, true));

      projectCount = pc?.count || 0;
      experienceCount = ec?.count || 0;
      postCount = bc?.count || 0;
      publishedPostCount = ppc?.count || 0;
    }
  } catch (e) {
    console.error("Failed to load dashboard stats:", e);
  }

  const stats = [
    { label: "Projects", value: projectCount, href: "/admin/projects", color: "bg-blue-500" },
    { label: "Experience", value: experienceCount, href: "/admin/experiences", color: "bg-green-500" },
    { label: "Blog Posts", value: postCount, href: "/admin/blog", color: "bg-purple-500" },
    { label: "Published", value: publishedPostCount, href: "/admin/blog", color: "bg-lime-500" },
  ];

  return (
    <>
      {stats.map((stat) => (
        <Link
          key={stat.label}
          href={stat.href}
          className="bg-zinc-900 rounded-xl p-6 border border-zinc-800 hover:border-zinc-700 transition-colors"
        >
          <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center text-white text-xl font-bold mb-4`}>
            {stat.value}
          </div>
          <h3 className="text-zinc-400 text-sm">{stat.label}</h3>
        </Link>
      ))}
    </>
  );
}

function DashboardStatsFallback() {
  return (
    <>
      {["Projects", "Experience", "Blog Posts", "Published"].map((label) => (
        <div key={label} className="bg-zinc-900 rounded-xl p-6 border border-zinc-800">
          <div className="w-12 h-12 bg-zinc-800 rounded-lg mb-4 animate-pulse" />
          <h3 className="text-zinc-400 text-sm">{label}</h3>
        </div>
      ))}
    </>
  );
}

export default function AdminDashboard() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <Suspense fallback={<DashboardStatsFallback />}>
          <DashboardStats />
        </Suspense>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-zinc-900 rounded-xl p-6 border border-zinc-800">
          <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <Link
              href="/admin/projects?new=true"
              className="block w-full px-4 py-3 bg-lime-400/10 text-lime-400 rounded-lg hover:bg-lime-400/20 transition-colors"
            >
              + Add New Project
            </Link>
            <Link
              href="/admin/blog?new=true"
              className="block w-full px-4 py-3 bg-purple-400/10 text-purple-400 rounded-lg hover:bg-purple-400/20 transition-colors"
            >
              + Write Blog Post
            </Link>
            <Link
              href="/admin/experiences?new=true"
              className="block w-full px-4 py-3 bg-blue-400/10 text-blue-400 rounded-lg hover:bg-blue-400/20 transition-colors"
            >
              + Add Experience
            </Link>
          </div>
        </div>

        <div className="bg-zinc-900 rounded-xl p-6 border border-zinc-800">
          <h2 className="text-xl font-semibold mb-4">Environment Status</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-zinc-400">Database</span>
              <span className={hasDatabase ? "text-green-400" : "text-red-400"}>
                {hasDatabase ? "Connected" : "Not configured"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Cloudinary</span>
              <span className={process.env.CLOUDINARY_CLOUD_NAME ? "text-green-400" : "text-yellow-400"}>
                {process.env.CLOUDINARY_CLOUD_NAME ? "Connected" : "Not configured"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Auth</span>
              <span className="text-green-400">Active</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
