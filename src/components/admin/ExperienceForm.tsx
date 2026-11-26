"use client";

import { useState } from "react";
import ImageUpload from "./ImageUpload";

interface Experience {
  id?: number;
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

interface Props {
  experience?: Experience;
  onSave: () => void;
  onCancel: () => void;
}

export default function ExperienceForm({ experience, onSave, onCancel }: Props) {
  const [form, setForm] = useState<Partial<Experience>>({
    slug: experience?.slug || "",
    company: experience?.company || "",
    role: experience?.role || "",
    location: experience?.location || "",
    period: experience?.period || "",
    description: experience?.description || "",
    achievements: experience?.achievements || [],
    technologies: experience?.technologies || [],
    companyLogo: experience?.companyLogo || "",
    companyUrl: experience?.companyUrl || "",
    current: experience?.current || false,
    sortOrder: experience?.sortOrder || 0,
  });
  const [techInput, setTechInput] = useState("");
  const [achievementInput, setAchievementInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generateSlug = (company: string) => {
    return company
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const method = experience?.id ? "PUT" : "POST";
      const body = experience?.id ? { ...form, id: experience.id } : form;

      const res = await fetch("/api/admin/experiences", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) throw new Error("Failed to save");

      onSave();
    } catch (err) {
      setError("Failed to save experience. Please try again.");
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

  const addAchievement = () => {
    if (achievementInput.trim()) {
      setForm({ ...form, achievements: [...(form.achievements || []), achievementInput.trim()] });
      setAchievementInput("");
    }
  };

  const removeAchievement = (index: number) => {
    setForm({
      ...form,
      achievements: form.achievements?.filter((_, i) => i !== index),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl">
      <h2 className="text-2xl font-bold mb-8">
        {experience?.id ? "Edit Experience" : "New Experience"}
      </h2>

      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">
              Company *
            </label>
            <input
              type="text"
              value={form.company}
              onChange={(e) => {
                setForm({
                  ...form,
                  company: e.target.value,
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

        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">
              Role / Title
            </label>
            <input
              type="text"
              value={form.role || ""}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-lime-400"
              placeholder="Full Stack Developer"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">
              Location
            </label>
            <input
              type="text"
              value={form.location || ""}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-lime-400"
              placeholder="Remote / Lahore, Pakistan"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">
              Period *
            </label>
            <input
              type="text"
              value={form.period}
              onChange={(e) => setForm({ ...form, period: e.target.value })}
              className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-lime-400"
              placeholder="2024 — Present"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">
              Company Website
            </label>
            <input
              type="url"
              value={form.companyUrl || ""}
              onChange={(e) => setForm({ ...form, companyUrl: e.target.value })}
              className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-lime-400"
              placeholder="https://..."
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-2">
            Company Logo
          </label>
          <ImageUpload
            value={form.companyLogo || ""}
            onChange={(url) => setForm({ ...form, companyLogo: url })}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-2">
            Description
          </label>
          <textarea
            value={form.description || ""}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-lime-400 h-32"
            placeholder="Describe your role and responsibilities..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-2">
            Key Achievements
          </label>
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              value={achievementInput}
              onChange={(e) => setAchievementInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addAchievement())}
              className="flex-1 px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-lime-400"
              placeholder="Add achievement..."
            />
            <button
              type="button"
              onClick={addAchievement}
              className="px-4 py-2 bg-zinc-700 rounded-lg hover:bg-zinc-600"
            >
              Add
            </button>
          </div>
          <ul className="space-y-2">
            {form.achievements?.map((achievement, i) => (
              <li key={i} className="flex items-start gap-2 text-zinc-300">
                <span className="mt-1">•</span>
                <span className="flex-1">{achievement}</span>
                <button
                  type="button"
                  onClick={() => removeAchievement(i)}
                  className="text-red-400 hover:text-red-300"
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-2">
            Technologies Used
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

        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={form.current}
              onChange={(e) => setForm({ ...form, current: e.target.checked })}
              className="w-5 h-5 rounded border-zinc-700 bg-zinc-800 text-lime-400 focus:ring-lime-400"
            />
            <span>Current position</span>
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
            {loading ? "Saving..." : "Save Experience"}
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
