"use client";

import { useState, useRef, DragEvent } from "react";

interface UploadResult {
  success: boolean;
  path?: string;
  filename?: string;
  size?: number;
  error?: string;
}

const FOLDERS = ["hero", "menu", "about", "testimonials", "gallery", "general"];

export default function UploadPage() {
  const [folder, setFolder] = useState("general");
  const [uploads, setUploads] = useState<UploadResult[]>([]);
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  if (process.env.NODE_ENV !== "development") {
    return (
      <div className="min-h-screen bg-dark flex items-center justify-center">
        <p className="text-cream/50 text-lg">
          This page is only available in development mode.
        </p>
      </div>
    );
  }

  async function uploadFile(file: File) {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", folder);

    const res = await fetch("/api/upload", { method: "POST", body: formData });
    return (await res.json()) as UploadResult;
  }

  async function handleFiles(files: FileList | null) {
    if (!files?.length) return;
    setUploading(true);

    const results: UploadResult[] = [];
    for (const file of Array.from(files)) {
      const result = await uploadFile(file);
      results.push(result);
    }

    setUploads((prev) => [...results, ...prev]);
    setUploading(false);
  }

  function handleDrop(e: DragEvent) {
    e.preventDefault();
    setDragOver(false);
    handleFiles(e.dataTransfer.files);
  }

  function formatBytes(bytes: number) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  return (
    <div className="min-h-screen bg-dark p-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <p className="text-gold uppercase tracking-[0.3em] text-xs mb-2">
            Dev Tools
          </p>
          <h1 className="font-serif text-3xl text-cream mb-2">
            Image Upload
          </h1>
          <p className="text-cream/40 text-sm">
            Upload images to <code className="text-gold/60">public/images/</code>.
            Files are saved locally and served as static assets.
          </p>
        </div>

        <div className="mb-6">
          <label className="block text-cream/50 text-sm uppercase tracking-wider mb-2">
            Destination folder
          </label>
          <div className="flex gap-2 flex-wrap">
            {FOLDERS.map((f) => (
              <button
                key={f}
                onClick={() => setFolder(f)}
                className={`px-4 py-2 text-sm rounded-sm transition-colors cursor-pointer ${
                  folder === f
                    ? "bg-gold text-dark font-semibold"
                    : "text-cream/50 border border-warm-gray hover:border-gold/30 hover:text-gold"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          className={`border-2 border-dashed rounded-sm p-12 text-center cursor-pointer transition-colors ${
            dragOver
              ? "border-gold bg-gold/5"
              : "border-warm-gray hover:border-gold/30"
          }`}
        >
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={(e) => handleFiles(e.target.files)}
            className="hidden"
          />
          <svg
            className="w-10 h-10 mx-auto mb-4 text-cream/20"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          <p className="text-cream/50 mb-1">
            {uploading ? "Uploading..." : "Drop images here or click to browse"}
          </p>
          <p className="text-cream/30 text-sm">
            JPEG, PNG, WebP, AVIF, GIF — max 10 MB each
          </p>
        </div>

        {uploads.length > 0 && (
          <div className="mt-8">
            <h2 className="text-cream/50 text-sm uppercase tracking-wider mb-4">
              Uploaded Files
            </h2>
            <div className="space-y-2">
              {uploads.map((u, i) => (
                <div
                  key={i}
                  className={`flex items-center justify-between p-4 rounded-sm border ${
                    u.success
                      ? "border-warm-gray/50 bg-dark-lighter"
                      : "border-red-500/30 bg-red-500/5"
                  }`}
                >
                  {u.success ? (
                    <>
                      <div className="flex-1 min-w-0">
                        <p className="text-cream text-sm truncate">
                          {u.filename}
                        </p>
                        <p className="text-cream/30 text-xs mt-1">
                          {u.path} &middot; {formatBytes(u.size || 0)}
                        </p>
                      </div>
                      <code className="text-gold/60 text-xs ml-4 shrink-0">
                        {u.path}
                      </code>
                    </>
                  ) : (
                    <p className="text-red-400 text-sm">{u.error}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
