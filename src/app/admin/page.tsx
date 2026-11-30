import { Suspense } from "react";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { hasDatabase, requireDb, projects, experiences, blogPosts, services } from "@/lib/db";
import { count } from "drizzle-orm";
import Link from "next/link";
import { adminPath } from "@/lib/admin-path";

async function DashboardStats() {
  const session = await auth();

  if (!session) {
    redirect(adminPath("login"));
  }

  let projectCount = 0;
  let serviceCount = 0;
  let experienceCount = 0;
  let postCount = 0;

  try {
    if (hasDatabase) {
      const db = requireDb();
      const [pc] = await db.select({ count: count() }).from(projects);
      const [sc] = await db.select({ count: count() }).from(services);
      const [ec] = await db.select({ count: count() }).from(experiences);
      const [bc] = await db.select({ count: count() }).from(blogPosts);

      projectCount = pc?.count || 0;
      serviceCount = sc?.count || 0;
      experienceCount = ec?.count || 0;
      postCount = bc?.count || 0;
    }
  } catch (e) {
    console.error("Failed to load dashboard stats:", e);
  }

  const stats = [
    { label: "Analytics", value: "↗", href: adminPath("analytics"), color: "bg-lime-500", isText: true },
    { label: "Projects", value: projectCount, href: adminPath("projects"), color: "bg-blue-500" },
    { label: "Services", value: serviceCount, href: adminPath("services"), color: "bg-orange-500" },
    { label: "Experience", value: experienceCount, href: adminPath("experiences"), color: "bg-green-500" },
    { label: "Blog Posts", value: postCount, href: adminPath("blog"), color: "bg-purple-500" },
  ];

  return (
    <>
      {stats.map((stat) => (
        <Link
          key={stat.label}
          href={stat.href}
          className="bg-zinc-900 rounded-xl p-6 border border-zinc-800 hover:border-zinc-700 transition-colors"
        >
          <div
            className={`mb-4 flex h-12 w-12 items-center justify-center rounded-lg text-xl font-bold text-white ${stat.color}`}
          >
            {stat.value}
          </div>
          <h3 className="text-sm text-zinc-400">{stat.label}</h3>
        </Link>
      ))}
    </>
  );
}

function DashboardStatsFallback() {
  return (
    <>
      {["Analytics", "Projects", "Services", "Experience", "Blog Posts"].map((label) => (
        <div key={label} className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
          <div className="mb-4 h-12 w-12 animate-pulse rounded-lg bg-zinc-800" />
          <h3 className="text-sm text-zinc-400">{label}</h3>
        </div>
      ))}
    </>
  );
}

export default function AdminDashboard() {
  return (
    <div>
      <h1 className="mb-8 text-3xl font-bold">Dashboard</h1>

      <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
        <Suspense fallback={<DashboardStatsFallback />}>
          <DashboardStats />
        </Suspense>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
          <h2 className="mb-4 text-xl font-semibold">Quick Actions</h2>
          <div className="space-y-3">
            <Link
              href={adminPath("analytics")}
              className="block w-full rounded-lg bg-lime-400/10 px-4 py-3 text-lime-400 transition-colors hover:bg-lime-400/20"
            >
              📈 Open Analytics
            </Link>
            <Link
              href={`${adminPath("projects")}?new=true`}
              className="block w-full rounded-lg bg-blue-400/10 px-4 py-3 text-blue-400 transition-colors hover:bg-blue-400/20"
            >
              + Add New Project
            </Link>
            <Link
              href={`${adminPath("services")}?new=true`}
              className="block w-full rounded-lg bg-orange-400/10 px-4 py-3 text-orange-400 transition-colors hover:bg-orange-400/20"
            >
              + Add Service
            </Link>
            <Link
              href={adminPath("resume")}
              className="block w-full rounded-lg bg-sky-400/10 px-4 py-3 text-sky-400 transition-colors hover:bg-sky-400/20"
            >
              ↑ Upload Resume PDF
            </Link>
            <Link
              href={`${adminPath("blog")}?new=true`}
              className="block w-full rounded-lg bg-purple-400/10 px-4 py-3 text-purple-400 transition-colors hover:bg-purple-400/20"
            >
              + Write Blog Post
            </Link>
            <Link
              href={`${adminPath("experiences")}?new=true`}
              className="block w-full rounded-lg bg-emerald-400/10 px-4 py-3 text-emerald-400 transition-colors hover:bg-emerald-400/20"
            >
              + Add Experience
            </Link>
          </div>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
          <h2 className="mb-4 text-xl font-semibold">Environment Status</h2>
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
            <div className="flex justify-between">
              <span className="text-zinc-400">Ops path</span>
              <span className="text-zinc-300">{adminPath()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
