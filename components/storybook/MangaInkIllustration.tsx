"use client";

import React from "react";
import type { CharacterPose } from "@/types/portfolio";

export type MangaInkVariant =
  | CharacterPose
  | "hello"
  | "studying"
  | "contact";

interface MangaInkIllustrationProps {
  variant?: MangaInkVariant;
  alt?: string;
  className?: string;
}

interface MangaInkScene {
  src: string;
  motionClass: string;
}

/**
 * 9 Bespoke High-Contrast Monochrome Seinen Ink Manga Scenes:
 * Pure black ink on white paper with distinct editorial animations per chapter.
 */
const MANGA_INK_SCENES: Record<MangaInkVariant, MangaInkScene> = {
  // Hero Career Prologue — composed greeting wave & subtle half-smile
  hello: {
    src: "/images/manga-ink/hello.jpg",
    motionClass: "manga-ink-float",
  },
  // About & Education — focused reading & writing notes in textbook
  studying: {
    src: "/images/manga-ink/studying.jpg",
    motionClass: "manga-ink-breathe",
  },
  // Hard Skills & Internal QA Testing — focused laptop engineering & automation
  working: {
    src: "/images/manga-ink/working.jpg",
    motionClass: "manga-ink-typing",
  },
  // Soft Skills & Experience Intro — holding steaming ceramic coffee mug
  introducing: {
    src: "/images/manga-ink/introducing.jpg",
    motionClass: "manga-ink-sway",
  },
  // Certifications, Documentation & nexSoft — poised presenter with QA clipboard
  explaining: {
    src: "/images/manga-ink/explaining.jpg",
    motionClass: "manga-ink-present",
  },
  // Project Showcases (PGI Web & GAOL Mobile) — inspecting smartphone UI wireframe
  pointing: {
    src: "/images/manga-ink/pointing.jpg",
    motionClass: "manga-ink-inspect",
  },
  // Ideaco-BNI Confidential Data & QA — chin-resting analytical focus
  thinking: {
    src: "/images/manga-ink/thinking.jpg",
    motionClass: "manga-ink-think",
  },
  // Book Cover & Next Chapter — sharp confident editorial cover portrait
  success: {
    src: "/images/manga-ink/success.jpg",
    motionClass: "manga-ink-hero",
  },
  // Contact — holding clean minimalist correspondence envelope
  contact: {
    src: "/images/manga-ink/contact.jpg",
    motionClass: "manga-ink-float",
  },
};

/**
 * Maps legacy character asset paths to semantic seinen ink manga scenes
 * without modifying any existing data model or page flow.
 */
export function resolveMangaInkVariantFromSrc(src?: string): MangaInkVariant {
  if (!src) return "hello";
  const lower = src.toLowerCase();
  if (lower.includes("02_about_education")) return "studying";
  if (lower.includes("03_skills_programming")) return "working";
  if (lower.includes("04_experience_team")) return "introducing";
  if (lower.includes("05_qa_testing")) return "pointing";
  if (lower.includes("06_project_documentation")) return "explaining";
  if (lower.includes("07_next_chapter")) return "success";
  if (lower.includes("08_contact")) return "contact";
  return "hello";
}

