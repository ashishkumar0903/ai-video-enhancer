"use client";

import { useState } from "react";

interface Props { onUploaded: (data: any) => void; }

const API_URL = process.env.NEXT_PUBLIC_API_URL?.replace(//$/, "");

export default function VideoUploader({ onUploaded }: Props) { const [file, setFile] = useState<File | null>(null); const [loading, setLoading] = useState(false); const [message, setMessage] = useState("");

async function upload() { if (!file) { setMessage("Please select a video first."); return; }

if (!API_URL) {
  setMessage("Backend URL is not configured.");
  return;
}

setLoading(true);
setMessage("Uploading video...");

const form = new FormData();
form.append("file", file);

try {
  const response = await fetch(`${API_URL}/api/upload`, {
    method: "POST",
    body: form,
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      typeof result.detail === "string"
        ? result.detail
        : JSON.stringify(result.detail || "Upload failed")
    );
  }

  onUploaded(result);
  setMessage("Video uploaded successfully!");

} catch (error) {
  console.error("Video upload error:", error);

  setMessage(
    error instanceof Error
      ? error.message
      : "Unable to connect to backend."
  );
} finally {
  setLoading(false);
}


}

return ( <div className="upload-area"> <h2 className="text-xl font-semibold mb-4"> Upload your video </h2>

  <input
    type="file"
    accept="video/*"
    onChange={(event) =>
      setFile(event.target.files?.[0] || null)
    }
  />

  {file && (
    <p className="mt-4 text-sm text-zinc-400">
      Selected: {file.name}
    </p>
  )}

  <button
    onClick={upload}
    disabled={!file || loading}
    className="mt-6 rounded-lg bg-blue-600 px-6 py-3 disabled:opacity-40"
  >
    {loading ? "Uploading..." : "Upload video"}
  </button>

  <p className="mt-4 text-sm text-zinc-400">
    {message}
  </p>
</div>


); }
