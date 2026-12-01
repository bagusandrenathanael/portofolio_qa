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
 * Pure White Japanese Manga Editorial 3D panel for transparent anime PNG illustrations.
 * Preserves aspect ratio (object-contain), prevents face cropping, and blends cleanly on white.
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
        className="pointer-events-none absolute left-1.5 top-1.5 h-2.5 w-2.5 border-l border-t border-[#173B70]/25"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1.5 right-1.5 h-2.5 w-2.5 border-b border-r border-[#173B70]/25"
      />

      {speech && (
        <div className="mb-1.5 flex justify-center">
          <span className="inline-block rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-2.5 py-0.5 font-sans text-[10px] font-semibold text-[#173B70]">
            {speech}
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
        <figcaption className="mt-1.5 border-t border-[#E5E7EB] pt-1 text-center font-sans text-[10px] font-medium text-[#64748B]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
