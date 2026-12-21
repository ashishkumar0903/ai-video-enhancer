
"use client";

interface Props {
  resolution: string;
  setResolution: (value: string) => void;
  quality: string;
  setQuality: (value: string) => void;
}

export default function EnhancementSettings({
  resolution,
  setResolution,
  quality,
  setQuality,
}: Props) {
  return (
    <div className="panel p-6 space-y-5">

      <h2 className="text-xl font-semibold">
        Enhancement settings
      </h2>

      <div>
        <label className="block mb-2 text-sm text-zinc-400">
          Output resolution
        </label>

        <select
          value={resolution}
          onChange={(e) => setResolution(e.target.value)}
          className="w-full bg-zinc-800 rounded-lg p-3"
        >
          <option value="1080p">1080p Full HD</option>
          <option value="4k">4K Ultra HD</option>
        </select>
      </div>

      <div>
        <label className="block mb-2 text-sm text-zinc-400">
          Enhancement quality
        </label>

        <select
          value={quality}
          onChange={(e) => setQuality(e.target.value)}
          className="w-full bg-zinc-800 rounded-lg p-3"
        >
          <option value="high">High quality</option>
          <option value="maximum">Maximum quality</option>
        </select>
      </div>

      <p className="text-xs text-zinc-500">
        These are configuration options. Actual AI processing
        will be enabled when the enhancement engine is integrated.
      </p>
    </div>
  );
}
