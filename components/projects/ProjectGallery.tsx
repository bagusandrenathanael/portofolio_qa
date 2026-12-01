"use client";

import { Maximize2 } from "lucide-react";
import type { MediaAsset } from "@/types/portfolio";

interface ProjectGalleryProps {
  images: MediaAsset[];
  onPreview: (image: MediaAsset) => void;
  compact?: boolean;
}

export default function ProjectGallery({
  images,
  onPreview,
  compact = false,
}: ProjectGalleryProps) {
  if (!images.length) return null;

  return (
    <div
      className={`grid gap-3 ${images.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}
      onMouseDown={(e) => e.stopPropagation()}
      onPointerDown={(e) => e.stopPropagation()}
      onTouchStart={(e) => e.stopPropagation()}
    >
      {images.map((img, index) => (
        <figure
          key={`${img.src}-${index}`}
          className="group overflow-hidden rounded-lg border border-[#E5E7EB] bg-white"
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onPreview(img);
            }}
            aria-label={`Perbesar gambar: ${img.alt}`}
            className="relative block w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <div
              className={`relative w-full overflow-hidden bg-[#F3F5F8] ${
                compact ? "aspect-[16/9]" : "aspect-[16/10]"
              }`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-white/95 px-2.5 py-1 font-sans text-[11px] font-medium text-[#172033] shadow-xs backdrop-blur-xs transition-colors group-hover:border-[#2563EB] group-hover:text-[#2563EB]">
                <Maximize2 className="h-3 w-3" />
                Perbesar
              </span>
            </div>
          </button>
          {img.caption && (
            <figcaption className="border-t border-[#E5E7EB] px-3 py-2 font-sans text-[11px] leading-relaxed text-[#697386]">
              {img.caption}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}
