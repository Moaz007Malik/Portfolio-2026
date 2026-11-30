"use client";

import { useState } from "react";
import ImageUpload from "./ImageUpload";

interface FaqDraft {
  question: string;
  answer: string;
}

interface Post {
  id?: number;
  slug: string;
  title: string;
  excerpt: string | null;
  content: string;
  coverImage: string | null;
  tags: string[];
  faqs?: FaqDraft[];
  author: string;
  published: boolean;
  publishedAt?: string | null;
}

function toDateInput(value?: string | null) {
  if (!value) return new Date().toISOString().slice(0, 10);
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return new Date().toISOString().slice(0, 10);
  return d.toISOString().slice(0, 10);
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
    faqs: post?.faqs?.length
      ? post.faqs
      : [
          { question: "", answer: "" },
          { question: "", answer: "" },
          { question: "", answer: "" },
          { question: "", answer: "" },
          { question: "", answer: "" },
        ],
    author: post?.author || "Moaz Munawar",
    published: post?.published || false,
    publishedAt: toDateInput(post?.publishedAt),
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

  const faqs = form.faqs || [];

  const updateFaq = (index: number, key: keyof FaqDraft, value: string) => {
    const next = faqs.map((faq, i) => (i === index ? { ...faq, [key]: value } : faq));
    setForm({ ...form, faqs: next });
  };

  const addFaq = () => {
    setForm({ ...form, faqs: [...faqs, { question: "", answer: "" }] });
  };

  const removeFaq = (index: number) => {
    setForm({ ...form, faqs: faqs.filter((_, i) => i !== index) });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const method = post?.id ? "PUT" : "POST";
      const cleanedFaqs = (form.faqs || [])
        .map((faq) => ({
          question: faq.question.trim(),
          answer: faq.answer.trim(),
        }))
        .filter((faq) => faq.question && faq.answer);
      const publishedAt =
        form.published && form.publishedAt
          ? new Date(`${form.publishedAt}T12:00:00.000Z`).toISOString()
          : null;
      const body = post?.id
        ? { ...form, faqs: cleanedFaqs, publishedAt, id: post.id }
        : { ...form, faqs: cleanedFaqs, publishedAt };

      const res = await fetch("/api/admin/blog", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) throw new Error("Failed to save");

      onSave();
    } catch {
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
      <h2 className="mb-8 text-2xl font-bold">{post?.id ? "Edit Post" : "New Blog Post"}</h2>

      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="mb-2 block text-sm font-medium text-zinc-300">Title *</label>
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
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-3 text-white focus:border-lime-400 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-zinc-300">Slug *</label>
            <input
              type="text"
              value={form.slug}
              onChange={(e) => setForm({ ...form, slug: e.target.value })}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-3 text-white focus:border-lime-400 focus:outline-none"
              required
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-zinc-300">Excerpt</label>
          <textarea
            value={form.excerpt || ""}
            onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
            className="h-20 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-3 text-white focus:border-lime-400 focus:outline-none"
            placeholder="A brief summary of the post..."
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-zinc-300">Cover Image</label>
          <ImageUpload
            value={form.coverImage || ""}
            onChange={(url) => setForm({ ...form, coverImage: url })}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-zinc-300">
            Content (Markdown) *
          </label>
          <textarea
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            className="h-96 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-3 font-mono text-sm text-white focus:border-lime-400 focus:outline-none"
            placeholder="Write your post in Markdown… Put the answer-first intro at the top."
            required
          />
        </div>

        <div className="rounded-xl border border-zinc-700 bg-zinc-900/60 p-5">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <label className="block text-sm font-medium text-zinc-300">FAQs</label>
              <p className="mt-1 text-xs text-zinc-500">
                Shown on the post and used for FAQ schema / AI Overviews. Aim for ~5 Q&amp;As.
              </p>
            </div>
            <button
              type="button"
              onClick={addFaq}
              className="rounded-lg bg-zinc-700 px-3 py-2 text-sm hover:bg-zinc-600"
            >
              + Add FAQ
            </button>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="rounded-lg border border-zinc-700 bg-zinc-800/80 p-4">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <span className="text-xs font-medium uppercase tracking-wide text-zinc-500">
                    FAQ {index + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeFaq(index)}
                    className="text-sm text-red-400 hover:text-red-300"
                  >
                    Remove
                  </button>
                </div>
                <input
                  type="text"
                  value={faq.question}
                  onChange={(e) => updateFaq(index, "question", e.target.value)}
                  className="mb-3 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 text-white focus:border-lime-400 focus:outline-none"
                  placeholder="Question — e.g. What is the Digital Youth Hub?"
                />
                <textarea
                  value={faq.answer}
                  onChange={(e) => updateFaq(index, "answer", e.target.value)}
                  className="h-28 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 text-white focus:border-lime-400 focus:outline-none"
                  placeholder="Answer in 2–4 clear sentences…"
                />
              </div>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-zinc-300">Tags</label>
          <div className="mb-2 flex gap-2">
            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addTag())}
              className="flex-1 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-lime-400 focus:outline-none"
              placeholder="Add tag..."
            />
            <button
              type="button"
              onClick={addTag}
              className="rounded-lg bg-zinc-700 px-4 py-2 hover:bg-zinc-600"
            >
              Add
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {form.tags?.map((tag) => (
              <span
                key={tag}
                className="flex items-center gap-2 rounded-full bg-purple-400/10 px-3 py-1 text-sm text-purple-400"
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
          <label className="mb-2 block text-sm font-medium text-zinc-300">Author</label>
          <input
            type="text"
            value={form.author}
            onChange={(e) => setForm({ ...form, author: e.target.value })}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-3 text-white focus:border-lime-400 focus:outline-none"
          />
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-zinc-300">Publish date</label>
            <input
              type="date"
              value={typeof form.publishedAt === "string" ? form.publishedAt : toDateInput(null)}
              onChange={(e) => setForm({ ...form, publishedAt: e.target.value })}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-3 text-white focus:border-lime-400 focus:outline-none"
            />
            <p className="mt-1 text-xs text-zinc-500">Shown on the post and used for sorting / SEO dates.</p>
          </div>
          <div className="flex items-end">
            <label className="flex cursor-pointer items-center gap-2 pb-3">
              <input
                type="checkbox"
                checked={form.published}
                onChange={(e) => setForm({ ...form, published: e.target.checked })}
                className="h-5 w-5 rounded border-zinc-700 bg-zinc-800 text-lime-400 focus:ring-lime-400"
              />
              <span>Published</span>
            </label>
          </div>
        </div>

        {error && (
          <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-red-400">
            {error}
          </div>
        )}

        <div className="flex gap-4 pt-4">
          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-lime-400 px-6 py-3 font-semibold text-zinc-900 transition-colors hover:bg-lime-300 disabled:opacity-50"
          >
            {loading ? "Saving..." : form.published ? "Publish" : "Save Draft"}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg bg-zinc-700 px-6 py-3 transition-colors hover:bg-zinc-600"
          >
            Cancel
          </button>
        </div>
      </div>
    </form>
  );
}
