"use client";

import { useRef, useState } from "react";

interface Props {
  value: string;
  onChange: (url: string) => void;
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function ResumeUpload({ value, onChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      setError("Please upload a PDF file");
      return;
    }

    if (file.size > 8 * 1024 * 1024) {
      setError("PDF must be under 8MB");
      return;
    }

    setUploading(true);
    setError("");
    setInfo("");

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/admin/upload-resume", {
        method: "POST",
        body: formData,
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Upload failed");

      onChange(data.url);
      setInfo(data.bytes ? `Uploaded (${formatBytes(data.bytes)})` : "Uploaded");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const handleRemove = async () => {
    setUploading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/upload-resume", { method: "DELETE" });
      if (!res.ok) throw new Error("Remove failed");
      onChange("");
      setInfo("");
    } catch {
      setError("Failed to remove resume");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-3">
      {value ? (
        <div className="rounded-lg border border-zinc-700 bg-zinc-800/60 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-medium text-white">Current résumé PDF</p>
              <a
                href={value}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 block text-sm text-lime-400 hover:underline"
              >
                View published PDF →
              </a>
              {info && <p className="mt-1 text-xs text-zinc-500">{info}</p>}
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href={value}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-zinc-600 px-3 py-2 text-sm text-zinc-200 hover:bg-zinc-700"
              >
                Preview
              </a>
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                disabled={uploading}
                className="rounded-lg bg-lime-400 px-3 py-2 text-sm font-semibold text-zinc-900 hover:bg-lime-300 disabled:opacity-50"
              >
                Replace PDF
              </button>
              <button
                type="button"
                onClick={handleRemove}
                disabled={uploading}
                className="rounded-lg border border-red-500/40 px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 disabled:opacity-50"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="w-full rounded-lg border-2 border-dashed border-zinc-700 p-10 text-center transition-colors hover:border-zinc-500 disabled:opacity-50"
        >
          {uploading ? (
            <span className="text-zinc-400">Uploading PDF…</span>
          ) : (
            <>
              <div className="text-3xl">📄</div>
              <div className="mt-2 text-zinc-300">Click to upload résumé (PDF)</div>
              <div className="mt-1 text-sm text-zinc-500">
                Max 8MB · stored free in Neon · shown on /resume
              </div>
            </>
          )}
        </button>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="application/pdf,.pdf"
        onChange={handleUpload}
        className="hidden"
      />

      {error && <p className="text-sm text-red-400">{error}</p>}
    </div>
  );
}
