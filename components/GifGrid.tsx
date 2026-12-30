
"use client";

import type { Gif } from "@/types/gif";
import GifCard from "./GifCard";

interface GifGridProps {
  gifs: Gif[];
  onCopy: (url: string) => void;
}

export default function GifGrid({
  gifs,
  onCopy,
}: GifGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

      {gifs.map((gif) => (
        <GifCard
          key={gif.id}
          gif={gif}
          onCopy={onCopy}
        />
      ))}

    </div>
  );
}
