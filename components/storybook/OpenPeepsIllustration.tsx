"use client";

import React from "react";
import Peep, {
  type AccessoryType,
  type BustPoseType,
  type FaceType,
  type HairType,
} from "react-peeps";
import type { CharacterPose } from "@/types/portfolio";

export type OpenPeepsVariant =
  | CharacterPose
  | "hello"
  | "studying"
  | "contact";

interface OpenPeepsIllustrationProps {
  variant?: OpenPeepsVariant;
  alt?: string;
  className?: string;
}

interface PeepSceneConfig {
  body: BustPoseType;
  face: FaceType;
  hair: HairType;
  accessory: AccessoryType;
  viewBox: { x: string; y: string; width: string; height: string };
  motionClass: string;
}

/**
 * 9 Distinct Content-Matched Authentic Open Peeps (CC0 by Pablo Stanley) Scenes.
 * Pure monochrome Black & White (#171717 ink on #FFFFFF) with bespoke motion & props per section.
 */
const PEEP_SCENES: Record<OpenPeepsVariant, PeepSceneConfig> = {
  // Hero Career Prologue — warm welcoming hoodie + big smile
  hello: {
    body: "Hoodie",
    face: "SmileBig",
    hair: "ShortMessy",
    accessory: "GlassRoundThick",
    viewBox: { x: "-30", y: "-35", width: "920", height: "1230" },
    motionClass: "notion-face-bob",
  },
  // About & Education — holding study paper/notes + calm focused expression
  studying: {
    body: "Paper",
    face: "Calm",
    hair: "ShortMessy",
    accessory: "GlassRoundThick",
    viewBox: { x: "-30", y: "-35", width: "920", height: "1230" },
    motionClass: "notion-face-bob",
  },
  // Hard Skills & Internal QA Testing — tech/geek outfit + driven focused look
  working: {
    body: "Geek",
    face: "Driven",
    hair: "ShortMessy",
    accessory: "GlassRoundThick",
    viewBox: { x: "-30", y: "-35", width: "920", height: "1230" },
    motionClass: "notion-present",
  },
  // Soft Skills & Company Intro — holding steaming coffee mug + friendly grin
  introducing: {
    body: "Coffee",
    face: "SmileTeeth",
    hair: "ShortMessy",
    accessory: "GlassRoundThick",
    viewBox: { x: "-30", y: "-35", width: "920", height: "1230" },
    motionClass: "notion-face-bob",
  },
  // Certifications, Documentation & nexSoft — explaining hand gesture + explaining expression
  explaining: {
    body: "Explaining",
    face: "Explaining",
    hair: "ShortMessy",
    accessory: "GlassRoundThick",
    viewBox: { x: "-30", y: "-35", width: "920", height: "1230" },
    motionClass: "notion-present",
  },
  // Project Showcases (PGI Web & GAOL Mobile) — pointing upward + upbeat cheeky smile
  pointing: {
    body: "PointingUp",
    face: "Cheeky",
    hair: "ShortMessy",
    accessory: "GlassRoundThick",
    viewBox: { x: "-30", y: "-45", width: "980", height: "1270" },
    motionClass: "notion-point",
  },
  // Ideaco-BNI Confidential Data & QA — arms crossed + analytical serious focus
  thinking: {
    body: "ArmsCrossed",
    face: "Serious",
    hair: "ShortMessy",
    accessory: "GlassRoundThick",
    viewBox: { x: "-30", y: "-35", width: "920", height: "1230" },
    motionClass: "notion-head-tilt",
  },
  // Book Cover & Next Chapter Epilogue — sharp blazer + joyful celebratory grin
  success: {
    body: "BlazerBlackTee",
    face: "LoveGrin",
    hair: "ShortMessy",
    accessory: "GlassRoundThick",
    viewBox: { x: "-30", y: "-35", width: "920", height: "1230" },
    motionClass: "notion-celebrate",
  },
  // Contact — holding mobile device ready to connect + warm smile
  contact: {
    body: "Device",
    face: "Cute",
    hair: "ShortMessy",
    accessory: "GlassRoundThick",
    viewBox: { x: "-30", y: "-35", width: "940", height: "1240" },
    motionClass: "notion-face-bob",
  },
};

