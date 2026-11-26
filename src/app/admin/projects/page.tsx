"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ProjectForm from "@/components/admin/ProjectForm";

interface Project {
  id: number;
  slug: string;
  title: string;
  subtitle: string | null;
  description: string;
  fullDescription?: {
    overview?: string;
    problem?: string;
    approach?: string;
    features?: string[];
    results?: string;
  };
  technologies: string[];
  category: string;
  image: string | null;
  blurDataURL?: string | null;
  images?: string[];
  link: string | null;
  repoLink?: string | null;
  role?: string | null;
  year: string | null;
  featured: boolean;
  sortOrder?: number;
}

function AdminProjectsContent() {
  const searchParams = useSearchParams();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Project | null>(null);
  const [showForm, setShowForm] = useState(searchParams.get("new") === "true");

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await fetch("/api/admin/projects");
      const data = await res.json();
      setProjects(data);
    } catch (error) {
      console.error("Failed to fetch projects:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this project?")) return;
    
    try {
      await fetch(`/api/admin/projects?id=${id}`, { method: "DELETE" });
      fetchProjects();
    } catch (error) {
      console.error("Failed to delete:", error);
    }
  };

  const handleSave = () => {
    setShowForm(false);
    setEditing(null);
    fetchProjects();
  };

  if (showForm || editing) {
    return (
      <div>
        <button
          onClick={() => { setShowForm(false); setEditing(null); }}
          className="text-zinc-400 hover:text-white mb-6 flex items-center gap-2"
        >
          ← Back to list
        </button>
        <ProjectForm
          project={editing || undefined}
          onSave={handleSave}
          onCancel={() => { setShowForm(false); setEditing(null); }}
        />
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Projects</h1>
        <button
          onClick={() => setShowForm(true)}
          className="px-4 py-2 bg-lime-400 text-zinc-900 font-semibold rounded-lg hover:bg-lime-300 transition-colors"
        >
          + Add Project
        </button>
      </div>

      {loading ? (
        <div className="text-zinc-400">Loading...</div>
      ) : projects.length === 0 ? (
        <div className="text-center py-12 text-zinc-400">
          <p>No projects yet.</p>
          <button
            onClick={() => setShowForm(true)}
            className="mt-4 text-lime-400 hover:underline"
          >
            Add your first project
          </button>
        </div>
      ) : (
        <div className="bg-zinc-900 rounded-xl border border-zinc-800 overflow-hidden">
          <table className="w-full">
            <thead className="bg-zinc-800">
              <tr>
                <th className="text-left px-6 py-4 text-sm font-medium text-zinc-400">Project</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-zinc-400">Category</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-zinc-400">Year</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-zinc-400">Featured</th>
                <th className="text-right px-6 py-4 text-sm font-medium text-zinc-400">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {projects.map((project) => (
                <tr key={project.id} className="hover:bg-zinc-800/50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      {project.image && (
                        <img
                          src={project.image}
                          alt=""
                          className="w-12 h-9 object-cover rounded"
                        />
                      )}
                      <div>
                        <div className="font-medium">{project.title}</div>
                        <div className="text-sm text-zinc-400">{project.subtitle}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-zinc-800 rounded text-sm capitalize">
                      {project.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-zinc-400">{project.year || "-"}</td>
                  <td className="px-6 py-4">
                    {project.featured ? (
                      <span className="text-lime-400">★</span>
                    ) : (
                      <span className="text-zinc-600">☆</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => setEditing(project as Project)}
                      className="text-blue-400 hover:text-blue-300 mr-4"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(project.id)}
                      className="text-red-400 hover:text-red-300"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default function AdminProjectsPage() {
  return (
    <Suspense fallback={<div className="text-zinc-400">Loading...</div>}>
      <AdminProjectsContent />
    </Suspense>
  );
}
