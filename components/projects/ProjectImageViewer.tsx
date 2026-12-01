"use client";

import { useEffect } from "react";
import { X, ShieldCheck } from "lucide-react";
import type { MediaAsset } from "@/types/portfolio";

interface ProjectImageViewerProps {
  image: MediaAsset | null;
  onClose: () => void;
}

export default function ProjectImageViewer({
  image,
  onClose,
}: ProjectImageViewerProps) {
  useEffect(() => {
    if (!image) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener("keydown", handleKey, true);
    return () => window.removeEventListener("keydown", handleKey, true);
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={image.alt}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#252525]/85 p-4 backdrop-blur-sm sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-[#DED8CC] bg-[#F7F4ED] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#DED8CC] bg-[#EDE7DA] px-5 py-3.5">
          <div className="flex items-center gap-2 text-xs font-medium text-[#77736D]">
            <ShieldCheck className="h-4 w-4 text-[#2563EB]" />
            <span>Dokumentasi Visual Disanitasi</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pratinjau gambar"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DED8CC] bg-[#F7F4ED] text-[#252525] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto bg-[#E8E0D2]/50 p-4 sm:p-6">
          <img
            src={image.src}
            alt={image.alt}
            className="max-h-[68vh] w-auto rounded-lg border border-[#DED8CC] object-contain shadow-sm"
          />
        </div>

        {image.caption && (
          <div className="border-t border-[#DED8CC] bg-[#F7F4ED] px-5 py-3.5">
            <p className="font-serif text-sm italic text-[#252525]">
              {image.caption}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
