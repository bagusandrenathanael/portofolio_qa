"use client";

import { useEffect, useState } from "react";
import { RotateCcw, ShieldCheck, X, ZoomIn, ZoomOut } from "lucide-react";
import { useLanguage } from "@/components/storybook/LanguageContext";
import type { MediaAsset } from "@/types/portfolio";

interface ProjectImageViewerProps {
  image: MediaAsset | null;
  onClose: () => void;
}

const MIN_ZOOM = 0.5;
const MAX_ZOOM = 3;
const ZOOM_STEP = 0.25;

export default function ProjectImageViewer({
  image,
  onClose,
}: ProjectImageViewerProps) {
  if (!image) return null;
  return <LightboxContent key={image.src} image={image} onClose={onClose} />;
}

function LightboxContent({
  image,
  onClose,
}: {
  image: MediaAsset;
  onClose: () => void;
}) {
  const { t } = useLanguage();
  const [zoom, setZoom] = useState(1);

  const handleZoomIn = () =>
    setZoom((prev) => Math.min(MAX_ZOOM, Math.round((prev + ZOOM_STEP) * 100) / 100));
  const handleZoomOut = () =>
    setZoom((prev) => Math.max(MIN_ZOOM, Math.round((prev - ZOOM_STEP) * 100) / 100));
  const handleResetZoom = () => setZoom(1);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      } else if (e.key === "+" || e.key === "=") {
        e.preventDefault();
        setZoom((prev) => Math.min(MAX_ZOOM, Math.round((prev + ZOOM_STEP) * 100) / 100));
      } else if (e.key === "-" || e.key === "_") {
        e.preventDefault();
        setZoom((prev) => Math.max(MIN_ZOOM, Math.round((prev - ZOOM_STEP) * 100) / 100));
      } else if (e.key === "0") {
        e.preventDefault();
        setZoom(1);
      }
    };
    window.addEventListener("keydown", handleKey, true);
    return () => window.removeEventListener("keydown", handleKey, true);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={image.alt}
      data-testid="lightbox-overlay"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#171717]/75 p-4 backdrop-blur-sm sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#EEEEEE] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EEEEEE] bg-white px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2 font-sans text-xs font-semibold text-[#171717]">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#171717] text-[#FFFFFF]">
              <ShieldCheck className="h-3.5 w-3.5" />
            </span>
            <span>{t.lightbox.sanitizedHeader}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleZoomOut}
              disabled={zoom <= MIN_ZOOM}
              aria-label="Zoom out"
              data-testid="lightbox-zoom-out"
              className="btn-3d-secondary h-8 w-8 rounded-full p-0"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <span
              data-testid="lightbox-zoom-level"
              className="min-w-[48px] text-center font-mono text-xs font-bold text-[#171717]"
            >
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={handleZoomIn}
              disabled={zoom >= MAX_ZOOM}
              aria-label="Zoom in"
              data-testid="lightbox-zoom-in"
              className="btn-3d-secondary h-8 w-8 rounded-full p-0"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
            {zoom !== 1 && (
              <button
                type="button"
                onClick={handleResetZoom}
                aria-label="Reset zoom"
                data-testid="lightbox-zoom-reset"
                className="btn-3d-secondary h-8 w-8 rounded-full p-0"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={t.lightbox.closeLabel}
              data-testid="lightbox-close"
              className="btn-3d-secondary ml-1 h-8 w-8 rounded-full p-0"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto bg-white p-4 sm:p-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image.src}
            alt={image.alt}
            onClick={() => setZoom((prev) => (prev === 1 ? 1.75 : 1))}
            style={{
              transform: `scale(${zoom})`,
              transformOrigin: "center center",
              cursor: zoom > 1 ? "zoom-out" : "zoom-in",
            }}
            className="max-h-[70vh] w-auto rounded-lg border border-[#EEEEEE] bg-white object-contain shadow-xs transition-transform duration-200"
          />
        </div>

        {image.caption && (
          <div className="border-t border-[#EEEEEE] bg-white px-5 py-3.5">
            <p className="font-comic text-sm font-bold italic text-[#171717]">
              {image.caption}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
