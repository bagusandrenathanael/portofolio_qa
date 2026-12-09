"use client";

import React, { useId } from "react";
import type { CharacterPose } from "@/types/portfolio";

export type NotionFaceVariant =
  | CharacterPose
  | "hello"
  | "studying"
  | "contact";

interface NotionFaceIllustrationProps {
  variant?: NotionFaceVariant;
  alt?: string;
  className?: string;
}

/**
 * Maps legacy anime character asset paths to semantic Notion Faces poses
 * without modifying any existing data model or page flow.
 */
export function resolveNotionFaceVariantFromSrc(src?: string): NotionFaceVariant {
  if (!src) return "hello";
  const lower = src.toLowerCase();
  if (lower.includes("02_about_education")) return "studying";
  if (lower.includes("03_skills_programming")) return "working";
  if (lower.includes("04_experience_team")) return "explaining";
  if (lower.includes("05_qa_testing")) return "pointing";
  if (lower.includes("06_project_documentation")) return "thinking";
  if (lower.includes("07_next_chapter")) return "success";
  if (lower.includes("08_contact")) return "contact";
  return "hello";
}

/**
 * Reusable Monochrome Black & White Animated Notion Faces SVG Avatar.
 * Features hand-drawn Notion ink lines, messy black hair, round glasses with subtle glint,
 * blinking eyes, gentle breathing bob, and semantic QA/Career expressions & doodles.
 * Uses React useId() so multiple flipbook pages never collide on SVG clipPath IDs.
 */
