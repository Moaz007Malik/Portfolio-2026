"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ExperienceForm from "@/components/admin/ExperienceForm";

interface Experience {
  id: number;
  slug: string;
  company: string;
  role: string | null;
  location: string | null;
  period: string;
  description: string | null;
  achievements: string[];
  technologies: string[];
  companyLogo: string | null;
  companyUrl: string | null;
  current: boolean;
  sortOrder: number;
}

function AdminExperiencesContent() {
  const searchParams = useSearchParams();
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Experience | null>(null);
  const [showForm, setShowForm] = useState(searchParams.get("new") === "true");

  useEffect(() => {
    fetchExperiences();
  }, []);

  const fetchExperiences = async () => {
    try {
      const res = await fetch("/api/admin/experiences");
      const data = await res.json();
      setExperiences(data);
    } catch (error) {
      console.error("Failed to fetch:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this experience?")) return;
    
    try {
      await fetch(`/api/admin/experiences?id=${id}`, { method: "DELETE" });
      fetchExperiences();
    } catch (error) {
      console.error("Failed to delete:", error);
    }
  };

  const handleSave = () => {
    setShowForm(false);
    setEditing(null);
    fetchExperiences();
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
        <ExperienceForm
          experience={editing || undefined}
          onSave={handleSave}
          onCancel={() => { setShowForm(false); setEditing(null); }}
        />
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Work Experience</h1>
        <button
          onClick={() => setShowForm(true)}
          className="px-4 py-2 bg-lime-400 text-zinc-900 font-semibold rounded-lg hover:bg-lime-300 transition-colors"
        >
          + Add Experience
        </button>
      </div>

      {loading ? (
        <div className="text-zinc-400">Loading...</div>
      ) : experiences.length === 0 ? (
        <div className="text-center py-12 text-zinc-400">
          <p>No experiences yet.</p>
          <button
            onClick={() => setShowForm(true)}
            className="mt-4 text-lime-400 hover:underline"
          >
            Add your first experience
          </button>
        </div>
      ) : (
        <div className="bg-zinc-900 rounded-xl border border-zinc-800 overflow-hidden">
          <table className="w-full">
            <thead className="bg-zinc-800">
              <tr>
                <th className="text-left px-6 py-4 text-sm font-medium text-zinc-400">Company</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-zinc-400">Role</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-zinc-400">Period</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-zinc-400">Status</th>
                <th className="text-right px-6 py-4 text-sm font-medium text-zinc-400">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {experiences.map((exp) => (
                <tr key={exp.id} className="hover:bg-zinc-800/50">
                  <td className="px-6 py-4 font-medium">{exp.company}</td>
                  <td className="px-6 py-4 text-zinc-400">{exp.role || "-"}</td>
                  <td className="px-6 py-4 text-zinc-400">{exp.period}</td>
                  <td className="px-6 py-4">
                    {exp.current ? (
                      <span className="px-2 py-1 bg-lime-400/10 text-lime-400 rounded text-sm">
                        Current
                      </span>
                    ) : (
                      <span className="text-zinc-500">Past</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => setEditing(exp as Experience)}
                      className="text-blue-400 hover:text-blue-300 mr-4"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(exp.id)}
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

export default function AdminExperiencesPage() {
  return (
    <Suspense fallback={<div className="text-zinc-400">Loading...</div>}>
      <AdminExperiencesContent />
    </Suspense>
  );
}
