"use client";

import { useState } from "react";
import ImageUpload from "./ImageUpload";

interface Project {
  id?: number;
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

interface Props {
  project?: Project;
  onSave: () => void;
  onCancel: () => void;
}

export default function ProjectForm({ project, onSave, onCancel }: Props) {
  const [form, setForm] = useState<Partial<Project>>({
    slug: project?.slug || "",
    title: project?.title || "",
    subtitle: project?.subtitle || "",
    description: project?.description || "",
    fullDescription: project?.fullDescription || {},
    technologies: project?.technologies || [],
    category: project?.category || "other",
    image: project?.image || "",
    blurDataURL: project?.blurDataURL || "",
    images: project?.images || [],
    link: project?.link || "",
    repoLink: project?.repoLink || "",
    role: project?.role || "",
    year: project?.year || new Date().getFullYear().toString(),
    featured: project?.featured || false,
    sortOrder: project?.sortOrder || 0,
  });
  const [techInput, setTechInput] = useState("");
  const [featureInput, setFeatureInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const method = project?.id ? "PUT" : "POST";
      const body = project?.id ? { ...form, id: project.id } : form;

      const res = await fetch("/api/admin/projects", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        throw new Error("Failed to save");
      }

      onSave();
    } catch (err) {
      setError("Failed to save project. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const addTech = () => {
    if (techInput.trim() && !form.technologies?.includes(techInput.trim())) {
      setForm({ ...form, technologies: [...(form.technologies || []), techInput.trim()] });
      setTechInput("");
    }
  };

  const removeTech = (tech: string) => {
    setForm({ ...form, technologies: form.technologies?.filter((t) => t !== tech) });
  };

  const addFeature = () => {
    if (featureInput.trim()) {
      const features = form.fullDescription?.features || [];
      setForm({
        ...form,
        fullDescription: {
          ...form.fullDescription,
          features: [...features, featureInput.trim()],
        },
      });
      setFeatureInput("");
    }
  };

  const removeFeature = (index: number) => {
    const features = form.fullDescription?.features || [];
    setForm({
      ...form,
      fullDescription: {
        ...form.fullDescription,
        features: features.filter((_, i) => i !== index),
      },
    });
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl">
      <h2 className="text-2xl font-bold mb-8">
        {project?.id ? "Edit Project" : "New Project"}
      </h2>

      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">
              Title *
            </label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => {
                setForm({
                  ...form,
                  title: e.target.value,
                  slug: form.slug || generateSlug(e.target.value),
                });
              }}
              className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-lime-400"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">
              Slug *
            </label>
            <input
              type="text"
              value={form.slug}
              onChange={(e) => setForm({ ...form, slug: e.target.value })}
              className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-lime-400"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-2">
            Subtitle
          </label>
          <input
            type="text"
            value={form.subtitle || ""}
            onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
            className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-lime-400"
            placeholder="E.g., E-commerce Platform"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-2">
            Short Description *
          </label>
          <textarea
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-lime-400 h-24"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-2">
            Cover Image
          </label>
          <ImageUpload
            value={form.image || ""}
            onChange={(url, blur) => setForm({ ...form, image: url, blurDataURL: blur })}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-2">
            Gallery Images
          </label>
          <div className="space-y-4">
            {(form.images || []).map((url, index) => (
              <div key={`gallery-${index}`} className="flex items-start gap-3">
                <div className="flex-1">
                  <ImageUpload
                    value={url}
                    onChange={(next) => {
                      const images = [...(form.images || [])];
                      images[index] = next;
                      setForm({ ...form, images: images.filter(Boolean) });
                    }}
                  />
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setForm({
                      ...form,
                      images: (form.images || []).filter((_, i) => i !== index),
                    })
                  }
                  className="px-3 py-2 text-sm text-zinc-400 hover:text-red-400"
                >
                  Remove
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() => setForm({ ...form, images: [...(form.images || []), ""] })}
              className="px-4 py-2 text-sm border border-zinc-700 rounded-lg hover:border-lime-400 hover:text-lime-400 transition-colors"
            >
              Add gallery image
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">
              Category
            </label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-lime-400"
            >
              <option value="enterprise">Enterprise</option>
              <option value="ecommerce">E-commerce</option>
              <option value="portfolio">Portfolio</option>
              <option value="government">Government</option>
              <option value="saas">SaaS</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">
              Year
            </label>
            <input
              type="text"
              value={form.year || ""}
              onChange={(e) => setForm({ ...form, year: e.target.value })}
              className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-lime-400"
              placeholder="2025"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">
              Role
            </label>
            <input
              type="text"
              value={form.role || ""}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-lime-400"
              placeholder="Full Stack Developer"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">
              Live URL
            </label>
            <input
              type="url"
              value={form.link || ""}
              onChange={(e) => setForm({ ...form, link: e.target.value })}
              className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-lime-400"
              placeholder="https://..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">
              Repository URL
            </label>
            <input
              type="url"
              value={form.repoLink || ""}
              onChange={(e) => setForm({ ...form, repoLink: e.target.value })}
              className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-lime-400"
              placeholder="https://github.com/..."
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-2">
            Technologies
          </label>
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              value={techInput}
              onChange={(e) => setTechInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addTech())}
              className="flex-1 px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-lime-400"
              placeholder="Add technology..."
            />
            <button
              type="button"
              onClick={addTech}
              className="px-4 py-2 bg-zinc-700 rounded-lg hover:bg-zinc-600"
            >
              Add
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {form.technologies?.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 bg-lime-400/10 text-lime-400 rounded-full text-sm flex items-center gap-2"
              >
                {tech}
                <button type="button" onClick={() => removeTech(tech)} className="hover:text-red-400">
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>

        <div className="border-t border-zinc-800 pt-6">
          <h3 className="text-lg font-semibold mb-4">Full Description (for detail page)</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Overview</label>
              <textarea
                value={form.fullDescription?.overview || ""}
                onChange={(e) => setForm({
                  ...form,
                  fullDescription: { ...form.fullDescription, overview: e.target.value }
                })}
                className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-lime-400 h-24"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Problem</label>
              <textarea
                value={form.fullDescription?.problem || ""}
                onChange={(e) => setForm({
                  ...form,
                  fullDescription: { ...form.fullDescription, problem: e.target.value }
                })}
                className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-lime-400 h-24"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Approach</label>
              <textarea
                value={form.fullDescription?.approach || ""}
                onChange={(e) => setForm({
                  ...form,
                  fullDescription: { ...form.fullDescription, approach: e.target.value }
                })}
                className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-lime-400 h-24"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Features</label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={featureInput}
                  onChange={(e) => setFeatureInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addFeature())}
                  className="flex-1 px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-lime-400"
                  placeholder="Add feature..."
                />
                <button type="button" onClick={addFeature} className="px-4 py-2 bg-zinc-700 rounded-lg hover:bg-zinc-600">
                  Add
                </button>
              </div>
              <ul className="space-y-2">
                {form.fullDescription?.features?.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-zinc-300">
                    <span>•</span>
                    <span className="flex-1">{feature}</span>
                    <button type="button" onClick={() => removeFeature(i)} className="text-red-400 hover:text-red-300">×</button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Results</label>
              <textarea
                value={form.fullDescription?.results || ""}
                onChange={(e) => setForm({
                  ...form,
                  fullDescription: { ...form.fullDescription, results: e.target.value }
                })}
                className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-lime-400 h-24"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              className="w-5 h-5 rounded border-zinc-700 bg-zinc-800 text-lime-400 focus:ring-lime-400"
            />
            <span>Featured project (shown on homepage)</span>
          </label>
        </div>

        {error && (
          <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400">
            {error}
          </div>
        )}

        <div className="flex gap-4 pt-4">
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 bg-lime-400 text-zinc-900 font-semibold rounded-lg hover:bg-lime-300 transition-colors disabled:opacity-50"
          >
            {loading ? "Saving..." : "Save Project"}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-3 bg-zinc-700 rounded-lg hover:bg-zinc-600 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </form>
  );
}
