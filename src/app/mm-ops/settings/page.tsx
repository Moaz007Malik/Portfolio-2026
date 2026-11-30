"use client";

import { useState, useEffect } from "react";
import ImageUpload from "@/components/admin/ImageUpload";
import ResumeUpload from "@/components/admin/ResumeUpload";
import { adminPath } from "@/lib/admin-path";

interface Settings {
  heroTitle?: string;
  heroSubtitle?: string;
  heroDescription?: string;
  introText?: string;
  aboutText?: string;
  email?: string;
  linkedIn?: string;
  github?: string;
  twitter?: string;
  location?: string;
  resume?: string;
  portrait?: string;
  footerText?: string;
}

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<Settings>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const res = await fetch("/api/admin/settings");
      const data = await res.json();
      setSettings(data);
    } catch (error) {
      console.error("Failed to fetch settings:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });

      if (res.ok) {
        setMessage("Settings saved successfully!");
      } else {
        throw new Error("Failed to save");
      }
    } catch (error) {
      setMessage("Failed to save settings. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="text-zinc-400">Loading...</div>;
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl">
      <h1 className="text-3xl font-bold mb-8">Site Settings</h1>

      <div className="space-y-8">
        <section>
          <h2 className="text-xl font-semibold mb-4 text-zinc-300">Hero Section</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-2">
                Title
              </label>
              <input
                type="text"
                value={settings.heroTitle || ""}
                onChange={(e) => setSettings({ ...settings, heroTitle: e.target.value })}
                className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-lime-400"
                placeholder="Moaz Munawar (shown top-left; first name is used in About)"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-2">
                Subtitle
              </label>
              <input
                type="text"
                value={settings.heroSubtitle || ""}
                onChange={(e) => setSettings({ ...settings, heroSubtitle: e.target.value })}
                className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-lime-400"
                placeholder="Full Stack Software Engineer (the huge two-line hero text)"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-2">
                Tagline
              </label>
              <textarea
                value={settings.heroDescription || ""}
                onChange={(e) => setSettings({ ...settings, heroDescription: e.target.value })}
                className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-lime-400 h-24"
                placeholder="MERN • Next.js • TypeScript • Node.js"
              />
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4 text-zinc-300">Intro & About</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-2">
                Intro pitch (pinned scroll section)
              </label>
              <textarea
                value={settings.introText || ""}
                onChange={(e) => setSettings({ ...settings, introText: e.target.value })}
                className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-lime-400 h-28"
                placeholder="Short positioning paragraph shown after the hero."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-2">
                About text (paragraphs separated by blank lines)
              </label>
              <textarea
                value={settings.aboutText || ""}
                onChange={(e) => setSettings({ ...settings, aboutText: e.target.value })}
                className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-lime-400 h-48"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-2">
                Portrait
              </label>
              <ImageUpload
                value={settings.portrait || ""}
                onChange={(url) => setSettings({ ...settings, portrait: url })}
              />
              <p className="mt-2 text-xs text-zinc-500">
                Shown in the About section (rendered in grayscale). Leave empty to show the interactive ink tray instead.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4 text-zinc-300">Contact & Social</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-2">
                Email
              </label>
              <input
                type="email"
                value={settings.email || ""}
                onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-lime-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-2">
                Location
              </label>
              <input
                type="text"
                value={settings.location || ""}
                onChange={(e) => setSettings({ ...settings, location: e.target.value })}
                className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-lime-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-2">
                LinkedIn URL
              </label>
              <input
                type="url"
                value={settings.linkedIn || ""}
                onChange={(e) => setSettings({ ...settings, linkedIn: e.target.value })}
                className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-lime-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-2">
                GitHub URL
              </label>
              <input
                type="url"
                value={settings.github || ""}
                onChange={(e) => setSettings({ ...settings, github: e.target.value })}
                className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-lime-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-2">
                Twitter/X URL
              </label>
              <input
                type="url"
                value={settings.twitter || ""}
                onChange={(e) => setSettings({ ...settings, twitter: e.target.value })}
                className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-lime-400"
              />
            </div>
          </div>
          <div className="mt-6">
            <label className="mb-2 block text-sm font-medium text-zinc-400">
              Resume (PDF)
            </label>
            <ResumeUpload
              value={settings.resume || ""}
              onChange={(url) => setSettings({ ...settings, resume: url })}
            />
            <p className="mt-2 text-xs text-zinc-500">
              Stored free in Neon (PDF). Manage from{" "}
              <a href={adminPath("resume")} className="text-lime-400 hover:underline">
                Ops → Resume
              </a>
              . Public: /resume
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4 text-zinc-300">Footer</h2>
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">
              Footer Text
            </label>
            <input
              type="text"
              value={settings.footerText || ""}
              onChange={(e) => setSettings({ ...settings, footerText: e.target.value })}
              className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-lime-400"
              placeholder="Leave empty for “© <current year> Moaz Munawar. All rights reserved.”"
            />
          </div>
        </section>

        {message && (
          <div className={`p-3 rounded-lg ${
            message.includes("success")
              ? "bg-green-500/10 border border-green-500/20 text-green-400"
              : "bg-red-500/10 border border-red-500/20 text-red-400"
          }`}>
            {message}
          </div>
        )}

        <div className="pt-4">
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-3 bg-lime-400 text-zinc-900 font-semibold rounded-lg hover:bg-lime-300 transition-colors disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save Settings"}
          </button>
        </div>
      </div>
    </form>
  );
}
