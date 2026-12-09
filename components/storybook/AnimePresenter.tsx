"use client";

import React from "react";
import { Sparkles } from "lucide-react";
import MangaInkIllustration from "@/components/storybook/MangaInkIllustration";
import { getPresenterCharacter } from "@/data/characters";
import type { CharacterPose } from "@/types/portfolio";

interface AnimePresenterProps {
  pose: CharacterPose;
  speech: string;
  note?: string;
  customSrc?: string;
  customAlt?: string;
  compact?: boolean;
  align?: "left" | "right";
}

/**
 * Animated Monochrome Seinen Ink Manga Tour Guide Presenter.
 * Menampilkan ilustrasi seinen manga tinta hitam-putih dengan pose semantik dan speech bubble
 * yang memandu pengunjung memahami konteks produk, peran QA, tools, dan hasil kerja.
 */
export default function AnimePresenter({
  pose,
  speech,
  note,
  customAlt,
  compact = false,
  align = "left",
}: AnimePresenterProps) {
  const asset = getPresenterCharacter(pose);
  const imgAlt = customAlt || asset.alt;

  return (
    <div
      className={`card-3d relative flex flex-col items-center gap-3 overflow-hidden p-3 sm:flex-row sm:items-center sm:p-3.5 ${
        align === "right" ? "sm:flex-row-reverse" : ""
      }`}
    >
      {/* Minimalist Monochrome Manga Corner Marks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1.5 top-1.5 h-2.5 w-2.5 border-l-2 border-t-2 border-[#171717]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1.5 right-1.5 h-2.5 w-2.5 border-b-2 border-r-2 border-[#171717]"
      />

      {/* Animated Monochrome Seinen Ink Portrait Frame */}
      <div className="flex shrink-0 flex-col items-center">
        <div
          className={`relative flex items-center justify-center overflow-hidden rounded-xl border border-[#EEEEEE] bg-white p-1 ${
            compact ? "h-24 w-24 sm:h-28 sm:w-28" : "h-28 w-28 sm:h-32 sm:w-32"
          }`}
        >
          <MangaInkIllustration
            variant={pose}
            alt={imgAlt}
            className="h-full w-full transition-transform duration-300 hover:scale-[1.04]"
          />
        </div>
        <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-[#171717] px-2.5 py-0.5 font-sans text-[10px] font-bold uppercase tracking-[0.1em] text-[#FFFFFF]">
          <Sparkles className="h-2.5 w-2.5 text-[#FFFFFF]" />
          <span>{asset.label}</span>
        </span>
      </div>

      {/* Speech Bubble Narration */}
      <div className="relative min-w-0 flex-1">
        <div className="relative rounded-2xl border border-[#EEEEEE] border-l-4 border-l-[#171717] bg-white px-3.5 py-2.5 shadow-xs">
          <p className="font-comic text-[13px] font-bold leading-relaxed text-[#171717] sm:text-[14px]">
            “{speech}”
          </p>
          {note && (
            <p className="mt-1.5 border-t border-[#EEEEEE] pt-1 font-sans text-[11px] font-medium text-[#737373]">
              {note}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
