"use client";

import type { Gif } from "@/types/gif";

interface GifCardProps {
  gif: Gif;
  onCopy: (url: string) => void;
}

export default function GifCard({ gif, onCopy }: GifCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-xl bg-zinc-900 shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-purple-500/10">
      <video
        src={gif.images.fixed_width.mp4}
        poster={gif.images.fixed_width.url}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-label={gif.title || "GIF preview"}
        className="h-64 w-full object-cover"
      />

      <div className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-100 transition md:opacity-0 md:group-hover:opacity-100">
        <button
          type="button"
          onClick={() => onCopy(gif.images.original.mp4)}
          className="mb-4 rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:bg-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 focus:ring-offset-zinc-900"
        >
          Copy MP4 URL
        </button>
      </div>
    </div>
  );
}
