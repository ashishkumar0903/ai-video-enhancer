
"use client";

import { useState } from "react";
import VideoUploader from "../components/VideoUploader";
import EnhancementSettings from "../components/EnhancementSettings";

export default function Home() {
  const [video, setVideo] = useState<any>(null);
  const [resolution, setResolution] = useState("1080p");
  const [quality, setQuality] = useState("maximum");

  return (
    <main className="min-h-screen px-5 py-12">
      <div className="max-w-5xl mx-auto">

        <header className="mb-10">
          <p className="text-blue-400 font-semibold mb-2">
            AI POWERED VIDEO RESTORATION
          </p>

          <h1 className="text-4xl font-bold">
            AI Video Enhancer
          </h1>

          <p className="text-zinc-400 mt-3">
            Transform low-resolution videos into
            cleaner, sharper high-resolution videos.
          </p>
        </header>

        <div className="grid md:grid-cols-2 gap-6">

          <VideoUploader onUploaded={setVideo} />

          <EnhancementSettings
            resolution={resolution}
            setResolution={setResolution}
            quality={quality}
            setQuality={setQuality}
          />

        </div>

        {video && (
          <section className="panel mt-8 p-6">

            <h2 className="text-xl font-semibold mb-4">
              Uploaded video information
            </h2>

            <div className="grid grid-cols-2 gap-4 text-sm">

              <div>
                <p className="text-zinc-500">Resolution</p>
                <p>
                  {video.metadata.width} ×
                  {video.metadata.height}
                </p>
              </div>

              <div>
                <p className="text-zinc-500">Codec</p>
                <p>{video.metadata.codec}</p>
              </div>

              <div>
                <p className="text-zinc-500">Duration</p>
                <p>
                  {Number(video.metadata.duration).toFixed(2)} seconds
                </p>
              </div>

              <div>
                <p className="text-zinc-500">Frame rate</p>
                <p>{video.metadata.frame_rate}</p>
              </div>

            </div>

            <div className="mt-6 border-t border-zinc-700 pt-5">
              <p className="text-amber-400 text-sm">
                Upload complete. AI enhancement engine is
                not yet connected.
              </p>
            </div>

          </section>
        )}

        <footer className="text-center text-zinc-600 text-sm mt-16">
          AI Video Enhancer · Version 1.0
        </footer>

      </div>
    </main>
  );
}
