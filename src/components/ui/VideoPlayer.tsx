"use client";

import { useState } from "react";
import Image from "next/image";

type VideoPlayerProps = {
  poster: string;
  title: string;
  src?: string;
  youtubeId?: string;
  className?: string;
  priority?: boolean;
};

function extractYouTubeId(url?: string): string | null {
  if (!url) return null;
  const match = url.match(
    /(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{11})/
  );
  return match ? match[1] : null;
}

export default function VideoPlayer({
  poster,
  title,
  src,
  youtubeId,
  className = "",
  priority = false,
}: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const resolvedYouTubeId = youtubeId ?? extractYouTubeId(src);

  return (
    <div
      className={`relative w-full aspect-video bg-cream-dark overflow-hidden flex items-center justify-center group ${className}`}
    >
      {!isPlaying && poster ? (
        <button
          type="button"
          onClick={() => setIsPlaying(true)}
          aria-label={`Play video: ${title}`}
          className="relative w-full h-full block cursor-pointer focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-[3px]"
        >
          <Image
            src={poster}
            alt={title}
            fill
            priority={priority}
            sizes="(max-width: 820px) 100vw, 60vw"
            className="object-cover"
          />
        </button>
      ) : resolvedYouTubeId ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${resolvedYouTubeId}?autoplay=1&playsinline=1`}
          title={title}
          width="100%"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full border-none"
        />
      ) : src ? (
        <video
          controls
          autoPlay
          playsInline
          preload="none"
          className="w-full h-full object-cover"
        >
          <source src={src} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      ) : null}
    </div>
  );
}
