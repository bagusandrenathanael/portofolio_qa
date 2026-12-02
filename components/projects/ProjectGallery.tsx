"use client";

import { Maximize2 } from "lucide-react";
import { useLanguage } from "@/components/storybook/LanguageContext";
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
  const { t } = useLanguage();
  if (!images.length) return null;

  return (
    <div
      data-no-flip="true"
      className={`grid gap-3 ${images.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}
      onMouseDown={(e) => e.stopPropagation()}
      onPointerDown={(e) => e.stopPropagation()}
      onTouchStart={(e) => e.stopPropagation()}
    >
      {images.map((img, index) => (
        <figure
          key={`${img.src}-${index}`}
          className="card-3d group overflow-hidden"
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onPreview(img);
            }}
            aria-label={`${t.showcase.zoom}: ${img.alt}`}
            className="relative block w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
          >
            <div
              className={`relative w-full overflow-hidden bg-white ${
                compact ? "aspect-[16/9]" : "aspect-[16/10]"
              }`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="btn-3d-primary absolute bottom-2.5 right-2.5 rounded-full px-3 py-1 font-sans text-[11px] font-bold">
                <Maximize2 className="h-3 w-3 text-[#171717]" />
                <span>{t.showcase.zoom}</span>
              </span>
            </div>
          </button>
          {img.caption && (
            <figcaption className="font-comic border-t border-[#EEEEEE] bg-white px-3 py-2 text-xs font-bold leading-relaxed text-[#525252] sm:text-[13px]">
              {img.caption}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}
