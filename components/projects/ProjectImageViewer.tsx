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
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#172033]/75 p-4 backdrop-blur-sm sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E5E7EB] bg-white px-5 py-3.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#173B70]">
            <ShieldCheck className="h-4 w-4 text-[#2563EB]" />
            <span>Dokumentasi Visual Disanitasi</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pratinjau gambar"
            className="btn-3d-secondary h-8 w-8 rounded-full p-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto bg-[#FAFAFA] p-4 sm:p-6">
          <img
            src={image.src}
            alt={image.alt}
            className="max-h-[68vh] w-auto rounded-lg border border-[#E5E7EB] bg-white object-contain shadow-xs"
          />
        </div>

        {image.caption && (
          <div className="border-t border-[#E5E7EB] bg-white px-5 py-3.5">
            <p className="font-serif text-sm italic text-[#172033]">
              {image.caption}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