function EditorialInkAccents({ variant }: { variant: MangaInkVariant }) {
  return (
    <svg
      viewBox="0 0 180 180"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
    >
      {/* HELLO: crisp minimalist four-point ink glints */}
      {variant === "hello" && (
        <>
          <path
            className="notion-twinkle"
            d="M 156 22 L 158 28 L 164 30 L 158 32 L 156 38 L 154 32 L 148 30 L 154 28 Z"
            fill="#171717"
          />
          <circle cx="24" cy="30" r="2.2" fill="#171717" className="notion-twinkle" style={{ animationDelay: "0.7s" }} />
        </>
      )}

      {/* STUDYING: subtle floating ink bookmark lines */}
      {variant === "studying" && (
        <g className="notion-code-rise">
          <path
            d="M 148 16 L 160 16 L 160 32 L 154 27 L 148 32 Z"
            fill="#FFFFFF"
            stroke="#171717"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </g>
      )}

      {/* WORKING: minimal rising </> engineering code pill */}
      {variant === "working" && (
        <>
          <g className="notion-code-rise">
            <rect x="128" y="14" width="38" height="20" rx="5" fill="#171717" />
            <text
              x="147"
              y="28"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="10.5"
              fontWeight="800"
              fontFamily="monospace"
            >
              {"</>"}
            </text>
          </g>
          <circle
            cx="24"
            cy="26"
            r="2.4"
            fill="#171717"
            className="notion-twinkle"
          />
        </>
      )}

      {/* INTRODUCING: delicate rising ink coffee steam */}
      {variant === "introducing" && (
        <>
          <path
            className="notion-steam"
            d="M 142 84 C 139 76, 145 71, 142 63"
            fill="none"
            stroke="#171717"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            className="notion-steam"
            style={{ animationDelay: "0.9s" }}
            d="M 150 80 C 147 72, 153 67, 150 59"
            fill="none"
            stroke="#171717"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </>
      )}

      {/* EXPLAINING: crisp verified ink checkmark seal */}
      {variant === "explaining" && (
        <g className="notion-twinkle">
          <circle cx="154" cy="24" r="10.5" fill="#171717" />
          <path
            d="M 149 24 L 152.3 27.3 L 159.2 20.2"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}

      {/* POINTING: sleek QA focus scanner reticle near phone */}
      {variant === "pointing" && (
        <g className="notion-magnify" opacity="0.85">
          <path d="M 16 84 L 16 74 L 26 74" fill="none" stroke="#171717" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M 54 122 L 54 132 L 44 132" fill="none" stroke="#171717" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )}

      {/* THINKING: refined analytical spark & minimal data nodes */}
      {variant === "thinking" && (
        <g className="notion-idea-pulse">
          <path
            d="M 152 16 L 154.2 22.8 L 161 25 L 154.2 27.2 L 152 34 L 149.8 27.2 L 143 25 L 149.8 22.8 Z"
            fill="#171717"
          />
          <circle cx="138" cy="40" r="2.2" fill="#171717" />
          <circle cx="163" cy="39" r="1.8" fill="#171717" />
        </g>
      )}

      {/* SUCCESS: subtle editorial manga star glints */}
      {variant === "success" && (
        <>
          <path
            className="notion-twinkle"
            d="M 22 22 L 24 28 L 30 30 L 24 32 L 22 38 L 20 32 L 14 30 L 20 28 Z"
            fill="#171717"
          />
          <path
            className="notion-twinkle"
            style={{ animationDelay: "0.85s" }}
            d="M 156 20 L 158 26 L 164 28 L 158 30 L 156 36 L 154 30 L 148 28 L 154 26 Z"
            fill="#171717"
          />
        </>
      )}

      {/* CONTACT: minimalist gliding ink paper airplane */}
      {variant === "contact" && (
        <>
          <path
            d="M 124 44 Q 138 34 146 28"
            fill="none"
            stroke="#171717"
            strokeWidth="1.6"
            strokeDasharray="3 3"
            strokeLinecap="round"
          />
          <g className="notion-plane">
            <path
              d="M 140 24 L 166 14 L 157 38 L 149 29 Z"
              fill="#FFFFFF"
              stroke="#171717"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <line x1="166" y1="14" x2="149" y2="29" stroke="#171717" strokeWidth="1.8" strokeLinecap="round" />
          </g>
        </>
      )}
    </svg>
  );
}

/**
 * Monochrome Japanese Seinen Ink Manga Illustration Component.
 * High-contrast black-and-white editorial pen-and-ink artwork with content-matched
 * subtle CSS animations and seamless multiply blending on pure white book pages.
 */
export default function MangaInkIllustration({
  variant = "hello",
  alt = "Monochrome ink manga illustration of Bagus Andre Nathanael",
  className = "h-full w-full",
}: MangaInkIllustrationProps) {
  const scene = MANGA_INK_SCENES[variant] ?? MANGA_INK_SCENES.hello;

  return (
    <div
      data-testid={`manga-ink-${variant}`}
      className={`relative inline-flex aspect-square items-center justify-center overflow-hidden bg-white select-none ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={scene.src}
        alt={alt}
        loading="eager"
        decoding="async"
        className={`h-full w-full object-contain mix-blend-multiply transition-transform duration-500 ${scene.motionClass}`}
      />
      <EditorialInkAccents variant={variant} />
    </div>
  );
}
