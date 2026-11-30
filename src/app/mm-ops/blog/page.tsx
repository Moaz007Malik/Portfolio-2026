"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import BlogPostForm from "@/components/admin/BlogPostForm";

interface Post {
  id: number;
  slug: string;
  title: string;
  excerpt: string | null;
  content: string;
  coverImage: string | null;
  tags: string[];
  faqs?: { question: string; answer: string }[];
  author: string;
  published: boolean;
  publishedAt: string | null;
  readingTime: number | null;
}

function AdminBlogContent() {
  const searchParams = useSearchParams();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Post | null>(null);
  const [showForm, setShowForm] = useState(searchParams.get("new") === "true");

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const res = await fetch("/api/admin/blog");
      const data = await res.json();
      setPosts(data);
    } catch (error) {
      console.error("Failed to fetch:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this post?")) return;
    
    try {
      await fetch(`/api/admin/blog?id=${id}`, { method: "DELETE" });
      fetchPosts();
    } catch (error) {
      console.error("Failed to delete:", error);
    }
  };

  const handleSave = () => {
    setShowForm(false);
    setEditing(null);
    fetchPosts();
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
        <BlogPostForm
          post={editing || undefined}
          onSave={handleSave}
          onCancel={() => { setShowForm(false); setEditing(null); }}
        />
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Blog Posts</h1>
        <button
          onClick={() => setShowForm(true)}
          className="px-4 py-2 bg-lime-400 text-zinc-900 font-semibold rounded-lg hover:bg-lime-300 transition-colors"
        >
          + Write Post
        </button>
      </div>

      {loading ? (
        <div className="text-zinc-400">Loading...</div>
      ) : posts.length === 0 ? (
        <div className="text-center py-12 text-zinc-400">
          <p>No blog posts yet.</p>
          <button
            onClick={() => setShowForm(true)}
            className="mt-4 text-lime-400 hover:underline"
          >
            Write your first post
          </button>
        </div>
      ) : (
        <div className="bg-zinc-900 rounded-xl border border-zinc-800 overflow-hidden">
          <table className="w-full">
            <thead className="bg-zinc-800">
              <tr>
                <th className="text-left px-6 py-4 text-sm font-medium text-zinc-400">Title</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-zinc-400">Status</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-zinc-400">Reading Time</th>
                <th className="text-right px-6 py-4 text-sm font-medium text-zinc-400">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {posts.map((post) => (
                <tr key={post.id} className="hover:bg-zinc-800/50">
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-medium">{post.title}</div>
                      <div className="text-sm text-zinc-400 truncate max-w-md">{post.excerpt}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-sm ${
                      post.published
                        ? "bg-green-500/10 text-green-400"
                        : "bg-yellow-500/10 text-yellow-400"
                    }`}>
                      {post.published ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-zinc-400">
                    {post.readingTime ? `${post.readingTime} min` : "-"}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => setEditing(post as Post)}
                      className="text-blue-400 hover:text-blue-300 mr-4"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(post.id)}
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

export default function AdminBlogPage() {
  return (
    <Suspense fallback={<div className="text-zinc-400">Loading...</div>}>
      <AdminBlogContent />
    </Suspense>
  );
}
