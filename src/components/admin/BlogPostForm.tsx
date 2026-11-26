"use client";

import { useState } from "react";
import ImageUpload from "./ImageUpload";

interface Post {
  id?: number;
  slug: string;
  title: string;
  excerpt: string | null;
  content: string;
  coverImage: string | null;
  tags: string[];
  author: string;
  published: boolean;
}

interface Props {
  post?: Post;
  onSave: () => void;
  onCancel: () => void;
}

export default function BlogPostForm({ post, onSave, onCancel }: Props) {
  const [form, setForm] = useState<Partial<Post>>({
    slug: post?.slug || "",
    title: post?.title || "",
    excerpt: post?.excerpt || "",
    content: post?.content || "",
    coverImage: post?.coverImage || "",
    tags: post?.tags || [],
    author: post?.author || "Moaz Munawar",
    published: post?.published || false,
  });
  const [tagInput, setTagInput] = useState("");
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
      const method = post?.id ? "PUT" : "POST";
      const body = post?.id ? { ...form, id: post.id } : form;

      const res = await fetch("/api/admin/blog", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) throw new Error("Failed to save");

      onSave();
    } catch (err) {
      setError("Failed to save post. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const addTag = () => {
    if (tagInput.trim() && !form.tags?.includes(tagInput.trim())) {
      setForm({ ...form, tags: [...(form.tags || []), tagInput.trim()] });
      setTagInput("");
    }
  };

  const removeTag = (tag: string) => {
    setForm({ ...form, tags: form.tags?.filter((t) => t !== tag) });
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl">
      <h2 className="text-2xl font-bold mb-8">
        {post?.id ? "Edit Post" : "New Blog Post"}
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
            Excerpt
          </label>
          <textarea
            value={form.excerpt || ""}
            onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
            className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-lime-400 h-20"
            placeholder="A brief summary of the post..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-2">
            Cover Image
          </label>
          <ImageUpload
            value={form.coverImage || ""}
            onChange={(url) => setForm({ ...form, coverImage: url })}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-2">
            Content (Markdown) *
          </label>
          <textarea
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-lime-400 h-96 font-mono text-sm"
            placeholder="Write your post in Markdown..."
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-2">
            Tags
          </label>
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addTag())}
              className="flex-1 px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-lime-400"
              placeholder="Add tag..."
            />
            <button
              type="button"
              onClick={addTag}
              className="px-4 py-2 bg-zinc-700 rounded-lg hover:bg-zinc-600"
            >
              Add
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {form.tags?.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-purple-400/10 text-purple-400 rounded-full text-sm flex items-center gap-2"
              >
                {tag}
                <button type="button" onClick={() => removeTag(tag)} className="hover:text-red-400">
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-2">
            Author
          </label>
          <input
            type="text"
            value={form.author}
            onChange={(e) => setForm({ ...form, author: e.target.value })}
            className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-lime-400"
          />
        </div>

        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={form.published}
              onChange={(e) => setForm({ ...form, published: e.target.checked })}
              className="w-5 h-5 rounded border-zinc-700 bg-zinc-800 text-lime-400 focus:ring-lime-400"
            />
            <span>Publish immediately</span>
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
            {loading ? "Saving..." : form.published ? "Publish" : "Save Draft"}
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
