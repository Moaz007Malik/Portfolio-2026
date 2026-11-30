"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ResumeUpload from "@/components/admin/ResumeUpload";

export default function AdminResumePage() {
  const [resume, setResume] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/upload-resume")
      .then((res) => res.json())
      .then((data) => setResume(data.hasResume ? data.url || "/api/resume" : ""))
      .catch((err) => console.error("Failed to load resume status:", err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="text-zinc-400">Loading...</div>;
  }

  return (
    <div className="max-w-3xl">
      <h1 className="mb-2 text-3xl font-bold">Resume</h1>
      <p className="mb-8 text-zinc-400">
        Upload a PDF — stored free in Neon. Visitors open{" "}
        <Link href="/resume" target="_blank" className="text-lime-400 hover:underline">
          /resume
        </Link>
        .
      </p>

      <ResumeUpload value={resume} onChange={setResume} />

      {resume && (
        <div className="mt-8 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
          <div className="border-b border-zinc-800 px-4 py-3 text-sm text-zinc-400">
            Preview
          </div>
          <iframe title="Resume preview" src="/api/resume" className="h-[70vh] w-full bg-white" />
        </div>
      )}
    </div>
  );
}
