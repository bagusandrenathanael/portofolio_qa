"use client";

import React from "react";
import NotionFaceIllustration, {
  resolveNotionFaceVariantFromSrc,
  type NotionFaceVariant,
} from "@/components/storybook/NotionFaceIllustration";

interface MangaCharacterPanelProps {
  src: string;
  alt: string;
  speech?: string;
  caption?: string;
  size?: "sm" | "md" | "lg";
  variant?: NotionFaceVariant;
  className?: string;
}

const heightClasses = {
  sm: "h-24 sm:h-28",
  md: "h-32 sm:h-36",
  lg: "h-36 sm:h-42",
};

/**
 * Monochrome Black & White Animated Notion Faces Editorial 3D panel.
 * Automatically resolves semantic Notion Faces pose from legacy character paths
 * without changing any page flow or data contract.
 */
export default function MangaCharacterPanel({
  src,
  alt,
  speech,
  caption,
  size = "md",
  variant,
  className = "",
}: MangaCharacterPanelProps) {
  const faceVariant = variant || resolveNotionFaceVariantFromSrc(src);

  return (
    <figure className={`card-3d relative overflow-hidden px-3 pb-2 pt-2.5 ${className}`}>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1.5 top-1.5 h-2.5 w-2.5 border-l-2 border-t-2 border-[#171717]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1.5 right-1.5 h-2.5 w-2.5 border-b-2 border-r-2 border-[#171717]"
      />

      {speech && (
        <div className="mb-1.5 flex justify-center">
          <span className="font-comic relative inline-block rounded-full border border-[#EEEEEE] bg-[#171717] px-3 py-0.5 text-xs font-bold tracking-wide text-[#FFFFFF] shadow-xs">
            “{speech}”
          </span>
        </div>
      )}

      <div className={`relative flex w-full items-center justify-center bg-white py-1 ${heightClasses[size]}`}>
        <NotionFaceIllustration
          variant={faceVariant}
          alt={alt}
          className="h-full w-auto max-w-full"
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
