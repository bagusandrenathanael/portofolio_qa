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
  if (lower.includes("04_experience_team")) return "introducing";
  if (lower.includes("05_qa_testing")) return "pointing";
  if (lower.includes("06_project_documentation")) return "explaining";
  if (lower.includes("07_next_chapter")) return "success";
  if (lower.includes("08_contact")) return "contact";
  return "hello";
}

/**
 * 9 Distinct Content-Matched Monochrome Black & White Animated Notion Faces Scenes:
 * - hello:       Waving hand + twinkling stars (Hero Prologue)
 * - studying:    Graduation cap w/ swinging tassel + open book + eye-scan reading (About / Education)
 * - working:     Laptop + alternating typing hands + rising </> code particles (Hard Skills / QA Testing)
 * - introducing: Holding steaming coffee mug + team lanyard badge (Soft Skills / Company Intro)
 * - explaining:  Presenting gesture + Notion checklist/certificate board (Certifications / Documentation)
 * - pointing:    Outstretched pointing hand + scanning magnifying glass (Project Showcases)
 * - thinking:    Chin-resting hand + tilting head + pulsing radiant lightbulb + DB icon (BNI / Data Eng)
 * - success:     Celebratory bounce + two cheering raised hands + winking grin + stars (Book Cover / Epilogue)
 * - contact:     Waving hand + gliding paper airplane on dashed ink trail (Contact)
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

  // Distinct body motion class per scene
  const bodyAnimClass =
    variant === "success"
      ? "notion-celebrate"
      : variant === "thinking"
        ? "notion-head-tilt"
        : "notion-face-bob";

  // Subtle pupil target per pose
  const px =
    variant === "thinking"
      ? 3
      : variant === "pointing"
        ? 3.4
        : variant === "explaining"
          ? -2.2
          : 0;
  const py =
    variant === "thinking"
      ? -3
      : variant === "working" || variant === "studying"
        ? 2.8
        : 0;

  const isWinking = variant === "success";
  const isScanningEyes = variant === "studying";
  const isFriendlyCheeks =
    variant === "hello" ||
    variant === "introducing" ||
    variant === "success" ||
    variant === "contact";

  // Subtle shift left when pointing right so the outstretched hand has generous room
  const bustShiftX = variant === "pointing" ? -8 : variant === "explaining" ? -6 : 0;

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
        <circle cx="62" cy="96" r="2.2" fill="#171717" opacity="0.2" />
        <circle cx="218" cy="100" r="2.2" fill="#171717" opacity="0.2" />

        <g transform={`translate(${bustShiftX} 0)`}>
          <g className={bodyAnimClass} style={{ transformOrigin: "140px 212px" }}>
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

            {/* Optional ID Lanyard Badge on Chest for 'introducing' */}
            {variant === "introducing" && (
              <g>
                <rect
                  x="154"
                  y="228"
                  width="24"
                  height="30"
                  rx="4"
                  fill="#FFFFFF"
                  stroke="#171717"
                  strokeWidth="2.4"
                />
                <line x1="160" y1="238" x2="172" y2="238" stroke="#171717" strokeWidth="2.2" strokeLinecap="round" />
                <line x1="160" y1="245" x2="170" y2="245" stroke="#171717" strokeWidth="2" strokeLinecap="round" />
              </g>
            )}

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

            {/* Ears */}
            <path
              d="M89 128 C78 128 77 148 89 151"
              fill="#FFFFFF"
              stroke="#171717"
              strokeWidth="3.4"
              strokeLinecap="round"
            />
            <path
              d="M191 128 C202 128 203 148 191 151"
              fill="#FFFFFF"
              stroke="#171717"
              strokeWidth="3.4"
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
              d="M112 72 C122 66 135 64 146 66 M158 69 C165 71 171 75 175 80"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2.4"
              strokeLinecap="round"
              opacity="0.85"
            />

            {/* STUDYING SPECIAL: Graduation Mortarboard Cap with Swinging Tassel */}
            {variant === "studying" && (
              <g>
                <path
                  d="M78 66 L140 42 L202 66 L140 84 Z"
                  fill="#171717"
                  stroke="#FFFFFF"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
                <circle cx="140" cy="63" r="3.5" fill="#FFFFFF" />
                <g className="notion-tassel">
                  <path
                    d="M196 67 L200 100"
                    stroke="#171717"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M195 99 L205 99 L207 110 L193 110 Z"
                    fill="#171717"
                  />
                </g>
              </g>
            )}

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
                <path d="M154 106 Q165 101 177 106" />
              </g>
            )}
            {variant === "success" && (
              <g stroke="#171717" strokeWidth="3.2" strokeLinecap="round" fill="none">
                <path d="M103 108 Q115 102 126 107" />
                <path d="M154 107 Q165 102 177 108" />
              </g>
            )}

            {/* Eyes (Blinking OR Reading Eye-Scan on 'studying' OR Wink on 'success') */}
            <g className={isScanningEyes ? "notion-eye-scan" : undefined}>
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
                <line x1="102" y1="149" x2="124" y2="119" stroke="#D4D4D4" strokeWidth="4.2" strokeLinecap="round" />
              </g>
              <g clipPath={`url(#${rightLensClipId})`} className="notion-glint">
                <line x1="152" y1="149" x2="174" y2="119" stroke="#D4D4D4" strokeWidth="4.2" strokeLinecap="round" />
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
              <path d="M126 165 Q140 177 154 165" fill="none" stroke="#171717" strokeWidth="3.3" strokeLinecap="round" />
            )}
            {(variant === "pointing" || variant === "explaining") && (
              <path d="M128 166 Q142 174 155 164" fill="none" stroke="#171717" strokeWidth="3.3" strokeLinecap="round" />
            )}
            {(variant === "working" || variant === "studying") && (
              <path d="M130 167 Q140 171 150 167" fill="none" stroke="#171717" strokeWidth="3.1" strokeLinecap="round" />
            )}
            {variant === "thinking" && (
              <path d="M132 168 Q140 165 149 169" fill="none" stroke="#171717" strokeWidth="3.2" strokeLinecap="round" />
            )}
            {variant === "success" && (
              <>
                <path d="M124 163 Q140 180 156 163 Z" fill="#171717" stroke="#171717" strokeWidth="2.4" strokeLinejoin="round" />
                <path d="M130 165 L150 165" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
              </>
            )}

            {/* ===============================================================
                BESPOKE FOREGROUND HANDS & PROPS PER VARIANT
                =============================================================== */}

            {/* 1. HELLO & CONTACT: Animated Waving Hand */}
            {(variant === "hello" || variant === "contact") && (
              <g className="notion-wave">
                <path
                  d="M204 202 C202 186 206 168 214 166 C220 165 220 179 220 183 C223 170 230 164 235 168 C239 172 234 185 232 189 C237 180 244 176 247 181 C250 186 241 199 235 207 C228 216 212 218 204 202 Z"
                  fill="#FFFFFF"
                  stroke="#171717"
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />
                {/* Little motion wave lines */}
                <path
                  d="M196 168 Q191 174 195 181 M250 168 Q256 175 251 183"
                  fill="none"
                  stroke="#171717"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </g>
            )}

            {/* 2. STUDYING: Open Book Held in Front */}
            {variant === "studying" && (
              <g>
                <path
                  d="M72 238 Q106 228 140 240 Q174 228 208 238 L202 276 Q170 267 140 276 Q110 267 78 276 Z"
                  fill="#FFFFFF"
                  stroke="#171717"
                  strokeWidth="3.4"
                  strokeLinejoin="round"
                />
                <line x1="140" y1="240" x2="140" y2="276" stroke="#171717" strokeWidth="3" />
                <path d="M88 250 L126 247 M88 260 L124 257 M154 247 L192 250 M156 257 L192 260" stroke="#171717" strokeWidth="2.2" strokeLinecap="round" />
              </g>
            )}

            {/* 3. WORKING: Open Laptop + Alternating Typing Hands */}
            {variant === "working" && (
              <g>
                {/* Left & right typing hands bouncing alternately */}
                <g className="notion-type-l">
                  <ellipse cx="104" cy="236" rx="13" ry="9" fill="#FFFFFF" stroke="#171717" strokeWidth="3" />
                </g>
                <g className="notion-type-r">
                  <ellipse cx="176" cy="236" rx="13" ry="9" fill="#FFFFFF" stroke="#171717" strokeWidth="3" />
                </g>
                {/* Front Laptop Shell */}
                <rect x="78" y="238" width="124" height="40" rx="8" fill="#FFFFFF" stroke="#171717" strokeWidth="3.5" />
                <circle cx="140" cy="256" r="6" fill="#171717" />
              </g>
            )}

            {/* 4. INTRODUCING: Steaming Notion Coffee Mug Held in Hand */}
            {variant === "introducing" && (
              <g>
                {/* Animated rising steam wisps */}
                <path
                  d="M84 196 Q79 188 85 180"
                  fill="none"
                  stroke="#171717"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  className="notion-steam"
                />
                <path
                  d="M96 194 Q101 186 95 178"
                  fill="none"
                  stroke="#171717"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  className="notion-steam"
                  style={{ animationDelay: "0.7s" }}
                />
                {/* Mug Body & Handle */}
                <path d="M72 204 L108 204 L105 244 C104 248 76 248 75 244 Z" fill="#FFFFFF" stroke="#171717" strokeWidth="3.2" strokeLinejoin="round" />
                <path d="M107 212 C118 212 118 232 106 232" fill="none" stroke="#171717" strokeWidth="3.2" strokeLinecap="round" />
                <circle cx="90" cy="224" r="5" fill="#171717" />
              </g>
            )}

            {/* 5. EXPLAINING: Presenting Gesture Hand + Mini Checklist Board */}
            {variant === "explaining" && (
              <g className="notion-present">
                <rect x="188" y="168" width="46" height="58" rx="8" fill="#FFFFFF" stroke="#171717" strokeWidth="3.2" />
                <path d="M198 184 L203 189 L211 180 M216 186 L225 186" stroke="#171717" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                <path d="M198 200 L203 205 L211 196 M216 202 L225 202" stroke="#171717" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                <path d="M198 215 L224 215" stroke="#171717" strokeWidth="2.5" strokeLinecap="round" />
              </g>
            )}

            {/* 6. POINTING: Outstretched Pointing Hand Nudging Forward */}
            {variant === "pointing" && (
              <g className="notion-point">
                <path
                  d="M188 196 L232 192 C239 192 240 202 232 204 L212 206 C217 212 213 222 203 222 L188 220 Z"
                  fill="#FFFFFF"
                  stroke="#171717"
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />
              </g>
            )}

            {/* 7. THINKING: Hand Cupped on Chin */}
            {variant === "thinking" && (
              <g>
                <path
                  d="M114 206 C114 192 126 184 140 188 C148 190 156 186 160 192 C164 198 156 208 144 212 L120 218 Z"
                  fill="#FFFFFF"
                  stroke="#171717"
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />
              </g>
            )}

            {/* 8. SUCCESS: Two Raised Cheering Hands */}
            {variant === "success" && (
              <g>
                {/* Left cheering hand */}
                <path
                  d="M60 182 C54 168 62 152 70 155 C74 157 74 166 74 170 C77 159 84 157 87 163 C90 169 86 186 78 194 C70 200 63 194 60 182 Z"
                  fill="#FFFFFF"
                  stroke="#171717"
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />
                {/* Right cheering hand */}
                <path
                  d="M220 182 C226 168 218 152 210 155 C206 157 206 166 206 170 C203 159 196 157 193 163 C190 169 194 186 202 194 C210 200 217 194 220 182 Z"
                  fill="#FFFFFF"
                  stroke="#171717"
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />
              </g>
            )}
          </g>
        </g>
      </g>

      {/* =====================================================================
          UNIQUE ANIMATED OUTER DOODLE BADGES PER CONTENT SCENE
          ===================================================================== */}

      {/* HELLO: Twinkling Sparkles */}
      {variant === "hello" && (
        <>
          <path
            d="M236 44 L240 54 L250 58 L240 62 L236 72 L232 62 L222 58 L232 54 Z"
            fill="#171717"
            className="notion-twinkle"
          />
          <circle cx="44" cy="68" r="5" fill="#FFFFFF" stroke="#171717" strokeWidth="2.4" />
        </>
      )}

      {/* STUDYING: Floating Book Star Accent */}
      {variant === "studying" && (
        <g transform="translate(216 38)" className="notion-twinkle">
          <circle cx="16" cy="16" r="15" fill="#FFFFFF" stroke="#171717" strokeWidth="2.8" />
          <path d="M16 7 L18.5 13.5 L25 16 L18.5 18.5 L16 25 L13.5 18.5 L7 16 L13.5 13.5 Z" fill="#171717" />
        </g>
      )}

      {/* WORKING: Rising </> Code Bubble Particles */}
      {variant === "working" && (
        <>
          <g className="notion-code-rise" transform="translate(212 36)">
            <rect x="0" y="0" width="38" height="28" rx="8" fill="#171717" />
            <path d="M13 10 L8 14 L13 18 M25 10 L30 14 L25 18 M21 9 L17 19" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <g className="notion-code-rise" style={{ animationDelay: "1.1s" }} transform="translate(28 48)">
            <circle cx="14" cy="14" r="13" fill="#FFFFFF" stroke="#171717" strokeWidth="2.6" />
            <path d="M9 14.5 L12.5 18 L19.5 10.5" fill="none" stroke="#171717" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </>
      )}

      {/* POINTING: Scanning Magnifying Glass */}
      {variant === "pointing" && (
        <g className="notion-magnify" transform="translate(208 32)">
          <circle cx="18" cy="18" r="14" fill="#FFFFFF" stroke="#171717" strokeWidth="3.2" />
          <line x1="28" y1="28" x2="40" y2="40" stroke="#171717" strokeWidth="4.2" strokeLinecap="round" />
          <circle cx="18" cy="18" r="4.5" fill="#171717" />
        </g>
      )}

      {/* THINKING: Pulsing Radiant Lightbulb + Mini DB Cylinder */}
      {variant === "thinking" && (
        <>
          <g className="notion-idea-pulse" transform="translate(212 28)">
            <circle cx="20" cy="20" r="17" fill="#FFFFFF" stroke="#171717" strokeWidth="2.8" />
            <path
              d="M20 10 C15 10 13 14 15 18 C16 20 17 21 17 23 L23 23 C23 21 24 20 25 18 C27 14 25 10 20 10 Z M17 27 L23 27"
              fill="none"
              stroke="#171717"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
          <g transform="translate(24 46)">
            <ellipse cx="16" cy="10" rx="12" ry="5" fill="#FFFFFF" stroke="#171717" strokeWidth="2.4" />
            <path d="M4 10 L4 24 C4 27 28 27 28 24 L28 10" fill="#FFFFFF" stroke="#171717" strokeWidth="2.4" />
            <path d="M4 17 C4 20 28 20 28 17" fill="none" stroke="#171717" strokeWidth="2" />
          </g>
        </>
      )}

      {/* EXPLAINING: Verified Checkmark Medallion */}
      {variant === "explaining" && (
        <g transform="translate(214 36)" className="notion-twinkle">
          <circle cx="18" cy="18" r="16" fill="#171717" />
          <path d="M11 18.5 L15.5 23 L25 13" fill="none" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}

      {/* INTRODUCING: Speech Spark Dot */}
      {variant === "introducing" && (
        <g transform="translate(216 40)" className="notion-twinkle">
          <rect x="0" y="0" width="32" height="24" rx="12" fill="#171717" />
          <circle cx="10" cy="12" r="2.2" fill="#FFFFFF" />
          <circle cx="16" cy="12" r="2.2" fill="#FFFFFF" />
          <circle cx="22" cy="12" r="2.2" fill="#FFFFFF" />
        </g>
      )}

      {/* SUCCESS: Celebratory Confetti Stars */}
      {variant === "success" && (
        <>
          <path
            d="M236 40 L240 50 L250 54 L240 58 L236 68 L232 58 L222 54 L232 50 Z"
            fill="#171717"
            className="notion-twinkle"
          />
          <path
            d="M42 48 L45 55 L52 58 L45 61 L42 68 L39 61 L32 58 L39 55 Z"
            fill="#171717"
            className="notion-twinkle"
            style={{ animationDelay: "0.7s" }}
          />
        </>
      )}

      {/* CONTACT: Gliding Paper Airplane + Dashed Trail */}
      {variant === "contact" && (
        <g>
          <path
            d="M190 66 Q210 56 226 42"
            fill="none"
            stroke="#171717"
            strokeWidth="2.2"
            strokeDasharray="4 4"
            strokeLinecap="round"
          />
          <g className="notion-plane" transform="translate(216 28)">
            <path
              d="M4 18 L34 6 L22 30 L16 20 Z M16 20 L34 6"
              fill="#FFFFFF"
              stroke="#171717"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
          </g>
        </g>
      )}
    </svg>
  );
}
