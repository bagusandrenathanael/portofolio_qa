"use client";

import React from "react";
import { CheckCircle2, ExternalLink, Maximize2, ShieldCheck, Smartphone } from "lucide-react";
import { useLanguage } from "@/components/storybook/LanguageContext";
import type { ExternalLink as ExternalLinkType, MediaAsset } from "@/types/portfolio";

interface SmartphoneMockupProps {
  appName: string;
  developer: string;
  logo: string;
  regulatorNote: string;
  publicFeatures: string[];
  previewImage: MediaAsset;
  externalLink: ExternalLinkType;
  onPreviewImage?: (image: MediaAsset) => void;
}

/**
 * Pure White × Neon Cyan Smartphone Mockup + Official Google Play App Card.
 * Menampilkan visual resmi GAOL Mobile, informasi aplikasi publik, daftar fitur publik,
 * dan tombol langsung menuju halaman Google Play Store.
 */
export default function SmartphoneMockup({
  appName,
  developer,
  logo,
  regulatorNote,
  publicFeatures,
  previewImage,
  externalLink,
  onPreviewImage,
}: SmartphoneMockupProps) {
  const { t } = useLanguage();

  return (
    <div
      data-no-flip="true"
      className="grid min-w-0 items-center gap-4 sm:grid-cols-12"
      onMouseDown={(e) => e.stopPropagation()}
      onPointerDown={(e) => e.stopPropagation()}
      onTouchStart={(e) => e.stopPropagation()}
    >
      {/* Left: Realistic Smartphone Bezel showcasing official GAOL asset */}
      <div className="flex justify-center sm:col-span-5">
        <div className="relative w-[195px] rounded-[26px] border-2 border-[#171717] bg-[#171717] p-2 shadow-[0_14px_30px_-14px_rgba(23,23,23,0.3),0_0_0_2px_#00FFFF]">
          {/* Phone Top Notch / Speaker */}
          <div className="mx-auto mb-1.5 flex h-2 w-14 items-center justify-center rounded-full bg-[#2b2b2b]" />

          {/* Screen Viewport */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onPreviewImage?.(previewImage);
            }}
            aria-label={`${t.showcase.zoom}: ${appName}`}
            className="group relative block w-full overflow-hidden rounded-[18px] bg-white text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00FFFF]"
          >
            <div className="aspect-[4/5] w-full overflow-hidden bg-white">
              <img
                src={previewImage.src}
                alt={previewImage.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            {onPreviewImage && (
              <span className="btn-3d-primary absolute bottom-2 right-2 rounded-full px-2.5 py-1 font-sans text-[10px] font-bold">
                <Maximize2 className="h-2.5 w-2.5 text-[#171717]" />
                <span>{t.showcase.zoom}</span>
              </span>
            )}
          </button>

          {/* Bottom Home Indicator */}
          <div className="mx-auto mt-1.5 h-1 w-12 rounded-full bg-[#00FFFF]/80" />
        </div>
      </div>

      {/* Right: Google Play Store Info & Public Features Card */}
      <div className="card-3d min-w-0 space-y-3 p-4 sm:col-span-7">
        <div className="flex items-start gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#EEEEEE] bg-white p-1.5">
            <img
              src={logo}
              alt={`Logo ${appName}`}
              loading="lazy"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#00FFFF] px-2 py-0.5 font-sans text-[10px] font-bold text-[#171717]">
                <Smartphone className="h-2.5 w-2.5 text-[#171717]" />
                Android & iOS
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-[#EEEEEE] bg-white px-2 py-0.5 font-sans text-[10px] font-semibold text-[#525252]">
                <ShieldCheck className="h-2.5 w-2.5 text-[#00FFFF] drop-shadow-[0_0_1px_rgba(23,23,23,0.45)]" />
                {regulatorNote}
              </span>
            </div>
            <h4 className="mt-1 font-serif text-base font-semibold leading-snug text-[#171717]">
              {appName}
            </h4>
            <p className="font-sans text-xs font-medium text-[#737373]">
              {t.showcase.developerLabel}: {developer}
            </p>
          </div>
        </div>

        <div className="border-t border-[#EEEEEE] pt-2.5">
          <p className="font-chapter mb-2 text-[10px] uppercase text-[#171717]">
            {t.showcase.publicFeatures}
          </p>
          <ul className="grid gap-1.5 sm:grid-cols-2">
            {publicFeatures.map((feature) => (
              <li
                key={feature}
                className="font-body flex items-start gap-1.5 text-xs leading-snug text-[#171717]"
              >
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00FFFF] drop-shadow-[0_0_1px_rgba(23,23,23,0.45)]" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#EEEEEE] pt-3">
          <a
            href={externalLink.url}
            target="_blank"
            rel="noreferrer"
            data-testid="gaol-google-play-btn"
            className="btn-3d-primary min-h-[38px] rounded-full px-4 py-1.5 font-sans text-xs font-bold"
          >
            <span>{externalLink.label}</span>
            <ExternalLink className="h-3.5 w-3.5 text-[#171717]" />
          </a>
          <span className="font-sans text-[11px] text-[#737373]">
            com.pgi.gaol
          </span>
        </div>
      </div>
    </div>
  );
}
