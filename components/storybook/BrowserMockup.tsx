"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  ExternalLink,
  Globe,
  Lock,
  Maximize2,
  Monitor,
  ShieldCheck,
  X,
} from "lucide-react";
import type { ExternalLink as ExternalLinkType, MediaAsset } from "@/types/portfolio";

interface BrowserMockupProps {
  title: string;
  urlDisplay: string;
  externalLink?: ExternalLinkType;
  iframeSupported?: boolean;
  previewImage?: MediaAsset;
  onPreviewImage?: (image: MediaAsset) => void;
  fallbackHighlights?: string[];
  badgeLabel?: string;
}

/**
 * Pure White × Neon Cyan Modern Browser Mockup.
 * - Di dalam halaman buku 3D (`preserve-3d`), selalu menampilkan kartu pratinjau/screenshot
 *   yang bersih dan terukur agar tidak pernah meluber menutupi tombol navigasi buku.
 * - Untuk website publik yang terverifikasi mengizinkan iframe (`iframeSupported: true`),
 *   tombol "Live Preview" membuka pratinjau `<iframe>` langsung di modal penuh (portal ke `document.body`,
 *   di luar layer 3D flipbook) sehingga bebas dari bug compositing 3D Chromium.
 */
export default function BrowserMockup({
  title,
  urlDisplay,
  externalLink,
  iframeSupported = false,
  previewImage,
  onPreviewImage,
  fallbackHighlights,
  badgeLabel,
}: BrowserMockupProps) {
  const [liveModalOpen, setLiveModalOpen] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  useEffect(() => {
    if (!liveModalOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setLiveModalOpen(false);
      }
    };
    window.addEventListener("keydown", handleKey, true);
    return () => window.removeEventListener("keydown", handleKey, true);
  }, [liveModalOpen]);

  return (
    <>
      <div
        data-no-flip="true"
        className="card-3d overflow-hidden"
        onMouseDown={(e) => e.stopPropagation()}
        onPointerDown={(e) => e.stopPropagation()}
        onTouchStart={(e) => e.stopPropagation()}
      >
        {/* Realistic Browser Chrome Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EEEEEE] bg-white px-3 py-2">
          <div className="flex min-w-0 flex-1 items-center gap-2">
            {/* Window Dots */}
            <div className="hidden shrink-0 items-center gap-1 sm:flex" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full border border-[#EEEEEE] bg-[#171717]" />
              <span className="h-2.5 w-2.5 rounded-full border border-[#EEEEEE] bg-[#00FFFF]" />
              <span className="h-2.5 w-2.5 rounded-full border border-[#EEEEEE] bg-white" />
            </div>

            {/* URL Address Pill */}
            <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-full border border-[#EEEEEE] bg-white px-2.5 py-1">
              <Lock className="h-3 w-3 shrink-0 text-[#00FFFF] drop-shadow-[0_0_1px_rgba(23,23,23,0.45)]" />
              <span className="truncate font-sans text-[11px] font-medium text-[#525252]">
                {urlDisplay}
              </span>
            </div>
          </div>

          {/* Browser Actions */}
          <div className="flex shrink-0 items-center gap-1.5">
            {iframeSupported && externalLink && (
              <button
                type="button"
                data-testid="browser-live-preview-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  setIframeLoaded(false);
                  setLiveModalOpen(true);
                }}
                className="btn-3d-secondary rounded-full px-2.5 py-1 font-sans text-[11px] font-semibold"
              >
                <Monitor className="h-3 w-3 text-[#00FFFF] drop-shadow-[0_0_1px_rgba(23,23,23,0.45)]" />
                <span>Live Preview</span>
              </button>
            )}

            {externalLink && (
              <a
                href={externalLink.url}
                target="_blank"
                rel="noreferrer"
                data-testid={`external-link-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                className="btn-3d-primary rounded-full px-3 py-1 font-sans text-[11px] font-bold"
              >
                <span>{externalLink.label}</span>
                <ExternalLink className="h-3 w-3 text-[#171717]" />
              </a>
            )}
          </div>
        </div>

        {/* Browser Viewport Body — Clean Screenshot or Structured Public Website Preview */}
        {previewImage ? (
          <div className="relative bg-white">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onPreviewImage?.(previewImage);
              }}
              aria-label={`Perbesar gambar: ${previewImage.alt}`}
              className="group relative block w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-white">
                <img
                  src={previewImage.src}
                  alt={previewImage.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                />
                {badgeLabel && (
                  <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full border border-[#EEEEEE] bg-white/95 px-2.5 py-0.5 font-sans text-[10px] font-bold text-[#171717] shadow-xs">
                    <ShieldCheck className="h-3 w-3 text-[#00FFFF] drop-shadow-[0_0_1px_rgba(23,23,23,0.45)]" />
                    {badgeLabel}
                  </span>
                )}
                {onPreviewImage && (
                  <span className="btn-3d-primary absolute bottom-2.5 right-2.5 rounded-full px-3 py-1 font-sans text-[11px] font-bold">
                    <Maximize2 className="h-3 w-3 text-[#171717]" />
                    <span>Perbesar</span>
                  </span>
                )}
              </div>
            </button>
            {previewImage.caption && (
              <p className="font-comic border-t border-[#EEEEEE] bg-white px-3 py-2 text-xs font-bold leading-relaxed text-[#525252]">
                {previewImage.caption}
              </p>
            )}
          </div>
        ) : (
          <div className="space-y-3 bg-white p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#171717] text-[#00FFFF]">
                  <Globe className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-chapter text-[10px] uppercase text-[#737373]">
                    Website Publik Perusahaan
                  </p>
                  <h4 className="font-serif text-base font-semibold leading-snug text-[#171717]">
                    {title}
                  </h4>
                </div>
              </div>
              {badgeLabel && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#00FFFF] px-2.5 py-0.5 font-sans text-[10px] font-bold text-[#171717]">
                  <ShieldCheck className="h-3 w-3 text-[#171717]" />
                  {badgeLabel}
                </span>
              )}
            </div>

            {fallbackHighlights && fallbackHighlights.length > 0 && (
              <ul className="grid gap-1.5 sm:grid-cols-2">
                {fallbackHighlights.map((item) => (
                  <li
                    key={item}
                    className="font-body flex items-start gap-2 rounded-lg border border-[#EEEEEE] bg-white px-2.5 py-1.5 text-xs text-[#171717]"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00FFFF] ring-1 ring-[#171717]/20" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}

            <p className="font-sans text-[11px] text-[#737373]">
              Klik <strong>Live Preview</strong> untuk membuka pratinjau langsung di jendela pratinjau, atau <strong>{externalLink?.label || "Buka Website"}</strong> untuk membuka di tab baru.
            </p>
          </div>
        )}
      </div>

      {/* Live Website Preview Modal (Portaled to document.body outside 3D transform layer) */}
      {liveModalOpen &&
        iframeSupported &&
        externalLink &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Live Preview ${title}`}
            data-testid="live-preview-modal"
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#171717]/75 p-4 backdrop-blur-sm sm:p-8"
            onClick={() => setLiveModalOpen(false)}
          >
            <div
              className="flex h-[82vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#EEEEEE] bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EEEEEE] bg-white px-4 py-3">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#171717] text-[#00FFFF]">
                    <Globe className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-serif text-sm font-semibold text-[#171717]">
                      {title}
                    </p>
                    <p className="truncate font-sans text-[11px] text-[#737373]">
                      {externalLink.url}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <a
                    href={externalLink.url}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-3d-primary rounded-full px-3.5 py-1.5 font-sans text-xs font-bold"
                  >
                    <span>Buka di Tab Baru</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#171717]" />
                  </a>
                  <button
                    type="button"
                    data-testid="close-live-preview-btn"
                    onClick={() => setLiveModalOpen(false)}
                    aria-label="Tutup live preview"
                    className="btn-3d-secondary h-8 w-8 rounded-full p-0"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="relative min-h-0 flex-1 bg-white">
                {!iframeLoaded && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-white px-4 text-center">
                    <Globe className="h-6 w-6 animate-pulse text-[#00FFFF] drop-shadow-[0_0_1px_rgba(23,23,23,0.45)]" />
                    <p className="font-sans text-xs font-semibold text-[#171717]">
                      Memuat website {externalLink.url}...
                    </p>
                  </div>
                )}
                <iframe
                  src={externalLink.url}
                  title={`Pratinjau langsung ${title}`}
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                  referrerPolicy="no-referrer"
                  onLoad={() => setIframeLoaded(true)}
                  className="h-full w-full border-0 bg-white"
                />
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
