"use client";

import { useState, useRef } from "react";

interface Props {
  value: string;
  onChange: (url: string, blurDataURL?: string) => void;
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function ImageUpload({ value, onChange }: Props) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Larger originals are OK — server resizes + converts to WebP before Cloudinary
    if (file.size > 15 * 1024 * 1024) {
      setError("File size must be less than 15MB");
      return;
    }

    setUploading(true);
    setError("");
    setInfo("");

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Upload failed");

      const data = await res.json();
      onChange(data.url, data.blurDataURL);

      if (data.originalBytes && data.optimizedBytes) {
        const saved = Math.max(0, data.originalBytes - data.optimizedBytes);
        const pct = data.originalBytes
          ? Math.round((saved / data.originalBytes) * 100)
          : 0;
        setInfo(
          `Compressed ${formatBytes(data.originalBytes)} → ${formatBytes(data.optimizedBytes)}` +
            (pct > 0 ? ` (−${pct}%)` : "")
        );
      } else {
        setInfo("Uploaded as optimized WebP");
      }
    } catch {
      setError("Upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  const handleRemove = () => {
    onChange("", "");
    setInfo("");
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  return (
    <div>
      {value ? (
        <div className="space-y-2">
          <div className="relative inline-block">
            <img
              src={value}
              alt="Preview"
              className="max-w-xs rounded-lg border border-zinc-700"
            />
            <button
              type="button"
              onClick={handleRemove}
              className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-400"
            >
              ×
            </button>
          </div>
          {info && <p className="text-sm text-zinc-500">{info}</p>}
        </div>
      ) : (
        <div
          onClick={() => inputRef.current?.click()}
          className="border-2 border-dashed border-zinc-700 rounded-lg p-8 text-center cursor-pointer hover:border-zinc-600 transition-colors"
        >
          {uploading ? (
            <div className="text-zinc-400">Compressing & uploading…</div>
          ) : (
            <>
              <div className="text-4xl mb-2">📷</div>
              <div className="text-zinc-400">Click to upload image</div>
              <div className="text-zinc-500 text-sm mt-1">
                Auto-resized to ≤1600px and converted to WebP
              </div>
            </>
          )}
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleUpload}
        className="hidden"
      />

      {error && <div className="mt-2 text-red-400 text-sm">{error}</div>}
    </div>
  );
}
