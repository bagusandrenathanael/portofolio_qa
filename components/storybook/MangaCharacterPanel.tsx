"use client";

import React from "react";

interface MangaCharacterPanelProps {
  src: string;
  alt: string;
  speech?: string;
  caption?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const heightClasses = {
  sm: "h-24 sm:h-28",
  md: "h-32 sm:h-36",
  lg: "h-36 sm:h-42",
};

/**
 * Pure White × Neon Cyan Japanese Manga Editorial 3D panel for transparent anime PNG illustrations.
 * Preserves aspect ratio (object-contain), prevents face cropping, and uses Comic Neue for speech & captions.
 */
export default function MangaCharacterPanel({
  src,
  alt,
  speech,
  caption,
  size = "md",
  className = "",
}: MangaCharacterPanelProps) {
  return (
    <figure className={`card-3d relative overflow-hidden px-3 pb-2 pt-2.5 ${className}`}>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1.5 top-1.5 h-2.5 w-2.5 border-l-2 border-t-2 border-[#00FFFF]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1.5 right-1.5 h-2.5 w-2.5 border-b-2 border-r-2 border-[#00FFFF]"
      />

      {speech && (
        <div className="mb-1.5 flex justify-center">
          <span className="font-comic relative inline-block rounded-full border border-[#EEEEEE] bg-[#00FFFF] px-3 py-0.5 text-xs font-bold tracking-wide text-[#171717] shadow-xs">
            “{speech}”
          </span>
        </div>
      )}

      <div className={`relative flex w-full items-end justify-center bg-white ${heightClasses[size]}`}>
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="h-full w-auto max-w-full object-contain object-bottom"
        />
      </div>

      {caption && (
        <figcaption className="font-comic mt-1.5 border-t border-[#EEEEEE] pt-1 text-center text-xs font-bold text-[#525252]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