/**
 * Maps legacy character asset paths to semantic Open Peeps poses
 * without modifying any existing data model or page flow.
 */
export function resolveOpenPeepsVariantFromSrc(src?: string): OpenPeepsVariant {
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

function SceneAccentOverlay({ variant }: { variant: OpenPeepsVariant }) {
  return (
    <svg
      viewBox="0 0 180 180"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
    >
      {/* HELLO: twinkling hand-drawn ink stars */}
      {variant === "hello" && (
        <>
          <path
            className="notion-twinkle-1"
            d="M 152 24 L 154.5 31.5 L 162 34 L 154.5 36.5 L 152 44 L 149.5 36.5 L 142 34 L 149.5 31.5 Z"
            fill="#171717"
          />
          <path
            className="notion-twinkle-2"
            d="M 24 40 L 25.8 45.2 L 31 47 L 25.8 48.8 L 24 54 L 22.2 48.8 L 17 47 L 22.2 45.2 Z"
            fill="#171717"
          />
        </>
      )}

      {/* STUDYING: floating graduation/study notes badge + twinkling stars */}
      {variant === "studying" && (
        <>
          <g className="notion-code-rise-1">
            <rect
              x="136"
              y="22"
              width="30"
              height="22"
              rx="6"
              fill="#FFFFFF"
              stroke="#171717"
              strokeWidth="2.5"
            />
            <line x1="143" y1="30" x2="159" y2="30" stroke="#171717" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="143" y1="36" x2="154" y2="36" stroke="#171717" strokeWidth="2.2" strokeLinecap="round" />
          </g>
          <path
            className="notion-twinkle-2"
            d="M 24 32 L 26 37.5 L 31.5 39.5 L 26 41.5 L 24 47 L 22 41.5 L 16.5 39.5 L 22 37.5 Z"
            fill="#171717"
          />
        </>
      )}

      {/* WORKING: rising </> code pill + QA verified check badge */}
      {variant === "working" && (
        <>
          <g className="notion-code-rise-1">
            <rect
              x="128"
              y="22"
              width="38"
              height="22"
              rx="7"
              fill="#171717"
            />
            <text
              x="147"
              y="37"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="11"
              fontWeight="800"
              fontFamily="monospace"
            >
              {"</>"}
            </text>
          </g>
          <g className="notion-code-rise-2">
            <circle cx="28" cy="40" r="11" fill="#FFFFFF" stroke="#171717" strokeWidth="2.5" />
            <path
              d="M 23 40 L 26.5 43.5 L 33.5 36"
              fill="none"
              stroke="#171717"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </>
      )}

      {/* INTRODUCING: rising coffee steam curls */}
      {variant === "introducing" && (
        <>
          <path
            className="notion-steam-1"
            d="M 142 104 C 138 96, 146 90, 142 82"
            fill="none"
            stroke="#171717"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            className="notion-steam-2"
            d="M 152 100 C 148 92, 156 86, 152 78"
            fill="none"
            stroke="#171717"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="24" cy="36" r="4.5" fill="#171717" className="notion-twinkle-1" />
          <circle cx="35" cy="28" r="2.8" fill="#171717" className="notion-twinkle-2" />
        </>
      )}

      {/* EXPLAINING: floating checklist card + verified checkmark */}
      {variant === "explaining" && (
        <>
          <g className="notion-twinkle-1">
            <circle cx="150" cy="32" r="12" fill="#171717" />
            <path
              d="M 144.5 32 L 148.2 35.8 L 155.8 27.5"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
          <path
            className="notion-twinkle-2"
            d="M 24 38 L 26 43.5 L 31.5 45.5 L 26 47.5 L 24 53 L 22 47.5 L 16.5 45.5 L 22 43.5 Z"
            fill="#171717"
          />
        </>
      )}

      {/* POINTING: scanning magnifying glass + pointer spark */}
      {variant === "pointing" && (
        <>
          <g className="notion-magnify">
            <circle cx="30" cy="40" r="12" fill="#FFFFFF" stroke="#171717" strokeWidth="2.8" />
            <line x1="39" y1="49" x2="47" y2="57" stroke="#171717" strokeWidth="3.4" strokeLinecap="round" />
          </g>
          <path
            className="notion-twinkle-1"
            d="M 154 22 L 156.5 29 L 163.5 31.5 L 156.5 34 L 154 41 L 151.5 34 L 144.5 31.5 L 151.5 29 Z"
            fill="#171717"
          />
        </>
      )}

      {/* THINKING: pulsing radiant hand-drawn lightbulb */}
      {variant === "thinking" && (
        <g className="notion-idea-pulse">
          <path
            d="M 148 20 C 139 20, 134 27, 136 35 C 137 39, 141 42, 142 46 L 154 46 C 155 42, 159 39, 160 35 C 162 27, 157 20, 148 20 Z"
            fill="#FFFFFF"
            stroke="#171717"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <line x1="143" y1="50" x2="153" y2="50" stroke="#171717" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="145" y1="54" x2="151" y2="54" stroke="#171717" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="148" y1="10" x2="148" y2="15" stroke="#171717" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="163" y1="18" x2="167" y2="14" stroke="#171717" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="133" y1="18" x2="129" y2="14" stroke="#171717" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )}

      {/* SUCCESS: celebratory confetti stars & burst lines */}
      {variant === "success" && (
        <>
          <path
            className="notion-twinkle-1"
            d="M 24 24 L 27 32 L 35 35 L 27 38 L 24 46 L 21 38 L 13 35 L 21 32 Z"
            fill="#171717"
          />
          <path
            className="notion-twinkle-2"
            d="M 154 22 L 157 30 L 165 33 L 157 36 L 154 44 L 151 36 L 143 33 L 151 30 Z"
            fill="#171717"
          />
          <circle cx="158" cy="58" r="3.5" fill="#171717" className="notion-twinkle-1" />
          <circle cx="22" cy="64" r="3" fill="#171717" className="notion-twinkle-2" />
        </>
      )}

      {/* CONTACT: gliding hand-drawn paper airplane on dashed ink flight path */}
      {variant === "contact" && (
        <>
          <path
            d="M 118 52 Q 134 40 144 34"
            fill="none"
            stroke="#171717"
            strokeWidth="2"
            strokeDasharray="3.5 3.5"
            strokeLinecap="round"
          />
          <g className="notion-plane">
            <path
              d="M 136 28 L 166 16 L 156 44 L 147 34 Z"
              fill="#FFFFFF"
              stroke="#171717"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            <line x1="166" y1="16" x2="147" y2="34" stroke="#171717" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        </>
      )}
    </svg>
  );
}

/**
 * Monochrome Black & White Animated Open Peeps Illustration Component.
 * Powered by the CC0 Open Peeps hand-drawn library (`react-peeps`) with 9 distinct
 * poses, facial expressions, and bespoke CSS animations matched to each portfolio chapter.
 */
export default function OpenPeepsIllustration({
  variant = "hello",
  alt = "Open Peeps hand-drawn illustration of Bagus Andre Nathanael",
  className = "h-full w-full",
}: OpenPeepsIllustrationProps) {
  const scene = PEEP_SCENES[variant] ?? PEEP_SCENES.hello;

  return (
    <div
      role="img"
      aria-label={alt}
      data-testid={`open-peeps-${variant}`}
      className={`relative inline-flex aspect-square items-center justify-center select-none ${className}`}
    >
      {/* Offset Solid Ink Editorial Frame (Open Peeps monochrome style) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[5%] translate-x-[3px] translate-y-[3px] rounded-full bg-[#171717]"
      />
      <div className="relative flex h-[90%] w-[90%] items-end justify-center overflow-hidden rounded-full border-[2.5px] border-[#171717] bg-[#FFFFFF]">
        <div
          className={`flex h-[96%] w-[96%] items-end justify-center ${scene.motionClass}`}
        >
          <Peep
            style={{ width: "100%", height: "100%", display: "block" }}
            body={scene.body}
            face={scene.face}
            hair={scene.hair}
            accessory={scene.accessory}
            strokeColor="#171717"
            backgroundColor="#FFFFFF"
            viewBox={scene.viewBox}
          />
        </div>
      </div>

      {/* Content-matched floating hand-drawn monochrome accents */}
      <SceneAccentOverlay variant={variant} />
    </div>
  );
}