export default function NotionFaceIllustration({
  variant = "hello",
  alt = "Animated Notion Faces illustration of Bagus Andre Nathanael",
  className = "h-full w-full",
}: NotionFaceIllustrationProps) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, "");
  const circleClipId = `nf-circle-${uid}`;
  const leftLensClipId = `nf-llens-${uid}`;
  const rightLensClipId = `nf-rlens-${uid}`;

  // Subtle pupil direction per pose
  const px =
    variant === "thinking"
      ? 3
      : variant === "pointing"
        ? 3.2
        : variant === "working"
          ? 0.5
          : 0;
  const py =
    variant === "thinking"
      ? -2.8
      : variant === "working" || variant === "studying"
        ? 2.2
        : 0;

  const isWinking = variant === "success";
  const isFriendlyCheeks =
    variant === "hello" ||
    variant === "introducing" ||
    variant === "success" ||
    variant === "contact";

  return (
    <svg
      viewBox="0 0 280 280"
      role="img"
      aria-label={alt}
      data-testid={`notion-face-${variant}`}
      className={`${className} overflow-visible select-none`}
    >
      <defs>
        <clipPath id={circleClipId}>
          <circle cx="140" cy="144" r="112" />
        </clipPath>
        <clipPath id={leftLensClipId}>
          <circle cx="115" cy="134" r="18" />
        </clipPath>
        <clipPath id={rightLensClipId}>
          <circle cx="165" cy="134" r="18" />
        </clipPath>
      </defs>

      {/* Offset Solid Black Ink Notion Circle Shadow */}
      <circle cx="145" cy="149" r="110" fill="#171717" />

      {/* Crisp Pure White Hand-Drawn Portrait Frame */}
      <circle
        cx="140"
        cy="144"
        r="112"
        fill="#FFFFFF"
        stroke="#171717"
        strokeWidth="4"
      />

      {/* Clipped Notion Face Bust */}
      <g clipPath={`url(#${circleClipId})`}>
        {/* Subtle monochrome stipple paper dots */}
        <circle cx="64" cy="94" r="2.2" fill="#171717" opacity="0.2" />
        <circle cx="218" cy="98" r="2.2" fill="#171717" opacity="0.2" />
        <circle cx="58" cy="176" r="2" fill="#171717" opacity="0.28" />
        <circle cx="222" cy="174" r="2.2" fill="#171717" opacity="0.28" />

        <g className="notion-face-bob" style={{ transformOrigin: "140px 212px" }}>
          {/* Black Jacket / Hoodie Shoulders */}
          <path
            d="M52 276 C58 228 88 206 140 206 C192 206 222 228 228 276 Z"
            fill="#171717"
            stroke="#171717"
            strokeWidth="3.6"
            strokeLinejoin="round"
          />
          <path
            d="M114 218 L124 268 M166 218 L156 268"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.3"
            strokeLinecap="round"
            opacity="0.72"
          />
          <circle cx="124" cy="248" r="2.1" fill="#FFFFFF" />
          <circle cx="156" cy="248" r="2.1" fill="#FFFFFF" />

          {/* Neck */}
          <path
            d="M125 184 L125 212 C125 220 155 220 155 212 L155 184 Z"
            fill="#FFFFFF"
            stroke="#171717"
            strokeWidth="3.4"
            strokeLinejoin="round"
          />
          <path
            d="M126 192 C133 198 147 198 154 192 L154 200 C147 205 133 205 126 200 Z"
            fill="#171717"
            opacity="0.14"
          />

          {/* Monochrome Cozy Scarf */}
          <path
            d="M95 206 C106 195 174 195 185 206 C192 214 188 232 176 235 C154 240 124 240 104 234 C92 230 88 214 95 206 Z"
            fill="#262626"
            stroke="#171717"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path
            d="M107 215 C126 221 156 221 175 214"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.3"
            strokeLinecap="round"
            opacity="0.88"
          />
          <path
            d="M148 228 L166 266 L142 266 L132 232 Z"
            fill="#262626"
            stroke="#171717"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />

          {/* Ears */}
          <path
            d="M89 128 C78 128 77 148 89 151"
            fill="#FFFFFF"
            stroke="#171717"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          <path
            d="M85 135 C82 138 83 144 87 145"
            fill="none"
            stroke="#171717"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M191 128 C202 128 203 148 191 151"
            fill="#FFFFFF"
            stroke="#171717"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          <path
            d="M195 135 C198 138 197 144 193 145"
            fill="none"
            stroke="#171717"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Face Oval */}
          <path
            d="M89 122 C89 85 110 70 140 70 C170 70 191 85 191 122 C191 163 171 193 140 195 C109 193 89 163 89 122 Z"
            fill="#FFFFFF"
            stroke="#171717"
            strokeWidth="3.6"
            strokeLinejoin="round"
          />

          {/* Monochrome Sketch Hatch Cheek Marks */}
          {isFriendlyCheeks && (
            <g stroke="#171717" strokeWidth="1.8" strokeLinecap="round" opacity="0.28">
              <path d="M99 156 L103 151 M104 157 L108 152" />
              <path d="M172 157 L176 152 M177 156 L181 151" />
            </g>
          )}

          {/* Back & Side Hair */}
          <path
            d="M82 128 C74 102 82 68 112 56 C132 48 164 49 182 62 C202 76 206 105 196 130 C193 116 189 102 183 94 C166 86 116 86 98 94 C91 102 87 116 82 128 Z"
            fill="#171717"
            stroke="#171717"
            strokeWidth="3"
            strokeLinejoin="round"
          />

          {/* Front Messy Ink Bangs */}
          <path
            d="M84 114 C86 78 106 54 140 53 C172 52 195 74 196 114 C188 102 182 96 176 92 C173 102 167 109 158 113 C158 103 155 95 149 90 C143 102 134 111 122 115 C124 105 123 96 119 91 C111 101 102 109 92 114 Z"
            fill="#171717"
            stroke="#171717"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M126 55 C122 44 134 40 144 47 M156 56 C164 46 175 49 172 59"
            fill="none"
            stroke="#171717"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          <path
            d="M112 72 C122 66 135 64 146 66 M158 69 C165 71 171 75 175 80"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.85"
          />

          {/* Eyebrows per Pose */}
          {(variant === "hello" || variant === "introducing" || variant === "contact") && (
            <g stroke="#171717" strokeWidth="3.2" strokeLinecap="round" fill="none">
              <path d="M103 110 Q115 105 126 109" />
              <path d="M154 109 Q165 105 177 110" />
            </g>
          )}
          {(variant === "pointing" || variant === "explaining") && (
            <g stroke="#171717" strokeWidth="3.3" strokeLinecap="round" fill="none">
              <path d="M103 111 Q115 107 127 112" />
              <path d="M153 111 Q165 103 178 108" />
            </g>
          )}
          {(variant === "working" || variant === "studying") && (
            <g stroke="#171717" strokeWidth="3.3" strokeLinecap="round" fill="none">
              <path d="M104 112 Q115 110 127 113" />
              <path d="M153 113 Q165 110 176 112" />
            </g>
          )}
          {variant === "thinking" && (
            <g stroke="#171717" strokeWidth="3.2" strokeLinecap="round" fill="none">
              <path d="M103 113 Q115 111 126 113" />
              <path d="M154 107 Q165 102 177 106" />
            </g>
          )}
          {variant === "success" && (
            <g stroke="#171717" strokeWidth="3.2" strokeLinecap="round" fill="none">
              <path d="M103 108 Q115 102 126 107" />
              <path d="M154 107 Q165 102 177 108" />
            </g>
          )}

          {/* Blinking Eyes */}
          <g>
            <g className="notion-eye-blink">
              <ellipse cx={115 + px} cy={134 + py} rx="4.2" ry="5" fill="#171717" />
              <circle cx={113.5 + px} cy={132 + py} r="1.4" fill="#FFFFFF" />
            </g>

            {isWinking ? (
              <path
                d="M157 135 Q165 127 173 135"
                fill="none"
                stroke="#171717"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            ) : (
              <g className="notion-eye-blink">
                <ellipse cx={165 + px} cy={134 + py} rx="4.2" ry="5" fill="#171717" />
                <circle cx={163.5 + px} cy={132 + py} r="1.4" fill="#FFFFFF" />
              </g>
            )}
          </g>

          {/* Iconic Round Glasses + Subtle Monochrome Glint */}
          <g>
            <circle cx="115" cy="134" r="18" fill="#FFFFFF" fillOpacity="0.18" />
            <circle cx="165" cy="134" r="18" fill="#FFFFFF" fillOpacity="0.18" />
            <g clipPath={`url(#${leftLensClipId})`} className="notion-glint">
              <line
                x1="102"
                y1="149"
                x2="124"
                y2="119"
                stroke="#D4D4D4"
                strokeWidth="4.2"
                strokeLinecap="round"
              />
            </g>
            <g clipPath={`url(#${rightLensClipId})`} className="notion-glint">
              <line
                x1="152"
                y1="149"
                x2="174"
                y2="119"
                stroke="#D4D4D4"
                strokeWidth="4.2"
                strokeLinecap="round"
              />
            </g>
            <circle cx="115" cy="134" r="18" fill="none" stroke="#171717" strokeWidth="3.3" />
            <circle cx="165" cy="134" r="18" fill="none" stroke="#171717" strokeWidth="3.3" />
            <path
              d="M133 133 Q140 128 147 133 M97 132 L89 130 M183 132 L191 130"
              fill="none"
              stroke="#171717"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>

          {/* Nose */}
          <path
            d="M140 138 C143 145 143 150 137 152"
            fill="none"
            stroke="#171717"
            strokeWidth="2.8"
            strokeLinecap="round"
          />

          {/* Mouth Expression per Pose */}
          {(variant === "hello" || variant === "introducing" || variant === "contact") && (
            <path
              d="M126 165 Q140 177 154 165"
              fill="none"
              stroke="#171717"
              strokeWidth="3.3"
              strokeLinecap="round"
            />
          )}
          {(variant === "pointing" || variant === "explaining") && (
            <path
              d="M128 166 Q142 174 155 164"
              fill="none"
              stroke="#171717"
              strokeWidth="3.3"
              strokeLinecap="round"
            />
          )}
          {(variant === "working" || variant === "studying") && (
            <path
              d="M130 167 Q140 171 150 167"
              fill="none"
              stroke="#171717"
              strokeWidth="3.1"
              strokeLinecap="round"
            />
          )}
          {variant === "thinking" && (
            <path
              d="M132 168 Q140 165 149 169"
              fill="none"
              stroke="#171717"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          )}
          {variant === "success" && (
            <>
              <path
                d="M124 163 Q140 180 156 163 Z"
                fill="#171717"
                stroke="#171717"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              <path d="M130 165 L150 165" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
            </>
          )}

          {/* Contextual Foreground Laptop Edge for 'working' / 'studying' */}
          {(variant === "working" || variant === "studying") && (
            <g>
              <rect
                x="82"
                y="236"
                width="116"
                height="44"
                rx="7"
                fill="#FFFFFF"
                stroke="#171717"
                strokeWidth="3.4"
              />
              <circle cx="140" cy="256" r="5" fill="#171717" />
            </g>
          )}
        </g>
      </g>

      {/* Contextual Hand-Drawn Monochrome Doodle Accent Outside Frame */}
      {variant === "thinking" && (
        <g transform="translate(216 38)">
          <circle cx="18" cy="18" r="16" fill="#FFFFFF" stroke="#171717" strokeWidth="2.8" />
          <path
            d="M18 9 C13 9 11 13 13 17 C14 19 15 20 15 22 L21 22 C21 20 22 19 23 17 C25 13 23 9 18 9 Z M15 26 L21 26"
            fill="none"
            stroke="#171717"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}

      {variant === "studying" && (
        <g transform="translate(214 38)">
          <circle cx="18" cy="18" r="16" fill="#FFFFFF" stroke="#171717" strokeWidth="2.8" />
          <path
            d="M8 17 L18 11 L28 17 L18 23 Z M12 20 L12 25 C15 27 21 27 24 25 L24 20"
            fill="none"
            stroke="#171717"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}

      {variant === "working" && (
        <g transform="translate(214 38)">
          <circle cx="18" cy="18" r="16" fill="#171717" stroke="#171717" strokeWidth="2.8" />
          <path
            d="M13 14 L9 18 L13 22 M23 14 L27 18 L23 22 M19 12 L17 24"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}

      {(variant === "pointing" || variant === "explaining") && (
        <g transform="translate(214 38)">
          <circle cx="18" cy="18" r="16" fill="#171717" stroke="#171717" strokeWidth="2.8" />
          <path
            d="M12 18.5 L16 22.5 L25 13.5"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}

      {variant === "contact" && (
        <g transform="translate(214 38)">
          <circle cx="18" cy="18" r="16" fill="#FFFFFF" stroke="#171717" strokeWidth="2.8" />
          <rect
            x="9"
            y="12"
            width="18"
            height="12"
            rx="2"
            fill="none"
            stroke="#171717"
            strokeWidth="2.2"
          />
          <path
            d="M9 13 L18 19 L27 13"
            fill="none"
            stroke="#171717"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}

      {(variant === "hello" || variant === "introducing" || variant === "success") && (
        <path
          d="M236 46 L240 56 L250 60 L240 64 L236 74 L232 64 L222 60 L232 56 Z"
          fill="#171717"
          stroke="#171717"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}

      <circle cx="44" cy="70" r="4.5" fill="#FFFFFF" stroke="#171717" strokeWidth="2.4" />
    </svg>
  );
}
