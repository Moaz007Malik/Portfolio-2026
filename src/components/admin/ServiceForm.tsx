"use client";

import { useState } from "react";

interface Service {
  id?: number;
  slug: string;
  title: string;
  description: string;
  icon?: string | null;
  features?: string[];
  sortOrder?: number;
}

interface Props {
  service?: Service;
  onSave: () => void;
  onCancel: () => void;
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function ServiceForm({ service, onSave, onCancel }: Props) {
  const [form, setForm] = useState({
    title: service?.title || "",
    slug: service?.slug || "",
    description: service?.description || "",
    icon: service?.icon || "",
    features: (service?.features || []).join("\n"),
    sortOrder: service?.sortOrder ?? 0,
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const update = (key: keyof typeof form, value: string | number) => {
    setForm((prev) => {
      const next = { ...prev, [key]: value };
      if (key === "title" && !service?.id && !prev.slug) {
        next.slug = slugify(String(value));
      }
      return next;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    const payload = {
      id: service?.id,
      title: form.title.trim(),
      slug: form.slug.trim() || slugify(form.title),
      description: form.description.trim(),
      icon: form.icon.trim() || null,
      features: form.features
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
      sortOrder: Number(form.sortOrder) || 0,
    };

    try {
      const res = await fetch("/api/admin/services", {
        method: service?.id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Save failed");
      }
      onSave();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
      <h2 className="text-2xl font-bold">{service?.id ? "Edit Service" : "Add Service"}</h2>

      {error && <p className="rounded-lg bg-red-500/10 px-4 py-3 text-red-400">{error}</p>}

      <div>
        <label className="mb-2 block text-sm text-zinc-400">Title</label>
        <input
          required
          value={form.title}
          onChange={(e) => update("title", e.target.value)}
          className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-3 text-white focus:border-lime-400 focus:outline-none"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm text-zinc-400">Slug</label>
        <input
          required
          value={form.slug}
          onChange={(e) => update("slug", e.target.value)}
          className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-3 text-white focus:border-lime-400 focus:outline-none"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm text-zinc-400">Description</label>
        <textarea
          required
          rows={5}
          value={form.description}
          onChange={(e) => update("description", e.target.value)}
          className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-3 text-white focus:border-lime-400 focus:outline-none"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm text-zinc-400">Icon (optional emoji or short label)</label>
        <input
          value={form.icon}
          onChange={(e) => update("icon", e.target.value)}
          placeholder="e.g. 🛠️"
          className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-3 text-white focus:border-lime-400 focus:outline-none"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm text-zinc-400">Features (one per line)</label>
        <textarea
          rows={4}
          value={form.features}
          onChange={(e) => update("features", e.target.value)}
          placeholder={"Auth & dashboards\nREST APIs\nProduction deploy"}
          className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-3 text-white focus:border-lime-400 focus:outline-none"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm text-zinc-400">Sort order</label>
        <input
          type="number"
          value={form.sortOrder}
          onChange={(e) => update("sortOrder", Number(e.target.value))}
          className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-3 text-white focus:border-lime-400 focus:outline-none"
        />
      </div>

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={saving}
          className="rounded-lg bg-lime-400 px-5 py-3 font-semibold text-zinc-900 hover:bg-lime-300 disabled:opacity-50"
        >
          {saving ? "Saving…" : "Save service"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-zinc-700 px-5 py-3 text-zinc-300 hover:bg-zinc-800"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
