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

  if (resolvedYouTubeId) {
    return (
      <div
        className={`relative w-full aspect-video bg-cream-dark overflow-hidden ${className}`}
      >
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${resolvedYouTubeId}`}
          title={title}
          width="100%"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full border-none"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative aspect-video bg-cream-dark overflow-hidden flex items-center justify-center group ${className}`}
    >
      {!isPlaying ? (
        <>
          <Image
            src={poster}
            alt={title}
            fill
            priority={priority}
            sizes="(max-width: 820px) 100vw, 60vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-navy/20 group-hover:bg-navy/30 transition-colors" />

          {/* 84px Circle Play button */}
          <button
            type="button"
            onClick={() => setIsPlaying(true)}
            className="group/play relative z-10 w-21 h-21 rounded-full border-[1.5px] border-cream flex items-center justify-center text-cream transition-transform duration-300 ease-out @media(hover:hover):hover:scale-[1.08] focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-[3px]"
            aria-label={`Play video: ${title}`}
          >
            <span className="text-[26px] ml-1 select-none leading-none" aria-hidden="true">
              ▶
            </span>
          </button>
        </>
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
