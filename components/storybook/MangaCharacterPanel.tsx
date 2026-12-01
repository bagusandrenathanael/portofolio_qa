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
  lg: "h-40 sm:h-44",
};

/**
 * Minimalist Japanese Manga Editorial panel for displaying transparent anime PNG characters.
 * Guarantees aspect ratio preservation (object-contain), zero face cropping, and clean white integration.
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
    <figure
      className={`relative overflow-hidden rounded-xl border border-[#173B70]/15 bg-white px-3 pt-3 pb-2 shadow-[0_6px_20px_-12px_rgba(23,59,112,0.16)] ${className}`}
    >
      {/* Subtle manga corner ticks */}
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
          <span className="relative inline-block rounded-full border border-[#173B70]/20 bg-[#EAF1FC]/80 px-2.5 py-0.5 font-sans text-[10px] font-medium text-[#173B70]">
            {speech}
          </span>
        </div>
      )}

      <div className={`relative flex w-full items-end justify-center ${heightClasses[size]}`}>
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="h-full w-auto max-w-full object-contain object-bottom"
        />
      </div>

      {caption && (
        <figcaption className="mt-1.5 border-t border-[#E5E7EB] pt-1 text-center font-sans text-[10px] font-medium text-[#697386]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
